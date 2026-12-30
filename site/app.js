// Starts the site: loads the missions, draws the page of the address (#map, #venus, #venus/notes) and reacts to clicks.
import {INK, planet} from './art.js';
import {escapeHtml, fixLinks, folder, toFragment} from './dom.js';
import {mapPage} from './map-page.js';
import {missionPage} from './mission-page.js';
import {STOPS, readMission} from './missions.js';
import {showNotes} from './notes.js';
import {STORAGE_KEY, clearProgress, donePart, loadProgress, progressText, setDone} from './progress.js';

const main = document.getElementById('main');
const strip = document.getElementById('strip');
const count = document.getElementById('count');
const previousButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const notes = document.getElementById('notes');

async function loadMission(stop) {
  let md = '';
  try {
    const response = await fetch(`${folder(stop)}README.md`, {cache: 'no-cache'});
    if (response.ok) md = await response.text();
  } catch {
    // no network: the mission shows a link to GitHub
  }
  const mission = readMission(stop, md);
  if (mission.problems.length) console.warn(folder(stop), mission.problems);
  return mission;
}
const missions = await Promise.all(STOPS.map(loadMission));
const findMission = id => missions.find(mission => mission.id === id);

// ---------- draw ----------
let page; // "map" or the id of a mission
let notesOpenedHere; // the notes were opened from the page of the mission, not with a direct link

const MAP_ICON = `
  <path d="M-55 26Q-27 -38 0 0T55 -26" fill="none" stroke="#e00" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 14"/>
  <g fill="#fff" stroke="${INK}" stroke-width="4"><circle cx="-55" cy="26" r="15"/><circle r="13"/><circle cx="55" cy="-26" r="15"/></g>`;

const stripItem = (id, name, icon) => `
  <li><a href="#${id}" ${id === page ? 'aria-current="page"' : ''}>
    <svg viewBox="-75 -58 150 116" aria-hidden="true">${icon}</svg>${escapeHtml(name)}
  </a></li>`;

const planetIcon = mission =>
  `<g transform="scale(${mission.orbits ? 0.66 : 1})">${planet(mission.id, donePart(mission))}</g>`;

function draw() {
  const mission = findMission(page);
  document.title = mission ? `${mission.topic} · OpenShift AI Odyssey` : 'OpenShift AI Odyssey';
  document.body.style.background = mission ? mission.color : '';

  const content = toFragment(mission ? missionPage(mission) : mapPage(missions));
  if (mission) {
    for (const box of content.querySelectorAll('.about, .crew, .measure')) fixLinks(box, mission, missions);
  }
  main.replaceChildren(content);

  count.textContent = progressText(missions);
  strip.innerHTML =
    stripItem('map', 'Map', MAP_ICON) + missions.map(m => stripItem(m.id, m.name, planetIcon(m))).join('');
  previousButton.disabled = !mission;
  nextButton.disabled = mission === missions.at(-1);
}

// ---------- move between pages ----------
function changePage(newPage, moveFocus) {
  const firstTime = !page;
  page = newPage;
  draw();
  const current = strip.querySelector('[aria-current]');
  strip.scrollLeft = current.offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + 30;
  if (firstTime) return;
  main.scrollTop = 0;
  scrollTo(0, 0);
  // the link that was used is gone, so the keyboard continues from the new title
  if (moveFocus && document.activeElement === document.body) main.querySelector('h1').focus({preventScroll: true});
}

const addressParts = () => location.hash.slice(1).split('/');

function readAddress() {
  const [id, section] = addressParts();
  const mission = findMission(id);
  const newPage = mission ? id : 'map';
  const samePage = newPage === page;
  if (!samePage) changePage(newPage, !section);

  if (mission && section) {
    notesOpenedHere = samePage;
    showNotes(mission, missions, section);
  } else if (notes.open) {
    notes.close();
  }
}

function step(by) {
  // the address changes before the page does, so two quick steps are never lost
  const index = missions.indexOf(findMission(addressParts()[0])) + by; // the map is -1
  if (index >= -1 && index < missions.length) location.hash = index < 0 ? 'map' : missions[index].id;
}

// ---------- events ----------
previousButton.onclick = () => step(-1);
nextButton.onclick = () => step(1);
document.getElementById('close').onclick = () => notes.close();
notes.onclick = event => {
  if (event.target === notes) notes.close(); // a click outside the window
};
// Leave the address as it was, so that "Back" does not open the notes again.
notes.onclose = () => {
  if (notes.open || !location.hash.includes('/')) return;
  if (notesOpenedHere) history.back();
  else location.replace(`#${page}`);
};

main.addEventListener('change', event => {
  const {key} = event.target.dataset;
  setDone(key, event.target.checked);
  draw();
  main.querySelector(`[data-key="${CSS.escape(key)}"]`).focus({preventScroll: true});
});

document.addEventListener('click', event => {
  if (!event.target.matches('.reset') || !confirm('Erase the progress saved in this browser?')) return;
  clearProgress();
  draw();
});

addEventListener('keydown', event => {
  if (notes.open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === 'ArrowRight') step(1);
  if (event.key === 'ArrowLeft') step(-1);
  if (event.key === 'Escape') location.hash = 'map';
});

// a task was ticked in another tab
addEventListener('storage', event => {
  if (event.key !== STORAGE_KEY) return;
  loadProgress();
  draw();
});

addEventListener('hashchange', readAddress);
loadProgress();
readAddress();
