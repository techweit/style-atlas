import { test, expect } from '@playwright/test';
import { openArchive } from './offline.js';

async function estimate(page) {
  const output = page.locator('.estimate output');
  const initial = await output.innerText();
  await page.selectOption('.quantity', '2');
  await expect(output).not.toHaveText(initial);
}

const actions = {
  async glass(page) {
    await page.click('#lock');
    const dialog = page.locator('dialog[aria-labelledby=walletTitle]');
    await expect(dialog).toBeVisible();
    expect(await dialog.evaluate((el) => getComputedStyle(el).backdropFilter)).toContain('blur');
    await page.keyboard.press('Escape');
    await expect(page.locator('#lock')).toBeFocused();
    await page.click('#notify');
    await expect(page.locator('#notify')).toHaveAttribute('aria-checked', 'false');
    await page.selectOption('.mock select:not([data-theme-select])', 'plus');
    await expect(page.locator('.mock li:not([data-kind=plus]):visible')).toHaveCount(0);
  },
  async editorial(page) {
    await expect(page.locator('img.art')).toHaveJSProperty('complete', true);
    await page.click('[data-pick="1"]');
    await expect(page.locator('.ed-body')).toHaveCSS('--columns', '2');
    await page.locator('.mock input').press('ArrowRight');
    await expect(page.locator('.mock')).toHaveCSS('--read', '18px');
  },
  async 'art-deco'(page) {
    const output = page.locator('.estimate output');
    const initial = await output.innerText();
    await page.click('[data-pick="1"]');
    await expect(output).not.toHaveText(initial);
    await estimate(page);
  },
  async kanban(page) {
    await expect(page.locator('.atlas-kit select')).toHaveCount(0);
    await page.fill('#mx-task', '展示台を確認');
    await page.press('#mx-task', 'Enter');
    await page.getByLabel('展示台を確認の工程').selectOption('2');
    await expect(page.locator('[data-lane="2"]')).toContainText('展示台を確認');
  },
  async steampunk(page) {
    await page.click('[data-set="55"]');
    await expect(page.locator('#rpm')).toHaveText('66 rpm');
    await expect(page.locator('.needle')).toHaveAttribute('style', /12deg/);
    await expect(page.locator('#valve')).toHaveCSS('--progress', '55%');
    expect(await page.locator('.wheel').evaluate((el) => el.getAnimations()[0].playState)).toBe(
      'paused',
    );
  },
  async 'wood-type'(page) {
    const details = page.locator('.mock details').first();
    const before = await details.evaluate((el) => el.open);
    await details.locator('summary').click();
    await expect(details).toHaveJSProperty('open', !before);
    await estimate(page);
  },
};

for (const [id, interact] of Object.entries(actions)) {
  for (const offline of [false, true])
    test(id + (offline ? ' ZIP' : ' hosted'), async ({ page }, info) => {
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      if (offline) await openArchive(page, id, info);
      else await page.goto('/demo/' + id + '/');
      await expect(page.locator('[data-atlas-nav] atlas-navigation')).toHaveCount(offline ? 0 : 1);
      await interact(page);
      expect(errors).toEqual([]);
    });
}
