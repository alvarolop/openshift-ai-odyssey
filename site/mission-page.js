// The page of one mission: explanation, tasks of both crews and the big planet.
import {astronaut, place, planet, rocket, satellite} from './art.js';
import {escapeHtml} from './dom.js';
import {CREWS} from './missions.js';
import {donePart, isDone} from './progress.js';

const taskItem = task => `
  <li><label>
    <input type="checkbox" data-key="${escapeHtml(task.key)}" ${isDone(task.key) ? 'checked' : ''}>
    <span><b>${task.title}</b>${task.text}</span>
  </label></li>`;

function crewBox(kind, crew, tasks) {
  if (!tasks.length) return '';
  return `
    <section class="crew ${crew} ${kind}">
      <h2>
        <svg viewBox="-25 -45 50 49" aria-hidden="true">${astronaut(crew)}</svg>
        ${CREWS[crew]} ${kind === 'lead' ? 'leads this mission' : 'helps'}
      </h2>
      <ul>${tasks.map(taskItem).join('')}</ul>
    </section>`;
}

const signLine = (label, {title, text}, icon) => `
  <p class="sign">
    <svg viewBox="-32 -22 64 44" aria-hidden="true">${icon}</svg>
    <span><b>${label}: ${title}</b><span class="detail">${text}</span></span>
  </p>`;
const extendedLine = extended =>
  signLine('Extended mission', extended, `<g transform="rotate(50) scale(.62)">${rocket()}</g>`);
const measureLine = measure => signLine('Measure it', measure, `<g transform="rotate(-20)">${satellite()}</g>`);

function picture(mission) {
  const size = mission.orbits ? 3.9 : 5; // the planet has a radius of 50 * size
  const feet = 380 - 50 * size; // the astronauts stand on top of it
  return `
    <svg viewBox="0 0 560 700" aria-hidden="true">
      <circle cx="330" cy="430" r="${50 * size + 70}" fill="#fff" opacity=".4"/>
      ${place(330, 430, size, planet(mission.id, donePart(mission)))}
      ${place(255, feet, 1.05, astronaut('p'))}
      ${place(405, feet, 1.05, astronaut('a', true))}
      ${mission.measure ? place(500, 95, 1.7, `<g transform="rotate(25)">${satellite()}</g>`) : ''}
    </svg>`;
}

export function missionPage(mission) {
  const helper = mission.crew === 'p' ? 'a' : 'p';
  return `
    <div class="mission">
      <div class="words">
        <p class="chapter">${escapeHtml(`${mission.chapter}: ${mission.name}`)}</p>
        <h1 tabindex="-1">${escapeHtml(mission.topic)}</h1>
        <p class="about">${mission.about}</p>
        ${crewBox('lead', mission.crew, mission.lead)}
        ${crewBox('help', helper, mission.help)}
        <div class="signs">
          ${mission.extended ? extendedLine(mission.extended) : ''}
          ${mission.measure ? measureLine(mission.measure) : ''}
        </div>
        <p class="more">
          <a href="#${mission.id}/notes">Full mission notes</a>
          <a href="#${mission.id}/houston">Houston, we have a problem</a>
        </p>
      </div>
      <div class="art">${picture(mission)}</div>
    </div>`;
}
