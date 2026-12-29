import * as T from './vendor/three.module.min.js';
import { stadium } from './stadium.js';
import { gridStep } from './controls.js';
import { chaseCamera } from './camera.js';
import { dentGeometry, impactResponse } from './damage-visuals.js';
import { renderDensity } from './graphics.js';
import { bodyStyle, createBodywork, wheelTravel } from './bodywork.js';
import { CELL, DECK, GRID, PARTS, cellKey, connected, inside } from './workshop.js';
import { LIMIT, damageStage, moduleTransform, rotate } from './arena.js';
import { FFA_COLORS, FFA_LIMIT, watchedRobot } from './ffa.js';
import { ALL_ARENAS as VENUES, PRACTICE_BLOCKS, zoneAt, hazardLive, railPosition, spinnerAngle } from './venues.js';

const grounded = .54;
const steel = 0x637481;
const dark = 0x26343e;
const rubber = 0x172027;
const trim = 0xabc0ca;
const signal = 0xe9a75a;

export function createView(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x191f29);
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.24;
  const scene = new T.Scene();
  scene.background = new T.Color(0x18202a);
  scene.fog = new T.FogExp2(0x18202a, .026);
  // A small panoramic studio light rig gives brushed surfaces moving highlights.
  const lights = document.createElement('canvas');
  lights.width = 512;
  lights.height = 256;
  const lighting = lights.getContext('2d');
  const ambient = lighting.createLinearGradient(0, 0, 0, 256);
  for (const [stop, tint] of [[0,'#55677c'],[.46,'#192535'],[.5,'#728396'],[.57,'#202834'],[1,'#0e1114']]) {
    ambient.addColorStop(stop, tint);
  }
  lighting.fillStyle = ambient;
  lighting.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 6; i++) {
    lighting.fillStyle = i % 2 ? '#f5faff' : '#cbe5ff';
    lighting.fillRect(12 + i * 85, 42, 48, 14);
    lighting.fillRect(18 + i * 85, 76, 8, 41);
  }
  const reflections = new T.CanvasTexture(lights);
  reflections.mapping = T.EquirectangularReflectionMapping;
  reflections.colorSpace = T.SRGBColorSpace;
  scene.environment = reflections;
  scene.environmentIntensity = .76;
  const camera = new T.PerspectiveCamera(42, 1, .08, 92);
  const target = new T.Vector3();
  const ray = new T.Raycaster();
  const plane = new T.Plane(new T.Vector3(0, 1, 0), 0);
  const pointer = new T.Vector2();
  const intersection = new T.Vector3();
  const materials = new Map();
  const shapes = new Map();
  const wearTile = document.createElement('canvas');
  wearTile.width = wearTile.height = 256;
  const wear = wearTile.getContext('2d');
  wear.fillStyle = '#fafafa';
  wear.fillRect(0, 0, 256, 256);
  for (let i = 1; i < 1600; i++) {
    wear.fillStyle = i % 4 ? '#25212016' : '#17131028';
    wear.fillRect(i * 83 % 256, i * i * 19 % 253, 1 + i % 9, 1);
  }
  for (let i = 1; i < 43; i++) {
    const x = i * 53 % 256, y = i * 97 % 256;
    wear.strokeStyle = '#181e2945';
    wear.beginPath();
    wear.moveTo(x, y);
    wear.lineTo(x + i % 23, y + Math.sin(i) * 32);
    wear.stroke();
  }
  // One linear roughness sheet breaks up the reflected lights on bare metal.
  const grain = new Uint8Array(256 * 256 * 4);
  let seed = 198;
  const noise = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) >>> 24) / 255;
  for (let y = 0; y < 256; y++) {
    const row = 116 + 87 * noise();
    for (let x = 0; x < 256; x++) {
      const i = (256 * y + x) * 4;
      grain[i + 1] = row + 50 * noise();
      grain[i + 3] = 255;
    }
  }
  const brushed = new T.DataTexture(grain, 256, 256);
  brushed.wrapS = brushed.wrapT = T.RepeatWrapping;
  brushed.magFilter = T.LinearFilter;
  brushed.minFilter = T.LinearMipmapLinearFilter;
  brushed.generateMipmaps = true;
  brushed.needsUpdate = true;

  const scuffs = new T.CanvasTexture(wearTile);
  scuffs.colorSpace = T.SRGBColorSpace;
  scuffs.wrapS = scuffs.wrapT = T.RepeatWrapping;
  // Shared surface maps follow each moving mesh, including curved parts.
  const damageMaps = new Map();
  function damageMap(stage) {
    if (damageMaps.has(stage)) return damageMaps.get(stage);
    const sheet = document.createElement('canvas');
    sheet.width = sheet.height = 256;
    const ctx = sheet.getContext('2d');
    ctx.drawImage(wearTile, 0, 0);
    const severity = { scratched: 1, worn: 2, critical: 3, off: 4 }[stage];
    for (let i = 0; i < severity; i++) {
      ctx.save();
      ctx.translate(89 + (i * 91) % 126, 112 + Math.sin(i * 7) * 67);
      ctx.rotate(-.8 + i * 1.37);
      if (i > 0) {
        const soot = ctx.createRadialGradient(0, 0, 6, 0, 0, 113);
        soot.addColorStop(0, '#140f0bfa');
        soot.addColorStop(.51, '#312421cc');
        soot.addColorStop(1, '#251e1a00');
        ctx.fillStyle = soot;
        ctx.fillRect(-114, -114, 228, 228);
      }
      for (let n = -1; n <= 1; n++) {
        const y = n * 24;
        const cut = new Path2D();
        cut.moveTo(-92 + n * 18, y);
        cut.lineTo(-14, y - 10);
        cut.lineTo(3, y - 3);
        cut.lineTo(98 - n * 14, y - 16);
        cut.lineTo(1, y + 6);
        cut.lineTo(-19, y - 3);
        cut.closePath();
        ctx.fillStyle = '#ffffff';
        ctx.fill(cut);
        ctx.translate(0, -4);
        ctx.fillStyle = '#151518';
        ctx.fill(cut);
        ctx.translate(0, 4);
      }
      ctx.restore();
    }
    const map = new T.CanvasTexture(sheet);
    map.colorSpace = T.SRGBColorSpace;
    map.wrapS = map.wrapT = T.RepeatWrapping;
    damageMaps.set(stage, map);
    return map;
  }

  // Shared relief and exposed metal. The outline stays in the same place
  // between hits and grows as more of the paint flakes away.
  function exposedMetal(stage) {
    const key = 'metal:' + stage;
    if (damageMaps.has(key)) return damageMaps.get(key);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, 256, 256);
    const amount = { scratched: .32, worn: .68, critical: 1, off: 1.15 }[stage];
    for (const [x, y, angle, scale] of [[61, 110, -.6, 1], [184, 145, .54, .77], [126, 54, -.28, .55]]) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale * amount, scale * amount);
      const chip = new Path2D();
      for (let i = 0; i < 44; i++) {
        const a = i * Math.PI / 22;
        const r = 1 + .21 * Math.sin(17 * a) + .16 * Math.cos(9 * a);
        chip.lineTo(39 * r * Math.cos(a), 21 * r * Math.sin(a));
      }
      chip.closePath();
      const edge = ctx.createLinearGradient(0, -21, 0, 21);
      edge.addColorStop(0, '#fff');
      edge.addColorStop(.38, '#47576a');
      edge.addColorStop(.7, '#182231');
      edge.addColorStop(1, '#c2d4df');
      ctx.fillStyle = edge;
      ctx.fill(chip);
      ctx.scale(.77, .69);
      ctx.fillStyle = '#07090c';
      ctx.fill(chip);
      ctx.fillStyle = '#c9d4db';
      for (let i = 0; i < 14; i++) {
        ctx.fillRect(Math.sin(i * 3.8) * 55, Math.cos(i * 3.8) * 38, 1 + i % 7, 1 + i % 3);
      }
      ctx.restore();
    }
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.wrapS = map.wrapT = T.RepeatWrapping;
    damageMaps.set(key, map);
    return map;
  }

  function distress(design, stage, part) {
    const severity = { scratched: .08, worn: .24, critical: .48, off: .63 }[stage];
    if (!severity) return;
    const mount = impactResponse(part, 0);
    const side = mount.side < -.01 ? -1 : 1;
    const front = mount.front < -.01 ? -1 : 1;
    design.traverse(obj => {
      const base = obj.material;
      if (!base?.isMeshStandardMaterial) return;
      const source = obj.geometry;
      let deform = false;
      if (damageDetail === 'detailed' && !base.emissiveIntensity) {
        if (!source.boundingSphere) source.computeBoundingSphere();
        deform = source.boundingSphere.radius * Math.max(obj.scale.x, obj.scale.y, obj.scale.z) >= .24;
      }
      const key = base.id + '/' + stage + '/' + damageDetail + '/' + deform;
      if (!materials.has(key)) {
        const surface = base.clone();
        if (damageDetail === 'classic') {
          surface.map = null;
          surface.color.multiplyScalar(1 - severity * .85);
        } else {
          surface.map = damageMap(stage);
          if (deform) {
            surface.bumpMap = exposedMetal(stage);
            surface.bumpScale = .035 + severity * .06;
            surface.emissiveMap = surface.bumpMap;
            surface.emissive.set(0xd0e0ea);
            surface.emissiveIntensity = .62;
          }
        }
        surface.color.lerp(new T.Color(0x302929), severity);
        surface.roughness = Math.min(1, surface.roughness + severity);
        if (stage === 'off') surface.emissiveIntensity = 0;
        else if (stage === 'critical' && base.emissiveIntensity) surface.emissive.set(0xff3510);
        materials.set(key, surface);
      }
      obj.material = materials.get(key);
      if (deform) {
        obj.geometry = geometry('dent:' + source.id + ':' + stage + ':' + side + ':' + front,
          () => dentGeometry(source, stage, side, front));
      }
    });
  }
  const movement = new Map();
  const fragmentViews = new Map();
  const effects = [];
  const shadowTile = document.createElement('canvas');
  shadowTile.width = shadowTile.height = 64;
  const brush = shadowTile.getContext('2d');
  const gradient = brush.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, '#03060ae0');
  gradient.addColorStop(.5, '#060912aa');
  gradient.addColorStop(1, '#06091200');
  brush.fillStyle = gradient;
  brush.fillRect(0, 0, 64, 64);
  const shadowInk = new T.MeshBasicMaterial({ map: new T.CanvasTexture(shadowTile), transparent: true, depthWrite: false });
  function footprint(parent, parts, y) {
    const shadow = new T.Group();
    parent.add(shadow);
    for (const part of parts) {
      if (part.level) continue;
      const spot = new T.Mesh(geometry('shadow', () => new T.PlaneGeometry(1.95, 1.95)), shadowInk);
      spot.rotation.x = -Math.PI / 2;
      place(spot, part, y);
      shadow.add(spot);
    }
    return shadow;
  }
  const floorPaint = material(0x394550, 'rough').clone();
  const floorTile = document.createElement('canvas');
  floorTile.width = floorTile.height = 256;
  const tile = floorTile.getContext('2d');
  tile.fillStyle = '#e9e9e9';
  tile.fillRect(0, 0, 256, 256);
  for (let i = 1; i < 250; i++) {
    tile.fillStyle = i % 4 ? '#bcbcbc45' : '#ffffff67';
    tile.fillRect((i * 73) % 256, (i * 119) % 256, 1 + i % 5, 1);
  }
  floorPaint.map = new T.CanvasTexture(floorTile);
  tile.globalAlpha = .68;
  tile.drawImage(wearTile, 0, 0);
  floorPaint.map.colorSpace = T.SRGBColorSpace;
  floorPaint.map.wrapS = floorPaint.map.wrapT = T.RepeatWrapping;
  floorPaint.map.repeat.set(12, 12);
  let state = 'garage';
  let currentScene;
  let machine;
  let anchors;
  let ghost;
  let layer = 0;
  let angle = .76;
  let showcaseTime = 0;
  let showcaseKey;
  let slide = 0;
  let showcaseDistance = 5.45;
  let savedView = null, poseTarget = null, spinning = false;
  let elevation = .54;
  let zoom = 1;
  let graphics;
  let damageDetail;
  let previewClock = 0, previewElapsed = 0;
  let width = 0;
  let height = 0;

  const fill = new T.HemisphereLight(0xcfe8ff, 0x77726c, 2.45);
  scene.add(fill);
  const key = new T.DirectionalLight(0xffdfbd, 2.7);
  key.position.set(6, 12, 4);
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = key.shadow.camera.bottom = -19;
  key.shadow.camera.right = key.shadow.camera.top = 19;
  key.shadow.camera.far = 55;
  key.shadow.bias = -.0004;
  key.shadow.normalBias = .02;
  scene.add(key);
  const rim = new T.DirectionalLight(0x83bdff, 2.15);
  rim.position.set(-5, 5, -8);
  scene.add(rim);

  function material(color, finish = 'metal') {
    const id = `${color}:${finish}`;
    if (!materials.has(id)) {
      const m = finish === 'ghost'
        ? new T.MeshBasicMaterial({ color, transparent: true, opacity: .31, depthWrite: false })
        : new T.MeshStandardMaterial({ color, metalness: finish === 'metal' ? .57 : .09, roughness: finish === 'metal' ? .31 : .82,
          emissive: finish === 'glow' ? color : 0x000000, emissiveIntensity: finish === 'glow' ? .85 : 0 });
      if (finish === 'metal') {
        m.map = scuffs;
        if (color === steel || color === trim) {
          m.metalness = color === steel ? .78 : .84;
          m.roughness = color === steel ? .48 : .32;
          m.roughnessMap = graphics.reflections ? brushed : null;
          m.userData.brushed = true;
        } else if (typeof color === 'string') {
          m.metalness = .41;
          m.roughness = .235;
        } else if (color === rubber || color === dark) {
          m.metalness = .18;
          m.roughness = .62;
        }
      }
      materials.set(id, m);
    }
    return materials.get(id);
  }

  // Paint is projected in mesh space, so moving parts carry their design with them.
  // Apply it before the scuff/damage map, preserving wear and lighting on both colors.
  const masks = {
    rally: '1.0 - smoothstep(.048 - aa, .048 + aa, abs(abs(p.x) - .105))',
    slash: '1.0 - smoothstep(.062 - aa, .062 + aa, abs(mod(p.x + p.y * .64 + .18, .36) - .18))',
    check: 'smoothstep(-aa * 18., aa * 18., sin(p.x * 17.) * sin(p.y * 17.))',
    arrow: '1.0 - smoothstep(.06 - aa, .06 + aa, abs(mod(p.y + abs(p.x) * .75 + .18, .36) - .18))',
    split: 'smoothstep(-aa, aa, p.x + p.y * .32)',
  };
  function patterned(base, pattern, accent, stage) {
    const key = [base.id, pattern, accent].join(':');
    if (!materials.has(key)) {
      const surface = base.clone();
      const tone = new T.Color(accent).lerp(new T.Color(0x302929),
        { scratched: .08, worn: .24, critical: .48, off: .63 }[stage] ?? 0);
      surface.customProgramCacheKey = () => 'paint-' + pattern;
      surface.onBeforeCompile = shader => {
        shader.uniforms.forgeAccent = { value: tone };
        shader.vertexShader = 'varying vec2 forgeUV;\n' + shader.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\n forgeUV = vec2(position.x, position.z + .65 * position.y);');
        shader.fragmentShader = 'varying vec2 forgeUV; uniform vec3 forgeAccent;\n' + shader.fragmentShader.replace('#include <map_fragment>', `
          {
            vec2 p = forgeUV;
            float aa = clamp(max(fwidth(p.x), fwidth(p.y)) * .55, .002, .045);
            diffuseColor.rgb = mix(diffuseColor.rgb, forgeAccent, ${masks[pattern]});
          }
          #include <map_fragment>`);
      };
      materials.set(key, surface);
    }
    return materials.get(key);
  }

  function geometry(id, build) {
    if (!shapes.has(id)) shapes.set(id, build());
    return shapes.get(id);
  }

  function mesh(parent, shape, color, x, y, z, finish) {
    const obj = new T.Mesh(shape, material(color, finish));
    obj.position.set(x, y, z);
    obj.castShadow = finish !== 'ghost';
    obj.receiveShadow = finish !== 'ghost';
    parent.add(obj);
    return obj;
  }

  function box(parent, w, h, d, x, y, z, color, finish) {
    return mesh(parent, geometry(`b:${w}:${h}:${d}`, () => new T.BoxGeometry(w, h, d)), color, x, y, z, finish);
  }

  function cylinder(parent, radius, depth, x, y, z, color, finish, segments = 16) {
    return mesh(parent, geometry(`c:${radius}:${depth}:${segments}`, () => new T.CylinderGeometry(radius, radius, depth, segments)),
      color, x, y, z, finish);
  }

  function chamfer(parent, w, h, d, x, y, z, color) {
    const shape = geometry(`ch:${w}:${h}:${d}`, () => {
      const path = new T.Shape();
      const a = w / 2 - .045;
      const b = d / 2 - .045;
      const c = .095;
      path.moveTo(-a + c, -b);
      [[a-c,-b],[a,-b+c],[a,b-c],[a-c,b],[-a+c,b],[-a,b-c],[-a,-b+c]].forEach(([px, pz]) => path.lineTo(px, pz));
      path.closePath();
      const g = new T.ExtrudeGeometry(path, { depth: h - .09, bevelEnabled: true, bevelSize: .045, bevelThickness: .045, bevelSegments: 1, steps: 1 });
      g.translate(0, 0, -(h - .09) / 2);
      return g.rotateX(-Math.PI / 2);
    });
    return mesh(parent, shape, color, x, y, z, 'metal');
  }

  function arrow(parent, y, color) {
    box(parent, .042, .009, .18, 0, y, .10, color, 'glow');
    for (const sign of [-1, 1]) box(parent, .04, .009, .10, sign * .034, y, .16, color, 'glow').rotation.y = -sign * Math.PI / 4;
  }

  function fairing(parent, width, offset, paint, style) {
    const shape = geometry('shell:' + width, () => {
      const curve = new T.Shape();
      curve.moveTo(-.45, -.42);
      curve.lineTo(.48, -.42);
      curve.lineTo(.48, -.35);
      curve.lineTo(-.28, .18);
      curve.lineTo(-.45, .18);
      curve.closePath();
      const g = new T.ExtrudeGeometry(curve, { depth: width - .036, bevelEnabled: true, bevelSize: .018, bevelThickness: .018, bevelSegments: 1 });
      return g.translate(0, 0, -(width - .036) / 2).rotateY(-Math.PI / 2);
    });
    mesh(parent, shape, paint, offset, 0, 0, 'metal');
    box(parent, width, .095, .09, offset, -.395, .457, steel);
    const slope = new T.Group();
    slope.position.set(offset, -.064, .10);
    slope.rotation.x = .609;
    parent.add(slope);
    for (const sign of [-1, 1]) {
      box(slope, .055, .024, .86, sign * width * .43, .001, 0, dark);
      for (const z of [-.35, .35]) cylinder(slope, .028, .021, sign * width * .43, .02, z, trim, 'metal', 6);
    }
    if (style) return bodywork.nose(slope, style, paint);
    for (let i = 0; i < 3; i++) {
      box(slope, width * .42, .022, .072, 0, .009, -.22 + i * .145, i === 2 ? trim : rubber).rotation.y = -.26;
    }
  }

  function actionModel(type, base, paint, animation) {
    const joint = (x, y, z, phase = 1) => {
      const obj = new T.Group();
      obj.position.set(x, y, z);
      base.add(obj);
      animation.push({ obj, kind: type, phase });
      return obj;
    };
    const disc = (parent, radius, depth, x, y, z, color) =>
      cylinder(parent, radius, depth, x, y, z, color, 'metal', 24);
    if (type === 'claw') {
      chamfer(base, .94, .36, .44, 0, -.13, -.28, dark);
      chamfer(base, .85, .13, .32, 0, .079, -.28, paint);
      for (const dir of [-1, 1]) {
        const arm = joint(dir * .31, -.11, -.23, dir);
        disc(arm, .158, .45, 0, 0, 0, steel);
        cylinder(arm, .086, .052, 0, .238, 0, rubber, 'metal', 6);
        box(arm, .22, .29, .57, 0, 0, .295, paint);
        box(arm, .084, .31, .45, 0, 0, .28, dark);
        disc(arm, .136, .33, 0, 0, .55, paint);
        disc(arm, .068, .36, 0, 0, .55, rubber);
        box(arm, .18, .28, .4, -dir * .104, 0, .68, paint).rotation.y = -dir * .66;
        box(arm, .12, .32, .19, -dir * .232, 0, .82, steel).rotation.y = -dir * .66;
        arm.rotation.y = dir * .25;
      }
    } else if (type === 'punch') {
      const band = (parent, r, length, z, color) => {
        disc(parent, r, length, 0, -.059, z, color).rotation.x = Math.PI / 2;
      };
      band(base, .335, .4, -.29, dark);
      for (let i = 0; i < 3; i++) band(base, .35, .038, -.41 + i * .12, i === 1 ? paint : steel);
      const stem = joint(0, 0, -.11, 0);
      disc(stem, .167, 1, 0, -.059, .5, trim).rotation.x = Math.PI / 2;
      stem.scale.z = .18;
      const glove = joint(0, 0, 0);
      band(glove, .285, .14, .06, trim);
      band(glove, .28, .057, .055, dark);
      const shape = geometry('mitt', () => new T.SphereGeometry(1, 20, 14));
      mesh(glove, shape, paint, 0, -.01, .307, 'rough').scale.set(.386, .29, .267);
      mesh(glove, shape, paint, .279, -.157, .241, 'rough').scale.set(.152, .147, .18);
      for (const x of [-.16, 0, .16]) box(glove, .055, .029, .21, x, .276 - x*x, .3, trim).rotation.z = -x * 2;
    } else if (type === 'pendulum') {
      chamfer(base, .89, .23, .79, 0, -.297, -.02, dark);
      const swing = joint(0, .095, -.23);
      for (const dir of [-1,1]) {
        chamfer(base, .185, .54, .44, dir * .34, -.048, -.23, steel);
        cylinder(base, .139, .094, dir * .433, .095, -.23, paint, 'metal', 8).rotation.z = Math.PI / 2;
        box(swing, .104, .16, 1.01, dir * .146, 0, .51, paint);
        box(swing, .112, .085, .63, dir * .146, 0, .45, steel);
      }
      disc(swing, .121, .84, 0, 0, 0, dark).rotation.z = Math.PI / 2;
      disc(swing, .296, .53, 0, 0, .986, paint);
      for (const dir of [-1,1]) {
        cylinder(swing, .319, .104, 0, dir * .283, .986, dark, 'metal', 10);
        disc(swing, .22, .035, 0, dir * .343, .986, trim);
      }
      for (const y of [-.134, .134]) disc(swing, .309, .044, 0, y, .986, rubber);
      swing.rotation.x = -1.02;
    } else {
      chamfer(base, .95, .19, .79, 0, -.329, -.04, steel);
      for (const dir of [-1,1]) {
        const wheel = joint(dir * .244, -.089, .113, dir);
        disc(wheel, .211, .34, 0, 0, 0, dark);
        for (const y of [-.117, .13]) disc(wheel, .233, .068, 0, y, 0, paint);
        for (let i = 0; i < 3; i++) {
          const a = i * 2 * Math.PI / 3;
          box(wheel, .083, .349, .195, .116 * Math.sin(a), .016, .116 * Math.cos(a), i ? trim : paint).rotation.y = a + dir * .37;
        }
        cylinder(wheel, .077, .425, 0, 0, 0, rubber, 'metal', 6);
      }
    }
  }

  function competitionPart(type, design, paint, animation, style) {
    if (type === 'wedge' || type === 'buffer') {
      fairing(design, .93, 0, paint, style);
      return;
    }
    if (type === 'core') {
      chamfer(design, .98, .5, .99, 0, -.044, 0, rubber);
      chamfer(design, .98, .14, .94, 0, .217, 0, paint);
      chamfer(design, .69, .112, .78, 0, .25, 0, dark);
      box(design,.81,.19,.04,0,.055,-.496,dark);
      for(const side of [-1,1]){
        const lamp=box(design,.29,.066,.028,side*.208,.07,-.522,0x55ffee,'glow');
        animation.push({obj:lamp,kind:'tailLight',phase:side});
        box(design,.18,.026,.032,side*.244,-.006,-.519,trim);
      }
      for (const side of [-1, 1]) {
        box(design, .35, .025, .078, side * .14, .318, .14, trim).rotation.y = side * .55;
        box(design, .225, .03, .065, side * .094, .316, .015, paint).rotation.y = side * .55;
        for (const end of [-1, 1]) cylinder(design, .036, .025, side * .398, .29, end * .32, steel, 'metal', 6);
        box(design, .18, .054, .05, side * .29, .103, .49, 0x92f7ff, 'glow');
      }
      for (let i = -2; i <= 2; i++) box(design, .048, .012, .145, i * .093, .313, -.2, rubber);
      return;
    }
    const rotor = new T.Group();
    design.add(rotor);
    animation.push({ obj: rotor, kind: type });
    if (type === 'vault') {
      chamfer(design, .87, .15, .81, 0, -.32, 0, dark);
      rotor.position.set(0, .01, -.4);
      for (const side of [-1, 1]) {
        box(rotor, .31, .12, .95, side * .252, -.193, .44, paint).rotation.x = .39;
        box(rotor, .3, .058, .2, side * .252, -.385, .91, trim).rotation.x = .22;
        box(rotor, .072, .029, .78, side * .252, -.125, .44, dark).rotation.x = .39;
      }
      cylinder(rotor, .106, .9, 0, 0, 0, steel, 'metal').rotation.z = Math.PI / 2;
    } else if (type === 'drum') {
      rotor.position.set(0, -.116, .025);
      cylinder(rotor, .345, .716, 0, 0, 0, dark, 'metal', 24).rotation.z = Math.PI / 2;
      for (const x of [-.305, -.19, .19, .305]) {
        cylinder(rotor, .367, .071, x, 0, 0, x < 0 ? trim : paint, 'metal', 24).rotation.z = Math.PI / 2;
      }
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3;
        box(rotor, .69, .066, .098, 0, Math.cos(a) * .348, Math.sin(a) * .348, i % 2 ? steel : paint).rotation.x = a;
      }
      for (const sign of [-1,1]) {
        chamfer(design, .13, .45, .68, sign * .419, -.125, -.10, steel);
        cylinder(design, .119, .04, sign * .48, -.116, .025, rubber, 'metal', 8).rotation.z = Math.PI / 2;
      }
    } else {
      chamfer(design, .79, .19, .75, 0, -.31, -.09, dark);
      rotor.position.set(0, -.063, .095);
      cylinder(rotor, .464, .158, 0, 0, 0, steel, 'metal', 32);
      cylinder(rotor, .416, .17, 0, 0, 0, rubber, 'metal', 32);
      for (let i = 0; i < 3; i++) {
        const angle = i * Math.PI * 2 / 3;
        box(rotor, .197, .2, .415, Math.sin(angle) * .267, 0, Math.cos(angle) * .267, paint).rotation.y = angle + .26;
      }
      cylinder(rotor, .16, .22, 0, 0, 0, steel, 'metal', 8);
      cylinder(rotor, .083, .23, 0, 0, 0, trim, 'metal', 6);
    }
  }

  function numberPlate(group, slot) {
    const id = 'start-' + slot;
    if (!materials.has(id)) {
      const sheet = document.createElement('canvas');
      sheet.width = 160;
      sheet.height = 112;
      const ink = sheet.getContext('2d');
      ink.fillStyle = '#121820';
      ink.fillRect(0, 0, 160, 112);
      ink.fillStyle = '#faffff';
      ink.font = 'italic 900 103px Arial';
      ink.textAlign = 'center';
      ink.fillText(String(slot + 1).padStart(2, '0'), 77, 93);
      const map = new T.CanvasTexture(sheet);
      map.colorSpace = T.SRGBColorSpace;
      materials.set(id, new T.MeshBasicMaterial({ map }));
    }
    const plate = new T.Mesh(geometry('plate', () => new T.PlaneGeometry(.61, .44)), materials.get(id));
    plate.position.set(0, .34, 0);
    plate.rotation.x = -Math.PI / 2;
    plate.rotateZ(Math.PI);
    group.add(plate);
  }

  const bodywork = createBodywork({ mesh, box, cylinder, chamfer, geometry, dark, rubber, steel, trim });

  function partModel(part, status, editor = false, slot = null, style = null) {
    const group = new T.Group();
    group.rotation.y = part.turn * Math.PI / 2;
    group.userData.cell = part;
    const design = new T.Group();
    group.add(design);
    const paint = status === 'loose' ? 0x9b3633 : part.paint;
    const custom = !!style;
    const covered = custom && !part.level && style.covered.has(part.x + ':' + part.z);
    const indicator = status === 'critical' ? 0xff3d13 : status === 'loose' ? 0xff6d65 : 0xffb76b;
    const { shape: [w, h, d], y } = PARTS[part.type];
    const animation = [];
    if (part.level && (part.type === 'fin' || part.type === 'quickboost')) {
      // Bridge the upper deck to the sloping chassis beneath it.
      chamfer(design, .52, .45, .48, 0, -.393, -.06, rubber);
      for (const dir of [-1, 1]) {
        box(design, .082, .434, .38, dir * .246, -.387, -.06, steel).rotation.x = .18;
        box(design, .092, .058, .31, dir * .25, -.31, -.04, paint);
      }
    }

    switch (part.type) {
      case 'spikepad': {
        chamfer(design,.92,.35,.64,0,y,-.12,rubber);
        chamfer(design,.86,.14,.53,0,y+.15,-.13,paint);
        box(design,.93,.36,.13,0,y,.165,steel,'metal');
        for(const side of [-1,1]){
          box(design,.26,.026,.067,side*.098,y+.23,-.11,0xffcf39,'glow').rotation.y=side*.53;
          box(design,.055,.32,.48,side*.43,y,-.11,paint,'metal');
        }
        for(let i=-2;i<=2;i++){
          const length=.28-Math.abs(i)*.035;
          cylinder(design,.108,.075,i*.18,y,.244,0x353c50,'metal',6).rotation.x=Math.PI/2;
          const tip=mesh(design,geometry('pad-facet',()=>new T.ConeGeometry(.103,1,5)),0xe1ecfc,i*.18,y,.27+length/2,'metal');
          tip.scale.y=length;
          tip.rotation.x=Math.PI/2;
        }
        break;
      }
      case 'flame': {
        chamfer(design,.87,.31,.68,0,y-.045,-.09,rubber);
        chamfer(design,.59,.22,.52,0,y+.085,-.18,paint);
        for(const side of [-1,1]){
          box(design,.14,.28,.59,side*.347,y+.035,-.08,steel,'metal');
          box(design,.068,.018,.4,side*.347,y+.18,-.075,0xff6424,'glow');
        }
        for(let i=0;i<3;i++) box(design,.34-i*.054,.02,.05,0,y+.201,-.30+i*.11,0xff9736,'glow');
        for(const [z,radius,depth,color,finish] of [
          [.19,.236,.21,steel,'metal'],[.32,.19,.09,0xff6818,'glow'],
          [.385,.226,.103,0x475469,'metal'],[.442,.17,.02,rubber,'metal'],
          [.455,.116,.018,0xffac37,'glow'],[.468,.067,.012,0xfff1b3,'glow']
        ]) cylinder(design,radius,depth,0,y,z,color,finish,10).rotation.x=Math.PI/2;
        const glow=new T.Group();design.add(glow);glow.position.set(0,y,.47);
        for(let i=-2;i<=2;i++){
          const tongue=mesh(glow,geometry('forge-flare-forward',()=>new T.ConeGeometry(1,1,7).rotateX(Math.PI/2).translate(0,0,.5)),[0xff5424,0xff9c18,0xfff3ad][2-Math.abs(i)],i*.056,0,0,'glow');
          tongue.scale.set(.105,.13,1);
          tongue.castShadow=tongue.receiveShadow=false;
        }
        glow.visible=false;animation.push({obj:glow,kind:'flame',phase:0});
        break;
      }
      case 'claw':
      case 'punch':
      case 'pendulum':
      case 'twins':
        actionModel(part.type, design, paint, animation);
        break;
      case 'core':
        if (custom && style.shell !== 'open') bodywork.hood(design, style, paint, animation, covered, slot !== null);
        else competitionPart(part.type, design, paint, animation, style);
        break;
      case 'wedge':
      case 'spiral':
      case 'drum':
      case 'vault':
      case 'buffer':
        competitionPart(part.type, design, paint, animation, style);
        break;
      case 'twinwheel':
      case 'driftwheel':
      case 'outrigger': {
        const twin = part.type === 'twinwheel';
        const caster = part.type === 'outrigger';
        const radius = caster ? .21 : .34;
        const width = twin || caster ? .31 : .48;
        for (const x of twin ? [-.205, .205] : [0]) {
          const hub = new T.Group();
          design.add(hub);
          hub.position.set(x, caster ? -.31 : y, 0);
          cylinder(hub, radius, width, 0, 0, 0, rubber, 'rough', 24).rotation.z = Math.PI / 2;
          for (const sign of [-1, 1]) {
            const edge = sign * width / 2;
            cylinder(hub, radius * .78, .025, edge, 0, 0, twin ? steel : paint, 'metal').rotation.z = Math.PI / 2;
            cylinder(hub, radius * .53, .032, edge + sign * .013, 0, 0, dark, 'metal').rotation.z = Math.PI / 2;
            for (let i = 0; i < 3; i++) {
              box(hub, .024, .044, radius * 1.15, edge + sign * .035, 0, 0, twin ? paint : trim).rotation.x = i * Math.PI / 3;
            }
          }
          if (twin) for (let i = 0; i < 12; i++) {
            const a = i * Math.PI / 6;
            box(hub, .29, .034, .085, 0, Math.cos(a) * radius, Math.sin(a) * radius, dark).rotation.x = a;
          }
          animation.push({ obj: hub, kind: 'wheel' });
        }
        if (caster) {
          cylinder(design, .29, .125, 0, -.01, 0, paint, 'metal');
          for (const x of [-.22, .22]) box(design, .068, .33, .115, x, -.17, 0, steel);
        } else if (custom) {
          bodywork.fender(design, style, paint, animation, part, covered);
        } else {
          chamfer(design, w, .14, .63, 0, .185, 0, paint);
          for (const x of twin ? [-.21, .21] : [0]) box(design, .1, .02, .54, x, .26, 0, twin ? dark : trim);
        }
        break;
      }
      case 'vector': {
        const hub = new T.Group();
        design.add(hub);
        hub.position.y = y;
        animation.push({ obj: hub, kind: 'wheel' });
        cylinder(hub, .277, .52, 0, 0, 0, dark, 'metal', 24).rotation.z = Math.PI / 2;
        for (let i = 0; i < 10; i++) {
          const angle = i * Math.PI / 5;
          const barrel = cylinder(hub, .062, .557, 0, Math.cos(angle) * .287, Math.sin(angle) * .287,
            i % 2 ? rubber : steel, 'rough', 8);
          barrel.rotation.set(angle, (Math.sign(part.x) || 1) * .48, Math.PI / 2);
        }
        for (const sign of [-1,1]) {
          cylinder(hub, .264, .056, sign * .29, 0, 0, paint, 'metal', 12).rotation.z = Math.PI / 2;
          cylinder(hub, .202, .029, sign * .329, 0, 0, dark, 'metal', 8).rotation.z = Math.PI / 2;
          cylinder(hub, .109, .039, sign * .347, 0, 0, 0x62e8ff, 'glow', 6).rotation.z = Math.PI / 2;
        }
        if (style) bodywork.fender(design, style, paint, animation, part, covered);
        else for (const sign of [-1,1]) box(design, .082, .07, .7, sign * .26, .23, 0, paint);
        break;
      }
      case 'wheel':
      case 'sprintwheel':
      case 'omni': {
        const whole = new T.Group();
        whole.position.y = y;
        design.add(whole);
        const wheel = new T.Group();
        whole.add(wheel);
        const sprint = part.type === 'sprintwheel';
        const halfWidth = sprint ? .264 : .302;
        cylinder(wheel, .348, halfWidth * 1.91, 0, 0, 0, rubber, 'rough', 20).rotation.z = Math.PI / 2;
        for (const sign of [-1, 1]) {
          cylinder(wheel, .267, .036, halfWidth * sign, 0, 0, paint, 'metal').rotation.z = Math.PI / 2;
          cylinder(wheel, .127, .05, (halfWidth + .025) * sign, 0, 0, steel, 'metal', 8).rotation.z = Math.PI / 2;
          if (sprint || part.type === 'wheel') {
            for (let i = 0; i < 5; i++) {
              const a = i * Math.PI * .4;
              cylinder(wheel, .035, .016, (halfWidth + .024) * sign, Math.sin(a) * .19, Math.cos(a) * .19, trim, 'metal', 8).rotation.z = Math.PI / 2;
            }
          }
        }
        for (let i = 0; i < 10; i++) {
          const a = i * Math.PI / 5;
          const lug = box(wheel, sprint ? .43 : part.type === 'omni' ? .56 : .54, .047, .094, 0, Math.cos(a) * .348, Math.sin(a) * .348,
            part.type === 'omni' ? trim : dark, 'rough');
          lug.rotation.set(a, part.type === 'omni' ? Math.PI / 7 : 0, 0);
        }
        if (custom) bodywork.fender(design, style, paint, animation, part, covered);
        else {
          chamfer(design, w, .147, d, 0, .218, 0, paint);
          for (const x of [-.24, .24]) box(design, .044, .025, .73, x, .296, 0, steel);
          for (let j = 0; j < 5; j++) box(design, .32, .034, .059, 0, .298, j * .114 - .23, rubber).rotation.y = .14;
        }
        animation.push({ obj: wheel, kind: 'wheel' });
        break;
      }
      case 'rollers': {
        chamfer(design, w, .24, d, 0, .11, 0, paint);
        for (const sign of [-1, 1]) {
          const row = new T.Group();
          row.position.set(0, y, sign * .21);
          design.add(row);
          cylinder(row, .31, .31, 0, 0, 0, dark, 'rough', 16).rotation.x = Math.PI / 2;
          for (let i = 0; i < 8; i++) {
            const a = i * Math.PI / 4;
            const roller = box(row, .18, .07, .27, Math.cos(a) * .295, Math.sin(a) * .295, 0, i % 2 ? trim : rubber);
            roller.rotation.z = a - Math.PI / 2;
          }
          animation.push({ obj: row, kind: 'roller' });
        }
        break;
      }
      case 'pivottrack':
      case 'track':
      case 'racetrack':
      case 'rocktrack':
      case 'crawler': {
        const pivot = part.type === 'pivottrack';
        const crawler = part.type === 'crawler';
        if (pivot) design.scale.z = .84;
        const heavy = part.type === 'rocktrack';
        const sprint = part.type === 'racetrack';
        chamfer(design, w, .58, pivot ? .96 : d, 0, y, 0, rubber);
        chamfer(design, w * .94, custom ? .15 : .24, .93, 0, custom ? .064 : .11, 0, paint);
        for (const x of [-w * .48, w * .48]) {
          if (pivot) {
            cylinder(design, .219, .054, x, y, 0, paint, 'metal', 12).rotation.z = Math.PI / 2;
            cylinder(design, .118, .068, x, y, 0, signal, 'metal', 6).rotation.z = Math.PI / 2;
          }
          for (const z of pivot ? [-.317,.317] : sprint ? [-.23, .23] : [-.25, 0, .25]) {
            const sprocket = new T.Group();
            sprocket.position.set(x, y, z);
            design.add(sprocket);
            cylinder(sprocket, sprint ? .19 : .14, .045, 0, 0, 0, steel, 'metal', 10).rotation.z = Math.PI / 2;
            box(sprocket, .048, .038, sprint ? .31 : .22, 0, 0, 0, rubber);
            animation.push({ obj: sprocket, kind: 'sprocket', phase: sprint ? .19 : .14 });
            if (heavy || sprint) cylinder(design, .08, .059, x, y, z, heavy ? dark : indicator, 'metal', 6).rotation.z = Math.PI / 2;
          }
        }
        for (let i = 0; i < 9; i++) {
          const rung = box(design, w * 1.06, heavy ? .09 : .038, .064, 0, y - .3, -.42 + i * .105, i % 2 ? dark : steel, 'rough');
          animation.push({ obj: rung, kind: 'track', phase: i });
        }
        if (custom) {
          bodywork.fender(design, style, paint, animation, part, covered);
        } else if (pivot) {
          for (const side of [-1,1]) box(design, .098,.058,.7,side * .186,.248,0,trim).rotation.y = side * .28;
        } else if (heavy) {
          for (const z of [-.31, -.155, 0, .155, .31]) box(design, w, .06, .07, 0, .25, z, steel);
        } else if (sprint) {
          for (const x of [-.14, .14]) box(design, .062, .022, .79, x, .235, 0, trim);
        } else if (crawler) {
          for (const x of [-.38, .38]) for (const z of [-.28, 0, .28]) {
            box(design, .055, .15, .16, x, y + .24, z, signal).rotation.z = x * -.6;
          }
        }
        break;
      }
      case 'strider':
      case 'tripod':
      case 'hexapod':
      case 'walker': {
        chamfer(design, w, .2, d, 0, .1, 0, paint);
        const six = part.type === 'hexapod';
        const feet = six ? [[-.30,-.31],[.30,0],[-.30,.31],[.30,-.31],[-.30,0],[.30,.31]]
          : part.type === 'tripod' ? [[-.26,-.21],[.26,-.21],[0,.25]]
          : part.type === 'strider' ? [[-.25,-.16],[.25,.16]] : [[-.30,-.24],[.30,.24],[-.30,.24],[.30,-.24]];
        if (six || part.type === 'tripod') {
          cylinder(design, .24, .056, 0, .218, 0, dark, 'metal', feet.length);
          cylinder(design, .08, .065, 0, .225, 0, indicator, 'glow', 6);
        }
        feet.forEach(([x, z], i) => {
          const leg = new T.Group();
          leg.position.set(x, .04, z);
          design.add(leg);
          cylinder(leg, .107, .25, 0, -.076, 0, dark, 'metal', 9).rotation.z = Math.PI / 2;
          box(leg, .13, .32, .14, 0, -.24, 0, steel).rotation.x = (i % 2 ? -1 : 1) * .24;
          chamfer(leg, .28, .12, six ? .25 : .30, 0, -.456, .043, rubber);
          const phase = six ? (i >= 3 ? Math.PI : 0) : part.type === 'walker' ? (i >= 2 ? Math.PI : 0) : i * 2 * Math.PI / feet.length;
          animation.push({ obj: leg, kind: 'leg', phase });
        });
        break;
      }
      case 'pulse':
        chamfer(design, w, h * .53, d, 0, y - .1, 0, paint);
        chamfer(design, .69, .18, .69, 0, y + .084, -.021, rubber);
        cylinder(design, .324, .079, 0, y + .167, -.025, steel, 'metal', 8);
        cylinder(design, .263, .047, 0, y + .212, -.025, dark, 'metal', 8);
        cylinder(design, .143, .054, 0, y + .221, -.025, paint, 'metal', 6);
        for (const side of [-1,1]) {
          const arc = geometry('pulse-arc', () => new T.TorusGeometry(.206, .023, 5, 16, Math.PI * .83));
          const strip = mesh(design, arc, indicator, 0, y + .238, -.025, 'glow');
          strip.rotation.x = -Math.PI / 2;
          strip.rotateZ(side * Math.PI / 2 + .26);
          box(design, .081, .129, .483, side * .362, y + .096, -.027, style?.accent ?? trim);
        }
        box(design, .59, .156, .097, 0, y + .083, .352, dark);
        box(design, .47, .049, .016, 0, y + .086, .406, indicator, 'glow');
        break;
      case 'repulsor': {
        chamfer(design, w, .31, d, 0, y - .05, 0, paint);
        for (const sign of [-1, 0, 1]) {
          const horn = new T.Group();
          horn.position.set(sign * .27, y + .17, .18);
          horn.rotation.y = sign * .45;
          design.add(horn);
          box(horn, .23, .20, .31, 0, 0, 0, dark);
          box(horn, .20, .10, .032, 0, 0, .165, indicator, 'glow');
        }
        break;
      }
      case 'light':
        chamfer(design, w, h, d, 0, y, 0, paint);
        box(design, .68, .065, .31, 0, y + h / 2, 0, part.paint, 'glow');
        break;
      case 'stabilizer':
        box(design, .56, .215, .98, 0, -.101, 0, rubber);
        chamfer(design, w, .3, d, 0, y - .08, 0, paint);
        cylinder(design, .275, .17, 0, y + .136, 0, dark, 'metal', 12);
        cylinder(design, .217, .057, 0, y + .236, 0, steel, 'metal', 12);
        cylinder(design, .147, .021, 0, y + .263, 0, rubber, 'rough', 12);
        for (const side of [-1,1]) {
          const brace = box(design, .078, .087, .54, side * .313, y + .107, 0, style?.accent ?? trim);
          brace.rotation.y = side * .114;
          box(design, .32, .066, .042, 0, y + .082, side * .317, dark);
        }
        cylinder(design, .065, .062, 0, y + .259, 0, indicator, 'glow', 8);
        break;
      case 'dampener':
        chamfer(design, w, .24, d, 0, y - .11, 0, paint);
        for (const x of [-.23, .23]) {
          cylinder(design, .093, .39, x, y + .053, 0, steel, 'metal', 10);
          for (const lift of [-.062, .009, .08, .151]) cylinder(design, .155, .029, x, y + lift, 0, signal, 'metal', 12);
        }
        box(design, .68, .11, .33, 0, y + .244, 0, dark);
        break;
      case 'flywheel':
        chamfer(design, w, h * .62, d, 0, y - .025, 0, paint);
        cylinder(design, .31, .13, 0, y + .165, 0, dark, 'metal');
        cylinder(design, .26, .033, 0, y + .244, 0, signal, 'glow', 20);
        cylinder(design, .155, .045, 0, y + .253, 0, steel, 'metal', 8);
        break;
      case 'carbon':
        chamfer(design, w, h, d, 0, y, 0, dark);
        for (let i = -3; i <= 3; i++) {
          box(design, .08, .02, .8, i * .115, y + .099, 0, i % 2 ? rubber : steel, 'rough');
        }
        for (const z of [-.35, .35]) box(design, .83, .035, .063, 0, y + .125, z, paint);
        break;
      case 'honeycomb':
        chamfer(design, w, .29, d, 0, y - .085, 0, paint);
        for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
          const x = i * .258, z = j * .25 + (i ? .045 : -.045);
          cylinder(design, .135, .17, x, y + .145, z, trim, 'metal', 6);
          cylinder(design, .102, .018, x, y + .231, z, dark, 'rough', 6);
        }
        break;
      case 'thermal':
        chamfer(design, w, .25, d, 0, y - .06, 0, paint);
        for (let i = -2; i <= 2; i++) {
          box(design, .77, .12, .13, 0, y + .112, i * .15, i % 2 ? 0x915433 : 0xd6834f).rotation.x = .27;
        }
        for (const x of [-.32, .32]) box(design, .045, .045, .79, x, y + .19, 0, steel);
        break;
      case 'flexjoint':
        for (const sign of [-1, 1]) {
          chamfer(design, w, .105, d, 0, y + sign * .17, 0, paint);
          cylinder(design, .09, .26, sign * .21, y, 0, steel, 'metal');
          for (let i = -2; i <= 2; i++) cylinder(design, .144, .021, sign * .21, y + i * .047, 0, signal, 'metal');
        }
        break;
      case 'cooler':
      case 'gyro': {
        const gyro = part.type === 'gyro';
        chamfer(design, w, h * .55, d, 0, y - h * .22, 0, paint);
        cylinder(design, .36, .12, 0, y + .064, 0, rubber, 'rough', 24);
        const rotor = new T.Group();
        rotor.position.y = y + .145;
        design.add(rotor);
        if (gyro) {
          for (const angle of [-.32, .32]) {
            const hoop = mesh(rotor, geometry('gyro-ring', () => new T.TorusGeometry(.26, .033, 8, 24)), trim, 0, 0, 0, 'metal');
            hoop.rotation.x = Math.PI / 2 + angle;
          }
        } else {
          for (let i = 0; i < 7; i++) {
            const angle = i * 2 * Math.PI / 7;
            box(rotor, .09, .035, .23, .20 * Math.sin(angle), 0, .20 * Math.cos(angle), steel).rotation.set(.23, angle, 0, 'YXZ');
          }
        }
        cylinder(rotor, .10, .088, 0, .02, 0, gyro ? indicator : 0x57d6dc, 'glow', 10);
        animation.push({ obj: rotor, kind: part.type });
        break;
      }
      case 'quickboost':
      case 'overdrive': {
        const big = part.type === 'overdrive';
        chamfer(design, w, h * .58, d, 0, y - h * .2, 0, paint);
        for (const x of big ? [-.27, 0, .27] : [-.18, .18]) {
          cylinder(design, .13, .72, x, .085, 0, dark, 'metal', 12).rotation.x = Math.PI / 2;
          for (const z of [-.34, .18]) cylinder(design, .143, .075, x, .085, z, steel, 'metal').rotation.x = Math.PI / 2;
          const lamp = cylinder(design, .1, .035, x, .085, -.38, indicator, 'glow');
          lamp.rotation.x = Math.PI / 2;
          animation.push({ obj: lamp, kind: 'motor' });
        }
        if (big) for (const z of [-.18, -.07, .04]) box(design, .77, .053, .055, 0, .218, z, trim);
        break;
      }
      case 'brake':
        chamfer(design, w, .21, d, 0, y - .095, 0, paint);
        cylinder(design, .31, .12, 0, y + .08, 0, steel, 'metal', 20);
        cylinder(design, .13, .148, 0, y + .093, 0, dark, 'metal', 8);
        for (const sign of [-1, 1]) {
          const clamp = box(design, .13, .22, .39, sign * .345, y + .099, 0, 0xd46142);
          animation.push({ obj: clamp, kind: 'brake', phase: sign });
        }
        break;
      case 'beacon': {
        cylinder(design, .26, .13, 0, y - .15, 0, paint, 'metal');
        cylinder(design, .20, .06, 0, y - .07, 0, dark, 'metal');
        const lens = cylinder(design, .162, .225, 0, y + .075, 0, 0x65efda, 'glow');
        cylinder(design, .17, .044, 0, y + .21, 0, steel, 'metal');
        animation.push({ obj: lens, kind: 'beacon' });
        break;
      }
      case 'fin':
        chamfer(design, w, .12, d, 0, y - .16, 0, dark);
        for (const x of [-.27, .27]) {
          box(design, .079, .31, .66, x, y + .011, 0, paint).rotation.x = .21;
          box(design, .088, .04, .66, x, y + .154, .03, trim).rotation.x = .21;
        }
        box(design, .82, .076, .24, 0, y + .172, -.233, paint).rotation.x = .21;
        box(design, .82, .046, .044, 0, y + .227, -.329, rubber);
        break;
      case 'lightframe':
        for (const x of [-.41, .41]) box(design, .089, .17, d, x, y, 0, paint);
        for (const z of [-.41, .41]) box(design, w * .88, .17, .087, 0, y, z, paint);
        for (const sign of [-1, 1]) box(design, .98, .069, .084, 0, y, 0, steel).rotation.y = sign * .785;
        break;
      case 'laminate':
        for (let i = 0; i < 4; i++) {
          const layer = chamfer(design, w - i * .023, .133, d - i * .023, 0, -.2 + i * .132, 0,
            [dark,trim,rubber,paint][i]);
          layer.rotation.y = i % 2 ? .045 : -.045;
        }
        for (const x of [-.27,0,.27]) box(design,.15,.027,.56,x,.273,0,trim).rotation.y = .14;
        break;
      case 'keel':
        chamfer(design,w,.27,d,0,y - .045,0,steel);
        chamfer(design,w * .87,.112,d * .87,0,y + .093,0,paint);
        for (const side of [-1,1]) {
          box(design,.19,.058,.66,side * .199,y + .159,0,dark).rotation.y = -side * .16;
          box(design,.074,.025,.59,side * .199,y + .195,0,signal).rotation.y = -side * .16;
        }
        break;
      case 'reverse':
        chamfer(design,w,.28,d,0,y - .068,0,paint);
        chamfer(design,.74,.1,.61,0,y + .072,0,rubber);
        for (const side of [-1,1]) {
          const gear = new T.Group();
          gear.position.set(side * .155, y + .148, -.075);
          design.add(gear);
          cylinder(gear,.135,.062,0,0,0,steel,'metal',12);
          cylinder(gear,.068,.084,0,0,0,dark,'metal',6);
          for (let i=0; i<4; i++) box(gear,.315,.044,.047,0,0,0,trim).rotation.y = i * Math.PI / 4;
          if (side > 0) gear.rotation.y = Math.PI / 8;
          animation.push({obj:gear,kind:'gear',phase:side});
          box(design,.32,.034,.064,side * .13,y + .143,.184,signal).rotation.y = -side * .46;
        }
        break;
      case 'launch':
        chamfer(design,w,.22,d,0,y - .113,0,dark);
        for (const side of [-1,1]) {
          const x = side * .187;
          cylinder(design,.147,.634,x,y + .057,0,paint,'metal',12).rotation.x = Math.PI / 2;
          for (const z of [-.22,-.11,0,.11,.22]) {
            cylinder(design,.165,.041,x,y + .057,z,z ? steel : 0x57f4f3,z ? 'metal' : 'glow',12).rotation.x = Math.PI / 2;
          }
        }
        break;
      case 'boostcooler':
      case 'bracecooler': {
        const boost = part.type === 'boostcooler';
        const color = boost ? 0x4feeff : 0xe575ff;
        chamfer(design,w,.205,d,0,y - .098,0,paint);
        for (const side of [-1,1]) {
          box(design,.097,.173,.63,side * .317,y + .08,0,steel);
          box(design,.043,.024,.52,side * .317,y + .171,0,color,'glow');
        }
        if (boost) {
          for (let i=-3; i<=3; i++) box(design,.476,.152,.058,0,y + .077,i * .091,i % 2 ? trim : dark).rotation.x = .27;
        } else {
          for (const z of [-.143,.143]) {
            cylinder(design,.147,.151,0,y + .077,z,dark,'metal',16);
            cylinder(design,.107,.041,0,y + .168,z,color,'glow',12);
            cylinder(design,.071,.032,0,y + .19,z,steel,'metal',6);
          }
        }
        break;
      }
      case 'ceramic':
        chamfer(design, w, h * .76, d, 0, y, 0, paint);
        for (const x of [-.25, 0, .25]) for (const z of [-.19, .19]) {
          box(design, .224, .085, .322, x, y + h * .44, z, 0xc6d4d7, 'rough');
        }
        break;
      case 'anchor':
        chamfer(design, w, h, d, 0, y, 0, dark);
        for (const x of [-.31, .31]) box(design, .09, .12, d * .86, x, y + h / 2 - .03, 0, 0x7b674d);
        box(design, .26, .06, .18, 0, y + h / 2, 0, paint);
        break;
      case 'skid':
        chamfer(design, w, h * .58, d, 0, y + .07, 0, paint);
        for (const x of [-.22, .22]) {
          chamfer(design, .16, .15, d * .97, x, y - .10, 0, steel);
          box(design, .14, .027, d * .57, x, y - .18, 0, rubber);
        }
        break;
      default:
        chamfer(design, w, h, d, 0, y, 0, paint);
        chamfer(design, w * .81, .105, d * .73, 0, y + h / 2, 0, steel);
        for (const side of [-1, 1]) {
          box(design, .12, .11, .26, side * w * .44, y + .02, d * .41, steel);
          for (const end of [-1, 1]) cylinder(design, .034, .024, side * w * .405, y + h / 2 + .019, end * d * .37, dark, 'metal', 6);
        }
    }
    if (slot !== null && part.type === 'core') numberPlate(design, slot);
    const painted = style && Object.hasOwn(masks, style.pattern) && status !== 'loose'
      ? [material(paint), material(paint, 'rough')] : null;
    // Omit small trim such as bolt heads, never a whole module or a status light.
    design.traverse(obj => {
      if (!obj.isMesh || !obj.material?.isMeshStandardMaterial || obj.material.emissiveIntensity) return;
      if (!obj.geometry.boundingSphere) obj.geometry.computeBoundingSphere();
      const size = obj.geometry.boundingSphere.radius * Math.max(obj.scale.x, obj.scale.y, obj.scale.z);
      if (painted?.includes(obj.material)) obj.userData.lacquer = true;
      if (size >= .125) return;
      obj.userData.trimSize = size;
      obj.visible = size >= graphics.trim;
    });
    distress(design, status, part);
    if (painted) design.traverse(obj => {
      if (obj.userData.lacquer) obj.material = patterned(obj.material, style.pattern, style.accent, status);
    });
    if ((status === 'worn' || status === 'critical') && slot !== null && (['wedge', 'buffer'].includes(part.type) || (!custom && ['wheel', 'sprintwheel', 'omni'].includes(part.type)))) {
      const scar = new T.Group();
      const sloped = part.type === 'wedge' || part.type === 'buffer';
      scar.position.set(.03, sloped ? -.035 : .318, sloped ? .1 : 0);
      scar.rotation.x = sloped ? .609 : 0;
      design.add(scar);
      for (let i = 0; i < 3; i++) {
        const mark = box(scar, .04, .02, .38 - i * .058, (i - 1) * .112, 0, 0, status === 'critical' ? 0xff6327 : trim, 'metal');
        mark.rotation.y = .61;
      }
    }
    if (editor) arrow(design, custom && !covered && (part.type === 'core' || PARTS[part.type].drive) ? .66 : Math.max(.21, y + h / 2 + .09), 0xffdf9a);
    group.userData.animation = animation;
    group.userData.design = design;
    return group;
  }

  // Render each category in one pass. Keep the cropped icons, not the WebGL target.
  const icons = new Map();
  function partIcon(type) {
    if (icons.has(type)) return icons.get(type);
    const types = Object.keys(PARTS).filter(key => PARTS[key].group === PARTS[type].group);
    return previewSheet(type, types, icons, (holder, key) => {
      holder.add(partModel({ type: key, turn: 0, paint: '#39c8ee' }, ''));
    });
  }

  function botIcon(parts) {
    return previewSheet('bot', ['bot'], new Map(), holder => {
      const style = bodyStyle(parts);
      for (const part of parts) {
        const model = partModel(part, '', false, null, style);
        place(model, part, grounded);
        holder.add(model);
      }
    });
  }

  function previewSheet(type, types, icons, draw) {
    const cols = Math.min(4, types.length), rows = Math.ceil(types.length / cols), size = 160;
    const width = cols * size, height = rows * size;
    const preview = new T.Scene();
    const lens = new T.OrthographicCamera(0, cols, rows, 0, .1, 10);
    lens.position.z = 5;
    const sun = new T.DirectionalLight(0xfff3e5, 3.2);
    sun.position.set(3, 5, 4);
    preview.add(new T.HemisphereLight(0xffffff, 0x8292ae, 2.25), sun);
    types.forEach((key, index) => {
      const holder = new T.Group();
      draw(holder, key);
      holder.rotation.set(.55, -.78, 0, 'XYZ');
      const bounds = new T.Box3().setFromObject(holder, true);
      const center = bounds.getCenter(new T.Vector3());
      const extent = bounds.getSize(new T.Vector3());
      const scale = .87 / Math.max(extent.x, extent.y);
      holder.scale.setScalar(scale);
      holder.position.set(index % cols + .5 - center.x * scale, Math.floor(index / cols) + .5 - center.y * scale, 0);
      preview.add(holder);
    });
    const target = new T.WebGLRenderTarget(width, height, { colorSpace: T.SRGBColorSpace });
    const pixels = new Uint8Array(width * height * 4);
    const clear = renderer.getClearColor(new T.Color());
    const alpha = renderer.getClearAlpha();
    const previous = renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(target);
      renderer.setClearColor(0, 0);
      renderer.render(preview, lens);
      renderer.readRenderTargetPixels(target, 0, 0, width, height, pixels);
    } finally {
      renderer.setRenderTarget(previous);
      renderer.setClearColor(clear, alpha);
      target.dispose();
    }
    const tile = document.createElement('canvas');
    tile.width = tile.height = size;
    const ctx = tile.getContext('2d');
    const data = ctx.createImageData(size, size);
    types.forEach((key, index) => {
      const x = index % cols * size;
      const y = Math.floor(index / cols) * size;
      for (let row = 0; row < size; row++) {
        const offset = ((y + size - 1 - row) * width + x) * 4;
        data.data.set(pixels.subarray(offset, offset + size * 4), row * size * 4);
      }
      ctx.putImageData(data, 0, 0);
      icons.set(key, tile.toDataURL());
    });
    return icons.get(type);
  }

  function wallpaper(root, arena, openRoof = false, config = VENUES.forge) {
    const scale = arena ? 1 : .68;
    const shell = new T.Group();
    shell.scale.setScalar(scale);
    root.add(shell);
    box(shell, 43, .32, 43, 0, -.18, 0, 0x47535d, 'rough').material = floorPaint;
    const floor = new T.GridHelper(40, 20, 0x727d88, 0x59646e);
    floor.position.y = .008;
    shell.add(floor);
    const walls = {};
    [1, -1].forEach(side => {
      const wall = walls[side] = { x: new T.Group(), z: new T.Group() };
      shell.add(wall.x, wall.z);
      box(wall.x, .42, 10, 38, side * 19, 4.9, 0, config.wall, 'rough');
      box(wall.z, 38, 10, .43, 0, 4.9, side * 19, config.wall, 'rough');
      for (let i = -15; i <= 15; i += 5) {
        box(wall.x, .71, 10, .75, side * 18.65, 4.95, i, 0x71808a);
        box(wall.z, .75, 10, .71, i, 4.95, side * 18.65, 0x71808a);
        const lamp = config.emblem ? config.accent : 0xbad1de;
        const height = config.emblem ? 6.35 + Math.cos(i * .6) * .68 : 6.35;
        box(wall.x, .11, .18, 4.4, side * 18.68, height, i, lamp, 'glow');
        box(wall.z, 4.4, .18, .11, i, height, side * 18.68, lamp, 'glow');
      }
    });
    if (openRoof) return walls;
    for (let i = -15; i <= 15; i += 5) box(shell, .6, .2, 37, i, 8.2, 0, 0x52646c).castShadow = false;
    [-1, 1].forEach(side => {
      box(shell, 38, .44, .54, 0, 7.55, side * 13, 0x75848d);
      for (const x of [-12, -6, 0, 6, 12]) box(shell, 3.2, .055, .27, x, 7.28, side * 13, 0xffe7c7, 'glow');
    });
  }

  function makeGarage(root, editor) {
    if (!editor) {
      cylinder(root, 2.92, .23, 0, -.16, 0, 0x182862, 'metal', 96);
      cylinder(root, 2.94, .05, 0, -.065, 0, 0x23dbff, 'glow', 96);
      cylinder(root, 2.94, .08, 0, .002, 0, 0x39449a, 'metal', 96);
      cylinder(root, 2.90, .022, 0, .05, 0, 0x7aeaff, 'glow', 96);
      cylinder(root, 2.80, .026, 0, .055, 0, 0x243b80, 'rough', 96);
      cylinder(root, 2.40, .012, 0, .073, 0, 0x20ddff, 'glow', 96);
      cylinder(root, 2.37, .014, 0, .079, 0, 0x446ab0, 'metal', 96);
      for (let i = 0; i < 48; i++) {
        const a = i * Math.PI / 24;
        box(root, i % 4 ? .03 : .19, .012, .16, Math.sin(a)*2.6, .075, Math.cos(a)*2.6,
          i % 4 ? 0x44c6ff : 0xeeeeff, 'glow').rotation.y = a;
      }
    } else {
      wallpaper(root, false, editor);
      box(root, 7.3, .11, 7.3, 0, .045, 0, 0x536069, 'rough');
      const grid = new T.GridHelper(CELL * (GRID * 2 + 1), GRID * 2 + 1, 0x90a7b2, 0x758996);
      grid.position.y = .111;
      root.add(grid);
      root.userData.grid = grid;
      for (const x of [-3.45, 3.45]) box(root, .04, .014, 6.92, x, .108, 0, signal, 'glow');
      for (const z of [-3.45, 3.45]) box(root, 6.92, .014, .04, 0, .108, z, signal, 'glow');
      box(root, 1.2, .016, .042, 0, .113, 3.25, signal, 'glow');
    }
    if (!editor) return;
    for (const [x, z] of [[-5,1.5],[5,-2.5]]) {
      chamfer(root, 1.25, .79, .79, x, .4, z, 0x464e56);
      box(root, 1.17, .11, .024, x, .6, z + .4, signal);
      for (let i = 0; i < 4; i++) box(root, .19, .047, .036, x - .38 + i * .25, .43, z + .415, 0x212b36);
    }
  }

  function makeArena(root, practice, venueId, ffa) {
    const config = VENUES[venueId];
    const perimeter = new T.Group();
    root.add(perimeter);
    if (ffa) perimeter.scale.set(FFA_LIMIT / LIMIT, 1, FFA_LIMIT / LIMIT);
    const walls = wallpaper(perimeter, true, true, config);
    const bound = ffa ? FFA_LIMIT : LIMIT;
    root.userData.updateWalls = eye => {
      for (const side of [-1, 1]) {
        walls[side].x.visible = side * eye.x < bound;
        walls[side].z.visible = side * eye.z < bound;
      }
    };
    for (const side of [-1, 1]) {
      const wall = walls[side];
      // The boundary lines stay visible from outside the arena.
      box(perimeter, 28, .02, .095, 0, .018, side * LIMIT, config.accent, 'glow');
      box(perimeter, .095, .02, 28, side * LIMIT, .018, 0, config.accent, 'glow');
      box(wall.z, 29.4, 1.6, .7, 0, .8, side * (LIMIT + .35), dark);
      box(wall.x, .7, 1.6, 29.4, side * (LIMIT + .35), .8, 0, dark);
      box(wall.z, 29.4, .064, .06, 0, 1.46, side * (LIMIT - .02), config.accent, 'glow');
      box(wall.x, .06, .064, 29.4, side * (LIMIT - .02), 1.46, 0, config.accent, 'glow');
      for (let i = -12; i <= 12; i += 2) {
        box(wall.z, .67, .27, .026, i, .56, side * (LIMIT - .028), config.accent).rotation.z = .27;
        box(wall.x, .026, .27, .67, side * (LIMIT - .028), .56, i, config.accent).rotation.x = .27;
      }
      for (let j = 0; j < 3; j++) {
        const span = 15.1 + j * 1.05;
        box(wall.z, 26, .38, 1.11, 0, 1.19 + j * .62, side * span, 0x566774);
        box(wall.x, 1.11, .38, 26, side * span, 1.19 + j * .62, 0, 0x566774);
      }
      if (!ffa && !practice) {
        const corner = side < 0 ? 0xc53526 : 0x1465be;
        const cx = side < 0 ? -1.5 : 0;
        for (const end of [-1, 1]) {
          box(root, 4.1, .014, .12, cx, .014, side * 7 + end * 2, corner, 'rough');
          box(root, .12, .014, 4.1, cx + end * 2, .014, side * 7, corner, 'rough');
          box(wall.z, 6, .25, .055, end * 6.5, 1.15, side * (LIMIT - .04), corner, 'glow');
        }
        for (let i = -4; i <= 4; i++) {
          box(root, .19, .013, .36, cx + i * .41, .014, side * 2.32 + side * 7, corner, 'rough').rotation.y = .45;
        }
      }
    }
    const ring = mesh(root, geometry('arenaRing', () => new T.RingGeometry(3.21, 3.28, 48)), config.emblem ? config.accent : 0xcda779, 0, .013, 0, 'rough');
    ring.rotation.x = -Math.PI / 2;
    if (!config.emblem) {
      box(root, 5.2, .017, .045, 0, .015, 0, 0xcda779);
      box(root, .045, .017, 5.2, 0, .015, 0, 0xcda779);
    }
    if (!practice) {
      root.userData.stadium = stadium(perimeter, config, box);
      root.userData.stadium.setQuality(graphics);
    }
    function prop(obstacle) {
      const { w, h, d, x, y, z } = obstacle;
      const p = h>.14 && w>.35 && d>.35 ? chamfer(root,w,h,d,x,y,z,config.wall) : box(root,w,h,d,x,y,z,steel);
      if(h>.35){
        box(p,w*.78,.018,d*.62,0,h/2+.003,0,dark);
        for(const dir of [-1,1]){
          box(p,w*.78,.042,.035,0,-h*.23,dir*d*.5,config.accent,'glow');
          box(p,.04,.05,d*.75,dir*w*.5,h*.14,0,config.accent,'glow');
        }
      }
      p.rotation.x = obstacle.tilt;
      for (const side of [-1, 1]) box(p, .10, .015, d * .94, side * (w / 2 - .12), h / 2 + .01, config.accent, 'glow');
      if (h > .3) {
        for (const dx of [-.25, 0, .25]) box(p, w * .17, h * .30, .024, w * dx, h * .12, -d / 2 - .011, config.accent);
      } else {
        for (const edge of [-.29, -.09, .11, .31]) box(p, w * .79, .017, .045, 0, h / 2, d * edge, dark);
      }
      return p;
    }
    (practice ? PRACTICE_BLOCKS : config.blocks).forEach(prop);
    root.userData.rails = (practice ? [] : config.rails ?? []).map(rail => {
      const vertical = rail.axis === 'z';
      const track = new T.Group();
      track.position.set(vertical ? rail.x : rail.center ?? 0, 0, vertical ? rail.center ?? 0 : rail.z);
      if (vertical) track.rotation.y = Math.PI / 2;
      root.add(track);
      const length = rail.length * 2 + (vertical ? rail.d : rail.w);
      const width = vertical ? rail.w : rail.d;
      for (const side of [-1, 1]) {
        box(track, length, .012, .075, 0, .031, side * width / 2, config.accent, 'glow');
        box(track, .09, .015, width, side * length / 2, .034, 0, config.accent, 'glow');
      }
      for (let x = .5; x < length; x += .8) box(track, .14, .01, width, x - length / 2, .024, 0, 0x303941);
      const object = prop(rail);
      if (venueId === 'gates') {
        for (const side of [-1, 1]) {
          box(object, rail.w, .22, .038, 0, -.19, side * (rail.d / 2 + .01), rubber);
          for (let i = -2; i <= 2; i++) {
            box(object, .16, .205, .043, i * rail.w / 5, -.19, side * (rail.d / 2 + .012), 0xffaf39).rotation.z = -.45;
          }
        }
        box(object, rail.w * .66, .05, rail.d * .75, 0, rail.h / 2, 0, dark);
        for (const sign of [-1, 1]) {
          box(object, .12, .02, .44, sign * .14, rail.h / 2 + .035, 0, config.accent, 'glow').rotation.y = sign * .78;
        }
      }
      return { rail, object };
    });
    root.userData.spinners=(practice?[]:config.spinners??[]).map(spec=>{
      const mark=mesh(root,geometry('spinner-safety-ring',()=>new T.RingGeometry(.94,1,64)),0xffb33e,spec.x,.035,spec.z,'glow');
      mark.rotation.x=-Math.PI/2;mark.scale.setScalar(spec.radius+.18);
      const object=new T.Group();object.position.set(spec.x,.34,spec.z);root.add(object);
      cylinder(object,.36,.48,0,0,0,steel,'metal');
      cylinder(object,.19,.08,0,.28,0,0xffbb48,'glow');
      for(let i=0;i<4;i++){
        const arm=new T.Group();arm.rotation.y=i*Math.PI/2;object.add(arm);
        box(arm,.32,.32,spec.radius*.9,0,0,spec.radius*.47,steel,'metal');
        chamfer(arm,.8,.54,.5,0,0,spec.radius-.25,0x92745c);
        box(arm,.72,.07,.45,0,.28,spec.radius-.25,0xffaf39,'glow');
      }
      return {spec,object};
    });
    root.userData.zones = (practice ? [] : config.zones ?? []).map(({ x, z, r }) => {
      const geo = geometry('zone-ring', () => new T.RingGeometry(.87, 1, 48));
      const border = mesh(root, geo, config.accent, x, .033, z, 'glow');
      border.rotation.x = -Math.PI / 2;
      border.scale.setScalar(r);
      const fill = new T.Mesh(geometry('zone-fill', () => new T.CircleGeometry(1, 48)), new T.MeshBasicMaterial({
        color: config.accent, transparent: true, depthWrite: false, opacity: .14, polygonOffset: true, polygonOffsetFactor: -1,
      }));
      fill.position.set(x, .027, z);
      fill.rotation.x = -Math.PI / 2;
      fill.scale.setScalar(r);
      root.add(fill);
      let fire=null;
      if(venueId==='foundry'){
        // Clear floor markers remain visible between the animated game hazards.
        cylinder(root,.48,.06,x,.03,z,0x333139,'metal');
        cylinder(root,.30,.065,x,.038,z,0x9b4427,'metal');
        fire=new T.Group();fire.position.set(x,.12,z);root.add(fire);
        for(let i=0;i<7;i++){
          const a=i*2.4;
          const puff=mesh(fire,geometry('floor-flame-game-puff',()=>new T.SphereGeometry(1,8,7)),i%2?0xffbc41:0xff622b,Math.sin(a)*.23,.20+i*.19,Math.cos(a)*.23,'glow');
          puff.scale.set(.36-i*.022,.43-i*.021,.36-i*.022);
        }
        fire.visible=false;
      }
      return { border, fill, fire };
    });
    if (venueId === 'championship') {
      for (const x of [-11, -9, 9, 11]) for (const side of [-1, 1]) {
        box(walls[side].z, .36, 4.8, .36, x, 2.2, side * 17.4, 0x5d637b);
        box(walls[side].z, .14, 3.8, .045, x, 2.2, side * 17.19, config.accent, 'glow');
      }
    }
  }

  function place(group, part, y = 0) {
    group.position.set(part.x * CELL, part.level * DECK + y, part.z * CELL);
  }

  function setMode(next, venue = 'forge', ffa = false) {
    state = next;
    selectionScene.clear();
    if (mask.width > 1) mask.setSize(1, 1);
    scene.background = state === 'garage' ? null : new T.Color(0x18202a);
    renderer.setClearAlpha(state === 'garage' ? 0 : 1);
    previewClock = previewElapsed = 0;
    if (currentScene) {
      currentScene.userData.stadium?.dispose();
      currentScene.userData.zones?.forEach(({ fill }) => fill.material.dispose());
      scene.remove(currentScene);
    }
    currentScene = new T.Group();
    scene.add(currentScene);
    movement.clear();
    fragmentViews.clear();
    clearEffects();
    machine = new T.Group();
    anchors = new T.Group();
    ghost = new T.Group();
    currentScene.add(machine, anchors, ghost);
    key.color.set(VENUES[venue].light);
    if (state === 'arena' || state === 'practice') makeArena(currentScene, state === 'practice', venue, ffa);
    else {
      const backdrop = new T.Group();
      currentScene.add(backdrop);
      currentScene.userData.backdrop = backdrop;
      makeGarage(backdrop, state === 'workshop');
    }
    showcaseKey = undefined;
    resetAngle();
    camera.position.set(0, 0, 0);
  }

  function resetAngle() {
    savedView = poseTarget = null;
    spinning = false;
    slide = 0;
    angle = state === 'workshop' ? .45 : .56;
    elevation = state === 'workshop' ? .84 : .40;
    zoom = 1;
  }

  function showcase(open) {
    spinning = false;
    poseTarget = null;
    if (open && !savedView) {
      savedView = { angle, elevation, zoom };
      zoom = Math.min(zoom, .82);
    } else if (!open && savedView) {
      ({ angle, elevation, zoom } = savedView);
      savedView = null;
    }
  }

  function pose(choice) {
    spinning = choice === 'spin';
    const poses = { front: [0, .28], side: [Math.PI / 2, .28], top: [0, 1.55] };
    poseTarget = poses[choice] || null;
  }

  // Render only the selected geometry into a mask. Each module has its own ID
  // so adjacent modules have separate outlines, even behind an upper attachment.
  const fadedCover = new T.MeshBasicMaterial({
    color: 0xb6d6ef, transparent: true, opacity: .105, depthWrite: false
  });
  const selectionScene = new T.Scene();
  selectionScene.background = new T.Color(0);
  const selectionMaterials = [];
  const mask = new T.WebGLRenderTarget(1, 1, {
    minFilter: T.NearestFilter, magFilter: T.NearestFilter, generateMipmaps: false
  });
  const overlay = new T.Scene();
  const overlayCamera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const pixel = new T.Vector2();
  const outline = new T.ShaderMaterial({
    uniforms: { ids: { value: mask.texture }, pixel: { value: pixel } },
    transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `
      varying vec2 coord;
      void main() {
        coord = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }`,
    fragmentShader: `
      uniform sampler2D ids;
      uniform vec2 pixel;
      varying vec2 coord;
      float edge(float center, float radius) {
        float diff = 0.;
        for (int i = 0; i < 8; ++i) {
          float angle = float(i) * .78539816;
          vec2 offset = vec2(cos(angle), sin(angle)) * pixel * radius;
          diff = max(diff, abs(texture2D(ids, coord + offset).r - center));
        }
        return step(.002, diff);
      }
      void main() {
        float id = texture2D(ids, coord).r;
        if (id > .002) {
          gl_FragColor = edge(id, 1.15) > .5 ? vec4(.93, 1., 1., 1.) : vec4(0., .96, 1., .21);
        } else if (edge(id, 2.8) > .5) {
          gl_FragColor = vec4(0., 1., .94, 1.);
        } else if (edge(id, 4.5) > .5) {
          gl_FragColor = vec4(.01, .08, .22, .97);
        } else {
          gl_FragColor = vec4(.015, .04, .13, .22);
        }
      }`
  });
  overlay.add(new T.Mesh(new T.PlaneGeometry(2, 2), outline));
  const maskCamera = new T.Matrix4();
  let maskDirty = true;

  function markSelection(model, index) {
    const ink = selectionMaterials[index] ??= new T.MeshBasicMaterial({
      color: new T.Color().setRGB((index + 1) / 100, 0, 0), toneMapped: false
    });
    model.updateMatrixWorld(true);
    model.traverseVisible(obj => {
      if (!obj.isMesh) return;
      const proxy = new T.Mesh(obj.geometry, ink);
      proxy.matrixAutoUpdate = false;
      proxy.matrix.copy(obj.matrixWorld);
      selectionScene.add(proxy);
    });
  }

  function drawSelection(w, h) {
    if (!selectionScene.children.length) return;
    if (maskDirty || w !== mask.width || h !== mask.height || !maskCamera.equals(camera.matrixWorld)) {
      mask.setSize(w, h);
      pixel.set(1 / w, 1 / h);
      maskCamera.copy(camera.matrixWorld);
      renderer.setRenderTarget(mask);
      renderer.render(selectionScene, camera);
      renderer.setRenderTarget(null);
      maskDirty = false;
    }
    renderer.autoClear = false;
    renderer.render(overlay, overlayCamera);
    renderer.autoClear = true;
  }

  function setDesign(parts, { selected = new Set(), nextLayer = 0, painting = false, previewKey, direction = 1, fits } = {}) {
    layer = nextLayer;
    machine.clear();
    anchors.clear();
    selectionScene.clear();
    maskDirty = true;
    let marked = 0;
    setGhost([]);
    const links = connected(parts);
    const keys = new Set(parts.map(cellKey));
    const editor = state === 'workshop';
    if (editor) {
      currentScene.userData.backdrop.userData.grid.visible = !painting;
      machine.userData.paintDistance = painting
        ? Math.max(5.1, ...parts.map(p => (Math.hypot(p.x, p.z) + .7) * 3.35)) : 0;
    }
    const style = bodyStyle(parts);
    if (!editor) {
      if (previewKey !== showcaseKey) {
        slide = showcaseKey === undefined ? 0 : direction;
        showcaseTime = 0;
        showcaseKey = previewKey;
      }
      const extent = Math.max(1.5, ...parts.map(p => Math.max(Math.abs(p.x), Math.abs(p.z)) + .5));
      showcaseDistance = 8.6 * extent / 1.5;
      currentScene.userData.backdrop.scale.set(extent / 1.5, 1, extent / 1.5);
    }
    for (const part of parts) {
      const key = cellKey(part);
      const selectedPart = editor && !painting && selected.has(key);
      const aboveSelection = editor && !painting && !selectedPart && part.level === 1 &&
        selected.has(cellKey({ ...part, level: 0 }));
      const model = partModel(part, links.has(key) ? '' : 'loose', editor && !painting && !selectedPart && !aboveSelection, null, style);
      if (aboveSelection) model.traverse(obj => {
        if (!obj.isMesh) return;
        obj.material = fadedCover;
        obj.castShadow = false;
      });
      place(model, part, grounded + (editor ? .1 : .07));
      machine.add(model);
      if (selectedPart) markSelection(model, marked++);
    }
    if (painting) {
      footprint(anchors, parts, .122);
      return;
    }
    if (!editor) {
      footprint(anchors, parts, .093);
      return;
    }
    for (const level of [0, 1]) for (let z = -GRID; z <= GRID; z++) for (let x = -GRID; x <= GRID; x++) {
      const cell = { x, z, level };
      if (keys.has(cellKey(cell))) continue;
      const linked = fits?.(cell);
      if (!linked && level) continue;
      const spot = cylinder(anchors, linked ? .18 : .026, .018, 0, 0, 0,
        linked ? 0x133565 : 0x9daeb6, linked ? 'glow' : 'rough', 16);
      place(spot, cell, level ? grounded + .26 : .127);
      if (linked) spot.userData.slot = cell;
      if (linked) {
        const cross = mesh(anchors, geometry('mount-slot', () => {
          const plus = new T.Shape();
          plus.moveTo(-.041, .123);
          for (const [px,py] of [[1,3],[1,1],[3,1],[3,-1],[1,-1],[1,-3],[-1,-3],[-1,-1],[-3,-1],[-3,1],[-1,1]]) {
            plus.lineTo(px * .041, py * .041);
          }
          plus.closePath();
          return new T.ShapeGeometry(plus);
        }), 0x63ffe4, 0, 0, 0, 'glow');
        cross.userData.slot = cell;
        cross.rotation.x = -Math.PI / 2;
        cross.castShadow = spot.castShadow = false;
        cross.position.copy(spot.position);
        cross.position.y += .013;
      }
    }
  }

  function setGhost(parts, error = false) {
    ghost.clear();
    for (const part of parts) {
      const { shape: [w,h,d], y } = PARTS[part.type];
      const object = box(ghost, w * .97, h, d * .97, 0, 0, 0, error ? 0xff544b : 0xffa45b, 'ghost');
      place(object, part, grounded + .1 + y);
      object.rotation.y = part.turn * Math.PI / 2;
    }
  }

  function pick(clientX, clientY, selecting, partsOnly = false) {
    const rect = canvas.getBoundingClientRect();
    pointer.set((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    ray.setFromCamera(pointer, camera);
    for (const hit of ray.intersectObjects([...anchors.children, ...machine.children], true)) {
      if (hit.object.userData.slot) return hit.object.userData.slot;
      if (selecting) {
        let object = hit.object;
        while (object && !object.userData.cell) object = object.parent;
        if (object?.userData.cell) return object.userData.cell;
      }
    }
    if (partsOnly) return null;
    plane.constant = -(layer ? grounded + .26 + DECK : .13);
    if (!ray.ray.intersectPlane(plane, intersection)) return null;
    const cell = { x: Math.round(intersection.x / CELL), z: Math.round(intersection.z / CELL), level: layer };
    return inside(cell) ? cell : null;
  }

  function animate(group, speed, time, robot, index) {
    const data = group.userData;
    const dt = Math.min(.12, Math.max(0, time - (data.lastTime ?? time)));
    data.lastTime = time;
    if (robot && (PARTS[data.cell.type].drive || data.cell.type === 'outrigger')) {
      const part = data.cell;
      const point = moduleTransform(robot, part);
      const yaw = part.turn * Math.PI / 2;
      const sideways = part.type === 'rollers';
      const angle = yaw + (sideways ? Math.PI / 2 : 0);
      const forward = rotate({ x: Math.sin(angle), y: 0, z: Math.cos(angle) }, robot.body.rotation());
      let delta = wheelTravel(data.lastPoint, point, forward);
      if (part.type === 'vector') {
        const lateral = rotate({ x: Math.cos(angle), y: 0, z: -Math.sin(angle) }, robot.body.rotation());
        delta += (Math.sign(part.x) || 1) * wheelTravel(data.lastPoint, point, lateral);
      }
      // Free-spinning drive wheels follow motor input when the chassis is tipped,
      // instead of freezing because its position barely changes.
      if (PARTS[part.type].drive && robot.motor && robot.modules[index].hp > 0 && rotate({ x: 0, y: 1, z: 0 }, robot.body.rotation()).y < .45) {
        const motor = robot.motor;
        const command = (motor.forward || 0) * Math.cos(angle) + (motor.strafe || 0) * Math.sin(angle) - (Math.sign(part.x) || 0) * (motor.turn || 0) * .65;
        delta = T.MathUtils.clamp(command, -1, 1) * PARTS[part.type].drive[0] * dt;
      }
      data.travel = (data.travel ?? 0) + delta;
      data.lastPoint = point;
    }
    for (const { obj, kind, phase } of group.userData.animation) {
      if(kind==='tailLight'){
        const core=robot?.modules[0];
        const damaged=core && core.hp/core.maxHp<.35;
        obj.material=material(core&&!core.hp?dark:damaged?0xff4821:robot?.boostTime?0xbfffff:0x35edfc,core&&!core.hp?'metal':'glow');
        obj.scale.x=robot?.boostTime?1.18:1;
        continue;
      }
      if (kind === 'fan' || kind === 'vent') {
        const stopped = robot && (!robot.modules[0].hp || robot.modules[index].hp === 0);
        const load = stopped ? 0 : robot ? Math.min(1, speed / 8 + (robot.boostTime > 0 ? .7 : 0)) : .18 + .16 * Math.sin(time * 2);
        if (kind === 'fan') obj.rotation.y += phase * dt * (stopped ? 0 : 3 + load * 12);
        else obj.rotation.x += (.14 + load * .92 - obj.rotation.x) * (1 - Math.exp(-9 * dt));
        continue;
      }
      if(kind==='flame'){
        const move=robot?.moves.find(item=>item.index===index);
        obj.visible=robot?!!move&&robot.modules[index].hp>0:time%3.8<1.8;
        if(obj.visible) obj.children.forEach((tongue,i)=>{
          const phase=time*23+i*2.7;
          tongue.scale.z=1.28-.21*Math.abs(i-2)+.13*Math.sin(phase);
          tongue.rotation.set(-.09+.08*Math.cos(phase),(i-2)*.115+.05*Math.sin(phase),0);
        });
        continue;
      }
      const profile = PARTS[kind]?.pulse;
      if (profile?.contact) {
        const move = robot?.moves.find(item => item.index === index);
        const age = !robot ? time % 3.4 : move ? time - move.start : -1;
        const running = age >= 0 && age < profile.duration;
        const t = running ? age : 0;
        if (kind === 'claw') {
          const grip = Math.min(1, t / .18, (profile.duration - t) / .31);
          obj.rotation.y = phase * (.25 - .275 * grip);
        } else if (kind === 'punch') {
          const extension = .68 * Math.min(1, t / .115, ((profile.duration - t) / (profile.duration - profile.end)) ** 2);
          if (phase) obj.position.z = extension;
          else obj.scale.z = .18 + extension;
        } else if (kind === 'pendulum') {
          const angle = t < .16 ? -1.02 - .44 * t / .16 : t < .36 ? -1.46 + 1.41 * ((t - .16) / .2) ** 2
            : -.05 - .97 * Math.max(0, (t - profile.end) / (profile.duration - profile.end));
          obj.rotation.x = angle;
        } else if (kind === 'twins') obj.rotation.y = phase * (move?.angle ?? ((robot ? 0 : time * 2) + t * 21));
        else if (kind === 'vault') obj.rotation.x = running ? -1.32 * Math.sin(Math.PI * Math.pow(age / profile.duration, .63)) : 0;
        else {
          const spin = move?.angle ?? ((robot ? 0 : time * 1.8) + (running ? age * 26 : 0));
          if (kind === 'drum') obj.rotation.x = -spin;
          else obj.rotation.y = spin;
        }
      }
      if (!robot) continue;
      if (kind === 'beacon') {
        const core = robot.modules[0];
        obj.material = material(core.hp <= core.maxHp * .3 ? 0xff3221 : 0x65efda, 'glow');
      }
      if (kind === 'motor') obj.material = material(robot.boostTime > 0 ? 0x77edff : signal, 'glow');
      if (kind === 'brake') obj.position.x = phase * (robot.stabilityTime > 0 ? .25 : .345);
      if (kind === 'cooler') obj.rotation.y = time * 8;
      if (kind === 'gyro') obj.rotation.y = time * (robot.stabilityTime > 0 ? 14 : 2);
      if (kind === 'gear') obj.rotation.y += phase * dt * speed * 1.8;
      if (kind === 'wheel') obj.rotation.x = data.travel / (data.cell.type === 'outrigger' ? .21 : .348);
      if (kind === 'sprocket') obj.rotation.x = data.travel / phase;
      if (kind === 'roller') obj.rotation.z = -data.travel / .31;
      if (kind === 'leg') obj.rotation.x = Math.sin(time * 13 + phase) * Math.min(.54, speed * .09);
      if (kind === 'track') obj.position.z = T.MathUtils.euclideanModulo(phase * .105 - data.travel, .945) - .42;
    }
  }

  function drawRobots(session, reducedMotion) {
    let smokeBudget = !reducedMotion && effects.length < graphics.impactLimit ? graphics.smoke : 0;
    for (const robot of session.robots) {
      let parts = movement.get(robot);
      if (!parts) {
        parts = new T.Group();
        parts.userData.models = new Map();
        const design = robot.modules.map(module => module.part);
        parts.userData.style = bodyStyle(design);
        parts.userData.shadow = footprint(machine, design, .03);
        if(!session.ffa&&!session.coop&&session.opponent){
          const team=robot===session.player?0x48ffdf:0xff537b;
          const indicator=new T.Group();
          const radius=Math.max(1.13,...design.map(p=>Math.hypot(p.x,p.z)*CELL+.46));
          for(const side of [-1,1]){
            const arc=mesh(indicator,geometry('pilot-arc',()=>new T.RingGeometry(.963,1,25,1,-.72,1.44)),team,0,0,0,'glow');
            arc.scale.setScalar(radius);
            arc.rotation.x=-Math.PI/2;
            if(side<0)arc.rotation.z=Math.PI;
            arc.castShadow=arc.receiveShadow=false;
          }
          for(const dir of [-1,1]){
            const wing=box(indicator,.32,.014,.078,dir*.14,0,radius,team,'glow');
            wing.rotation.y=dir*.53;
            wing.castShadow=wing.receiveShadow=false;
          }
          parts.userData.indicator=indicator;
          machine.add(indicator);
        }
        if (session.ffa || (session.coop && robot !== session.player)) {
          const color = session.ffa ? FFA_COLORS[robot.index] : robot === session.teammate ? 0x7ae2db : 0xf27761;
          const ring = mesh(machine, geometry('arena-marker', () => new T.RingGeometry(1.37, 1.46, 40)),
            color, 0, .05, 0, 'glow');
          ring.rotation.x = -Math.PI / 2;
          ring.castShadow = false;
          ring.receiveShadow = false;
          parts.userData.marker = ring;
        }
        movement.set(robot, parts);
        machine.add(parts);
      }
      parts.position.copy(robot.body.translation());
      parts.quaternion.copy(robot.body.rotation());
      const shadow = parts.userData.shadow;
      shadow.position.set(parts.position.x, 0, parts.position.z);
      const nose = rotate({ x: 0, y: 0, z: 1 }, parts.quaternion);
      shadow.rotation.y = Math.atan2(nose.x, nose.z);
      shadow.visible = parts.position.y < 1.65;
      let groundIndex = 0;
      for (const module of robot.modules) {
        if (!module.part.level) shadow.children[groundIndex++].visible = module.hp > 0;
      }
      const indicator=parts.userData.indicator;
      if(indicator){
        indicator.position.set(parts.position.x,.049,parts.position.z);
        indicator.rotation.y=shadow.rotation.y;
        indicator.visible=robot.modules[0].hp>0 && parts.position.y<1.8;
        const winding=robot.windup>0;
        const charging=robot.boostTime>0;
        const expansion=winding?Math.min(1,robot.windup*3):0;
        indicator.scale.setScalar(reducedMotion?1:charging?1.09:1+expansion*.19);
        const tone=winding?0xffba39:charging?0xecffff:robot===session.player?0x25e8ae:0xff315f;
        for(const element of indicator.children)element.material=material(tone,'glow');
      }
      const marker = parts.userData.marker;
      if (marker) {
        marker.position.set(parts.position.x, Math.max(.035, parts.position.y - .51), parts.position.z);
        marker.visible = robot.modules[0].hp > 0;
      }
      const velocity = robot.body.linvel();
      const speed = Math.hypot(velocity.x, velocity.z);
      for (const [index, { part, id }] of robot.modules.entries()) {
        const tag = damageStage(robot.modules[index]);
        const stored = parts.userData.models.get(id);
        const hp = robot.modules[index].hp;
        if (stored?.tag !== tag) {
          if (stored?.object) parts.remove(stored.object);
          const object = tag !== 'off' || part.type === 'core' ? partModel(part, tag, false, robot.slot ?? robot.index, parts.userData.style) : null;
          if (object) {
            place(object, part);
            parts.add(object);
          }
          parts.userData.models.set(id, { tag, object, nextSmoke: 0, hp });
        }
        const entry = parts.userData.models.get(id);
        const model = entry.object;
        if (model) animate(model, speed, session.elapsed, robot, index);
        if (model && damageDetail === 'detailed') {
          if (stored && hp < stored.hp && !reducedMotion) {
            entry.hitTime = session.elapsed;
            entry.hit = impactResponse(part, (stored.hp - hp) / robot.modules[index].maxHp);
          }
          entry.hp = hp;
          if (entry.hit) {
            const { strength, side, front } = entry.hit;
            const age = session.elapsed - entry.hitTime;
            const bounce = reducedMotion || age >= .28 ? 0 : strength * Math.exp(-13 * age) * Math.cos(38 * age);
            const panel = model.userData.design;
            panel.position.set(-side * .07 * bounce, -.065 * bounce, -front * .07 * bounce);
            panel.rotation.x = front * .1 * bounce;
            panel.rotation.z = -side * .1 * bounce;
            if (!bounce) entry.hit = null;
          }
        }
        if (smokeBudget && tag === 'critical' && session.elapsed >= entry.nextSmoke) {
          smokeBudget--;
          entry.nextSmoke = session.elapsed + .42 + (index % 5) * .07;
          const point = moduleTransform(robot, part);
          point.y += .22;
          drawEffect({ kind: 'smoke', ...point, color: 0x383435, small: true });
        }
      }
    }
    const present = new Set(session.fragments);
    for (const [fragment, object] of fragmentViews) {
      if (present.has(fragment)) continue;
      machine.remove(object, object.userData.shadow);
      fragmentViews.delete(fragment);
    }
    for (const fragment of session.fragments) {
      if (!fragmentViews.has(fragment)) {
        const style = movement.get(session.robots[fragment.owner])?.userData.style;
        const model = partModel(fragment.part, 'off', false, null, style);
        const shadow = new T.Mesh(geometry('scrap-shadow', () => new T.PlaneGeometry(1.7, 1.7)), shadowInk);
        shadow.rotation.x = -Math.PI / 2;
        model.userData.shadow = shadow;
        fragmentViews.set(fragment, model);
        machine.add(model, shadow);
      }
      const model = fragmentViews.get(fragment);
      model.position.copy(fragment.body.translation());
      model.quaternion.copy(fragment.body.rotation());
      model.rotateY(fragment.part.turn * Math.PI / 2);
      const { x, y, z } = model.position;
      const size = Math.min(1, Math.max(0, ((fragment.expires ?? Infinity) - session.elapsed) / .48));
      model.scale.setScalar(size);
      const shadow = model.userData.shadow;
      shadow.position.set(x, .031, z);
      shadow.scale.setScalar(size * Math.max(.15, 1.14 - y * .44));
      const vy = fragment.body.linvel().y;
      if (model.userData.vy < -2 && vy >= -.4 && y < .85 && graphics.chips && !reducedMotion && effects.length < graphics.impactLimit) {
        drawEffect({ kind: 'impact', x, y: .07, z, color: 0xffae51 });
      }
      model.userData.vy = vy;
    }
  }

  // Each spray uses one draw call. A thin tail follows the velocity, even
  // after a spark bounces, and cools from bright yellow to orange.
  const sparkPose = new T.Object3D();
  function hotSparks(source, m) {
    const strong = source.heavy || source.broken;
    const count = strong ? graphics.heavy : graphics.sparks;
    const shape = geometry('hot-spark', () => {
      const strip = new T.CylinderGeometry(.026, .002, 1, 4, 1, true);
      const vertices = strip.attributes.position;
      const colors = [];
      for (let i = 0; i < vertices.count; i++) {
        if (vertices.getY(i) > 0) colors.push(2, 1.65, .65);
        else colors.push(.42, .036, .01);
      }
      strip.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
      return strip;
    });
    m.vertexColors = true;
    m.blending = T.AdditiveBlending;
    m.toneMapped = false;
    const batch = new T.InstancedMesh(shape, m, count);
    batch.frustumCulled = false;
    batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
    batch.userData.trails = Array.from({ length: count }, (_, i) => {
      const angle = i * 2.4 + source.z;
      const speed = (strong ? 7 : 4.7) * (.48 + (i * 13 % 19) / 32);
      const velocity = new T.Vector3(Math.cos(angle) * speed, 1.4 + (i * 17 % 23) * .19, Math.sin(angle) * speed);
      return { position: new T.Vector3(), velocity };
    });
    return batch;
  }

  function updateTrails(batch, dt, fade, ground) {
    batch.material.color.setRGB(1, .14 + .86 * fade, fade * fade);
    batch.userData.trails.forEach(({ position, velocity }, i) => {
      position.addScaledVector(velocity, dt);
      velocity.y -= dt * 17;
      if (position.y < ground && velocity.y < 0) {
        position.y = ground;
        velocity.multiplyScalar(.56);
        velocity.y *= -.75;
      }
      sparkPose.position.copy(position);
      sparkPose.quaternion.setFromUnitVectors(upAxis, sparkDirection.copy(velocity).normalize());
      sparkPose.scale.set(fade, Math.min(.95, velocity.length() * .105) * fade, fade);
      sparkPose.updateMatrix();
      batch.setMatrixAt(i, sparkPose.matrix);
    });
    batch.instanceMatrix.needsUpdate = true;
  }

  function drawEffect(source, reducedMotion = false) {
    if (source.kind === 'impact' && effects.length >= graphics.impactLimit) return;
    const group = new T.Group();
    group.position.set(source.x, source.y, source.z);
    currentScene.add(group);
    if (source.kind === 'smoke') {
      const m = new T.SpriteMaterial({ map: shadowInk.map, color: source.color, depthWrite: false });
      for (let i = 0; i < (source.small ? 3 : 6); i++) {
        const puff = new T.Sprite(m);
        puff.position.set(Math.sin(i * 5) * .28, i * .07, Math.cos(i * 5) * .28);
        group.add(puff);
      }
      effects.push({ group, m, age: 0, kind: source.kind, small: source.small });
      return;
    }
    const m = new T.MeshBasicMaterial({ color: source.color, transparent: true, opacity: 1, depthWrite: false });
    if (source.kind === 'impact') {
      if((source.heavy||source.broken)&&!reducedMotion&&graphics.sparks>3){
        const wave=new T.Mesh(geometry('impact-wave',()=>new T.RingGeometry(.95,1,50)),m);
        wave.rotation.x=-Math.PI/2;
        wave.position.y=.075-source.y;
        wave.userData.wave=true;
        group.add(wave);
      }
      if (source.broken && graphics.chips) {
        drawEffect({ kind: 'smoke', x: source.x, y: source.y, z: source.z, color: 0x25272a });
        for (let i = 0; i < graphics.chips; i++) {
          const chip = i % 3 ? box(group, .085, .027, .14, 0, 0, 0, source.paint ?? steel)
            : cylinder(group, .044, .056, 0, 0, 0, trim, 'metal', 6);
          chip.castShadow = false;
          chip.userData.tumble = 8 + i;
          chip.userData.velocity = new T.Vector3(3.2 * Math.cos(i * 2.4), 1.6 + i * .29, 3.2 * Math.sin(i * 2.4));
        }
      }
      if (damageDetail === 'detailed' && !reducedMotion) {
        const batch = hotSparks(source, m);
        group.add(batch);
        effects.push({ group, m, age: 0, kind: source.kind, batch });
        return;
      }
      const count = reducedMotion ? 3 : source.heavy ? graphics.heavy : graphics.sparks;
      for (let i = 0; i < count; i++) {
        const obj = new T.Mesh(geometry('spark', () => new T.BoxGeometry(.034, .16, .035)), m);
        if (source.heavy) obj.scale.y = 1 + Math.random() * 2.7;
        obj.userData.velocity = new T.Vector3(Math.random() - .5, Math.random() * .8 + .2, Math.random() - .5).multiplyScalar(5);
        obj.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), obj.userData.velocity.clone().normalize());
        group.add(obj);
      }
    } else {
      const pulse = source.kind === 'pulse';
      const arc = pulse ? Math.acos(source.cone ?? .58) : 0;
      const circle = pulse
        ? geometry(`pulse:${arc}`, () => new T.RingGeometry(.91, 1, 44, 1, -Math.PI / 2 - arc, arc * 2))
        : geometry('flash', () => new T.RingGeometry(.87, 1, 36));
      const disc = new T.Mesh(circle, m);
      disc.rotation.x = -Math.PI / 2;
      group.add(disc);
      if (pulse) group.rotation.y = Math.atan2(source.facing.x, source.facing.z);
    }
    effects.push({ group, m, age: 0, kind: source.kind, range: source.range ?? 4.65 });
  }

  function releaseEffect(effect) {
    effect.group.removeFromParent();
    effect.batch?.dispose();
    effect.m.dispose();
  }

  function clearEffects() {
    for (const effect of effects) releaseEffect(effect);
    effects.length = 0;
  }

  function resetRobotViews() {
    machine.rotation.y=0;
    machine.clear();
    movement.clear();
    fragmentViews.clear();
    currentScene.userData.follow = null;
    clearEffects();
  }

  function updateEffects(session, dt, reducedMotion) {
    for (const item of session.effects.splice(0)) {
      drawEffect(reducedMotion && item.broken ? { ...item, broken: false } : item, reducedMotion);
    }
    for (let i = effects.length - 1; i >= 0; i--) {
      const effect = effects[i];
      effect.age += dt;
      const fade = 1 - effect.age / (effect.kind === 'smoke' ? 1.1 : effect.kind === 'pulse' ? .38 : .53);
      if (fade <= 0) {
        releaseEffect(effect);
        effects.splice(i, 1);
        continue;
      }
      effect.m.opacity = fade;
      if (effect.kind === 'smoke') {
        effect.m.opacity = fade * (effect.small ? .43 : .65);
        effect.group.position.y += dt * 1.1;
        effect.group.scale.setScalar((effect.small ? .64 : 1) * (.52 + effect.age * 1.42));
      } else if (effect.kind === 'impact') {
        if (effect.batch) updateTrails(effect.batch, dt, fade, .06 - effect.group.position.y);
        for (const spark of effect.group.children) {
          if(spark.userData.wave){
            const t=Math.min(1,effect.age/.38);
            spark.scale.setScalar(.18+1.6*(1-(1-t)**3));
            spark.visible=t<1;
            continue;
          }
          if (spark === effect.batch) continue;
          spark.position.addScaledVector(spark.userData.velocity, dt);
          const velocity = spark.userData.velocity;
          velocity.y -= dt * 15;
          if (spark.position.y + effect.group.position.y < .06 && velocity.y < 0) {
            spark.position.y = .06 - effect.group.position.y;
            velocity.multiplyScalar(.56);
            velocity.y *= -1;
          }
          if (spark.userData.tumble) {
            spark.rotation.x += dt * spark.userData.tumble;
            spark.rotation.z += dt * 11;
            spark.scale.setScalar(Math.min(1, fade * 4));
          } else {
            spark.quaternion.setFromUnitVectors(upAxis, sparkDirection.copy(velocity).normalize());
            spark.scale.x = spark.scale.z = fade;
          }
        }
      } else {
        effect.group.scale.setScalar(.3 + effect.age * (effect.kind === 'pulse' ? (effect.range - .3) / .38 : 4));
      }
    }
  }

  const upAxis = new T.Vector3(0, 1, 0), sparkDirection = new T.Vector3();

  function setQuality(profile) {
    if (graphics === profile) return;
    graphics = profile;
    if (damageDetail !== profile.damage && movement.size) resetRobotViews();
    else clearEffects();
    damageDetail = profile.damage;
    machine?.traverse(obj => {
      if (obj.userData.trimSize != null) obj.visible = obj.userData.trimSize >= profile.trim;
    });
    currentScene?.userData.stadium?.setQuality(profile);
    scene.environment = profile.reflections ? reflections : null;
    for (const surface of materials.values()) {
      if (!surface.userData.brushed || !!surface.roughnessMap === profile.reflections) continue;
      surface.roughnessMap = profile.reflections ? brushed : null;
      surface.needsUpdate = true;
    }
    fill.intensity = profile.reflections ? 2.45 : 3.25;
    renderer.shadowMap.enabled = key.castShadow = !!profile.shadow;
    const shadowSize = profile.shadow || 512;
    if (key.shadow.mapSize.x !== shadowSize) {
      key.shadow.map?.dispose();
      key.shadow.map = null;
      key.shadow.mapSize.set(shadowSize, shadowSize);
    }
    previewClock = previewElapsed = 0;
    width = 0;
  }

  function render(dt, session, reducedMotion, cameraHeight = 'normal') {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    // Limit only idle previews. Keep input, driving and replays at full speed.
    if (!session && graphics.previewFps && state !== 'workshop') {
      const interval = 1 / graphics.previewFps;
      previewClock += dt;
      previewElapsed += dt;
      if (previewClock < interval && width === w && height === h) return;
      previewClock %= interval;
      dt = previewElapsed;
      previewElapsed = 0;
    }
    // Account for the narrower viewport on phones.
    const framing = state === 'garage' ? Math.max(1, .9 * h / w) : 1;
    const fov = framing === 1 ? 42 : T.MathUtils.radToDeg(2 * Math.atan(Math.tan(T.MathUtils.degToRad(21)) * framing));
    if (w !== width || h !== height || camera.fov !== fov) {
      camera.fov = fov;
      width = w;
      height = h;
      const density = renderDensity(graphics, w, h, window.devicePixelRatio || 1);
      if (renderer.getPixelRatio() !== density) renderer.setPixelRatio(density);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    if (session) {
      currentScene.userData.rails.forEach(({ rail, object }) => object.position.copy(railPosition(rail, session.elapsed)));
      for(const {spec,object} of currentScene.userData.spinners??[])object.rotation.y=spinnerAngle(spec,session.elapsed);
      const activeZone = zoneAt(session.venue, session.elapsed);
      currentScene.userData.zones.forEach(({ border, fill, fire }, index) => {
        fill.visible = !session.coop || session.venue !== 'dome';
        const current = index === activeZone;
        border.visible = fill.visible && (current||session.venue==='foundry');
        if(fire){fire.visible=current&&hazardLive(session.elapsed);fire.scale.set(1+.12*Math.sin(session.elapsed*21),.9+.20*Math.sin(session.elapsed*18),1+.12*Math.cos(session.elapsed*23))}
        fill.material.opacity = !current ? .08 : session.venue === 'foundry' && hazardLive(session.elapsed) ? .44 : .22;
      });
      drawRobots(session, reducedMotion);
      updateEffects(session, dt, reducedMotion);
      const follow = watchedRobot(session);
      const pos = follow.body.translation();
      const forward = rotate({ x: 0, y: 0, z: 1 }, follow.body.rotation());
      const heading = Math.atan2(forward.x, forward.z);
      const broadcast = currentScene.userData.stadium;
      const next = new T.Vector3();
      if (session.inspect != null) {
        const { part } = follow.modules[session.inspect];
        const point = moduleTransform(follow, part);
        const azimuth = heading + angle + Math.atan2(part.x, part.z);
        const loose = session.fragments.find(item => item.part === part);
        const radius = Math.max(5.25, Math.min(9.5, 5.35 * h / w)) * zoom;
        const pitch = Math.min(1.47, elevation + .12);
        target.set(point.x * .5 + pos.x * .5, point.y - .2, point.z * .5 + pos.z * .5);
        if (loose && !reducedMotion) {
          const age = session.elapsed - loose.born;
          const weight = Math.max(0, Math.min(age * 5, 1, (2.4 - age) * 1.25));
          target.lerp(loose.body.translation(), weight * .44);
        }
        next.set(target.x + Math.sin(azimuth) * Math.cos(pitch) * radius,
          target.y + Math.sin(pitch) * radius, target.z + Math.cos(azimuth) * Math.cos(pitch) * radius);
        next.x = T.MathUtils.clamp(next.x, -LIMIT + .3, LIMIT - .3);
        next.z = T.MathUtils.clamp(next.z, -LIMIT + .3, LIMIT - .3);
      } else {
        const rig = currentScene.userData;
        if (rig.follow !== follow || rig.inspection != null) {
          rig.follow = follow;
          rig.chase = {};
        }
        const { eye, aim } = chaseCamera(rig.chase, {
          pos, forward, upright: rotate({x:0,y:1,z:0}, follow.body.rotation()).y,
          rival: session.ffa ? null : session.opponent?.body.translation(),
          aspect: w / h,
          height: cameraHeight, dt, reducedMotion,
        });
        camera.position.copy(eye);
        target.copy(aim);
      }
      if (session.inspect != null) {
        if (currentScene.userData.inspection !== session.inspect || reducedMotion) camera.position.copy(next);
        else camera.position.lerp(next, 1 - Math.exp(-7 * dt));
      }
      currentScene.userData.inspection = session.inspect;
      currentScene.userData.updateWalls(camera.position);
      broadcast?.update(session, camera, reducedMotion);
    } else {
      if (state === 'garage') {
        showcaseTime += dt;
        if (spinning) angle += dt * .55;
        if (poseTarget) {
          const [yaw, pitch] = poseTarget;
          const delta = Math.atan2(Math.sin(yaw - angle), Math.cos(yaw - angle));
          const blend = reducedMotion ? 1 : 1 - Math.exp(-13 * dt);
          angle += delta * blend;
          elevation += (pitch - elevation) * blend;
          if (Math.abs(delta) + Math.abs(pitch - elevation) < .001) poseTarget = null;
        }
        // Move only the incoming bot and its shadow along screen X, leaving the stand still.
        const remaining = reducedMotion ? 0 : Math.max(0, 1 - showcaseTime / .32);
        machine.rotation.y=slide*.22*remaining**3;
        const offset = slide * showcaseDistance * .045 * remaining ** 3;
        machine.position.set(Math.cos(angle) * offset, 0, -Math.sin(angle) * offset);
        anchors.position.copy(machine.position);
        if (!reducedMotion) for (const model of machine.children) animate(model, 0, showcaseTime);
      }
      const paintDistance = machine.userData.paintDistance;
      const distance = (state === 'workshop' ? (paintDistance || 12.35) * Math.max(1, .86 * h / w)
        : showcaseDistance) * zoom;
      camera.position.set(Math.sin(angle) * Math.cos(elevation) * distance, Math.sin(elevation) * distance + .35,
        Math.cos(angle) * Math.cos(elevation) * distance);
      target.set(0, state === 'workshop' && !paintDistance ? .41 : .67, 0);
    }
    camera.lookAt(target);
    renderer.render(scene, camera);
    if (state === 'workshop') drawSelection(w, h);
  }

  function orbit(x, y) {
    poseTarget = null;
    spinning = false;
    slide = 0;
    angle -= x * .008;
    elevation = Math.min(savedView ? 1.55 : 1.47, Math.max(.27, elevation + y * .005));
  }

  const projection = new T.Vector3();
  function projectRobot(robot) {
    const group = movement.get(robot);
    if (!group) return null;
    projection.copy(group.position);
    projection.y += 1.85;
    projection.project(camera);
    if (Math.abs(projection.z) > 1 || Math.abs(projection.x) > .91 || Math.abs(projection.y) > .94) return null;
    return projection.set((projection.x + 1) * width / 2, (1 - projection.y) * height / 2, 0);
  }

  return { setMode, setDesign, setGhost, pick, setQuality, render, orbit, resetAngle, partIcon, botIcon, projectRobot, showcase, pose, resetPlayback: resetRobotViews,
    gridMove: (horizontal, vertical) => gridStep(angle, horizontal, vertical),
    zoom: delta => { zoom = Math.min(1.38, Math.max(.59, zoom * delta)); } };
}
