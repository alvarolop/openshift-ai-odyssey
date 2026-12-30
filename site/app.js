import {STOPS, FIRST_OUTER, readMission} from './missions.js';
import {marked} from './marked.esm.js';
import {INK, planet, astro, rocket, sat, at} from './art.js';

const REPO = 'https://github.com/alvarolop/openshift-ai-odyssey/blob/main/';
const CREW = {p: 'Platform crew', a: 'App crew'};
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
const folder = m => `missions/${m.dir}/`;

const missions = await Promise.all(STOPS.map(async stop => {
  let md = '';
  try {
    const answer = await fetch(`${folder(stop)}README.md`, {cache: 'no-cache'});
    if (answer.ok) md = await answer.text();
  } catch { /* no network: the mission shows a link to GitHub */ }
  const m = readMission(stop, md);
  if (m.problems.length) console.warn(folder(stop), m.problems);
  return m;
}));
const find = id => missions.find(m => m.id === id);
const route = missions.filter(m => !m.orbits);

// ---------- progress: titles of the finished tasks, kept only in this browser ----------
const KEY = 'openshift-ai-odyssey';
let done;
const load = () => { try { done = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch { done = new Set(); } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch { /* private window: works until you close it */ } };
const tasks = m => [...m.lead, ...m.help];
const ticked = m => tasks(m).filter(t => done.has(t.key)).length;
const part = m => ticked(m) / (tasks(m).length || 1);
const next = () => route.find(m => part(m) < 1);
const countText = () => `${route.filter(m => part(m) === 1).length} of ${route.length} stops done`;

// ---------- map ----------
const text = (x, y, size, words, more = '') => `<text x="${x}" y="${y}" font-size="${size}" ${more}>${esc(words)}</text>`;
const MIDDLE = 'text-anchor="middle"', END = 'text-anchor="end"', LIGHT = 'class="light"';
const path = (d, finished) => `<path d="${d}" stroke-linecap="round" ${finished ? 'stroke="#e00" stroke-width="7"' : `stroke="${INK}" stroke-width="3" stroke-dasharray="2 11"`}/>`;
const ship = (x, y, size) => at(x, y, size, `<g transform="rotate(20)">${rocket()}</g>`);
const satellite = (x, y, size) => at(x, y, size, `<g transform="rotate(45)">${sat()}</g>`);
const ball = (m, x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r + 9}" fill="#fff" opacity=".55"/><g class="ball"><g transform="scale(${r / 50})">${planet(m.id, part(m))}</g></g></g>`;
// area: x, y, width and height that react to a click, so that there is no gap between a planet and its name
const stopLink = (m, [x, y, w, h], inside) => `<a href="#${m.id}"><title>${ticked(m)} of ${tasks(m).length} tasks done</title><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>${inside}</a>`;
const svgMap = (name, w, h, inside) => `<svg class="${name}" viewBox="0 0 ${w} ${h}" role="group" aria-label="Map of the journey">${inside}</svg>`;

const ROCKS = [[782, 60, 9], [794, 118, 13], [774, 170, 8], [792, 226, 11], [776, 362, 12], [795, 420, 8], [780, 474, 13], [792, 520, 7]];
const rock = ([x, y, r]) => `<path d="M${x - r} ${y - r * .3}L${x - r * .2} ${y - r}L${x + r} ${y - r * .4}L${x + r * .7} ${y + r * .8}L${x - r * .5} ${y + r}Z" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
const deepSpace = () => `<a href="${REPO}README.md#-deep-space" target="_blank" rel="noopener"><g transform="translate(1524 300) rotate(-25)" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"><ellipse rx="40" ry="17" fill="#e8e0ff" stroke="none"/><path d="M8 -3C20 -10 34 -4 30 5C25 15 -10 19 -34 8M-8 3C-20 10 -34 4 -30 -5C-25 -15 10 -19 34 -8"/><ellipse rx="9" ry="6" fill="#fff"/></g>${text(1524, 452, 20, 'Deep space', MIDDLE)}${text(1524, 476, 16, 'What is next', `${MIDDLE} ${LIGHT}`)}</a>`;
const system = (x, title, crew) => at(x, 74, .62, astro(crew, 1)) + text(x - 36, 70, 25, title, END) + text(x - 36, 94, 17, `${CREW[crew]} leads`, `${END} ${LIGHT}`);

function wideMap() {
  const inner = 'x="20" y="20" width="730" height="520" rx="26"', here = next();
  let g = `<clipPath id="inner"><rect ${inner}/></clipPath><rect ${inner} fill="#ffe0bd"/><rect x="820" y="20" width="630" height="520" rx="26" fill="#cfe5ff"/>`;
  g += system(712, 'Inner system', 'p') + system(1412, 'Outer system', 'a') + ROCKS.map(rock).join('');
  route.slice(1).forEach((m, i) => { g += path(`M${route[i].map[0]} 300H${m.map[0]}`, part(route[i]) === 1); });
  g += path('M1386 300H1500') + deepSpace();
  for (const m of missions) {
    const [x, y, r] = m.map, two = m.label.length > 1, orbit = (r + 15) * .707;
    if (m.orbits) g += path(`M${x} ${y + r + 8}V${300 - find(m.orbits).map[2] - 6}`);
    let s = m.measure ? `<circle cx="${x}" cy="${y}" r="${r + 15}" fill="none" stroke="${INK}" stroke-width="1.5" opacity=".5"/>` : '';
    s += m.id === 'sun' ? `<g clip-path="url(#inner)">${ball(m, x, y, r)}</g>` : ball(m, x, y, r);
    if (m.measure) s += satellite(x + orbit, y - orbit, .8);
    s += m.orbits
      ? m.label.map((l, i) => text(x + 36, y + (two ? -2 : 6) + i * 20, 18, l)).join('') + text(x + 36, y + (two ? 37 : 25), 14, 'optional', LIGHT)
      : text(x, 428, 15, m.chapter.replace(/^Mission (\d+)/, `$1 · ${m.name}`), `${MIDDLE} ${LIGHT}`) + m.label.map((l, i) => text(x, 453 + i * 22, 19.5, l, MIDDLE)).join('');
    g += stopLink(m, m.orbits ? [x - r, y - r, 145, 2 * r + 10] : [x - 60, y - r, 120, 480 - y + r], s);
  }
  if (here) { const [x, , r] = here.map; g += here.id === 'sun' ? ship(x + r * .75, 294 - r, .95) : ship(x - r * .8, 282 - r, .95); }
  g += at(560, 574, .8, sat()) + text(592, 580, 17, 'Stops with a satellite also teach you what to measure', LIGHT);
  return svgMap('wide', 1590, 600, g);
}

function tallMap() {
  const size = m => Math.min(46, m.map[2] * .75), ys = {}, here = next();
  let y = 112, belt = 0, g = '';
  for (const m of route) { if (m.id === FIRST_OUTER) { belt = y - 40; y += 88; } ys[m.id] = y; y += 112; }
  const crewTitle = (top, crew) => at(118, top + 38, .42, astro(crew)) + text(146, top + 44, 19, `${CREW[crew]} leads`);
  g += `<rect width="400" height="${belt}" rx="18" fill="#ffe0bd"/><rect y="${belt + 8}" width="400" height="${y - belt - 50}" rx="18" fill="#cfe5ff"/>` + crewTitle(0, 'p') + crewTitle(belt + 8, 'a');
  route.slice(1).forEach((m, i) => { g += path(`M70 ${ys[route[i].id]}V${ys[m.id]}`, part(route[i]) === 1); });
  for (const m of missions) {
    const x = m.orbits ? 322 : 70, my = m.orbits ? ys[m.orbits] - 12 : ys[m.id], r = m.orbits ? 17 : size(m);
    g += stopLink(m, m.orbits ? [270, my - 30, 125, 90] : [10, my - 48, 255, 96], ball(m, x, my, r) + (m.measure ? satellite(x + r * .85, my - r * .85, .6) : '') + (m.orbits
      ? text(x, my + 36, 13, m.label.join(' '), MIDDLE) + text(x, my + 51, 12, 'optional', `${MIDDLE} ${LIGHT}`)
      : text(138, my - 14, 13, `${m.chapter}: ${m.name}`, LIGHT) + m.label.map((l, i) => text(138, my + 6 + i * 19, 17, l)).join('')));
  }
  if (here) g += ship(70 - size(here) * .8, ys[here.id] - size(here) - 4, .6);
  return svgMap('tall', 400, y - 40, g);
}

const mapPage = () => {
  const here = next();
  return `<div class="map"><header><div><h1 tabindex="-1">OpenShift AI Odyssey</h1><p>A journey to learn Red Hat OpenShift AI, one planet at a time. Go solo or with somebody from the other crew, and color the map as you go.</p></div>
    ${here ? `<a class="start" href="#${here.id}">${done.size ? 'Continue' : 'Start'}: ${esc(here.name)}</a>` : '<b>Journey complete</b>'}
    <p class="progress">${countText()}<button class="reset">Start again</button></p></header>${wideMap()}${tallMap()}</div>`;
};

// ---------- mission ----------
function missionPage(m) {
  const box = (kind, crew) => m[kind].length ? `<section class="crew ${crew} ${kind}">
    <h2><svg viewBox="-25 -45 50 49" aria-hidden="true">${astro(crew)}</svg>${CREW[crew]} ${kind === 'lead' ? 'leads this mission' : 'helps'}</h2>
    <ul>${m[kind].map(t => `<li><label><input type="checkbox" data-key="${esc(t.key)}" ${done.has(t.key) ? 'checked' : ''}><span><b>${t.title}</b>${t.text}</span></label></li>`).join('')}</ul></section>` : '';
  const size = m.orbits ? 3.9 : 5, feet = 380 - 50 * size;
  return `<div class="mission"><div class="words">
    <p class="chapter">${esc(`${m.chapter}: ${m.name}`)}</p><h1 tabindex="-1">${esc(m.topic)}</h1><p class="about">${m.about}</p>
    ${box('lead', m.crew)}${box('help', m.crew === 'p' ? 'a' : 'p')}
    ${m.measure ? `<p class="measure"><svg viewBox="-32 -22 64 44" aria-hidden="true"><g transform="rotate(-20)">${sat()}</g></svg><span><b>Measure it: ${m.measure.question}</b><br>${m.measure.text}</span></p>` : ''}
    <p class="more"><a href="#${m.id}/notes">Full mission notes</a><a href="#${m.id}/houston">Houston, we have a problem</a></p></div>
    <div class="art"><svg viewBox="0 0 560 700" aria-hidden="true"><circle cx="330" cy="430" r="${50 * size + 70}" fill="#fff" opacity=".4"/>
    ${at(330, 430, size, planet(m.id, part(m)))}${at(255, feet, 1.05, astro('p'))}${at(405, feet, 1.05, astro('a', 1))}${m.measure ? at(500, 95, 1.7, `<g transform="rotate(25)">${sat()}</g>`) : ''}</svg></div></div>`;
}

// Inside a template nothing loads yet, so links and images can be fixed before the browser asks for them.
const template = html => Object.assign(document.createElement('template'), {innerHTML: html}).content;

// Links in a README are relative to its folder. Links to another mission stay in the site; the rest open GitHub.
function fixLinks(box, m) {
  for (const a of box.querySelectorAll('a[href]')) {
    const url = new URL(a.getAttribute('href'), `${REPO}${folder(m)}README.md`);
    const other = missions.find(x => url.href.split('#')[0] === `${REPO}${folder(x)}README.md`);
    if (other && other !== m) a.href = `#${other.id}`;
    else Object.assign(a, {href: url.href, target: '_blank', rel: 'noopener'});
  }
  for (const img of box.querySelectorAll('img')) img.src = new URL(img.getAttribute('src'), new URL(folder(m), location.href));
}

// ---------- notes: the README in a window. #venus/houston opens it at the section with that word ----------
function showNotes(m, section) {
  const box = template(m.md
    ? marked.parse(m.md.replace(/^\s*# .+/, '')).replace(/\[!(\w+)\]\s*/g, (_, kind) => kind === 'NOTE' ? '' : `<b>${kind[0]}${kind.slice(1).toLowerCase()}.</b> `)
    : '<p>The notes could not be loaded. Try again later, or open them on GitHub.</p>');
  box.querySelectorAll('input').forEach(i => i.remove()); // the boxes of "Done when" cannot be ticked here
  fixLinks(box, m);
  const heads = [...box.querySelectorAll('h2')];
  $('text').replaceChildren(box);
  $('jump').replaceChildren(...heads.map(h => {
    const b = document.createElement('button');
    b.textContent = h.textContent.replace(/^\P{L}+/u, '');
    b.onclick = () => h.scrollIntoView();
    return b;
  }));
  $('notes-title').textContent = `${m.name}: ${m.topic}`;
  $('github').href = `${REPO}${folder(m)}README.md`;
  if (!$('notes').open) $('notes').showModal();
  $('text').scrollTop = 0;
  heads.find(h => h.textContent.toLowerCase().includes(section))?.scrollIntoView();
}

// ---------- pages: #map, #venus, #venus/notes ----------
let page, openedHere;
function draw() {
  const m = find(page);
  document.body.style.background = m ? m.color : '';
  document.title = `${m ? `${m.topic} · ` : ''}OpenShift AI Odyssey`;
  const content = template(m ? missionPage(m) : mapPage());
  if (m) for (const box of content.querySelectorAll('.about, .crew, .measure')) fixLinks(box, m);
  $('main').replaceChildren(content);
  $('count').textContent = countText();
  const link = (id, name, icon) => `<li><a href="#${id}" ${id === page ? 'aria-current="page"' : ''}><svg viewBox="-75 -58 150 116" aria-hidden="true">${icon}</svg>${esc(name)}</a></li>`;
  $('strip').innerHTML = link('map', 'Map', `<path d="M-55 26Q-27 -38 0 0T55 -26" fill="none" stroke="#e00" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 14"/><g fill="#fff" stroke="${INK}" stroke-width="4"><circle cx="-55" cy="26" r="15"/><circle r="13"/><circle cx="55" cy="-26" r="15"/></g>`)
    + missions.map(x => link(x.id, x.name, `<g transform="scale(${x.orbits ? .66 : 1})">${planet(x.id, part(x))}</g>`)).join('');
  $('prev').disabled = !m;
  $('next').disabled = m === missions.at(-1);
}
function go() {
  const [id, section] = location.hash.slice(1).split('/'), m = find(id), before = page;
  page = m ? id : 'map';
  if (page !== before) {
    draw();
    const strip = $('strip'), current = strip.querySelector('[aria-current]');
    strip.scrollLeft = current.offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + 30;
    if (before) {
      $('main').scrollTop = 0;
      scrollTo(0, 0);
      if (document.activeElement === document.body && !section) $('main').querySelector('h1').focus({preventScroll: true}); // the link that was used is gone
    }
  }
  if (m && section) { openedHere = page === before; showNotes(m, section); }
  else if ($('notes').open) $('notes').close();
}
const step = by => {
  const i = missions.indexOf(find(page)) + by;
  if (i < missions.length && i >= -1) location.hash = i < 0 ? 'map' : missions[i].id;
};

$('prev').onclick = () => step(-1);
$('next').onclick = () => step(1);
$('close').onclick = () => $('notes').close();
$('notes').onclick = e => { if (e.target === $('notes')) $('notes').close(); };
// leave the address as it was, so that "Back" does not open the notes again
$('notes').onclose = () => {
  if ($('notes').open || !location.hash.includes('/')) return;
  if (openedHere) history.back(); else location.replace(`#${page}`);
};
$('main').addEventListener('change', e => {
  const {key} = e.target.dataset;
  if (e.target.checked) done.add(key); else done.delete(key);
  save();
  draw();
  $('main').querySelector(`[data-key="${CSS.escape(key)}"]`).focus({preventScroll: true});
});
document.addEventListener('click', e => {
  if (!e.target.matches('.reset') || !confirm('Erase the progress saved in this browser?')) return;
  done.clear();
  save();
  draw();
});
addEventListener('keydown', e => {
  if ($('notes').open || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'Escape') location.hash = 'map';
});
addEventListener('storage', e => { if (e.key === KEY) { load(); draw(); } }); // ticked in another tab
addEventListener('hashchange', go);
load();
go();
