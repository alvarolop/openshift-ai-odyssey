import {test as base, expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {STOPS} from '../site/missions.js';

// Every test fails if the page has an error or asks another server for something.
const test = base.extend({
  allowed: [/^$/, {option: true}], // an error that a test provokes on purpose
  page: async ({page, baseURL, allowed}, use) => {
    const bad = [];
    page.on('pageerror', e => bad.push(e.message));
    page.on('console', m => {
      if (m.type() === 'error') bad.push(m.text());
    });
    page.on('request', r => {
      if (!r.url().startsWith(baseURL) && !r.url().startsWith('data:')) bad.push(`outside request: ${r.url()}`);
    });
    await use(page);
    expect(bad.filter(b => !allowed.test(b))).toEqual([]);
  },
});
const isPhone = page => page.viewportSize().width <= 900;
const map = page => page.locator('.map svg:visible').first();
const change = (page, dir, fn) =>
  page.route(`**/missions/${dir}/README.md`, async r => {
    const response = await r.fetch();
    await r.fulfill({response, body: fn(await response.text())});
  });

test('the map shows every stop and opens it', async ({page}) => {
  await page.goto('./');
  await expect(map(page).locator('a[href^="#"]')).toHaveCount(STOPS.length);
  await map(page).locator('a[href="#venus"]').click();
  await expect(page.getByRole('heading', {level: 1})).toHaveText('GPU as a Service');
});

test('every mission shows its tasks, its notes and Houston', async ({page}) => {
  test.setTimeout(90_000);
  await page.goto('./');
  for (const {id} of STOPS) {
    await page.goto(`./#${id}`);
    await expect(page.locator('#strip [aria-current]')).toHaveAttribute('href', `#${id}`);
    expect(await page.locator('.lead input').count(), id).toBeGreaterThan(0);
    await page.getByRole('link', {name: 'Full mission notes'}).click();
    await expect(page.locator('#text h2').first()).toBeVisible();
    await expect(page.locator('#text')).not.toContainText(/\[!|undefined/);
    await page.locator('#close').click();
    await expect(page.locator('#notes')).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await page.getByRole('link', {name: 'Houston'}).click();
    await expect(page.locator('#text h2', {hasText: 'Houston'})).toBeInViewport();
    await page.keyboard.press('Escape');
    await expect(page.locator('#notes')).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
  }
});

test('nothing is wider than the screen, and long missions give a warning', async ({page}) => {
  test.setTimeout(90_000);
  await page.goto('./');
  const sizes = isPhone(page)
    ? [
        [360, 740],
        [412, 915],
        [768, 1024],
      ]
    : [
        [1024, 681],
        [1280, 600],
        [1366, 681],
        [1920, 950],
        [2560, 1300],
      ];
  for (const [width, height] of sizes) {
    await page.setViewportSize({width, height});
    for (const id of ['map', ...STOPS.map(s => s.id)]) {
      await page.goto(`./#${id}`);
      await expect(page.locator('#strip [aria-current]')).toHaveAttribute('href', `#${id}`);
      const [x, y] = await page.evaluate(() => {
        const m = document.getElementById('main');
        return [document.documentElement.scrollWidth - innerWidth, m.scrollHeight - m.clientHeight];
      });
      expect(x, `${id} at ${width}`).toBeLessThanOrEqual(0);
      const cut = await page.locator('.words').evaluateAll(w => w.some(e => e.scrollWidth > e.clientWidth + 1));
      expect(cut, `${id}: text is cut at ${width}`).toBe(false);
      if (y > 0 && width > 900)
        console.log(
          `${process.env.GITHUB_ACTIONS ? '::warning::' : 'warning: '}${id} needs ${y} px of scroll at ${width}x${height}`,
        );
    }
  }
});

test('progress fills the map, survives a reload and can be erased', async ({page}) => {
  await page.goto('./#sun');
  const boxes = page.locator('.crew input');
  await expect(boxes.first()).toBeVisible();
  const total = await boxes.count();
  for (let i = 0; i < total; i++) await boxes.nth(i).check();
  await page.reload();
  await expect(page.locator('.crew input:checked')).toHaveCount(total);
  await page.goto('./#map');
  await expect(page.locator('.progress:visible')).toContainText('1 of 9 stops done');
  await expect(page.locator('.start')).toHaveText('Continue: Mercury');
  page.once('dialog', d => d.dismiss());
  await page.locator('.reset:visible').click();
  await expect(page.locator('.start')).toHaveText('Continue: Mercury');
  page.once('dialog', d => d.accept());
  await page.locator('.reset:visible').click();
  await expect(page.locator('.start')).toHaveText('Start: Sun');
});

test('a renamed task does not count as progress', async ({page}) => {
  await page.addInitScript(() => localStorage.setItem('openshift-ai-odyssey', '["sun: An old title"]'));
  await page.goto('./');
  await expect(page.locator('.start')).toHaveText('Start: Sun');
});

test('the whole journey can be completed', async ({page}) => {
  test.setTimeout(90_000);
  await page.goto('./');
  for (const {id} of STOPS) {
    await page.goto(`./#${id}`);
    await expect(page.locator('#strip [aria-current]')).toHaveAttribute('href', `#${id}`);
    const boxes = page.locator('.crew input');
    for (let i = 0; i < (await boxes.count()); i++) await boxes.nth(i).check();
  }
  await page.goto('./#map');
  await expect(page.getByText('Journey complete')).toBeVisible();
});

test('the extended mission is shown, but is not a task', async ({page}) => {
  await page.goto('./#venus');
  await expect(page.locator('.sign', {hasText: 'Extended mission'})).toBeVisible();
  await expect(page.locator('.sign input')).toHaveCount(0);
  await page.goto('./#mercury');
  await expect(page.locator('h1')).toHaveText('OpenShift AI, ready to use');
  await expect(page.locator('.sign')).toHaveCount(0);
});

test('buttons, keys, Back and odd addresses', async ({page}) => {
  await page.goto('./#map');
  await expect(page.locator('#prev')).toBeDisabled();
  await page.locator('#next').click();
  await expect(page).toHaveURL(/#sun$/);
  await page.keyboard.press('ArrowRight');
  await expect(page).toHaveURL(/#mercury$/);
  await page.getByRole('link', {name: 'Full mission notes'}).click();
  await expect(page.locator('#notes')).toBeVisible();
  await page.goBack();
  await expect(page.locator('#notes')).toBeHidden();
  await page.getByRole('link', {name: 'Full mission notes'}).click();
  await page.locator('#close').click();
  await expect(page).toHaveURL(/#mercury$/);
  await page.goBack(); // must leave the mission, not open the notes again
  await expect(page).toHaveURL(/#sun$/);
  await expect(page.locator('#notes')).toBeHidden();
  await page.goto('./#neptune');
  await expect(page.locator('#next')).toBeDisabled();
  for (const odd of ['constructor', 'nothing/notes', '%', 'venus/<b>']) {
    await page.goto(`./#${odd}`);
    await expect(page.getByRole('heading', {level: 1})).toHaveText(
      odd.startsWith('venus') ? 'GPU as a Service' : 'OpenShift AI Odyssey',
      {includeHidden: true},
    );
  }
});

test('two quick steps are never lost', async ({page}) => {
  await page.goto('./#map');
  await expect(map(page)).toBeVisible(); // the buttons work when the page is drawn
  await page.locator('#next').evaluate(button => {
    button.click();
    button.click();
  });
  await expect(page).toHaveURL(/#mercury$/);
});

test('links in the notes: missions stay here, the rest opens GitHub', async ({page}) => {
  await page.goto('./#venus/notes');
  await expect(page.locator('#github')).toHaveAttribute('href', /missions\/02-venus\/README\.md$/);
  await page.locator('#text a[href="#mercury"]').click();
  await expect(page.locator('#notes')).toBeHidden();
  await expect(page).toHaveURL(/#mercury$/);
});

test('one bad README does not break the rest', async ({page}) => {
  await change(page, '06-saturn', () => 'Somebody deleted everything');
  await change(page, '03-earth', md => md.replace('1. **', '1. ').replace(/### .*helps/, '### Other'));
  await page.goto('./');
  await expect(map(page).locator('a[href^="#"]')).toHaveCount(STOPS.length);
  await page.goto('./#saturn');
  await expect(page.getByRole('heading', {level: 1})).toHaveText('Evaluations');
  await page.goto('./#earth');
  await expect(page.locator('.lead input')).not.toHaveCount(0);
});

test.describe('with a hostile README', () => {
  test.use({allowed: /content.security.policy|inline event handler/i});
  test('new, longer and stranger text works', async ({page}) => {
    await change(page, '01-mercury', md =>
      md
        .replace(
          /(crew leads\n\n)/,
          `$11. **A <new> "task" & more.** With \`code\`, [a link](../02-venus/README.md) and ${'many words '.repeat(30)}\n   and a second line.\n1. **${'x'.repeat(90)}.** Fine.\n`,
        )
        .replace(
          /$/,
          '\n## New section\n\n[Here](#done-when) <img src=x onerror="document.title=\'hacked\'"><script>document.title="hacked"</script>\n',
        ),
    );
    await page.route('**/missions/01-mercury/x', r => r.fulfill({contentType: 'image/svg+xml', body: 'broken'}));
    await page.goto('./#mercury');
    await expect(page.locator('.lead input')).toHaveCount(5);
    await page.locator('.lead input').first().check();
    await expect(page.locator('.lead input').first()).toBeChecked();
    await expect(page.locator('.lead a')).toHaveAttribute('href', '#venus');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await page.goto('./#mercury/notes');
    await expect(page.locator('#text h2', {hasText: 'New section'})).toBeAttached();
    await expect.poll(() => page.locator('#text img').evaluate(i => i.complete)).toBe(true);
    await expect(page).not.toHaveTitle('hacked');
  });
});

// skip-link is off: it takes our #venus addresses for links to a part of the page
test('accessibility', async ({page}) => {
  for (const id of ['map', 'venus', 'jupiter', 'sun/notes', 'neptune/notes']) {
    await page.goto(`./#${id}`);
    await expect(page.locator(id.includes('/') ? '#text h2' : 'h1').first()).toBeVisible();
    const {violations} = await new AxeBuilder({page}).disableRules('skip-link').analyze();
    expect(violations.map(v => `${id}: ${v.id} ${v.nodes.map(n => n.target).join(' ')}`)).toEqual([]);
  }
});
