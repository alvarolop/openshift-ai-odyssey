// The drawings, as SVG text. A planet is a circle of radius 50 with its center at 0,0.
export const INK = '#1d1b38';

// ---------- shapes ----------
const spot = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const oval = (x, y, rx, ry, color) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}"/>`;
const area = (d, color) => `<path d="${d}" fill="${color}"/>`;
const band = (d, color, width) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;

// Puts a drawing at x, y with a size.
export const place = (x, y, size, drawing) => `<g transform="translate(${x} ${y}) scale(${size})">${drawing}</g>`;

// ---------- planets: the color of the ball and what is painted on it ----------
export const PLANETS = {
  sun: {
    color: '#ffc533',
    details: [spot(-12, -12, 26, '#ffe07a'), area('M-50 24Q-20 10 6 26T50 22V50H-50Z', '#ff9f2e')],
  },
  mercury: {
    color: '#c9c2bd',
    details: [
      spot(-18, -16, 10, '#a39a96'),
      spot(16, 8, 14, '#a39a96'),
      spot(-12, 24, 7, '#a39a96'),
      spot(20, -26, 6, '#a39a96'),
    ],
  },
  venus: {
    color: '#f6b26b',
    details: [
      band('M-54 -20Q-20 -34 8 -18T54 -22', '#e08a3c', 9),
      band('M-54 6Q-24 -8 4 8T54 2', '#ffd6a0', 9),
      band('M-54 30Q-20 16 8 32T54 26', '#e08a3c', 9),
    ],
  },
  earth: {
    color: '#3f97f0',
    details: [
      area('M-46 -34C-30 -52 -2 -48 -4 -32S-22 -18 -22 -4S-46 6 -52 -8Z', '#57c785'),
      area('M10 -8C18 -24 44 -22 54 -10V18C44 14 40 26 32 36S14 34 16 20S4 4 10 -8Z', '#57c785'),
      area('M-34 22C-24 12 -6 18 -8 30S-20 44 -24 52S-46 34 -34 22Z', '#57c785'),
    ],
  },
  moon: {
    color: '#dfe3ee',
    details: [spot(-16, -12, 11, '#b9bfd1'), spot(18, 14, 13, '#b9bfd1'), spot(12, -26, 6, '#b9bfd1')],
  },
  mars: {
    color: '#ea6a4b',
    details: [
      area('M-22 -50H22Q10 -36 -4 -38T-22 -50Z', '#fff'),
      band('M-54 0Q-20 -14 4 2T54 -6', '#c24a30', 8),
      spot(-14, 24, 8, '#c24a30'),
      spot(22, 24, 5, '#c24a30'),
    ],
  },
  phobos: {
    color: '#b59a8c',
    details: [spot(-20, -10, 15, '#8f7467'), spot(16, 18, 9, '#8f7467'), spot(20, -22, 6, '#8f7467')],
  },
  deimos: {
    color: '#cdb89a',
    details: [spot(-14, 14, 12, '#a89274'), spot(20, -8, 8, '#a89274'), spot(-8, -24, 5, '#a89274')],
  },
  jupiter: {
    color: '#f3cfa2',
    details: [
      band('M-54 -24H54', '#cf8a5a', 11),
      band('M-54 2H54', '#cf8a5a', 8),
      band('M-54 28H54', '#b96f45', 11),
      oval(18, 16, 13, 8, '#d9482f'),
    ],
  },
  ganymede: {
    color: '#c9b59b',
    details: [
      band('M-50 -8Q-16 -22 6 -4T50 -10', '#a38b6d', 9),
      spot(-12, 20, 9, '#efe4d2'),
      spot(20, -26, 6, '#efe4d2'),
    ],
  },
  saturn: {
    color: '#f5d58a',
    ring: '#ffe9b0',
    details: [band('M-54 -18H54', '#dba94f', 9), band('M-54 10H54', '#e9bf69', 7), band('M-54 32H54', '#dba94f', 9)],
  },
  titan: {
    color: '#f3a93c',
    details: [band('M-54 -10Q-10 -24 54 -12', '#ffd27d', 10), band('M-54 20Q0 6 54 18', '#d9862a', 8)],
  },
  uranus: {
    color: '#8fe0e0',
    details: [band('M-18 -54Q-6 0 -18 54', '#c9f5f2', 9), band('M16 -54Q28 0 16 54', '#5fc4c8', 8)],
  },
  titania: {
    color: '#c4b6a6',
    details: [
      band('M-34 -38Q-6 -10 6 12T40 34', '#948473', 7),
      spot(18, -18, 9, '#e8ded0'),
      spot(-18, 18, 6, '#e8ded0'),
    ],
  },
  neptune: {
    color: '#4d74f0',
    details: [
      band('M-54 -16Q-16 -28 10 -14T54 -20', '#8fabff', 8),
      oval(-12, 12, 14, 8, '#2c4cc0'),
      band('M2 30H54', '#8fabff', 7),
    ],
  },
};

const PALE = '#e6e4ef'; // the details of the part that is not done yet
const OUTLINE = `<circle r="50" fill="none" stroke="${INK}" stroke-width="3" class="ol"/>`;
const WHOLE_RING = 'M-86 0A86 22 0 1 1 86 0A86 22 0 1 1 -86 0Z';
const FRONT_RING = 'M-86 0A86 22 0 0 0 86 0';

const ringLine = (d, color) => `
  <g transform="rotate(-16)" fill="none">
    <path d="${d}" stroke="${INK}" stroke-width="16"/>
    <path d="${d}" stroke="${color}" stroke-width="10"/>
  </g>`;

// The ring goes behind the ball first, and then its front half goes over it.
const paintedBall = (discId, color, details, ring) => `
  ${ring ? ringLine(WHOLE_RING, ring) : ''}
  <g clip-path="url(#${discId})">
    <circle r="50" fill="${color}"/>${details}
    <path d="M50 -50V50H-34A62 62 0 0 0 34 -50Z" fill="${INK}" opacity=".12"/>
  </g>
  ${ring ? OUTLINE + ringLine(FRONT_RING, ring) : ''}`;

let lastId = 0; // each drawing needs its own clip ids

// done: from 0 (white) to 1 (all in color). The color fills the planet from the bottom.
export function planet(id, done) {
  const {color, details, ring} = PLANETS[id];
  const disc = `disc-${++lastId}`;
  const filled = `filled-${lastId}`;
  const colored = details.join('');
  const pale = colored.replace(/#[0-9a-f]{3,6}/g, PALE);
  return `
    <g>
      <clipPath id="${disc}"><circle r="50"/></clipPath>
      <clipPath id="${filled}"><rect x="-110" y="${54 - 108 * done}" width="220" height="${108 * done + 2}"/></clipPath>
      ${paintedBall(disc, '#fff', pale, ring && '#fff')}
      <g clip-path="url(#${filled})">${paintedBall(disc, color, colored, ring)}</g>
      ${ring ? '' : OUTLINE}
    </g>`;
}

// ---------- the rest ----------
export function astronaut(crew, lookLeft = false) {
  const color = crew === 'p' ? '#f08a24' : '#2f7de1';
  return `
    <g transform="scale(${lookLeft ? -1 : 1} 1)" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-24" y="-2" width="48" height="34" rx="9" fill="#b9bfd1"/>
      <path d="M-14 6L-34 20L-28 30L-10 22Z" fill="#fff"/>
      <path d="M14 6L34 -14L42 -6L16 24Z" fill="#fff"/>
      <path d="M-14 36L-18 60H-3L0 44L3 60H18L14 36Z" fill="#fff"/>
      <rect x="-17" y="0" width="34" height="40" rx="10" fill="#fff"/>
      <rect x="-9" y="15" width="18" height="12" rx="3" fill="${color}"/>
      <circle cy="-20" r="23" fill="#fff"/>
      <rect x="-14" y="-32" width="31" height="23" rx="11" fill="${color}"/>
      <path d="M-6 -25H2" stroke="#fff"/>
    </g>`;
}

export const rocket = () => `
  <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
    <path d="M-6 22L0 40L6 22Z" fill="#ffc533"/>
    <path d="M-10 8L-22 24L-8 22ZM10 8L22 24L8 22Z" fill="#e00"/>
    <path d="M0 -34C16 -18 14 8 9 22H-9C-14 8 -16 -18 0 -34Z" fill="#fff"/>
    <circle cy="-6" r="6" fill="#8fd0ff"/>
  </g>`;

export const satellite = () => `
  <g stroke="${INK}" stroke-width="2">
    <path d="M-14 0H14"/>
    <rect x="-26" y="-7" width="15" height="14" fill="#8fb8ff"/>
    <rect x="11" y="-7" width="15" height="14" fill="#8fb8ff"/>
    <rect x="-6" y="-9" width="12" height="18" rx="2" fill="#fff"/>
  </g>`;
