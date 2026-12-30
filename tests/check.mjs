// Fast check of the missions, without a browser: node tests/check.mjs
import fs from 'node:fs';
import path from 'node:path';
import {PLANETS} from '../site/art.js';
import {STOPS, FIRST_OUTER, readMission} from '../site/missions.js';

const root = path.join(import.meta.dirname, '..'),
  errors = [],
  warnings = [];
const folders = fs.readdirSync(`${root}/missions`).filter(f => fs.statSync(`${root}/missions/${f}`).isDirectory());
for (const f of folders)
  if (!STOPS.some(s => s.dir === f)) errors.push(`missions/${f}: not in the list of site/missions.js`);

STOPS.forEach((stop, i) => {
  if (!PLANETS[stop.id]) errors.push(`${stop.id}: no drawing in site/art.js`);
  const file = `missions/${stop.dir}/README.md`;
  if (!fs.existsSync(`${root}/${file}`)) return errors.push(`${file}: does not exist`);
  const md = fs.readFileSync(`${root}/${file}`, 'utf8'),
    m = readMission(stop, md);
  errors.push(...m.problems.map(p => `${file}: ${p}`));
  const crew = i < STOPS.findIndex(s => s.id === FIRST_OUTER) ? 'p' : 'a';
  if (m.lead.length && m.crew !== crew)
    errors.push(`${file}: the map says that the ${crew === 'p' ? 'platform' : 'app'} crew leads here`);
  if (m.about.length > 150)
    warnings.push(`${file}: the first paragraph under "Why it matters" is too long for the page`);
  if (m.help.length > 2) warnings.push(`${file}: the crew that helps has more than two tasks`);
  if (!/^## .*houston/im.test(md))
    warnings.push(`${file}: no "Houston" section, so its link opens the notes at the top`);
  for (const [, link] of md.matchAll(/\]\((?!https?:|mailto:|#)([^)\s#]+)/g))
    if (!fs.existsSync(path.join(root, 'missions', stop.dir, link))) errors.push(`${file}: broken link to ${link}`);
});

const mark = process.env.GITHUB_ACTIONS ? k => `::${k}::` : k => `${k}: `;
for (const w of warnings) console.log(mark('warning') + w);
for (const e of errors) console.log(mark('error') + e);
console.log(errors.length ? `${errors.length} errors` : `${STOPS.length} missions are fine`);
process.exitCode = errors.length ? 1 : 0;
