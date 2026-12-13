import { test, expect } from '@playwright/test';
import { scan } from '../../tools/catalog/scan.js';
import { openArchive } from './offline.js';

test.describe.configure({ mode: 'parallel' });
test.use({ hasTouch: true });

async function checkGeometry(page, width) {
  await page.setViewportSize({ width, height: 820 });
  const problems = await page.evaluate(() => {
    const failures = [];
    if (document.documentElement.scrollWidth > innerWidth + 1)
      failures.push('overflow ' + document.documentElement.scrollWidth);
    if ([...document.images].some((img) => !img.naturalWidth)) failures.push('missing image');
    const nav = document.querySelector('atlas-navigation')?.shadowRoot;
    const buttons = [...(nav?.querySelectorAll('nav button,nav a') || [])];
    const rects = buttons.map((el) => el.getBoundingClientRect());
    for (const [i, a] of rects.entries()) {
      if (!a.width || a.left < -1 || a.right > innerWidth + 1) failures.push('navigation ' + i);
      for (const b of rects.slice(i + 1))
        if (
          Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 &&
          Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1
        )
          failures.push('overlap ' + i);
    }
    return failures;
  });
  expect.soft(problems, 'viewport ' + width).toEqual([]);
}

for (const demo of scan())
  test(demo.id, async ({ page }, info) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });
    page.on('requestfailed', (req) => errors.push(req.url()));

    await page.goto('/demo/' + demo.id + '/');
    const nav = page.locator('atlas-navigation');
    await expect(nav).toHaveCount(1);
    await expect(nav.locator('.name')).toHaveText(demo.name);
    await page.setViewportSize({ width: 375, height: 820 });
    await nav.locator('[data-info]').tap();
    await expect(nav.locator('dialog')).toBeVisible();
    await nav.locator('.close').tap();
    await expect(nav.locator('dialog')).not.toBeVisible();

    const kit = page.locator('.atlas-kit');
    if (demo.doc.missing.length) {
      await kit.locator(':scope > summary').tap();
      await expect(kit).toHaveJSProperty('open', true);
      const reset = kit.locator('.reset-sample');
      if (await reset.count()) await expect(reset).toBeDisabled();
      const text = kit.locator('[data-text]');
      if (await text.count()) {
        await text.fill('見本');
        await expect(kit.locator('output')).toHaveText('見本');
        await reset.tap();
        await expect(text).toHaveValue('');
      }
    } else await expect(kit).toHaveCount(0);

    for (const width of [320, 375, 768, 1280]) await checkGeometry(page, width);
    await openArchive(page, demo.id, info);
    await expect(page.locator('atlas-navigation')).toHaveCount(0);
    await checkGeometry(page, 1280);
    expect(errors).toEqual([]);
  });
