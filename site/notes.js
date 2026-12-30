// The notes window: the whole README of a mission.
import {marked} from './marked.esm.js';
import {fixLinks, readmeOnGitHub, toFragment} from './dom.js';

const dialog = document.getElementById('notes');
const title = document.getElementById('notes-title');
const github = document.getElementById('github');
const jump = document.getElementById('jump');
const text = document.getElementById('text');

const NOT_LOADED = '<p>The notes could not be loaded. Try again later, or open them on GitHub.</p>';

function readmeToHtml(md) {
  const withoutTitle = md.replace(/^\s*# .+/, '');
  // marked does not know the GitHub alerts, such as [!NOTE] and [!IMPORTANT]
  return marked
    .parse(withoutTitle)
    .replace(/\[!(\w+)\]\s*/g, (_, kind) =>
      kind === 'NOTE' ? '' : `<b>${kind[0]}${kind.slice(1).toLowerCase()}.</b> `,
    );
}

function jumpButton(heading) {
  const button = document.createElement('button');
  button.textContent = heading.textContent.replace(/^\P{L}+/u, ''); // without the emoji
  button.onclick = () => heading.scrollIntoView();
  return button;
}

// section: a word of the heading to open the notes at, such as "houston"
export function showNotes(mission, missions, section) {
  const content = toFragment(mission.md ? readmeToHtml(mission.md) : NOT_LOADED);
  content.querySelectorAll('input').forEach(box => box.remove()); // the boxes of "Done when" cannot be ticked here
  content.querySelectorAll('pre').forEach(code => (code.tabIndex = 0)); // long lines can scroll with the keyboard
  fixLinks(content, mission, missions);
  const headings = [...content.querySelectorAll('h2')];

  title.textContent = `${mission.name}: ${mission.topic}`;
  github.href = readmeOnGitHub(mission);
  jump.replaceChildren(...headings.map(jumpButton));
  text.replaceChildren(content);

  if (!dialog.open) dialog.showModal();
  text.scrollTop = 0;
  headings.find(heading => heading.textContent.toLowerCase().includes(section))?.scrollIntoView();
}
