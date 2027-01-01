// The words of the site live in missions/*/README.md. This file has the list of stops and the README reader.
import {marked, Parser} from './marked.esm.js';

// label: short name on the map. map: x, y and radius on the wide map. orbits: an optional moon of that planet.
// labelAbove: the name of the moon goes over it, in one line, when there is no room on its right.
// prettier-ignore
export const STOPS = [
  {id: 'sun',      dir: '00-sun',       label: ['OpenShift', 'cluster'],       color: '#ffe7a3', map: [84, 300, 104]},
  {id: 'mercury',  dir: '01-mercury',   label: ['OpenShift AI', 'ready'],      color: '#ece6e1', map: [262, 300, 31]},
  {id: 'venus',    dir: '02-venus',     label: ['GPU as', 'a Service'],        color: '#ffdcb0', map: [392, 300, 43]},
  {id: 'earth',    dir: '03-earth',     label: ['AI inference', 'CPU or GPU'], color: '#c5ecd2', map: [532, 300, 54]},
  {id: 'moon',     dir: '03a-moon',     label: ['Validated', 'models'],        color: '#e3e7f3', map: [508, 190, 25], orbits: 'earth', labelAbove: true},
  {id: 'mars',     dir: '04-mars',      label: ['Models as', 'a Service'],     color: '#ffd0c2', map: [670, 300, 40]},
  {id: 'phobos',   dir: '04a-phobos',   label: ['Guardrails'],                 color: '#e8d9d2', map: [642, 190, 25], orbits: 'mars', labelAbove: true},
  {id: 'deimos',   dir: '04b-deimos',   label: ['llm-d'],                      color: '#eadfce', map: [718, 190, 21], orbits: 'mars', labelAbove: true},
  {id: 'jupiter',  dir: '05-jupiter',   label: ['Pipelines', 'and MLflow'],     color: '#fbe3c8', map: [912, 300, 75]},
  {id: 'ganymede', dir: '05a-ganymede', label: ['Training'],                   color: '#e9dfd0', map: [912, 142, 25], orbits: 'jupiter'},
  {id: 'saturn',   dir: '06-saturn',    label: ['Evaluations'],                color: '#fff0c4', map: [1086, 300, 49]},
  {id: 'titan',    dir: '06a-titan',    label: ['Red teaming'],                color: '#ffe0a8', map: [1086, 142, 25], orbits: 'saturn'},
  {id: 'uranus',   dir: '07-uranus',    label: ['Agents', 'and tools'],         color: '#cdf3f1', map: [1246, 300, 46]},
  {id: 'titania',  dir: '07a-titania',  label: ['MCP gateway'],                color: '#e6dccf', map: [1274, 142, 25], orbits: 'uranus'},
  {id: 'neptune',  dir: '08-neptune',   label: ['AgentOps', 'OpenShell'],      color: '#cfdcff', map: [1386, 300, 45]},
];
export const FIRST_OUTER = 'jupiter'; // from here on, the app crew leads
export const CREWS = {p: 'Platform crew', a: 'App crew'};

const toHtml = tokens => Parser.parseInline(tokens).trim();
const withoutDot = text => text.replace(/\.$/, '');
const capitalize = text => text[0].toUpperCase() + text.slice(1);

const TITLE = /^\P{L}*(?:(Mission \d+) · )?([^:]+): (.+?)(?:\s*\*\(.*)?$/u; // 🟠 Mission 2 · Venus: GPU as a Service

// The heading that matches, and the first block of that type before the next heading.
function findUnder(blocks, heading, type) {
  const start = blocks.findIndex(block => block.type === 'heading' && heading.test(block.text));
  if (start < 0) return {};
  const rest = blocks.slice(start + 1);
  const end = rest.findIndex(block => block.type === 'heading');
  const section = end < 0 ? rest : rest.slice(0, end);
  return {heading: blocks[start].text, block: section.find(block => block.type === type)};
}

function readTask(stop, item, problems) {
  const words = item.tokens.find(token => token.tokens)?.tokens || [];
  if (words[0]?.type !== 'strong') {
    problems.push(`write the task as "1. **Title.** Explanation": ${item.text}`);
    return {key: `${stop.id}: ${withoutDot(item.text)}`, title: toHtml(words), text: ''};
  }
  const [title, ...explanation] = words;
  return {
    key: `${stop.id}: ${withoutDot(title.text)}`, // the progress is saved with this key
    title: withoutDot(toHtml(title.tokens)),
    text: toHtml(explanation),
  };
}

function readTasks(stop, blocks, heading, problems) {
  const {heading: found, block: list} = findUnder(blocks, heading, 'list');
  if (!list) problems.push(`no list of tasks under a heading like "### ⚙️ Platform ${heading.source}"`);
  return {
    crew: /app crew/i.test(found) ? 'a' : 'p',
    tasks: (list?.items || []).map(item => readTask(stop, item, problems)),
  };
}

// A paragraph such as "**Measure it: Question?** What to look at."
function readLine(blocks, label) {
  const start = new RegExp(`^${label}:\\s*`, 'i');
  const line = blocks.find(
    block => block.type === 'paragraph' && block.tokens[0]?.type === 'strong' && start.test(block.tokens[0].text),
  );
  if (!line) return;
  const [title, ...explanation] = line.tokens;
  return {title: withoutDot(toHtml(title.tokens).replace(start, '')), text: toHtml(explanation)};
}

function readMeasure(blocks, problems) {
  const measure = readLine(blocks, 'measure it');
  if (measure) return measure;
  if (blocks.some(block => block.type === 'heading' && /telemetry/i.test(block.text))) {
    problems.push('the Telemetry section needs a line like "**Measure it: Question?** What to look at."');
  }
}

// Never throws: what is missing goes to `problems`, so one bad README cannot break the other missions.
// tests/check.mjs stops the publication when there is any problem.
export function readMission(stop, md) {
  const problems = [];
  const blocks = marked.lexer(md);

  const title = blocks.find(block => block.type === 'heading' && block.depth === 1)?.text.match(TITLE);
  if (!title) problems.push('the title must look like "# 🟠 Mission 2 · Venus: GPU as a Service"');
  const [, chapter, name, topic] = title || [];

  const about = findUnder(blocks, /^why it matters/i, 'paragraph').block;
  if (!about) problems.push('no text under "## Why it matters"');

  const lead = readTasks(stop, blocks, /crew leads/i, problems);
  const help = readTasks(stop, blocks, /crew helps/i, problems);
  const keys = [...lead.tasks, ...help.tasks].map(task => task.key);
  if (new Set(keys).size < keys.length) problems.push('two tasks have the same title');

  return {
    ...stop,
    md,
    problems,
    chapter: chapter || (stop.orbits ? 'Optional' : 'Start'),
    name: name || capitalize(stop.id),
    topic: capitalize(topic || stop.label.join(' ')),
    about: about
      ? toHtml(about.tokens)
      : 'The text of this mission could not be read here. Open the full notes on GitHub.',
    crew: lead.crew,
    lead: lead.tasks,
    help: help.tasks,
    extended: readLine(blocks, 'extended mission'),
    measure: readMeasure(blocks, problems),
  };
}
