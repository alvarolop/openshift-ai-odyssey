// Small helpers for text, HTML and links.
export const REPO = 'https://github.com/alvarolop/openshift-ai-odyssey/blob/main/';

export const folder = mission => `missions/${mission.dir}/`;
export const readmeOnGitHub = mission => `${REPO}${folder(mission)}README.md`;

export const escapeHtml = text => text.replace(/[&<>"]/g, char => `&#${char.charCodeAt()};`);

// Inside a template nothing loads yet, so links and images can be fixed before the browser asks for them.
export function toFragment(html) {
  const template = document.createElement('template');
  template.innerHTML = html;
  return template.content;
}

// Links in a README are relative to its folder. Links to another mission stay in the site; the rest open GitHub.
export function fixLinks(box, mission, missions) {
  for (const link of box.querySelectorAll('a[href]')) {
    const url = new URL(link.getAttribute('href'), readmeOnGitHub(mission));
    const target = missions.find(other => url.href.split('#')[0] === readmeOnGitHub(other));
    if (target && target !== mission) link.href = `#${target.id}`;
    else Object.assign(link, {href: url.href, target: '_blank', rel: 'noopener'});
  }
  for (const image of box.querySelectorAll('img')) {
    image.src = new URL(image.getAttribute('src'), new URL(folder(mission), location.href));
  }
}
