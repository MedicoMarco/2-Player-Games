const block = (x, y, z, w, h, d, tilt = 0, avoid = true) => ({ x, y, z, w, h, d, tilt, avoid });

export const PRACTICE_BLOCKS = [
  block(-5, .44, 2, 2.8, .88, 2.8),
  block(5.7, .28, 4, 3.8, .26, 4, -.18, false),
  block(5.7, .37, 7.3, 3.8, .74, 2.7, 0, false),
];

export const VENUES = {
  forge: { name: 'Forge Hall', accent: 0xe9a75a, wall: 0x303b47, light: 0xffdfbd, blocks: [], rule: 'Das Industrieduell wird durch Trefferpunkte oder einen deaktivierten Kern entschieden.' },
  gates: {
    name: 'Schleusenwerk', accent: 0x57e8df, wall: 0x1b3d47, light: 0xd7faff,
    rule: 'Die Tore verengen den Durchgang in der Mitte. An den Außenbahnen fahren zwei Schlitten über die türkis markierten Schienen.',
    blocks: [],
    rails: [-1, 1].flatMap(side => [
      { ...block(side * 7.3, .64, 0, 2.8, 1.28, 1.55), center: side * 5.25, length: 2.05,
        phase: side * Math.PI / 2, speed: .85 },
      { ...block(side * 10, .45, side * 4.8, 1.68, .9, 2.32), axis: 'z', length: 4.8,
        phase: side * Math.PI / 2, speed: .72 },
    ]),
  },
  foundry: {
    name: 'Foundry', accent: 0xf29856, wall: 0x49332f, light: 0xffb895, rule: 'Die orange markierten Bodendüsen warnen vor dem nächsten Feuerstoß. Aktive Feuerzonen verursachen Hitzeschaden.',
    blocks: [block(-8, .55, 1, 2.8, 1.1, 1.8), block(8, .55, -1, 2.8, 1.1, 1.8)],
    zones: [{ x: -3.2, z: 0, r: 2.6 }, { x: 3.5, z: 0, r: 2.6 }, { x: 0, z: 5.2, r: 1.85 }],
  },
  rail: {
    name: 'Railworks', accent: 0xf5c862, wall: 0x393d38, light: 0xf9dfaa, rule: 'Zwei fahrende Schlitten kreuzen das Spielfeld. Die gelben Schienen markieren ihre Korridore.',
    blocks: [block(-8.5, .39, 3.6, 2.2, .78, 4), block(8.5, .39, -3.6, 2.2, .78, 4)],
    rails: [
      { ...block(-5.3, .46, -3.15, 2.65, .92, 1.45), length: 5.3, phase: -Math.PI / 2 },
      { ...block(5.3, .46, 3.15, 2.65, .92, 1.45), length: 5.3, phase: Math.PI / 2 },
    ],
  },
  yard: {
    name: 'Steel Yard', accent: 0xa5cc94, wall: 0x32433e, light: 0xf3edc6, rule: 'Die breite Mittelrampe und die Seitenrampen verlagern den Kontakt auf verschiedene Höhen.',
    blocks: [
      block(0, .34, 0, 5, .68, 3, 0, false),
      block(0, .242, -3.14, 5, .19, 3.4, -.20, false),
      block(0, .242, 3.14, 5, .19, 3.4, .20, false),
      block(-7.3, .31, .3, 2.6, .25, 4.5, -.14, false),
      block(7.3, .31, -.3, 2.6, .25, 4.5, .14, false),
    ],
  },
  dome: {
    name: 'Assembly Dome', accent: 0x79c6da, wall: 0x303e55, light: 0xc3e6ff, rule: 'Halte den markierten Bereich allein. Er wechselt alle 15 Sekunden und gibt 4 Punkte pro Sekunde.',
    blocks: [block(-6, .46, -3.3, 1.8, .92, 1.8), block(6, .46, 3.3, 1.8, .92, 1.8)],
    zones: [{ x: 0, z: 0, r: 3 }, { x: 5, z: -4, r: 2.6 }, { x: -5, z: 4, r: 2.6 }, { x: 0, z: 6.4, r: 2.6 }],
  },
  championship: {
    spinners: [{ x: 0, z: 0, radius: 2.45, speed: 1.15, phase: 0 }],
    name: 'Championship Arena', accent: 0xe7c280, wall: 0x3e3651, light: 0xe9dbff, rule: 'Ein rotierendes Vierarm-Hindernis in der Mitte erschwert den direkten Weg. Die markierte Kreisfläche zeigt seinen Bewegungsbereich.',
    blocks: [
      block(-5.3, .52, 0, 2.15, 1.04, 4.2), block(5.3, .52, 0, 2.15, 1.04, 4.2),
      block(-8.3, .36, -7, 2.5, .72, 1.7), block(8.3, .36, 7, 2.5, .72, 1.7),
    ],
  },
};

// Career circuits use the same colliders as ordinary arenas. Keep online room IDs stable.
const pair = make => [-1, 1].flatMap(make);
const shuttle = (x, z, side, length, speed) => ({
  ...block(x, .48, z + side * length, 2.3, .96, 1.65), axis: 'z', center: z,
  length, speed, phase: side * Math.PI / 2,
});
export const LEAGUE_TRACKS = [
  { id: 'dock', name: 'Frosthafen', accent: 0x68ecff, wall: 0x154567, light: 0xd5f6ff, emblem: 'I',
    rule: 'Vier Poller begrenzen die Seitenwege. Die Mitte bleibt frei.',
    blocks: pair(side => [-5, 5].map(z => block(side * 8, .53, z, 2.4, 1.06, 2.4))) },
  { id: 'greenway', name: 'Jadepark', accent: 0x52ffbf, wall: 0x0d423c, light: 0xd3ffed, emblem: 'II',
    rule: 'Zwei schräge Rampen führen an den Seiten auf die Außenbahn.',
    blocks: pair(side => [block(side * 5, .29, 0, 3.2, .22, 4.7, side * .17, false), block(side * 10, .56, -side * 5, 1.7, 1.12, 4)]) },
  { id: 'prism', name: 'Prisma', accent: 0xb19aff, wall: 0x372563, light: 0xe9ddff, emblem: 'III',
    rule: 'Zwei Schlitten fahren auf den violetten Bahnen in entgegengesetzte Richtungen.',
    blocks: pair(side => block(side * 8.6, .54, 0, 2, 1.08, 5.4)),
    rails: pair(side => shuttle(side * 4.4, 0, side, 5.2, .8)) },
  { id: 'skyline', name: 'Neonhöhe', accent: 0xff73cb, wall: 0x572242, light: 0xffdeef, emblem: 'IV',
    rule: 'Zwei erhöhte Brücken flankieren die schmale Mittelspur.',
    blocks: pair(side => [block(side * 4.5, .34, 0, 3.6, .68, 3, 0, false),
      ...pair(end => block(side * 4.5, .242, end * 3.14, 3.6, .19, 3.4, end * .2, false))]),
    rails: pair(side => shuttle(side * 9.5, 0, side, 6, 1)) },
  { id: 'summit', name: 'Goldkrone', accent: 0xffdb63, wall: 0x4c3729, light: 0xffebc6, emblem: 'V',
    rule: 'Zwei bewegliche Tore verengen den Weg ins Zentrum. Außen warten vier versetzte Pfeiler.',
    blocks: pair(side => [-1,1].map(end => block(side * 8, .64, end * 6.5, 2, 1.28, 2.8))),
    rails: pair(side => ({ ...block(side * 6, .56, side * 1.4, 2.6, 1.12, 2.3),
      center: side * 4.4, length: 1.6, phase: side * Math.PI / 2, speed: 1.05 })) },
];
export const ALL_ARENAS = { ...VENUES, ...Object.fromEntries(LEAGUE_TRACKS.map(track => [track.id, track])) };

export function zoneAt(venueId, time) {
  const zones = VENUES[venueId]?.zones;
  if (!zones) return -1;
  return Math.floor(time / (venueId === 'foundry' ? 6 : 15)) % zones.length;
}

export const spinnerAngle = (spec, time) => (spec.phase ?? 0) + time * spec.speed;
export const hazardLive = time => time % 6 >= 1.5 && time % 6 < 5.5;
export function railPosition(rail, time) {
  const value = (rail.center ?? 0) + Math.sin(time * (rail.speed ?? .65) + rail.phase) * rail.length;
  return rail.axis === 'z' ? { x: rail.x, y: rail.y, z: value } : { x: value, y: rail.y, z: rail.z };
}
export const railX = (rail, time) => railPosition(rail, time).x;
