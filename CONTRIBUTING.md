# Change a mission or the site

The words live in one place: `missions/*/README.md`. The [site](https://alvarolop.github.io/openshift-ai-odyssey/) reads those files when it opens, so you never copy text.

Push to `main`, and GitHub Actions checks everything and publishes. **If a check fails, the site that is already online stays as it is.** The error says which file to fix.

## What the site takes from a README

Everything appears in the mission notes. These parts are also shown on the mission page:

| Part of the README | On the site |
|--------------------|-------------|
| `# 🟠 Mission 2 · Venus: GPU as a Service` | Mission number, planet and title |
| First paragraph under `## Why it matters` | The explanation under the title |
| List under `### ⚙️ Platform crew leads` (or `### 💻 App crew leads`) | The big box, for the crew that leads |
| List under `### 💻 App crew helps` (or `### ⚙️ Platform crew helps`) | The small box |
| `**Extended mission: Title.** One or two sentences.` | The line with the rocket. It is optional, and does not count for the progress |
| `**Measure it: Question?** What to look at.` | The line with the satellite. Only for missions with a Telemetry section |

- Write each task as `1. **Short title.** One sentence that explains it.`
- To fit on a laptop without scrolling: about three tasks for the crew that leads, one or two for the other, and an explanation of two lines (150 characters). On small laptops, the rocket and the satellite only show their title. Longer text works too, but the page scrolls and the checks print a warning.
- Everything else in the README is free: add, remove or rename sections as you like.
- For optional details, use a spoiler: `<details>`, `<summary>Title</summary>`, an empty line, the text, an empty line and `</details>`.
- If a mission needs long files or commands, put them in a `solution` folder: a short `README.md` with the steps, and each resource in its own file. Link to it from the hints. The site opens it on GitHub, so nobody sees the solution by accident.
- The progress of each person is saved by task title. If you rename a task, it becomes a new one.

To decide what a mission should teach, and how much it should tell, read [Create a world](.claude/skills/create-world/SKILL.md). Claude Code uses it as a skill.

## Try it on your computer

```bash
./run.sh
```

It opens the browser, and only needs Python 3. After you change a README, reload the page. If port 8000 is busy: `./run.sh 8001`.

Quick check, without installing anything: `node tests/check.mjs`

All the checks, in real browsers:

```bash
npm ci
npx playwright install chromium firefox
npx playwright test --project=chromium --project=firefox --project=phone
```

## How the code is organized

Plain HTML, CSS and JavaScript modules: no framework and no build. The browser runs the same files that you see here.

| File in `site/` | What it does |
|-----------------|--------------|
| `app.js` | Starts the site, moves between pages and reacts to clicks and keys |
| `missions.js` | The list of stops, and the reader that takes the text from each README |
| `map-page.js`, `mission-page.js`, `notes.js` | The map, the page of a mission and the notes window |
| `progress.js` | The finished tasks, saved in the browser |
| `art.js` | The drawings |
| `dom.js` | Small helpers for HTML and links |
| `style.css` | Colors, sizes and the phone version |
| `marked.esm.js` | [marked](https://marked.js.org), the only library: it reads Markdown. Do not edit it |

After you change code, run `npm run format`.

The picture of the map in the main README is a photo of the site. GitHub Actions takes it again every time it publishes (`tests/pictures.spec.mjs`), so nobody has to update it.

## Add or remove a stop

Change the list in `site/missions.js` (name on the map, color and position). A new stop also needs its drawing in `site/art.js`.
