// The words of the site live in missions/*/README.md. This file has the list of stops and the README reader.
import {marked, Parser} from './marked.esm.js';

// label: short name on the map. map: x, y and radius on the wide map. orbits: an optional moon of that planet.
export const STOPS = [
  {id: 'sun',      dir: '00-sun',       label: ['OpenShift', 'cluster'],       color: '#ffe7a3', map: [84, 300, 104]},
  {id: 'mercury',  dir: '01-mercury',   label: ['OpenShift AI', 'ready'],      color: '#ece6e1', map: [262, 300, 31]},
  {id: 'venus',    dir: '02-venus',     label: ['GPU as', 'a Service'],        color: '#ffdcb0', map: [392, 300, 43]},
  {id: 'earth',    dir: '03-earth',     label: ['AI inference', 'CPU or GPU'], color: '#c5ecd2', map: [532, 300, 54]},
  {id: 'moon',     dir: '03a-moon',     label: ['Validated', 'models'],        color: '#e3e7f3', map: [532, 150, 25], orbits: 'earth'},
  {id: 'mars',     dir: '04-mars',      label: ['Distributed', 'inference'],   color: '#ffd0c2', map: [670, 300, 40]},
  {id: 'jupiter',  dir: '05-jupiter',   label: ['Models as', 'a Service'],     color: '#fbe3c8', map: [912, 300, 75]},
  {id: 'ganymede', dir: '05a-ganymede', label: ['Guardrails'],                 color: '#e9dfd0', map: [912, 142, 25], orbits: 'jupiter'},
  {id: 'saturn',   dir: '06-saturn',    label: ['MLOps', 'and training'],      color: '#fff0c4', map: [1086, 300, 49]},
  {id: 'titan',    dir: '06a-titan',    label: ['Evaluation'],                 color: '#ffe0a8', map: [1086, 142, 25], orbits: 'saturn'},
  {id: 'uranus',   dir: '07-uranus',    label: ['Agentic AI', 'OGX + MCP'],    color: '#cdf3f1', map: [1246, 300, 46]},
  {id: 'neptune',  dir: '08-neptune',   label: ['AgentOps', 'OpenShell'],      color: '#cfdcff', map: [1386, 300, 45]},
];
export const FIRST_OUTER = 'jupiter'; // from here on, the app crew leads

const html = tokens => Parser.parseInline(tokens).trim();

// Never throws: what is missing goes to `problems`, so one bad README cannot break the other missions.
// tests/check.mjs stops the publication when there is any problem.
export function readMission(stop, md) {
  const problems = [], blocks = marked.lexer(md);
  // the first block of a type between the heading that matches and the next heading
  const under = (heading, type) => {
    const start = blocks.findIndex(b => b.type === 'heading' && heading.test(b.text));
    if (start < 0) return {};
    const size = blocks.slice(start + 1).findIndex(b => b.type === 'heading');
    return {heading: blocks[start].text, block: blocks.slice(start + 1, size < 0 ? undefined : start + 1 + size).find(b => b.type === type)};
  };
  const tasks = heading => {
    const found = under(heading, 'list');
    if (!found.block) problems.push(`no list of tasks under a heading like "### ⚙️ Platform ${heading.source}"`);
    return {crew: /app crew/i.test(found.heading) ? 'a' : 'p', list: (found.block?.items || []).map(item => {
      const words = item.tokens.find(t => t.tokens)?.tokens || [], bold = words[0]?.type === 'strong';
      if (!bold) problems.push(`write the task as "1. **Title.** Explanation": ${item.text}`);
      const title = (bold ? words[0].text : item.text).replace(/\.$/, '');
      return {key: `${stop.id}: ${title}`, title: bold ? html(words[0].tokens).replace(/\.$/, '') : html(words), text: bold ? html(words.slice(1)) : ''};
    })};
  };

  const title = blocks.find(b => b.type === 'heading' && b.depth === 1)?.text.match(/^\P{L}*(?:(Mission \d+) · )?([^:]+): (.+?)(?:\s*\*\(.*)?$/u);
  if (!title) problems.push('the title must look like "# 🟠 Mission 2 · Venus: GPU as a Service"');
  const topic = title?.[3] || stop.label.join(' ');
  const about = under(/^why it matters/i, 'paragraph').block;
  if (!about) problems.push('no text under "## Why it matters"');
  const lead = tasks(/crew leads/i), help = tasks(/crew helps/i);
  const keys = [...lead.list, ...help.list].map(t => t.key);
  if (new Set(keys).size < keys.length) problems.push('two tasks have the same title');
  const measure = blocks.find(b => b.type === 'paragraph' && b.tokens[0]?.type === 'strong' && /^measure it:/i.test(b.tokens[0].text));
  if (!measure && blocks.some(b => b.type === 'heading' && /telemetry/i.test(b.text))) problems.push('the Telemetry section needs a line like "**Measure it: Question?** What to look at."');

  return {...stop, md, problems,
    chapter: title?.[1] || (stop.orbits ? 'Optional' : 'Start'),
    name: title?.[2] || stop.id[0].toUpperCase() + stop.id.slice(1),
    topic: topic[0].toUpperCase() + topic.slice(1),
    about: about ? html(about.tokens) : 'The text of this mission could not be read here. Open the full notes on GitHub.',
    crew: lead.crew, lead: lead.list, help: help.list,
    measure: measure && {question: html(measure.tokens[0].tokens).replace(/^measure it:\s*/i, ''), text: html(measure.tokens.slice(1))}};
}
