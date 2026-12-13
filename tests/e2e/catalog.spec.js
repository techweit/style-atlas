import { test, expect } from '@playwright/test';
import { scan } from '../../tools/catalog/scan.js';
const demos = scan();
const categories = new Set(demos.map((s) => s.category));

test('catalog, query, sorting, category counts and return navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.card')).toHaveCount(demos.length);
  await expect(page.locator('.card-link')).toHaveText(demos.map(() => /.+/));
  expect(
    await page
      .locator('.card-link')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
  ).toEqual(demos.map((d) => d.url));
  await expect(page.locator('.chip')).toHaveCount(categories.size + 1);
  await page.keyboard.press('/');
  await expect(page.locator('#query')).toBeFocused();
  await page.fill('#query', 'すいす国際様式　ＴＹＰＯＧＲＡＰＨＩＣ');
  await expect(page.locator('.card')).toHaveCount(1);
  await page.click('[data-category="タイポグラフィ"]');
  await page.selectOption('#sort', 'name');
  await page.click('#list');
  const url = page.url();
  await page.click('.card-link');
  await expect(page).toHaveURL(/\/demo\/swiss\//);
  await page.goBack();
  await expect(page).toHaveURL(url);
  await expect(page.locator('#cards')).toHaveClass(/list/);
  await page.setViewportSize({ width: 320, height: 790 });
  await expect(page.locator('.card p')).toBeVisible();
  await page.fill('#query', 'ZZZZZZZ');
  await page.click('#reset');
  await expect(page.locator('#query')).toBeFocused();
  await page.click('#grid');
  expect(await page.locator('.card h3').allTextContents()).toEqual(
    demos.map((d) => d.name).sort((a, b) => a.localeCompare(b, 'en')),
  );
});

test('shared settings, legacy URL and navigation dialog', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-atlas-theme', 'dark');
  await expect(page.locator('[data-theme-select]')).toHaveValue('system');
  await page.selectOption('[data-theme-select]', 'light');
  await page.goto('/demo/?style=glass');
  await expect(page).toHaveURL(/\/demo\/glass\//);
  const nav = page.locator('atlas-navigation');
  await nav.locator('[data-info]').click();
  await expect(nav.locator('[data-theme-select]')).toHaveValue('light');
  const background = () =>
    page.locator('.mock').evaluate((el) => getComputedStyle(el).backgroundColor);
  const before = await background();
  await nav.locator('select').selectOption('dark');
  expect(await background()).toBe(before);
  await page.keyboard.press('Escape');
  await expect(nav.locator('[data-info]')).toBeFocused();
  await nav.locator('[data-save]').click();
  await nav.locator('.home').click();
  await expect(page.locator('#saveCount')).toHaveText('1');
  await page.click('#navSaved');
  await expect(page.locator('.card')).toHaveCount(1);
  await page.click('.bookmark');
  await expect(page.locator('#saveCount')).toHaveText('0');
  await expect(page.locator('.empty')).toBeVisible();
});
