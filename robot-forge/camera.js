// The rig follows the chassis at a fixed pitch. The renderer cuts away
// the near side of the arena when the camera travels beyond the wall.
export function chaseCamera(state, { pos, forward, rival, aspect, height, dt, reducedMotion }) {
  const raw = Math.hypot(forward.x, forward.z) < .16 ? state.yaw ?? 0 : Math.atan2(forward.x, forward.z);
  const angle = state.yaw ?? raw;
  const delta = Math.atan2(Math.sin(raw - angle), Math.cos(raw - angle));
  state.yaw = angle + delta * (reducedMotion ? 1 : 1 - Math.exp(-13 * dt));
  const fx = Math.sin(state.yaw), fz = Math.cos(state.yaw);
  const portrait = Math.max(0, Math.min(1, (1.1 - aspect) * 2.5));
  const radius = 9.12 + portrait * 1.65;
  const pitch = height === 'high' ? .85 : height === 'raised' ? .57 : height === 'low' ? .32 : .445;
  const boom = Math.cos(pitch) * radius;
  const rise = Math.sin(pitch) * radius;
  const y = .54 + Math.max(0, Math.min(2, pos.y - .54)) * .65;
  const x = pos.x - fx * boom, z = pos.z - fz * boom;
  const lead = 1.7 + portrait * .27;
  let lateral = 0;
  if (rival) {
    const dx = rival.x - pos.x, dz = rival.z - pos.z;
    const distance = Math.hypot(dx, dz);
    const nearby = Math.max(0, Math.min(1, (10 - distance) / 5));
    lateral = Math.max(-1.2, Math.min(1.2, (dx * fz - dz * fx) * .32)) * nearby;
  }
  return {
    eye: { x, y: y + rise, z },
    aim: { x: pos.x + fx * lead + fz * lateral, y: y + .48,
      z: pos.z + fz * lead - fx * lateral },
  };
}
