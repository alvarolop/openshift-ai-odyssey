// Takes the pictures of the map: one for the README, and one for the preview of a shared link.
// They are not in git. GitHub Actions runs this before it publishes, so they always show the current site.
import {test, expect} from '@playwright/test';

test.use({viewport: {width: 1200, height: 630}, deviceScaleFactor: 2});

test('take the pictures of the map', async ({page}, {project}) => {
  test.skip(project.name !== 'chromium', 'one browser is enough');
  for (const id of ['sun', 'mercury', 'venus']) {
    await page.goto(`./#${id}`);
    const boxes = page.locator('.crew input');
    await expect(page.locator('#strip [aria-current]')).toHaveAttribute('href', `#${id}`);
    for (let i = 0; i < (await boxes.count()); i++) await boxes.nth(i).check();
  }
  await page.goto('./#map');
  await expect(page.locator('#count')).toContainText('3 of');
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({path: 'site/preview.png'});

  await page.setViewportSize({width: 1700, height: 900});
  const map = page.locator('.map svg.wide');
  await map.evaluate(svg => Object.assign(svg.style, {width: '1590px', height: '600px'}));
  await map.screenshot({path: 'site/map.png'});
});
