// The map of the journey: one drawing for wide screens and one for phones. The style shows the right one.
import {INK, astronaut, place, planet, rocket, satellite} from './art.js';
import {REPO, escapeHtml} from './dom.js';
import {CREWS, FIRST_OUTER} from './missions.js';
import {countDone, countTasks, donePart, mainRoute, nextStop, progressText} from './progress.js';

const INNER_COLOR = '#ffe0bd';
const OUTER_COLOR = '#cfe5ff';

// ---------- pieces that both maps use ----------
const MIDDLE = 'text-anchor="middle"';
const END = 'text-anchor="end"';
const LIGHT = 'class="light"';
const text = (x, y, size, words, attributes = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" ${attributes}>${escapeHtml(words)}</text>`;

const textLines = (x, y, size, lines, lineHeight, attributes) =>
  lines.map((line, i) => text(x, y + i * lineHeight, size, line, attributes)).join('');

function path(d, finished) {
  const look = finished ? 'stroke="#e00" stroke-width="7"' : `stroke="${INK}" stroke-width="3" stroke-dasharray="2 11"`;
  return `<path d="${d}" stroke-linecap="round" ${look}/>`;
}

const tiltedRocket = (x, y, size) => place(x, y, size, `<g transform="rotate(20)">${rocket()}</g>`);
const tiltedSatellite = (x, y, size) => place(x, y, size, `<g transform="rotate(45)">${satellite()}</g>`);

const planetOnMap = (mission, x, y, radius) => `
  <g transform="translate(${x} ${y})">
    <circle r="${radius + 9}" fill="#fff" opacity=".55"/>
    <g class="ball"><g transform="scale(${radius / 50})">${planet(mission.id, donePart(mission))}</g></g>
  </g>`;

// area: the part that reacts to a click, so that there is no gap between a planet and its name
const stopLink = (mission, area, inside) => `
  <a href="#${mission.id}">
    <title>${countDone(mission)} of ${countTasks(mission)} tasks done</title>
    <rect x="${area.x}" y="${area.y}" width="${area.width}" height="${area.height}" fill="transparent"/>
    ${inside}
  </a>`;

const svgMap = (name, width, height, inside) =>
  `<svg class="${name}" viewBox="0 0 ${width} ${height}" role="group" aria-label="Map of the journey">${inside}</svg>`;

// ---------- wide map: the route goes from left to right ----------
const ROUTE_Y = 300;
const INNER_BOX = 'x="20" y="20" width="730" height="520" rx="26"';

// x, y and size
const ASTEROIDS = [
  [782, 60, 9],
  [794, 118, 13],
  [774, 170, 8],
  [792, 226, 11],
  [776, 362, 12],
  [795, 420, 8],
  [780, 474, 13],
  [792, 520, 7],
];
const asteroid = ([x, y, r]) => `
  <path d="M${x - r} ${y - r * 0.3}L${x - r * 0.2} ${y - r}L${x + r} ${y - r * 0.4}L${x + r * 0.7} ${y + r * 0.8}L${x - r * 0.5} ${y + r}Z"
    fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;

const deepSpace = () => `
  <a href="${REPO}README.md#-deep-space" target="_blank" rel="noopener">
    <g transform="translate(1524 300) rotate(-25)" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round">
      <ellipse rx="40" ry="17" fill="#e8e0ff" stroke="none"/>
      <path d="M8 -3C20 -10 34 -4 30 5C25 15 -10 19 -34 8M-8 3C-20 10 -34 4 -30 -5C-25 -15 10 -19 34 -8"/>
      <ellipse rx="9" ry="6" fill="#fff"/>
    </g>
    ${text(1524, 452, 20, 'Deep space', MIDDLE)}
    ${text(1524, 476, 16, 'What is next', `${MIDDLE} ${LIGHT}`)}
  </a>`;

const systemTitle = (x, title, crew) =>
  place(x, 74, 0.62, astronaut(crew, true)) +
  text(x - 36, 70, 25, title, END) +
  text(x - 36, 94, 17, `${CREWS[crew]} leads`, `${END} ${LIGHT}`);

function wideStop(mission) {
  const [x, y, radius] = mission.map;
  const {label, measure, orbits, labelAbove} = mission;
  const orbitRadius = radius + 15;
  const ball = planetOnMap(mission, x, y, radius);
  let inside = '';
  if (measure) {
    inside += `<circle cx="${x}" cy="${y}" r="${orbitRadius}" fill="none" stroke="${INK}" stroke-width="1.5" opacity=".5"/>`;
  }
  inside += mission.id === 'sun' ? `<g clip-path="url(#inner)">${ball}</g>` : ball; // the sun is cut by the box
  if (measure) inside += tiltedSatellite(x + orbitRadius * 0.707, y - orbitRadius * 0.707, 0.8);

  if (orbits) {
    if (labelAbove) {
      inside += text(x, y - 57, 18, label.join(' '), MIDDLE) + text(x, y - 41, 14, 'optional', `${MIDDLE} ${LIGHT}`);
      return stopLink(mission, {x: x - 38, y: y - 75, width: 76, height: 75 + radius}, inside);
    }
    const twoLines = label.length > 1;
    inside += textLines(x + 36, y + (twoLines ? -2 : 6), 18, label, 20);
    inside += text(x + 36, y + (twoLines ? 37 : 25), 14, 'optional', LIGHT);
    return stopLink(mission, {x: x - radius, y: y - radius, width: 145, height: 2 * radius + 10}, inside);
  }
  const chapter = mission.chapter.replace(/^Mission (\d+)/, `$1 · ${mission.name}`);
  inside += text(x, 428, 15, chapter, `${MIDDLE} ${LIGHT}`) + textLines(x, 453, 19.5, label, 22, MIDDLE);
  return stopLink(mission, {x: x - 60, y: y - radius, width: 120, height: 480 - y + radius}, inside);
}

function wideMap(missions) {
  const route = mainRoute(missions);
  const next = nextStop(missions);
  let map = `
    <clipPath id="inner"><rect ${INNER_BOX}/></clipPath>
    <rect ${INNER_BOX} fill="${INNER_COLOR}"/>
    <rect x="820" y="20" width="630" height="520" rx="26" fill="${OUTER_COLOR}"/>`;
  map += systemTitle(712, 'Inner system', 'p') + systemTitle(1412, 'Outer system', 'a');
  map += ASTEROIDS.map(asteroid).join('');

  route.slice(1).forEach((mission, i) => {
    const previous = route[i];
    map += path(`M${previous.map[0]} ${ROUTE_Y}H${mission.map[0]}`, donePart(previous) === 1);
  });
  map += path(`M${route.at(-1).map[0]} ${ROUTE_Y}H1500`) + deepSpace();

  for (const mission of missions) {
    if (mission.orbits) {
      const [x, y, radius] = mission.map;
      const [parentX, parentY, parentRadius] = missions.find(m => m.id === mission.orbits).map;
      const length = Math.hypot(parentX - x, parentY - y);
      const point = distance => `${x + ((parentX - x) * distance) / length} ${y + ((parentY - y) * distance) / length}`;
      map += path(`M${point(radius + 8)}L${point(length - parentRadius - 6)}`);
    }
    map += wideStop(mission);
  }
  if (next) {
    const [x, , radius] = next.map;
    map +=
      next.id === 'sun'
        ? tiltedRocket(x + radius * 0.75, 294 - radius, 0.95)
        : tiltedRocket(x - radius * 0.8, 282 - radius, 0.95);
  }
  map +=
    place(560, 574, 0.8, satellite()) +
    text(592, 580, 17, 'Stops with a satellite also teach you what to measure', LIGHT);
  return svgMap('wide', 1590, 600, map);
}

// ---------- tall map: the route goes from top to bottom ----------
const TALL_STEP = 112;
const tallRadius = mission => Math.min(46, mission.map[2] * 0.75);

function tallStop(mission, routeY, missions) {
  const {label, measure, orbits} = mission;
  const moons = orbits ? missions.filter(m => m.orbits === orbits) : [];
  const width = moons.length > 1 ? 72 : 125; // two moons of the same planet go side by side
  const x = orbits ? 322 + (moons.indexOf(mission) - (moons.length - 1) / 2) * width : 70;
  const y = orbits ? routeY[orbits] - 12 : routeY[mission.id];
  const radius = orbits ? 17 : tallRadius(mission);
  let inside = planetOnMap(mission, x, y, radius);
  if (measure) inside += tiltedSatellite(x + radius * 0.85, y - radius * 0.85, 0.6);

  if (orbits) {
    inside += text(x, y + 36, 13, label.join(' '), MIDDLE) + text(x, y + 51, 12, 'optional', `${MIDDLE} ${LIGHT}`);
    return stopLink(mission, {x: x - width / 2, y: y - 30, width, height: 90}, inside);
  }
  inside += text(138, y - 14, 13, `${mission.chapter}: ${mission.name}`, LIGHT) + textLines(138, y + 6, 17, label, 19);
  return stopLink(mission, {x: 10, y: y - 48, width: 255, height: 96}, inside);
}

function tallMap(missions) {
  const route = mainRoute(missions);
  const next = nextStop(missions);
  const routeY = {};
  let y = TALL_STEP;
  let innerHeight = 0;
  for (const mission of route) {
    if (mission.id === FIRST_OUTER) {
      innerHeight = y - 40;
      y += 88; // room for the title of the outer system
    }
    routeY[mission.id] = y;
    y += TALL_STEP;
  }
  const outerTop = innerHeight + 8;
  const systemTitle = (top, crew) =>
    place(118, top + 38, 0.42, astronaut(crew)) + text(146, top + 44, 19, `${CREWS[crew]} leads`);

  let map = `
    <rect width="400" height="${innerHeight}" rx="18" fill="${INNER_COLOR}"/>
    <rect y="${outerTop}" width="400" height="${y - innerHeight - 50}" rx="18" fill="${OUTER_COLOR}"/>`;
  map += systemTitle(0, 'p') + systemTitle(outerTop, 'a');
  route.slice(1).forEach((mission, i) => {
    const previous = route[i];
    map += path(`M70 ${routeY[previous.id]}V${routeY[mission.id]}`, donePart(previous) === 1);
  });
  map += missions.map(mission => tallStop(mission, routeY, missions)).join('');
  if (next) map += tiltedRocket(70 - tallRadius(next) * 0.8, routeY[next.id] - tallRadius(next) - 4, 0.6);
  return svgMap('tall', 400, y - 40, map);
}

// ---------- page ----------
export function mapPage(missions) {
  const next = nextStop(missions);
  const started = missions.some(mission => countDone(mission) > 0);
  return `
    <div class="map">
      <header>
        <div>
          <h1 tabindex="-1">OpenShift AI Odyssey</h1>
          <p>A journey to learn Red Hat OpenShift AI, one planet at a time. Go solo or with somebody from the other crew, and color the map as you go.</p>
        </div>
        ${next ? `<a class="start" href="#${next.id}">${started ? 'Continue' : 'Start'}: ${escapeHtml(next.name)}</a>` : '<b>Journey complete</b>'}
        <p class="progress">${progressText(missions)}<button class="reset">Start again</button></p>
      </header>
      ${wideMap(missions)}
      ${tallMap(missions)}
    </div>`;
}
