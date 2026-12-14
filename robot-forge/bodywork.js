import * as T from './vendor/three.module.min.js';
import { liveryOf, shellOf } from './workshop.js';

export function bodyStyle(parts) {
  const { accent, pattern } = liveryOf(parts);
  return {
    shell: shellOf(parts),
    accent, pattern,
    covered: new Set(parts.filter(p => p.level).map(p => p.x + ':' + p.z)),
  };
}

// Signed travel at each wheel, including the arc when pivoting on the spot.
// Projecting the change in position keeps stationary wheels still after braking.
export function wheelTravel(previous, point, forward) {
  if (!previous) return 0;
  const dx = point.x - previous.x, dy = point.y - previous.y, dz = point.z - previous.z;
  if (dx * dx + dy * dy + dz * dz > 4) return 0;
  return dx * forward.x + dy * forward.y + dz * forward.z;
}

export function createBodywork({ mesh, box, cylinder, chamfer, geometry, dark, rubber, steel, trim }) {
  // A folded sheet with a wider rear, clipped corners and a bevel along the rim.
  function panel(parent, width, length, nose, depth, y, color, rake = 0, x = 0, z = 0) {
    const shape = geometry(['panel', width, length, nose, depth].join(':'), () => {
      const w = width / 2, l = length / 2, n = w * nose;
      const cut = Math.min(.09, n * .52, l * .27);
      const outline = new T.Shape();
      outline.moveTo(-w + cut, l);
      for (const [px, py] of [[w-cut,l],[w,l-cut],[w*.97,l*.05],[n,-l+cut],
        [n-cut,-l],[-n+cut,-l],[-n,-l+cut],[-w*.97,l*.05],[-w,l-cut]]) outline.lineTo(px,py);
      outline.closePath();
      const g = new T.ExtrudeGeometry(outline, { depth, bevelEnabled: true, bevelSize: .014,
        bevelThickness: .014, bevelSegments: 1, steps: 1 });
      return g.translate(0, 0, -depth / 2).rotateX(-Math.PI / 2);
    });
    const plate = mesh(parent, shape, color, x, y, z, 'metal');
    plate.rotation.x = rake;
    return plate;
  }

  function tube(parent, key, points, radius, color) {
    const shape = geometry('tube:' + key, () => {
      const curve = new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)));
      return new T.TubeGeometry(curve, points.length * 3, radius, 7, false);
    });
    return mesh(parent, shape, color, 0, 0, 0, 'metal');
  }

  function fastener(parent, x, y, z) {
    cylinder(parent, .036, .021, x, y, z, trim, 'metal', 6);
    cylinder(parent, .016, .009, x, y + .011, z, dark, 'rough', 6);
  }

  function fan(parent, y, accent, animation, side) {
    const lip = geometry('intake-lip', () => new T.LatheGeometry(
      [[.286,.046],[.296,.087],[.316,.11],[.344,.114],[.371,.095],[.388,.015],[.362,-.018],[.286,.046]]
        .reverse().map(([r,h]) => new T.Vector2(r,h)), 32));
    mesh(parent, lip, steel, 0, y, 0, 'metal');
    cylinder(parent, .32, .052, 0, y, 0, steel, 'metal', 24);
    cylinder(parent, .293, .058, 0, y, 0, rubber, 'rough', 24);
    const group = new T.Group();
    group.position.y = y + .048;
    parent.add(group);
    const blades = geometry('shell-fan', () => {
      const positions = [];
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        const blade = (radius, offset, rise) => [Math.cos(a + offset) * radius, rise, Math.sin(a + offset) * radius];
        const p = blade(.06, 0, .008), q = blade(.254, .22, .015);
        const r = blade(.27, .61, -.015), s = blade(.074, .62, -.01);
        positions.push(...p, ...r, ...q, ...p, ...s, ...r);
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
      g.computeVertexNormals();
      return g;
    });
    mesh(group, blades, trim, 0, 0, 0, 'rough');
    cylinder(group, .088, .063, 0, .009, 0, accent, 'metal', 8);
    cylinder(group, .041, .073, 0, .01, 0, dark, 'metal', 6);
    const ring = geometry('shell-ring', () => new T.TorusGeometry(.329, .016, 6, 32));
    mesh(parent, ring, accent, 0, y + .115, 0, 'metal').rotation.x = Math.PI / 2;
    for (const sign of [-1, 1]) {
      box(parent, .024, .027, .61, sign * .112, y + .112, 0, dark).rotation.y = sign * .14;
    }
    animation.push({ obj: group, kind: 'fan', phase: side });
  }

  function vents(parent, y, animation, side, color) {
    box(parent, .44, .03, .48, 0, y, 0, rubber, 'rough');
    for (let i = 0; i < 4; i++) {
      const pivot = new T.Group();
      pivot.position.set(0, y + .024, .2 - i * .111);
      parent.add(pivot);
      box(pivot, .385, .024, .09, 0, 0, -.044, i ? color : trim);
      pivot.rotation.x = .18;
      animation.push({ obj: pivot, kind: 'vent', phase: side });
    }
  }

  function hood(design, style, paint, animation, covered, numbered) {
    const { shell, accent } = style;
    const sprint = shell === 'sprint', heavy = shell === 'bastion';
    chamfer(design, .945, .51, .95, 0, -.049, 0, rubber);
    panel(design, .92, .91, sprint ? .67 : .96, .13, .208, paint, sprint ? .076 : 0);
    for (const side of [-1, 1]) {
      const x = side * .373;
      const light = box(design, .245, .054, .036, side * .24, .106, .48, 0x9deaff, 'glow');
      light.rotation.z = side * .14;
      box(design, .197, .045, .032, side * .29, .034, -.477, 0xff4333, 'glow');
      if (covered) continue;
      const shoulder = new T.Group();
      shoulder.position.set(x, .263, -.01);
      shoulder.rotation.y = -side * (sprint ? .19 : .05);
      shoulder.rotation.x = sprint ? .17 : .045;
      design.add(shoulder);
      panel(shoulder, .135, .833, .54, heavy ? .135 : .089, .018, heavy ? steel : paint);
      const top = heavy ? .107 : .085;
      box(shoulder, .072, .014, .5, 0, top, 0, accent);
      for (const end of [-1, 1]) fastener(shoulder, 0, top, end * .32);
    }
    if (covered) return;
    panel(design, .61, .758, .88, .065, .287, dark);
    // Keep a flat centre patch for the arena number.
    if (numbered) return;
    if (heavy) {
      for (const z of [-.205, 0, .205]) panel(design, .51, .159, .86, .048, .36, paint, .18, 0, z);
    } else if (shell === 'turbine') {
      fan(design, .335, accent, animation, 1);
    } else {
      for (const side of [-1, 1]) {
        const slash = box(design, .31, .024, .083, side * .134, .345, .182, accent);
        slash.rotation.y = side * .49;
      }
      for (let i = -2; i <= 2; i++) box(design, .046, .022, .23, i * .091, .344, -.132, steel);
    }
  }

  function frame(design, style, paint, side) {
    // The exposed arches sit above the rolling tread.
    for (const sign of [-1,1]) {
      const rail = tube(design, 'arch', [[0,.01,-.4],[0,.24,-.33],[0,.32,-.21],
        [0,.32,.21],[0,.24,.33],[0,.01,.4]], .041, paint);
      rail.position.x = sign * .296;
      cylinder(design, .037, .59, 0, .295, .21 * sign, trim, 'metal', 10).rotation.z = Math.PI / 2;
      box(design, .062, .046, .68, 0, .32 + sign * .024, 0, sign === side ? style.accent : steel).rotation.y = sign * .94;
    }
    const hub = tube(design, 'brace', [[0,.24,-.3],[0,-.045,0],[0,.24,.3]], .034, steel);
    hub.position.x = side * .403;
    cylinder(design, .066, .096, side * .408, -.045, 0, style.accent, 'metal', 8).rotation.z = Math.PI / 2;
    box(design, .67, .073, .071, 0, .087, .4, dark);
    box(design, .46, .026, .024, 0, .086, .444, 0x86ecff, 'glow');
  }

  function nose(slope, style, paint) {
    const { shell, accent } = style;
    if (shell === 'sprint') {
      for (const side of [-1,1]) {
        const blade = panel(slope, .142, .75, .32, .034, .032, accent, .028, side * .196, -.043);
        blade.rotation.y = -side * .32;
      }
    } else if (shell === 'bastion') {
      for (const x of [-.22,0,.22]) {
        panel(slope, .184, .72, .87, .067, .052, steel, 0, x, -.04);
        fastener(slope,x,.102,-.29);
      }
      box(slope,.79,.089,.129,0,.052,.329,paint);
    } else if (shell === 'open') {
      for (const x of [-.26, .26]) {
        const rail = tube(slope, 'nose', [[0,0,-.38],[0,.072,-.25],[0,.072,.235],[0,0,.357]], .035, trim);
        rail.position.x = x;
      }
      box(slope, .58, .049, .079, 0, .066, -.16, accent);
    } else {
      panel(slope, .54, .39, .87, .031, .032, dark, 0, 0, -.071);
      for (let i = -2; i <= 2; i++) box(slope, .038, .037, .28, i * .086, .069, -.067, steel);
      box(slope,.47,.03,.036,0,.061,.16,accent);
    }
  }

  function fender(design, style, paint, animation, part, covered) {
    const { shell, accent } = style;
    const side = (Math.sign(part.turn % 2 ? -part.z : part.x) || 1) * (part.turn >= 2 ? -1 : 1);
    const heavy = shell === 'bastion';
    const sprint = shell === 'sprint';
    const tracked = ['track', 'racetrack', 'rocktrack', 'crawler', 'pivottrack'].includes(part.type);
    const twin = part.type === 'twinwheel';
    // Close the gap from the hub to the chassis without covering the rolling tread.
    const bracketX = twin ? 0 : -side * .404;
    box(design, twin ? .082 : .135, .465, .32, bracketX, .023, 0, dark);
    cylinder(design, .111, .49, -side * .24, -.18, 0, steel, 'metal', 12).rotation.z = Math.PI / 2;
    for (const z of [-.224, .224]) {
      box(design, twin ? .082 : .139, .287, .079, bracketX, .082, z, steel).rotation.x = z * 1.48;
    }
    const pod = new T.Group();
    design.add(pod);
    // The cover travels with its own wheel. Leave room for an upper deck attachment.
    if (covered) {
      panel(pod, .76, .86, .86, .042, .224, paint);
      return;
    }
    if (shell === 'open') return frame(design, style, paint, side);
    const slope = sprint ? .22 : .035;
    pod.position.set(0, sprint ? .291 : .257, 0);
    pod.rotation.x = slope;
    const nose = sprint ? .46 : heavy ? .93 : .77;
    if (heavy) {
      panel(pod, .932, .928, .97, .158, .063, steel);
      panel(pod, .86, .86, .95, .094, .174, paint);
      for (const end of [-1,1]) {
        panel(pod,.803,.116,.92,.097,.238,steel,0,0,end * .355);
        box(pod,.47,.02,.057,0,.307,end * .355,accent);
      }
    } else {
      panel(pod, .884, .886, nose, .13, 0, dark);
      panel(pod, .84, .858, nose, .055, .097, paint);
    }
    if (shell === 'turbine') {
      fan(pod, .154, accent, animation, side);
      for (const x of [-.31, .31]) fastener(pod, x, .15, -.323);
    } else {
      vents(pod, heavy ? .244 : .14, animation, side, heavy ? steel : dark);
      for (const sign of [-1, 1]) {
        const ridge = new T.Group();
        ridge.position.set(sign * .309, heavy ? .251 : .14, heavy ? 0 : -.053);
        ridge.rotation.y = -sign * (sprint ? .24 : .038);
        pod.add(ridge);
        panel(ridge, .096, heavy ? .536 : .67, heavy ? .98 : .57, .03, .014, sign === side ? accent : steel);
        if (heavy) for (const end of [-1, 1]) fastener(ridge, 0, .057, end * .205);
      }
    }
    if (heavy && !twin && !tracked) {
      // Continuous side skirt with an exposed hub and bright folded lower edge.
      const rail = geometry('shell-skirt', () => {
        const outline = new T.Shape();
        outline.moveTo(-.45, .22);
        for (const [x, y] of [[-.35,.34],[.35,.34],[.45,.22],[.45,-.233],[.31,-.282],
          [.26,-.072],[.14,.04],[-.14,.04],[-.26,-.072],[-.31,-.282],[-.45,-.233]]) outline.lineTo(x,y);
        outline.closePath();
        return new T.ExtrudeGeometry(outline, { depth: .058, bevelSize: .018,
          bevelThickness: .018, bevelSegments: 1 }).translate(0, 0, -.029).rotateY(Math.PI / 2);
      });
      mesh(design, rail, paint, side * .403, 0, 0, 'metal');
      box(design, .026, .089, .793, side * .45, .18, 0, dark);
      for (let i = -2; i <= 2; i++) {
        const band = box(design, .029, .091, .065, side * .454, .18, i * .132, i % 2 ? trim : accent);
        band.rotation.x = .42;
      }
    } else {
      const rail = panel(pod, .105, sprint ? .72 : .82, .74, .085, .047, trim, 0, side * .396, sprint ? -.112 : 0);
      rail.rotation.y = -side * (sprint ? .29 : .096);
      if (sprint) {
        const vane = panel(pod, .265, .62, .22, .042, .195, paint, .31, side * .338, -.139);
        vane.rotation.z = side * .97;
        const lip = panel(pod, .68, .156, .76, .044, .192, paint, .28, 0, -.371);
        box(lip, .541, .017, .038, 0, .039, -.029, accent);
        box(pod, .104, .192, .184, side * .307, .138, -.226, steel);
      }
    }
    const lamp = box(pod, heavy ? .55 : .335, .038, .024, 0, heavy ? .068 : .008, heavy ? .48 : .456, 0x99ecff, 'glow');
    lamp.rotation.z = sprint ? side * .065 : 0;
    box(pod, .453, .064, .059, 0, .002, -.448, rubber);
    box(pod, .305, .032, .017, 0, .003, -.483, 0xff3932, 'glow');
  }

  return { hood, fender, nose };
}
