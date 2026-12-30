// The finished tasks. They are saved only in this browser, by mission and task title (see readMission).
export const STORAGE_KEY = 'openshift-ai-odyssey';
let done = new Set();

export function loadProgress() {
  try {
    done = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY)) || []);
  } catch {
    done = new Set();
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...done]));
  } catch {
    // storage is blocked: the progress works until the page closes
  }
}

export function setDone(key, finished) {
  if (finished) done.add(key);
  else done.delete(key);
  save();
}

export function clearProgress() {
  done.clear();
  save();
}

export const isDone = key => done.has(key);
export const countTasks = mission => mission.lead.length + mission.help.length;
export const countDone = mission => [...mission.lead, ...mission.help].filter(task => isDone(task.key)).length;
export const donePart = mission => countDone(mission) / (countTasks(mission) || 1); // from 0 to 1

// The optional moons do not count for the journey.
export const mainRoute = missions => missions.filter(mission => !mission.orbits);
export const nextStop = missions => mainRoute(missions).find(mission => donePart(mission) < 1);
export function progressText(missions) {
  const route = mainRoute(missions);
  return `${route.filter(mission => donePart(mission) === 1).length} of ${route.length} stops done`;
}
