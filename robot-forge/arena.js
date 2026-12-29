import RAPIER from './vendor/rapier.mjs';
import { CELL, DECK, PARTS, constructionStats, connected, neighbours, moduleFunction, partHealth, driveUpgrade, actionUpgrade, SHELL_BONUS, shellOf, cellKey, liveModule, selectedAction, actionTypes, rival } from './workshop.js';
import { ALL_ARENAS as VENUES, PRACTICE_BLOCKS, zoneAt, hazardLive, railPosition, spinnerAngle } from './venues.js';
import { FFA_LIMIT, spawnPoint, checkFinish } from './ffa.js';

export const LIMIT = 14;
export const DT = 1 / 60;
export const DURATION = 180;
export const KO_SECONDS = 10;
// Advance only while a game robot is demonstrably unable to move.
export function mobilityCountdown(previous, dt, { incapacitated, attempting, controlled }) {
  if (!incapacitated && (controlled || !attempting)) return 0;
  return Math.min(KO_SECONDS, (previous || 0) + dt);
}
let readiness;
export const loadPhysics = () => readiness ??= RAPIER.init();

export function damageStage({ hp, maxHp }) {
  if (hp <= 0) return 'off';
  if (hp <= maxHp * .25) return 'critical';
  if (hp <= maxHp * .5) return 'worn';
  if (hp <= maxHp * .75) return 'scratched';
  return '';
}

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const racerNames = ['Dein Roboter', 'Furnace'];

// Two equal chassis get the nominal kick. A lighter chassis changes speed more.
function impactMass(a, b) {
  const m = a.body.mass(), n = b.body.mass();
  return 2 * m * n / (m + n);
}

function contactVelocity({ center, velocity, spin }, point, normal) {
  const x = point.x - center.x, y = point.y - center.y, z = point.z - center.z;
  return (velocity.x + spin.y*z - spin.z*y) * normal.x
    + (velocity.y + spin.z*x - spin.x*z) * normal.y
    + (velocity.z + spin.x*y - spin.y*x) * normal.z;
}

// Sloped faces match the low leading edge and flat heel of the 3D fairing.
function wedgeShape(width, height, depth) {
  const vertices = [];
  for (const x of [-width / 2, width / 2]) {
    vertices.push(x,-height/2,-depth/2, x,-height/2,depth/2, x,.072-height/2,depth/2,
      x,height/2,-depth*.30, x,height/2,-depth/2);
  }
  return RAPIER.ColliderDesc.convexHull(new Float32Array(vertices));
}

export function rotate(vector, q) {
  const { x, y, z } = vector;
  const tx = 2 * (q.y * z - q.z * y);
  const ty = 2 * (q.z * x - q.x * z);
  const tz = 2 * (q.x * y - q.y * x);
  return {
    x: x + q.w * tx + q.y * tz - q.z * ty,
    y: y + q.w * ty + q.z * tx - q.x * tz,
    z: z + q.w * tz + q.x * ty - q.y * tx,
  };
}

function axisRotation(angle, axis) {
  return { x: 0, y: 0, z: 0, [axis]: Math.sin(angle / 2), w: Math.cos(angle / 2) };
}

export function mountingOffset(part) {
  return { x: part.x * CELL, y: part.level * DECK, z: part.z * CELL };
}

export function moduleTransform(robot, part) {
  const p = robot.body.translation();
  const offset = rotate(mountingOffset(part), robot.body.rotation());
  return { x: p.x + offset.x, y: p.y + offset.y, z: p.z + offset.z };
}

export function createSession(parts, practice, name, options = {}) {
  const world = new RAPIER.World({ x: 0, y: -11.5, z: 0 });
  world.timestep = DT;
  const events = new RAPIER.EventQueue(true);
  const owners = new Map();
  const effects = [];
  const fragments = [];
  const venueId = Object.hasOwn(VENUES, options.venue) ? options.venue : 'forge';
  const venue = VENUES[venueId];
  const blocks = practice ? PRACTICE_BLOCKS : venue.blocks;
  const rails = practice ? [] : venue.rails ?? [];
  const coop = !practice && !!options.teammate;
  const ffa = !practice && !coop && !!options.rivals?.length;
  const limit = ffa ? FFA_LIMIT : LIMIT;
  const span = 2 * limit + 1.4;
  const aiSettings = { turn: 2.45, throttle: 1, attack: 4.6, boost: true, reverse: .75, orbit: .24, skill: 1.15, ...options.ai };

  const walls = new Set();
  function block({ x, y, z, w, h, d, tilt = 0 }) {
    return world.createCollider(RAPIER.ColliderDesc.cuboid(w / 2, h / 2, d / 2)
      .setTranslation(x, y, z).setRotation(axisRotation(tilt, 'x')).setFriction(.65));
  }
  block({ x: 0, y: -4, z: 0, w: span, h: 8, d: span });
  for (const side of [-1, 1]) {
    // The boundary also contains robots lifted by a ramp or a moving platform.
    walls.add(block({ x: side * (limit + .35), y: 20, z: 0, w: .7, h: 40, d: span }).handle);
    walls.add(block({ x: 0, y: 20, z: side * (limit + .35), w: span, h: 40, d: .7 }).handle);
  }
  blocks.forEach(block);
  const drivingRails = rails.map(rail => {
    const body = world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(rail.x, rail.y, rail.z));
    world.createCollider(RAPIER.ColliderDesc.cuboid(rail.w / 2, rail.h / 2, rail.d / 2).setFriction(.6), body);
    return { spec: rail, body };
  });

  // Arena spinner: a deterministic moving arcade obstacle, shared by local and hosted rounds.
  const spinners = (practice ? [] : venue.spinners ?? []).map(spec => {
    const body = world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(spec.x,.34,spec.z));
    const colliders = [];
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2, x=Math.sin(a), z=Math.cos(a);
      colliders.push(world.createCollider(RAPIER.ColliderDesc.cuboid(.16,.16,spec.radius*.45)
        .setTranslation(x*spec.radius*.47,0,z*spec.radius*.47).setRotation(axisRotation(a,'y')),body));
      colliders.push(world.createCollider(RAPIER.ColliderDesc.cuboid(.40,.27,.25)
        .setTranslation(x*(spec.radius-.25),0,z*(spec.radius-.25)).setRotation(axisRotation(a,'y')),body));
    }
    return { spec,body,colliders };
  });

  function colliderFor(part, shifted) {
    const data = PARTS[part.type];
    const [w, h, d] = data.shape;
    const offset = shifted ? mountingOffset(part) : { x: 0, y: 0, z: 0 };
    const wedge = part.type === 'wedge';
    const shape = wedge ? wedgeShape(w, h, d) : RAPIER.ColliderDesc.cuboid(w / 2, h / 2, d / 2);
    return shape
      .setTranslation(offset.x, offset.y + data.y, offset.z)
      .setRotation(axisRotation(part.turn * Math.PI / 2, 'y'))
      .setMass(data.mass).setFriction(wedge ? .16 : data.drive ? .35 : .52).setRestitution(.12);
  }

  function makeRobot(design, { index, team, label, x, z, heading = team * Math.PI, levels = {}, armor = 1, boss = false }) {
    const body = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(x, .61, z)
      .setRotation(axisRotation(heading, 'y'))
      .setLinearDamping(.27).setAngularDamping(1.65).setCcdEnabled(true));
    const robot = { shell: SHELL_BONUS[shellOf(design)], index, team, boss, name: label, body, modules: [], tiltTime: 0, immobileTime: 0, koReason: null,
      boost: 0, boostTime: 0, stability: 0, stabilityTime: 0, recovery: 0, hazard: 0, points: 0,
      types: actionTypes(design), cooldowns: {}, moves: [], gripLossUntil: 0, launchedBy: null,
      get special() { return this.moves[0] ?? null; },
      get pulse() { return this.cooldowns[this.modules[this.actionIndex].part.type] ?? 0; },
      set pulse(value) { this.cooldowns[this.modules[this.actionIndex].part.type] = value; },
      motor: { forward: 0, turn: 0, strafe: 0 }, stuck: 0, retreat: 0, rearPressure: 0, retreatTurn: 0, blocked: 0, pivotUntil: 0, brace: null, slowedUntil: 0 };
    robot.modules = design.map(part => {
      const collider = world.createCollider(colliderFor(part, true).setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS), body);
      const level = Math.max(0, Math.min(2, levels[part.type] || 0));
      const maxHp = Math.round(partHealth(part.type, level) * armor * (part.type === 'core' ? robot.shell.core ?? 1 : 1));
      const state = { part, hp: maxHp, maxHp, level, collider, id: cellKey(part) };
      owners.set(collider.handle, { robot, state });
      return state;
    });
    robot.actionIndex = robot.modules.findIndex(module => PARTS[module.part.type].pulse);
    if (robot.actionIndex < 0) robot.actionIndex = 0;
    return robot;
  }

  const start = ffa ? spawnPoint(0, options.rivals.length + 1) : { x: coop ? -4 : -1.5, z: -7 };
  const player = makeRobot(parts, { index: 0, team: 0, label: name || racerNames[0], ...start, levels: options.playerLevels });
  const teammate = coop ? makeRobot(options.teammate.parts, {
    index: 1, team: 0, label: options.teammate.name || 'Teamkollege', x: 4, z: -7,
  }) : null;
  const friendly = teammate ? [player, teammate] : [player];
  const robots = [...friendly];
  if (ffa) {
    for (const rival of options.rivals) {
      const index = robots.length;
      robots.push(makeRobot(rival.parts, { index, team: index, label: rival.name, ...spawnPoint(index, options.rivals.length + 1) }));
    }
  } else if (!practice) {
    robots.push(makeRobot(options.opponent ?? rival(), {
      index: friendly.length, team: 1, label: options.opponentName || racerNames[1], x: 0, z: 7,
      levels: options.opponentLevels, armor: options.opponentArmor, boss: coop,
    }));
  }
  const opponent = robots[friendly.length] ?? null;
  const enemyPairs = [];
  for (const a of robots) for (const b of robots) {
    if (a.index < b.index && a.team !== b.team) enemyPairs.push({ a, b, ready: 0 });
  }
  const pairKey = (a, b) => a.index < b.index ? `${a.index}:${b.index}` : `${b.index}:${a.index}`;
  const pairsByKey = new Map(enemyPairs.map(pair => [pairKey(pair.a, pair.b), pair]));
  const alive = robot => robot.modules[0].hp > 0 && robot.outAt == null;
  const session = { player, teammate, opponent, robots, coop, ffa, effects, fragments, venue: venueId, arena: venue.name,
    rookieTarget: options.rookieTarget || 0, elapsed: 0, result: null, step, dispose };

  // Only free practice can stage a hit. Never change the saved design or award points.
  if (practice) session.testHit = index => {
    const state = player.modules[index];
    if (!state || state === player.modules[0] || !state.hp) return 0;
    return damage(player, state, state.maxHp / 4, 'test');
  };

  function damage(target, state, amount, source, effect) {
    if (state.hp <= 0) return 0;
    if (source === 'pulse') amount *= 1 - (PARTS[state.part.type].pulseResistance ?? 0);
    if (source === 'impact') amount *= 1 - (PARTS[state.part.type].impactResistance ?? 0);
    if (source === 'flame' && PARTS[state.part.type].heatShield) amount *= .5;
    if (source !== 'test' && target.stabilityTime && target.brace?.hp > 0) {
      amount *= 1 - PARTS[target.brace.part.type].brace.absorption * moduleFunction(target.brace,'support');
    }
    const removed = state.hp - amount < 1e-8 ? state.hp : amount;
    state.hp -= removed;
    const p = moduleTransform(target, state.part);
    effects.push({ kind: 'impact', ...p, broken: state.hp === 0, paint: state.part.paint,
      color: !state.hp ? '#ffad45' : target.boss ? '#ff8b76' : target.index ? '#78e1ed' : '#ffc16e', ...effect });
    if (state.hp > 0 || state.part.type === 'core') return removed;
    const q = target.body.rotation();
    const v = target.body.velocityAtPoint(p);
    const spin = target.body.angvel();
    const offset = rotate(mountingOffset(state.part), q);
    const length = Math.hypot(offset.x, offset.z);
    const direction = length > .1 ? { x: offset.x / length, z: offset.z / length }
      : rotate({ x: 0, y: 0, z: 1 }, q);
    const { x, z } = direction;
    const kick = 3.8 / Math.sqrt(Math.max(.7, PARTS[state.part.type].mass));
    owners.delete(state.collider.handle);
    world.removeCollider(state.collider, true);
    const body = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(p.x, p.y, p.z).setRotation(q)
      .setLinvel(v.x + x * kick, v.y + 3.2 + kick * .55, v.z + z * kick)
      .setAngvel({ x: spin.x + z * kick * 2, y: spin.y + 1.8 * (x - z), z: spin.z - x * kick * 2 })
      .setLinearDamping(.48).setAngularDamping(.65).setCcdEnabled(true));
    world.createCollider(colliderFor(state.part, false).setRestitution(.38), body);
    fragments.push({ body, part: state.part, owner: target.index, born: session.elapsed, expires: session.elapsed + 8 });
    detachDisconnected(target);
    return removed;
  }

  // A disconnected set becomes one rigid compound game object, not independent pieces.
  function detachDisconnected(robot) {
    const live=robot.modules.filter(m=>m.hp>0);
    if(!live.some(m=>m.part.type==='core'))return;
    const reachable=connected(live.map(m=>m.part));
    const remaining=new Map(live.filter(m=>!reachable.has(cellKey(m.part))).map(m=>[cellKey(m.part),m]));
    while(remaining.size){
      const first=remaining.values().next().value,group=[first];
      remaining.delete(cellKey(first.part));
      for(let i=0;i<group.length;i++)for(const adjacent of neighbours(group[i].part)){
        const key=cellKey(adjacent),next=remaining.get(key);
        if(next){remaining.delete(key);group.push(next)}
      }
      const q=robot.body.rotation(),origin=robot.body.translation(),v=robot.body.linvel(),spin=robot.body.angvel();
      const body=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(origin.x,origin.y,origin.z)
        .setRotation(q).setLinvel(v.x,v.y+.3,v.z).setAngvel(spin).setLinearDamping(.48).setAngularDamping(.65).setCcdEnabled(true));
      for(const state of group){
        const p=moduleTransform(robot,state.part);
        owners.delete(state.collider.handle);world.removeCollider(state.collider,true);
        world.createCollider(colliderFor(state.part,true),body);
        state.detached=true;state.hp=0;
        const offset=mountingOffset(state.part);
        // Existing view and network code receive one pose per detached module.
        const proxy={
          handle:'group:'+body.handle+':'+cellKey(state.part),
          translation(){const pos=body.translation(),o=rotate(offset,body.rotation());return {x:pos.x+o.x,y:pos.y+o.y,z:pos.z+o.z}},
          rotation:()=>body.rotation(),linvel:()=>body.linvel()
        };
        fragments.push({body:proxy,rigidBody:body,part:state.part,owner:robot.index,born:session.elapsed,expires:session.elapsed+8});
        effects.push({kind:'impact',...p,broken:false,color:'#ffad45'});
      }
      robot.moves=robot.moves.filter(move=>robot.modules[move.index]?.hp>0);
    }
  }

  function supported(module, q, position) {
    const { part, collider } = module;
    const { shape, y } = PARTS[part.type];
    const offset = mountingOffset(part);
    offset.y += y;
    const centerY = position.y + rotate(offset, q).y;
    const side = part.turn % 2;
    const halfHeight = (Math.abs(2*(q.x*q.y + q.w*q.z)) * shape[side ? 2 : 0]
      + Math.abs(1 - 2*(q.x*q.x + q.z*q.z)) * shape[1]
      + Math.abs(2*(q.y*q.z - q.w*q.x)) * shape[side ? 0 : 2]) / 2;
    // Small suspension travel smooths the transition between wheels on uneven ground.
    if (centerY - halfHeight < .055) return true;
    let onRamp = false;
    world.contactPairsWith(collider, other => {
      if (owners.has(other.handle) || walls.has(other.handle)) return;
      world.contactPair(collider, other, manifold => {
        if (manifold.numSolverContacts() && Math.abs(manifold.normal().y) > .6
          && manifold.solverContactPoint(0).y < centerY - .1) onRamp = true;
      });
    });
    return onRamp;
  }

  function driveStats(robot, q, position) {
    const result = { speed: 0, turn: 0, grip: 0, strafe: 0, amount: 0, stability: 0, gait: 0, guideGrip: 0, cooling: 0, boostCooling: 0, braceCooling: 0, reverse: 0, launch: 0 };
    // The core supports half a cell in each direction. Recompute the footprint
    // after damage so losing a side of the chassis changes its balance.
    let left = -.5, right = .5, rear = -.5, front = .5;
    let loaded = 0;
    for (const module of robot.modules) {
      const { part, hp, maxHp, level } = module;
      const spec = PARTS[part.type];
      if (hp === 0) continue;
      const strength = moduleFunction({hp,maxHp},spec.drive?'drive':'support');
      if (!part.level) {
        const halfX = spec.shape[part.turn % 2 ? 2 : 0] / 2;
        const halfZ = spec.shape[part.turn % 2 ? 0 : 2] / 2;
        left = Math.min(left, part.x * CELL - halfX);
        right = Math.max(right, part.x * CELL + halfX);
        rear = Math.min(rear, part.z * CELL - halfZ);
        front = Math.max(front, part.z * CELL + halfZ);
      }
      result.stability += (spec.balance ?? 0) * strength;
      result.guideGrip += (spec.grip ?? 0) * strength;
      // Only the strongest working module for each passive effect contributes.
      if (spec.cooling) result.cooling = Math.max(result.cooling, spec.cooling * strength);
      if (spec.boostCooling) result.boostCooling = Math.max(result.boostCooling, spec.boostCooling * strength);
      if (spec.braceCooling) result.braceCooling = Math.max(result.braceCooling, spec.braceCooling * strength);
      if (spec.reverse) result.reverse = Math.max(result.reverse, spec.reverse * strength);
      if (spec.launch) result.launch = Math.max(result.launch, spec.launch * strength);
      if (!spec.drive) continue;
      if (supported(module, q, position)) loaded += strength;
      const [speed, turn, grip, strafe] = spec.drive;
      const sideways = part.turn % 2 !== 0;
      result.speed += (sideways ? strafe : speed) * strength * driveUpgrade(level);
      result.strafe += (sideways && strafe > 0 ? speed : strafe) * strength;
      result.turn += turn * strength;
      result.grip += grip * strength;
      if (part.type === 'walker') result.stability += strength;
      if (part.type === 'strider') result.gait += strength;
      result.amount += strength;
    }
    result.contact = loaded / (result.amount || 1);
    const layout = constructionStats(robot.modules);
    result.layout = layout;
    const center = robot.body.localCom();
    const height = Math.max(.32, center.y + .52);
    // A single row of wheels can pivot around its axle even under a low core.
    const tipRisk = (lo, hi, offset) => clamp(1.6 - Math.min(hi - offset, offset - lo) / height,
      hi - lo <= 1 ? .62 : 0, 1.6);
    result.sideRisk = Math.max(tipRisk(left, right, center.x), clamp(.85-layout.marginX/height,.0,1.3));
    result.endRisk = Math.max(tipRisk(rear, front, center.z), clamp(.65-layout.marginZ/height,.0,1.1));
    return result;
  }

  function runDrive(robot, input) {
    const { body } = robot;
    const q = body.rotation(), position = body.translation();
    const drive = driveStats(robot, q, position);
    robot.motor = { forward: clamp(input.forward || 0, -1, 1), turn: clamp(input.turn || 0, -1, 1), strafe: clamp(input.strafe || 0, -1, 1) };
    input = { ...input, ...robot.motor };
    const up = rotate({ x: 0, y: 1, z: 0 }, q);
    const nose = rotate({ x: 0, y: 0, z: 1 }, q);
    const flat = Math.hypot(nose.x, nose.z);
    const fx = flat > .01 ? nose.x / flat : 0;
    const fz = flat > .01 ? nose.z / flat : 1;
    const v = body.linvel();
    const a = body.angvel();
    const mass = body.mass();
    robot.tiltTime = up.y < .45 ? robot.tiltTime + DT : 0;
    const recharge = DT * (1 + drive.cooling);
    robot.boost = Math.max(0, robot.boost - DT * (1 + Math.max(drive.cooling, drive.boostCooling)));
    robot.stability = Math.max(0, robot.stability - DT * (1 + Math.max(drive.cooling, drive.braceCooling)));
    for (const type of robot.types) robot.cooldowns[type] = Math.max(0, (robot.cooldowns[type] ?? 0) - recharge);
    for (const key of ['boostTime', 'stabilityTime', 'recovery', 'hazard']) robot[key] = Math.max(0, robot[key] - DT);

    if (input.boost && !robot.boost && drive.amount && up.y > .45) {
      const store = liveModule(robot.modules, 'boost');
      const boost = store && PARTS[store.part.type].boost;
      robot.boost = boost?.cooldown ?? 4;
      robot.boostTime = (boost?.duration ?? .65) * (robot.shell.duration ?? 1);
      robot.rushWindow=session.elapsed+robot.boostTime+.28;
      robot.boostFactor = 1+((boost?.factor ?? 1.62)-1)*(store?moduleFunction(store,'support'):1);
      effects.push({ kind: 'boost', ...body.translation(), color: robot.index ? '#77dce8' : '#ffae6c' });
    }
    const brace = input.stability && !robot.stability && liveModule(robot.modules, 'brace');
    if (brace) {
      const profile = PARTS[brace.part.type].brace;
      robot.brace = brace;
      robot.stability = profile.cooldown;
      robot.stabilityTime = profile.duration * moduleFunction(brace,'support');
      effects.push({ kind: 'brace', ...body.translation(), color: '#b0ddfe' });
    }
    const activeBrace = robot.stabilityTime && robot.brace?.hp > 0 ? PARTS[robot.brace.part.type].brace : null;
    const lift = activeBrace?.lift && up.y < .45;
    const moving = lift || (drive.amount && (Math.abs(input.forward) + Math.abs(input.turn) + Math.abs(input.strafe)));
    const support = Math.min(7, drive.stability);
    const risk = Math.max(drive.sideRisk, drive.endRisk);
    if (lift && !robot.recovery && position.y < 1.8) {
      // The gyro can rock the chassis even when no drive touches the floor.
      const length = Math.hypot(up.x, up.z);
      const direction = Math.sign(input.turn || input.forward || input.strafe || 1);
      const x = length > .18 ? up.x / length : fz * direction;
      const z = length > .18 ? up.z / length : -fx * direction;
      body.applyImpulse({ x: x * mass * .21, y: mass * 4.5, z: z * mass * .21 }, true);
      const spin = mass * 3.6;
      body.applyTorqueImpulse({ x: -z * spin, y: 0, z: x * spin }, true);
      robot.recovery = .8;
    }
    const bracePower = robot.stabilityTime * (activeBrace?.balance ?? 0) * (robot.brace?moduleFunction(robot.brace,'support'):1);
    const bracePowerNow = (activeBrace?.balance ?? 0) * (robot.brace?moduleFunction(robot.brace,'support'):1);
    const supportPower = support + bracePowerNow * 5;
    const correction = up.y > .45 ? drive.contact * (Math.max(.5, 3.8 - risk * 3.6) + supportPower * 1.65)
      : lift ? 8 + Math.min(robot.tiltTime, 2) * 2 : 0;
    const damping = .27 + (up.y > .45 ? supportPower * .48 * drive.contact : 0);
    const roll = up.y < -.9 && lift ? (input.turn || input.forward || input.strafe) * 3 : 0;
    body.applyTorqueImpulse({
      x: (-up.z * correction - a.x * damping) * mass * DT,
      y: 0,
      z: (up.x * correction - a.z * damping + roll) * mass * DT,
    }, moving > 0);
    if (!drive.contact || up.y <= .45) {
      robot.blocked = robot.pivotUntil = 0;
      // Motors keep running even when tipped. Only live drive modules touching
      // the arena can transfer traction; no free lift or automatic righting.
      if (drive.amount && moving && up.y <= .45 && position.y < 1.8) {
        for (const module of robot.modules) {
          const spec = PARTS[module.part.type];
          if (!module.hp || !spec.drive) continue;
          let contact = false;
          world.contactPairsWith(module.collider, collider => {
            if (!owners.has(collider.handle)) contact = true;
          });
          if (!contact) continue;
          const part = module.part;
          const yaw = part.turn * Math.PI / 2;
          const axis = rotate({ x: Math.sin(yaw), y: 0, z: Math.cos(yaw) }, q);
          const power = clamp(input.forward - (Math.sign(part.x) || 0) * input.turn * .65, -1, 1);
          const health = moduleFunction(module,'drive');
          const force = power * spec.drive[0] * health * mass * DT * .65 / Math.max(1, drive.amount);
          const point = moduleTransform(robot, part);
          body.applyImpulseAtPoint({ x: axis.x * force, y: 0, z: axis.z * force },
            { x: point.x, y: Math.max(0, point.y - .28), z: point.z }, true);
          // Sideways contact lets steering rock the chassis in either direction.
          // A flat inverted chassis still needs a suitable gyro or external help.
          if (up.y > -.7 && Math.abs(input.turn) > .05) {
            const roll = input.turn * health * mass * DT * 2.8 / Math.max(1, drive.amount);
            body.applyTorqueImpulse({ x: fx * roll, y: 0, z: fz * roll }, true);
          }
        }
      }
      return;
    }

    // A held steering input can pivot a stationary chassis out of sustained rear contact.
    if (!input.turn || activeBrace?.stop || robot.slowedUntil > session.elapsed) robot.pivotUntil = 0;
    const jammed = robot.pivotUntil <= session.elapsed && !activeBrace?.stop && robot.slowedUntil <= session.elapsed && Math.abs(input.turn) > .35
      && a.y * Math.sign(input.turn) < .48 && up.y > .75
      && robot.modules.some(module => {
        if (!module.hp) return false;
        let rearContact = false;
        world.contactPairsWith(module.collider, collider => {
          const other = owners.get(collider.handle)?.robot;
          if (!other || other.team === robot.team || !alive(other)) return;
          const source = other.body.translation();
          if ((source.x - position.x) * fx + (source.z - position.z) * fz < -.6) rearContact = true;
        });
        return rearContact;
      });
    robot.blocked = jammed ? robot.blocked + DT : 0;
    if (robot.blocked >= .35 && session.elapsed > robot.pivotUntil + .1) {
      robot.pivotUntil = session.elapsed + .65;
      robot.blocked = 0;
    }
    const pivot = session.elapsed < robot.pivotUntil && input.turn;
    const effectiveLoad = mass * 2 / Math.max(2, drive.amount);
    const drivePower = Math.min(1, drive.amount / 2) * clamp(1.21 - effectiveLoad * .021, .44, 1)
      * (robot.slowedUntil > session.elapsed ? .22 : 1);
    const speed = drive.speed / drive.amount * drivePower * (robot.shell.speed ?? 1);
    const long = v.x * fx + v.z * fz;
    const cross = v.x * fz - v.z * fx;
    const boost = robot.boostTime ? robot.boostFactor : 1;
    const braking = activeBrace?.stop;
    // Relieve forward pressure against the wall during the pivot, even if gas is still held.
    const reverse = input.forward < 0 ? 1 + drive.reverse : 1;
    const forwardTarget = pivot ? Math.min(-1.6, input.forward * speed) : input.forward * speed * boost * reverse;
    const assist = !pivot && (forwardTarget - long) * input.forward > 0
      ? 1 + drive.launch * Math.max(0, 1 - Math.abs(long) / 4) : 1;
    const requested = braking ? clamp(-long * 18, -36, 36) : clamp((forwardTarget - long) * 5, -17, 18) * assist * drive.layout.acceleration;
    const targetCross = braking ? 0 : input.strafe * drive.strafe / drive.amount * drivePower;
    const grip = (drive.grip / drive.amount + Math.min(4, drive.guideGrip)) * drive.layout.traction + bracePower * 9;
    const sideForce = pivot ? clamp((pivot * 4 - cross) * 11, -32, 32)
      : braking ? clamp(-cross * 18, -36, 36) : clamp((targetCross - cross) * grip, -19, 19);
    // Steering and acceleration share the same tire grip. After a big impact
    // the wheels progressively bite again, with no delay on the pilot's input.
    const bite = Math.sqrt(drive.contact) * (activeBrace ? 1 :
      1 - .72 * clamp((robot.gripLossUntil - session.elapsed) / .22, 0, 1));
    const traction = bite / (braking || pivot ? 1 : Math.max(1, Math.hypot(requested/(19*assist), sideForce/20)));
    const thrust = requested * traction, lateral = sideForce * traction;
    body.applyImpulse({ x: (thrust * fx + lateral * fz) * mass * DT, y: 0, z: (thrust * fz - lateral * fx) * mass * DT }, moving > 0);
    // Traction below a high or off-centre mass rocks the bot during hard turns and braking.
    if (risk > 0) {
      const lever = .68 / Math.max(1,drive.layout.acceleration) / (1 + supportPower * .65);
      const pitch = -thrust * drive.endRisk * lever;
      const bank = lateral * drive.sideRisk * lever;
      body.applyTorqueImpulse({
        x: (pitch * fz + bank * fx) * mass * DT, y: 0,
        z: (bank * fz - pitch * fx) * mass * DT,
      }, moving > 0);
    }
    const targetTurn = input.turn * (robot.shell.turn ?? 1) * 1.85 * drive.turn / drive.amount * clamp(1.23 - effectiveLoad * .022, .53, 1.05) * drive.layout.steering
      + (pivot || braking ? 0 : drive.layout.drift * input.forward * Math.min(1,Math.abs(long)/2));
    const gait = drive.gait && Math.abs(long) > 1 ? Math.sin(session.elapsed * 16) * drive.gait * .22 : 0;
    // At low speed the wheel contacts must first overcome static friction.
    const steering = pivot ? 14 : 4.1 + 4.2 * Math.max(0, 1 - Math.hypot(long, cross) / 3);
    body.applyTorqueImpulse({ x: gait * mass * DT, y: (targetTurn - a.y) * mass * steering * bite * DT, z: 0 }, moving > 0);
  }

  function activateGroup(robot, type) {
    if (robot.cooldowns[type] > 0) return;
    for (const [index, state] of robot.modules.entries()) {
      if (state.hp <= 0 || state.part.type !== type) continue;
      const profile = PARTS[type].pulse;
      robot.cooldowns[type] = Math.max(robot.cooldowns[type]||0,profile.cooldown*(1+(1-moduleFunction(state,'action'))*.65));
      if (profile.contact) robot.moves.push({ index, start: session.elapsed, spent: false });
      else pulse(robot, state);
    }
  }

  // A single activation can damage up to three distinct nearby modules.
  // Secondary contacts have reduced damage; impulse is still applied once.
  const splashWeights = [1, .45, .25];
  function hitModules(target, start, facing, range, cone) {
    return target.modules.flatMap(module => {
      if (module.hp <= 0) return [];
      const point = moduleTransform(target, module.part);
      const dx = point.x - start.x, dz = point.z - start.z;
      const distance = Math.hypot(dx, point.y - start.y, dz);
      return distance <= range && dx * facing.x + dz * facing.z >= cone * distance
        ? [{ other: target, module, point, distance }] : [];
    }).sort((a, b) => a.distance - b.distance);
  }
  function applyModuleHits(robot, hits, amount, source, spread) {
    const first = hits[0];
    if (!first) return;
    hits.filter(hit => hit.distance <= first.distance + spread).slice(0, splashWeights.length)
      .forEach((hit, i) => { robot.points += damage(hit.other, hit.module, amount * splashWeights[i], source); });
  }

  function pulse(robot, state) {
    const start = moduleTransform(robot, state.part);
    const facing = rotate(rotate({ x: 0, y: 0, z: 1 }, axisRotation(state.part.turn * Math.PI / 2, 'y')), robot.body.rotation());
    const strength = moduleFunction(state,'action') * actionUpgrade(state.level);
    const profile = PARTS[state.part.type].pulse;
    const { range, cone, damage: power, push } = profile;
    effects.push({ kind: 'pulse', ...start, facing, range, cone, color: robot.index ? '#73eaff' : '#ffc07b' });
    const target = closestEnemy(robot, start, (dx, dz, distance, y) =>
      distance <= range && dx * facing.x + dz * facing.z >= cone * distance && Math.abs(y - start.y) <= 2);
    if (!target) return;
    const pos = target.body.translation();
    const dx = pos.x - start.x;
    const dz = pos.z - start.z;
    const distance = Math.hypot(dx, dz) || .01;
    const hits = hitModules(target, start, facing, range, cone);
    if (!hits.length) return;
    const braced = target.stabilityTime && target.brace?.hp > 0;
    const impulse = impactMass(robot, target) * strength * push * (braced ? 1.8 / 3.7 : 1);
    target.body.applyImpulseAtPoint({ x: dx / distance * impulse, y: impulse * .27, z: dz / distance * impulse },
      hits[0].point, true);
    robot.body.applyImpulseAtPoint({ x: -dx / distance * impulse * .25, y: 0, z: -dz / distance * impulse * .25 }, start, true);
    if (impulse / target.body.mass() > 3) launched(target, robot);
    applyModuleHits(robot, hits, power * strength, 'pulse', 1.25);
  }

  function contactMove(robot, move) {
    const state = robot.modules[move.index];
    const profile = PARTS[state.part.type].pulse;
    const age = session.elapsed - move.start;
    if (!alive(robot) || state.hp <= 0 || age > profile.duration) {
      return false;
    }
    if (profile.spinUp) {
      const speed = (move.speed ?? 0) + DT / profile.spinUp * moduleFunction(state, 'action');
      move.speed = Math.min(1, speed, (profile.duration - age) / .16);
      move.angle = (move.angle ?? 0) + move.speed * DT * 31;
    }
    const delay = profile.delay ?? .07;
    const end = profile.end ?? profile.duration;
    if (move.spent || age < delay || age > end || session.elapsed + 1e-8 < (move.nextHit ?? 0)) return;
    const start = moduleTransform(robot, state.part);
    const direction = state.part.turn * Math.PI / 2;
    const facing = rotate({ x: Math.sin(direction), y: 0, z: Math.cos(direction) }, robot.body.rotation());
    const fork = state.part.type === 'vault';
    const up = rotate({ x: 0, y: 1, z: 0 }, robot.body.rotation());
    if (fork && up.y < .6) {
      // An inverted fork can push against the floor once during its actual stroke.
      // Apply at the extended tip: off-centre or top-heavy builds can still fail.
      const tip = { x: start.x + facing.x * .39, y: start.y + facing.y * .39, z: start.z + facing.z * .39 };
      if (up.y < -.55 && tip.y < .86 && !robot.recovery && Math.abs(robot.body.linvel().y) < 1) {
        const push = robot.body.mass() * 5.4 * moduleFunction(state, 'action');
        robot.body.applyImpulseAtPoint({ x: 0, y: push, z: 0 }, tip, true);
        robot.recovery = .8;
        move.spent = true;
        move.righting = true;
        effects.push({ kind: 'impact', ...tip, y: .04, color: '#ffcb67', heavy: true });
      }
      return;
    }
    let hits = [];
    for (const other of robots) {
      if (other.team === robot.team || !alive(other)) continue;
      const candidates = hitModules(other, start, facing, profile.range, profile.cone);
      if (fork) {
        // The fork must actually reach the underside during its upward stroke.
        for (let i = candidates.length - 1; i >= 0; i--) {
          const { point, module } = candidates[i];
          const bottom = module.collider.translation().y - PARTS[module.part.type].shape[1] / 2;
          if (bottom < start.y - .59 || bottom > start.y + .05) candidates.splice(i, 1);
        }
      }
      if (candidates.length && (!hits.length || candidates[0].distance < hits[0].distance)) hits = candidates;
    }
    if (!hits.length) return;
    // Split the full activation budget across contact ticks. Missed ticks never accumulate.
    const ticks = profile.tick ? 1 + Math.floor((end - delay) / profile.tick) : 1;
    if (profile.tick) move.nextHit = session.elapsed + profile.tick;
    else move.spent = true;
    const { other, point } = hits[0];
    const strength = moduleFunction(state,'action') * actionUpgrade(state.level);
    const energy = profile.spinUp ? move.speed ** 2 : 1;
    const bite = profile.spinUp && move.speed >= .75;
    const power = strength * (other.stabilityTime && other.brace?.hp > 0 ? .46 : 1);
    const mass = impactMass(robot, other);
    const force = mass * power * (profile.push / ticks + (bite ? profile.kick * energy : 0));
    if (profile.spinUp) move.speed = Math.max(0, move.speed - (bite ? .82 : .48));
    if (profile.slow) {
      other.slowedUntil = Math.max(other.slowedUntil, session.elapsed + profile.slow * Math.min(1, power));
      const velocity = other.body.linvel();
      const factor = 1 - .75 * Math.min(1, power);
      other.body.setLinvel({ x: velocity.x * factor, y: velocity.y, z: velocity.z * factor }, true);
    }
    const contact = { x: (start.x + point.x) * .5, y: hits[0].module.collider.translation().y,
      z: (start.z + point.z) * .5 };
    let lift = profile.lift;
    if (fork) {
      const v = robot.body.velocityAtPoint(contact), w = other.body.velocityAtPoint(contact);
      const run = clamp(((v.x-w.x)*facing.x + (v.z-w.z)*facing.z) / 9, 0, 1);
      lift *= 1 + .68 * run;
      contact.y = start.y - .33;
    }
    const x = (facing.x + profile.side * facing.z) * force;
    const z = (facing.z - profile.side * facing.x) * force;
    const y = lift * force;
    if (profile.spin) other.body.applyTorqueImpulse({ x: 0, y: mass * profile.spin * power * (1/ticks + (bite ? .54*energy : 0)), z: 0 }, true);
    other.body.applyImpulseAtPoint({ x, y, z }, contact, true);
    const recoil = profile.recoil ? profile.recoil / profile.push : bite ? .54 : .28;
    robot.body.applyImpulseAtPoint({ x: -x * recoil, y: -Math.max(0, y) * .32, z: -z * recoil }, start, true);
    if (Math.hypot(x, y, z) / other.body.mass() > 3) launched(other, robot);
    applyModuleHits(robot, hits, profile.damage * strength * (.86 + .14 * energy) / ticks,
      profile.heat ? 'flame' : 'impact', profile.spread ?? .95);
    if (!profile.tick || bite) effects.push({ kind: 'impact', ...contact,
      color: profile.slow ? '#5dffe4' : profile.spin ? '#dfff46' : '#ffcb67', heavy: true });
  }

  // The gaps beside the rotor are too narrow for a full chassis. Keep the
  // chosen outer lane until the bot has rounded the second pillar.
  function bypass(robot, p, target) {
    // Enter the narrow bridge lane straight rather than turning on the ramp.
    if (venueId==='skyline' && Math.abs(p.x)<2.5 && Math.abs(target.z)>4 && Math.abs(target.x)<4) {
      const dir=Math.sign(target.z);
      if (p.z*dir<3 && Math.abs(target.z-p.z)>4) return {x:-dir*.5,z:dir*5.5};
    }
    if (venueId !== 'championship') return null;
    if (robot.route && (target.z * robot.route.from > -.8 || Math.hypot(target.x-p.x,target.z-p.z)<4))
      robot.route = null;
    if (!robot.route && Math.abs(p.z)>2.6 && p.z * Math.sign(target.z)<0 && Math.abs(target.z)>2.6) {
      const from = Math.sign(p.z);
      const side = Math.abs(p.x)>4 ? Math.sign(p.x) : -from;
      robot.route = {from, side, stage:Math.abs(p.x)>8 ? 1 : 0};
    }
    const route = robot.route;
    if (!route) return null;
    const {side,from} = route;
    if (route.stage===0 && p.x*side>9) route.stage++;
    if (route.stage===1 && p.z*from< -5) route.stage++;
    if (route.stage===2 && (p.x*side<4.2 || target.x*side>7)) {
      robot.route=null;
      return null;
    }
    if (route.stage===0) return {x:side*11,z:from*6};
    if (route.stage===1) return {x:side*10.5,z:-from*7};
    return {x:side*3,z:-from*5};
  }

  function avoidAhead(position, desired, distance, foresight) {
    let turn = 0;
    const sx=Math.sin(desired), sz=Math.cos(desired);
    function avoid(x,z,span) {
      const dx=x-position.x, dz=z-position.z;
      const along=dx*sx+dz*sz, side=dx*sz-dz*sx;
      if (along < -.35 || along >= Math.min(distance, span + 3.1) || Math.abs(side) >= span) return;
      turn += (side > .12 ? -1 : 1) * (1 - Math.abs(side) / span) * .92;
    }
    for (const b of blocks) if(b.avoid) avoid(b.x,b.z,Math.hypot(b.w,b.d)/2+.75);
    for (const rail of rails) {
      const future=railPosition(rail,session.elapsed+foresight);
      avoid(future.x,future.z,Math.hypot(rail.w,rail.d)/2+.75);
    }
    for (const {spec} of spinners) avoid(spec.x,spec.z,spec.radius+1);
    if (venueId==='foundry' && session.elapsed%6 < 5.5) {
      const hot=venue.zones[zoneAt(venueId,session.elapsed)];
      avoid(hot.x,hot.z,hot.r+.55);
    }
    return clamp(turn, -1.08, 1.08);
  }

  // Judge every available group from its actual mount. For contact moves,
  // predict the gap at the start of the active window, not at button press.
  function chooseAction(robot, rival, distance, velocity, rivalVelocity, skill) {
    if (distance>10 || session.elapsed<.65) return null;
    const q=robot.body.rotation();
    let best=null, bestScore=-Infinity, targets;
    for (const state of robot.modules) {
      const {part,hp}=state, profile=PARTS[part.type].pulse;
      if (!profile || hp<=0 || robot.cooldowns[part.type]>0) continue;
      const start=moduleTransform(robot,part);
      const angle=part.turn*Math.PI/2;
      const facing=rotate({x:Math.sin(angle),y:0,z:Math.cos(angle)},q);
      const delay=profile.spinUp ? profile.spinUp * (.8 + .32*skill) :
        profile.contact ? (profile.delay??.07)+.08+skill*.08 : 0;
      const advanceX=(rivalVelocity.x-velocity.x)*delay;
      const advanceZ=(rivalVelocity.z-velocity.z)*delay;
      // Instant effects must also acquire the rival centre, exactly as in pulse().
      if (!profile.contact) {
        const pos=rival.body.translation(), x=pos.x-start.x,z=pos.z-start.z,d=Math.hypot(x,z);
        if (d>profile.range || d*profile.cone>x*facing.x+z*facing.z || Math.abs(pos.y-start.y)>2) continue;
        if (skill<.3 && distance>aiSettings.attack) continue;
      }
      targets ??= rival.modules.filter(m=>m.hp>0).map(m=>({m,point:moduleTransform(rival,m.part)}));
      for (const {m,point} of targets) {
        const x=point.x-start.x+advanceX,z=point.z-start.z+advanceZ;
        const d=Math.hypot(x,point.y-start.y,z);
        if (d>profile.range || x*facing.x+z*facing.z<profile.cone*d) continue;
        const score=1-d/profile.range+skill*(1-m.hp/m.maxHp+(m.part.type==='core' ? .5 : 0));
        if (score>bestScore) {bestScore=score;best=state;}
      }
    }
    return best;
  }

  function ai(robot, rival) {
    if (session.elapsed < (aiSettings.startDelay ?? 0)) {
      return {forward:0,turn:0,strafe:0};
    }
    const p=robot.body.translation(), target=rival.body.translation();
    const rotation=robot.body.rotation();
    if (rotate({x:0,y:1,z:0},rotation).y<.45) {
      robot.windup=0;
      const direction=Math.sin(robot.tiltTime*4+robot.index)>=0?1:-1;
      const useFork = robot.tiltTime > .6 && p.y < .86 && Math.abs(robot.body.linvel().y) < 1
        && !robot.recovery && liveModule(robot.modules,'brace')?.part.type !== 'gyro';
      return {forward:direction,turn:direction,strafe:0,stability:true,boost:false,pulse:false,use_vault:useFork};
    }
    const forward=rotate({x:0,y:0,z:1},rotation);
    const rivalForward=rotate({x:0,y:0,z:1},rival.body.rotation());
    const dx=target.x-p.x, dz=target.z-p.z, distance=Math.hypot(dx,dz)||.01;
    const velocity=robot.body.linvel(), rivalVelocity=rival.body.linvel();
    const skill=clamp((aiSettings.skill-.79)/.63,0,1);
    const current=Math.atan2(forward.x,forward.z);
    const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
    const bearing=Math.atan2(dx,dz);
    const facingUs=-(dx*rivalForward.x+dz*rivalForward.z)/distance;
    const approaching=-(dx*rivalVelocity.x+dz*rivalVelocity.z)/distance;
    const incoming=facingUs>.66 && approaching>2 && rival.boostTime>0 && distance<7;
    const zone=venueId==='dome'&&!coop ? venue.zones[zoneAt(venueId,session.elapsed)] : null;
    const onZone=zone && Math.hypot(p.x-zone.x,p.z-zone.z)<zone.r*.8;
    const defend=onZone && distance>4.1 && (robot.points>=rival.points || aiSettings.tactic==='zone' || distance>7);
    const takeZone=zone && !onZone && (distance>6 || aiSettings.tactic==='zone' && distance>4);
    const route=bypass(robot,p,target);
    const goal=route || (takeZone ? zone : null);
    const elite=aiSettings.elite ?? 0;
    const action=robot.retreat || session.elapsed<(robot.nextAction??0) ? null :
      chooseAction(robot,rival,distance,velocity,rivalVelocity,skill);
    // New pilots have time to dodge after entering range. Moving out resets the reaction.
    if (!action) robot.inRangeSince=null;
    else {
      robot.inRangeSince ??= session.elapsed;
      robot.actionIndex=robot.modules.indexOf(action);
    }
    const mount=action ?? selectedAction(robot);
    const coilAngle=mount ? mount.part.turn*Math.PI/2 : 0;
    const aimCoil=!goal && coilAngle && robot.pulse<.23 && distance<4.5;
    const lead=clamp((distance-2)/11,.04,.62)*(.65+.55*skill);
    let targetX=goal ? goal.x-p.x : clamp(target.x+rivalVelocity.x*lead,-limit+1.4,limit-1.4)-p.x;
    let targetZ=goal ? goal.z-p.z : clamp(target.z+rivalVelocity.z*lead,-limit+1.4,limit-1.4)-p.z;

    // Pick a flank once per approach. Prefer a damaged side, but keep
    // sufficient space to turn instead of following the rival into the wall.
    const flank=!goal && !defend && distance>3.4 && distance<9 && facingUs>.25 &&
      (aiSettings.tactic==='circle' || (skill>.42 && incoming && aiSettings.tactic!=='tank'));
    if (flank) {
      if (!robot.flank || robot.flank.until<session.elapsed || robot.flank.target!==rival.index) {
        let side=0;
        for (const m of rival.modules) {
          if (!m.part.x || m.hp===m.maxHp) continue;
          side+=Math.sign(m.part.x)*(1-m.hp/m.maxHp);
        }
        const offset=(p.x-target.x)*rivalForward.z-(p.z-target.z)*rivalForward.x;
        const wall=target.x*rivalForward.z-target.z*rivalForward.x;
        const sign=Math.abs(wall)>limit-4 ? -Math.sign(wall) :
          Math.sign(side*skill*3+offset*.35) || (robot.index%2?1:-1);
        robot.flank={sign,until:session.elapsed+1.1,target:rival.index};
      }
      const shift=robot.flank.sign*clamp((distance-3.4)*.85,0,2.4);
      targetX+=rivalForward.z*shift;
      targetZ-=rivalForward.x*shift;
    }
    const targetDistance=Math.hypot(targetX,targetZ);
    let desired=Math.atan2(targetX,targetZ);
    const foresight=venueId==='rail' ? 1.1 : .12+.4*skill;
    const avoid=route || defend || distance<3.2 ? 0 : avoidAhead(p,desired,targetDistance,foresight);
    desired+=avoid;
    if (aimCoil) desired=bearing-coilAngle;
    const heading=wrap(desired-current);
    const pulseAngle=Math.abs(wrap(bearing-current-coilAngle));
    const settle=!robot.special && distance<2.4 && robot.pulse>.9 && pulseAngle>.8;
    // Two bots with damaged drives can orbit nose-to-side indefinitely.
    // Stagger the breakaway so one backs off while the other can line up.
    if (robot.lastScore !== robot.points || distance > 3.2 || robot.retreat) {
      robot.lastScore = robot.points;
      robot.closeSince = session.elapsed;
    }
    if (session.elapsed - robot.closeSince > 2.4 + (robot.index % 3) * .43 && !action && !defend) {
      robot.retreat = .86;
      robot.retreatTurn = Math.sign(heading) || 1;
    }
    const yaw=robot.body.angvel().y;
    // Let a damaged drivetrain finish a slow approach instead of backing up
    // just outside weapon range each time it falls below normal driving speed.
    const creeping = distance > 3 && (dx*velocity.x + dz*velocity.z)/distance > .13;
    const stalled=!defend && !robot.retreat && !creeping && Math.hypot(velocity.x,velocity.z)<.68 &&
      (Math.abs(heading)<.55 || Math.abs(yaw)<.2);
    robot.stuck=stalled ? robot.stuck+DT : 0;
    if (robot.stuck>.8) {
      robot.retreat=.72;
      robot.retreatTurn=(robot.retreatTurn||1)*-1;
      robot.stuck=0;
    }
    // A bot pushing a moving rival from behind was never considered stuck:
    // both chassis kept moving even while the rival could barely steer.
    const behind = facingUs < -.58;
    const pressingRear = !robot.retreat && behind && distance < 4.8 && Math.abs(wrap(bearing-current)) < .65;
    robot.rearPressure = pressingRear ? robot.rearPressure + DT : 0;
    if (robot.rearPressure >= .72) {
      robot.retreat = 1.15;
      robot.rearPressure = robot.stuck = 0;
      // Prefer the side with more clearance from the outer arena wall.
      const clearance = p.x * forward.z - p.z * forward.x;
      robot.retreatTurn = Math.abs(clearance) > .4 ? -Math.sign(clearance) : robot.index % 2 ? 1 : -1;
    }
    robot.retreat = Math.max(0, robot.retreat - DT);
    const counter=incoming && (aiSettings.tactic==='counter' || elite>.5 && !action && !robot.special) && distance>2.5 &&
      Math.max(Math.abs(p.x),Math.abs(p.z))<limit-3;
    // Do not spend a telegraphed boost on an obstacle, a corner or a detour.
    const clearRun=!goal && !defend && !counter && Math.abs(avoid)<.12 && !flank &&
      Math.abs(wrap(bearing-current))<.5 && Math.abs(heading)<.27;
    const linedUp=clearRun && !robot.retreat && !robot.boost && aiSettings.boost &&
      distance>(robot.boss?3.3:4.1) && distance<12;
    robot.windup=linedUp ? (robot.windup||0)+DT : 0;
    const commit=linedUp && robot.windup>=clamp(.65-aiSettings.skill*.31,.18,.45);
    if (commit) robot.windup=0;
    const throttle=clamp(aiSettings.throttle*aiSettings.skill,0,1)*clamp(1-Math.abs(heading)*.52,.12,1);
    const braking=route ? clamp(targetDistance/4,.36,1) : 1;
    // Brake into tight turns instead of overshooting a close rival at full speed.
    const cornering=!goal && distance<5 ? 1-elite*.48*clamp(Math.abs(heading),0,1) : 1;
    const drive=robot.retreat ? -.85 : counter ? -.62 : defend ? 0 : aimCoil ? .12 :
      settle ? -aiSettings.reverse : Math.abs(heading)>1.45 ? 0 : throttle*braking*cornering;
    const sidestep=flank && !robot.retreat ? Math.sign(rivalForward.z*forward.z+rivalForward.x*forward.x)*robot.flank.sign*.72 : 0;
    return {
      forward:drive,
      turn:robot.retreat ? .65*robot.retreatTurn : clamp(heading*aiSettings.turn*1.18-yaw*.12,-1,1),
      strafe:sidestep,
      stability:incoming && distance<4.5 || distance<2.8 && Math.abs(heading)<.6,
      boost:commit,
      pulse:!!action && !robot.retreat && session.elapsed-robot.inRangeSince >= (aiSettings.actionDelay ?? 0),
    };
  }

  function updateVenue() {
    for (const { spec, body } of drivingRails) body.setNextKinematicTranslation(railPosition(spec, session.elapsed));
    for (const {spec,body} of spinners) body.setNextKinematicRotation(axisRotation(spinnerAngle(spec,session.elapsed),'y'));
    if (!venue.zones || practice) return;
    const zone = venue.zones[zoneAt(venueId, session.elapsed)];
    const inside = robot => {
      const p = robot.body.translation();
      return p.y < 1.22 && Math.hypot(p.x - zone.x, p.z - zone.z) <= zone.r;
    };
    if (venueId === 'dome') {
      const holders = robots.filter(robot => alive(robot) && inside(robot));
      if (!coop && holders.length === 1) holders[0].points += DT * 4;
    } else if (hazardLive(session.elapsed)) {
      for (const robot of robots) {
        if (robot.hazard || !alive(robot) || !inside(robot)) continue;
        const shield = liveModule(robot.modules, 'heatShield');
        const target = shield ?? liveModule(robot.modules, 'drive') ?? robot.modules[0];
        damage(robot, target, shield ? 4 : 8, 'heat');
        robot.hazard = .9;
      }
    }
  }

  function closestEnemy(source, position, accept) {
    let best = Infinity;
    let target = null;
    for (const robot of robots) {
      if (source.team === robot.team || !alive(robot)) continue;
      const { x, y, z } = robot.body.translation();
      const dx = x - position.x, dz = z - position.z;
      const distance = Math.hypot(dx, dz) || .01;
      if (distance >= best || (accept && !accept(dx, dz, distance, y))) continue;
      best = distance;
      target = robot;
    }
    return target;
  }

  function launched(robot, attacker) {
    robot.gripLossUntil = session.elapsed + .22;
    robot.launchedBy = { index: attacker.index, until: session.elapsed + .76 };
  }

  // Rapier has already resolved the collision when we receive the event. Project
  // the pre-solve point velocities onto its normal, including rotation of long arms.
  function readContact(left, right, visit) {
    world.contactPair(left, right, (manifold, flipped) => {
      const count = manifold.numSolverContacts();
      if (!count) return;
      const n = manifold.normal();
      const normal = flipped ? { x: -n.x, y: -n.y, z: -n.z } : n;
      const point = { x: 0, y: 0, z: 0 };
      for (let i = 0; i < count; i++) {
        const p = manifold.solverContactPoint(i);
        point.x += p.x / count;
        point.y += p.y / count;
        point.z += p.z / count;
      }
      visit(point, normal);
    });
  }

  function rammer({ robot, state }, normal, sign) {
    const { type, turn } = state.part;
    if (type !== 'buffer' && type !== 'spikepad') return 0;
    const angle = turn * Math.PI / 2;
    const nose = rotate({ x: Math.sin(angle), y: 0, z: Math.cos(angle) }, robot.body.rotation());
    return (nose.x * normal.x + nose.z * normal.z) * sign > .62 ? (type === 'spikepad' ? 4.7 : 3.5) : 0;
  }

  function registerCrash(left, right) {
    const pair = pairsByKey.get(pairKey(left.robot, right.robot));
    if (!pair || pair.ready > session.elapsed) return;
    readContact(left.state.collider, right.state.collider, (point, normal) => {
      const a = contactVelocity(left.robot.before, point, normal);
      const b = -contactVelocity(right.robot.before, point, normal);
      const closing = a + b;
      if (closing < 1.65) return;
      const pads = [rammer(left, normal, 1), rammer(right, normal, -1)];
      const priority = closing * (pads.some(Boolean) ? 1.12 : 1);
      if (priority <= (pair.hit?.priority ?? 0)) return;
      pair.hit = { entries: [left, right], approach: [a, b], normal, point, pads, closing, priority };
    });
  }

  function scoreCrash({ entries, approach, normal, point, pads, closing }) {
    const mass = impactMass(entries[0].robot, entries[1].robot);
    for (let i = 0; i < 2; i++) {
      const attacker = entries[i].robot, { robot, state } = entries[1-i];
      // An armoured front can take the impact. A stationary bot should not
      // automatically receive the same score as the pilot who landed the ram.
      const driveIn = clamp(approach[i] / closing, 0, 1);
      const weight = clamp(Math.sqrt(attacker.before.mass / 12), .74, 1.37);
      const power = (closing - .95) * (pads[i] || 2.45) * weight * (.48 + driveIn * .84);
      const dealt = damage(robot, state, clamp(power, .5, 35), 'impact', {
        ...point, heavy: closing > 9 && approach[i] >= approach[1-i],
      });
      attacker.points += dealt;
      if (!dealt || approach[i] <= 2 || closing <= 3 || session.elapsed < (attacker.nextChain || 0)) continue;
      attacker.nextChain = session.elapsed + .5;
      attacker.chain = session.elapsed < attacker.chainUntil ? Math.min(5, attacker.chain + 1) : 1;
      attacker.bestChain = Math.max(attacker.bestChain || 0, attacker.chain);
      attacker.chainUntil = session.elapsed + 6;
      const rush = attacker.rushWindow > session.elapsed && approach[i] > 3.5 && session.elapsed >= (attacker.nextRush || 0);
      if (rush) {
        attacker.rushHits = (attacker.rushHits || 0) + 1;
        attacker.nextRush = session.elapsed + 1.25;
        attacker.rushWindow = 0;
        attacker.rushUntil = session.elapsed + .95;
      }
      attacker.boost = Math.max(0, attacker.boost - (rush ? 1.25 : 0) - Math.min(.8, (attacker.chain - 1) * .2));
      if (!rush && !(pads[i] && approach[i] > 4)) continue;
      const braced = robot.stabilityTime > 0 && robot.brace?.hp > 0;
      const kick = (i ? -1 : 1) * mass * (braced ? .4 : 1)
        * (rush ? clamp(approach[i] * .53, 2.6, 5.8) : Math.min(1.7, approach[i] * .22));
      const x = normal.x * kick, z = normal.z * kick;
      robot.body.applyImpulseAtPoint({ x, y: 0, z }, point, true);
      attacker.body.applyImpulseAtPoint({ x: -x, y: 0, z: -z }, point, true);
      if (rush && !braced) launched(robot, attacker);
    }
  }

  function registerWallHit({ robot, state }, wall) {
    if (!robot.launchedBy || robot.launchedBy.until < session.elapsed) return;
    readContact(state.collider, world.getCollider(wall), (point, normal) => {
      const speed = contactVelocity(robot.before, point, normal);
      if (speed > (robot.wallHit?.speed ?? 3.35)) robot.wallHit = { state, speed, point };
    });
  }

  function collide() {
    for (const pair of enemyPairs) pair.hit = null;
    for (const robot of robots) {
      const { body } = robot;
      robot.before = { velocity: body.linvel(), spin: body.angvel(), center: body.worldCom(), mass: body.mass() };
      robot.wallHit = null;
    }
    world.step(events);
    events.drainCollisionEvents((first, second, started) => {
      if (!started) return;
      const left = owners.get(first), right = owners.get(second);
      if (left && right && left.robot.team !== right.robot.team) registerCrash(left, right);
      else if (left && walls.has(second)) registerWallHit(left, second);
      else if (right && walls.has(first)) registerWallHit(right, first);
    });
    // Remove broken colliders only after all manifold queries are complete.
    for (const robot of robots) {
      if (!robot.wallHit || !alive(robot)) continue;
      const { state, speed, point } = robot.wallHit;
      const attacker = robots[robot.launchedBy.index];
      robot.launchedBy = null;
      const dealt = damage(robot, state, Math.min(16, 2.4 * (speed - 2)), 'impact',
        { ...point, heavy: true, wall: true, color: '#ffc16e' });
      attacker.points += dealt;
      if (dealt) attacker.wallUntil = session.elapsed + 1.05;
    }
    for (const pair of enemyPairs) {
      if (!pair.hit || !alive(pair.a) || !alive(pair.b) || pair.hit.entries.some(e => !e.state.hp)) continue;
      pair.ready = session.elapsed + .32;
      scoreCrash(pair.hit);
    }
    for (const spinner of spinners) {
      const touched = new Map();
      for (const collider of spinner.colliders) world.contactPairsWith(collider, other => {
        const entry = owners.get(other.handle);
        if (entry && alive(entry.robot) && entry.state.hp > 0 && !touched.has(entry.robot)) touched.set(entry.robot, entry.state);
      });
      for (const [robot, state] of touched) {
        if ((robot.spinnerUntil ?? 0) > session.elapsed) continue;
        damage(robot, state, 7, 'impact');
        robot.spinnerUntil = session.elapsed + .85;
      }
    }
  }

  function updateMobility(robot) {
    if (!alive(robot)) return;
    const motor=robot.motor ?? {};
    const forward=motor.forward||0, strafe=motor.strafe||0, turn=motor.turn||0;
    const q=robot.body.rotation(), up=rotate({x:0,y:1,z:0},q);
    const velocity=robot.body.linvel(), angular=robot.body.angvel();
    const hasDrive=robot.modules.some(m=>m.hp>0 && PARTS[m.part.type].drive);
    const incapacitated=!hasDrive || up.y<.45;
    const attempting=Math.max(Math.abs(forward),Math.abs(strafe),Math.abs(turn))>.35;
    const nose=rotate({x:0,y:0,z:1},q), right=rotate({x:1,y:0,z:0},q);
    const longitudinal=velocity.x*nose.x+velocity.z*nose.z;
    const lateral=velocity.x*right.x+velocity.z*right.z;
    // Rotation under a steering command is valid movement; passive sliding isn't enough
    // for a tipped or completely disabled robot.
    const controlled=hasDrive&&up.y>=.45&&(
      (Math.abs(forward)>.35&&longitudinal*Math.sign(forward)>.35)||
      (Math.abs(strafe)>.35&&lateral*Math.sign(strafe)>.35)||
      (Math.abs(turn)>.35&&Math.abs(angular.y)>.25));
    robot.immobileTime=mobilityCountdown(robot.immobileTime,DT,{incapacitated,attempting,controlled});
    if(robot.immobileTime>=KO_SECONDS-1e-8){
      robot.immobileTime=KO_SECONDS;
      robot.koReason='Bewegungsunfähigkeit';
      robot.outAt=session.elapsed;
      robot.motor={forward:0,turn:0,strafe:0};
      robot.moves.length=0;
      robot.boostTime=robot.stabilityTime=0;
    }
  }

  function step(...inputs) {
    if (session.result) return;
    session.elapsed += DT;
    const commands = [];
    for (const robot of robots) {
      if (!alive(robot)) continue;
      let command = inputs[robot.index];
      const current = selectedAction(robot);
      if (current) robot.actionIndex = robot.modules.indexOf(command?.cycle ? selectedAction(robot, true) : current);
      if (!command) {
        const target = closestEnemy(robot, robot.body.translation());
        if (target) command = ai(robot, target);
        if (command?.pulse) robot.nextAction=session.elapsed+clamp(.65-aiSettings.skill*.35,.14-.06*(aiSettings.elite??0),.38);
      }
      if (!command) continue;
      const primary = command.pulse && selectedAction(robot)?.part.type;
      for (const type of robot.types) {
        if (primary === type || command['use_' + type] === true) commands.push([robot, type]);
      }
      runDrive(robot, command);
    }
    for (const [robot, type] of commands) activateGroup(robot, type);
    for (const robot of robots) {
      if (robot.moves.length) robot.moves = robot.moves.filter(move => contactMove(robot, move) !== false);
    }
    updateVenue();
    collide();
    const removedBodies=new Set();
    for (let i = fragments.length - 1; i >= 0; i--) {
      if (session.elapsed < fragments[i].expires) continue;
      const body=fragments[i].rigidBody??fragments[i].body;
      if(!removedBodies.has(body)){world.removeRigidBody(body);removedBodies.add(body)}
      fragments.splice(i, 1);
    }
    if (!opponent) return;
    for (const robot of robots) updateMobility(robot);
    if (ffa) return checkFinish(session, session.elapsed >= DURATION - DT / 2);
    const playerDown = !friendly.some(alive);
    const opponentDown = !alive(opponent);
    if (playerDown || opponentDown) {
      const losers=robots.filter(robot=>!alive(robot));
      const mobilityKO=losers.some(robot=>robot.koReason==='Bewegungsunfähigkeit');
      const reason = mobilityKO ? (playerDown&&opponentDown?'Doppel-K. o.':'K. o. durch Bewegungsunfähigkeit') : !coop ? 'Kern deaktiviert' : playerDown && opponentDown ? 'Alle Kerne deaktiviert'
        : playerDown ? 'Beide Teamkerne deaktiviert' : 'Bosskern deaktiviert';
      session.result = { winner: playerDown === opponentDown ? -1 : playerDown ? 1 : 0, reason };
    }
    else if (session.rookieTarget && Math.round(player.points) >= session.rookieTarget) {
      session.result = { winner: 0, reason: 'Punkteziel erreicht' };
    }
    else if (session.elapsed >= DURATION - DT / 2) {
      const delta = Math.round(player.points) - Math.round(opponent.points);
      session.result = coop ? { winner: 1, reason: 'Zeit abgelaufen. Titan ist noch aktiv.' } :
        { winner: delta === 0 ? -1 : delta > 0 ? 0 : 1, reason: 'Zeit abgelaufen' };
    }
  }

  function dispose() {
    events.free();
    world.free();
  }

  return session;
}
