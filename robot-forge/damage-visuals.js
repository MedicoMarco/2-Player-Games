// Map the module's mounting position into its own rotated coordinate frame.
// The response is cosmetic and uses the same HP change in live play and replay.
export function impactResponse(part, lostFraction) {
  const angle = part.turn * Math.PI / 2;
  const radius = Math.max(1, Math.hypot(part.x, part.z));
  const side = (part.x * Math.cos(angle) - part.z * Math.sin(angle)) / radius;
  const front = (part.x * Math.sin(angle) + part.z * Math.cos(angle)) / radius;
  const strength = Math.min(1.3, Math.sqrt(Math.max(0, lostFraction) * 4));
  return { side, front, strength };
}

// Compress a corner and fold in the front face. Coordinates are normalized
// to each mesh so curved shells and rectangular panels share the same crease.
export function dentGeometry(source, stage, side, front = 1) {
  const strength = { scratched: .18, worn: .58, critical: 1, off: 1.18 }[stage];
  if (!strength) return source;
  const { width, height, depth } = source.parameters ?? {};
  const shape = source.type === 'BoxGeometry'
    ? new source.constructor(width, height, depth, 6, 3, 6) : source.clone();
  shape.computeBoundingBox();
  const { min, max } = shape.boundingBox;
  const w = max.x - min.x, h = max.y - min.y, d = max.z - min.z;
  if (Math.min(w,h,d) < .001) return source;
  const pos = shape.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const u = ((x - min.x) / w - .5) * side;
    const v = (y - min.y) / h, t = front < 0 ? (max.z - z) / d : (z - min.z) / d;
    const crease = Math.max(0, 1 - Math.abs(u - .15 + (v - .5) * .32) * 3);
    const crush = strength * (crease * .38 + Math.max(0, u) * .24);
    pos.setXYZ(i, x - side * w * .08 * strength * t * (u + .5),
      y - h * crush * v * (.28 + .72 * t), z - front * d * crush * t * (.45 + .55 * v));
  }
  shape.computeVertexNormals();
  shape.computeBoundingBox();
  shape.computeBoundingSphere();
  return shape;
}
