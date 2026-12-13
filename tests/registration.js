// Exercise dev watching and real production builds in an isolated project copy.
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, rmSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { build, createServer } from 'vite';
import { chromium, expect } from '@playwright/test';
import { scan } from '../tools/catalog/scan.js';

const root = process.cwd();
const sandbox = mkdtempSync(path.resolve('.registration-'));
let server, browser;
try {
  for (const file of [
    'package.json',
    'index.html',
    'demo',
    'src',
    'tools',
    'public',
    'vite.config.js',
  ]) {
    cpSync(file, path.join(sandbox, file), { recursive: true });
  }
  process.chdir(sandbox);
  const initial = scan();
  const count = initial.length;
  const categories = new Set(initial.map((item) => item.category)).size;
  const vite = { logLevel: 'silent' };
  server = await createServer({ ...vite, server: { host: '127.0.0.1', port: 0 } });
  await server.listen();
  const origin = server.resolvedUrls.local[0];
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  const page = await browser.newPage();
  await page.goto(origin);
  await expect(page.locator('.card')).toHaveCount(count);
  cpSync(path.join(root, 'tests/fixtures/probe'), 'demo/probe', { recursive: true });
  const item = page.locator('a[href="./demo/probe/"]');
  await expect(page.locator('.card')).toHaveCount(count + 1);
  await expect(page.locator('.chip')).toHaveCount(categories + 2);
  await page.fill('#query', 'ぷろーぶ');
  await expect(page.locator('.card')).toHaveCount(1);
  await expect(item.locator('img')).toHaveJSProperty('complete', true);
  await item.click();
  await expect(page.locator('atlas-navigation .name')).toHaveText('Probe');
  const previous = initial.at(-1)?.id;
  if (previous)
    await expect(page.locator('atlas-navigation .related a').first()).toHaveAttribute(
      'href',
      '../' + previous + '/',
    );
  await expect(page.locator('.atlas-kit')).toHaveCount(1);
  const zip = await fetch(origin + 'downloads/probe.zip');
  assert.equal(zip.status, 200);
  assert.equal((await fetch(origin + 'demo/unknown/')).status, 404);
  await build(vite);
  assert.ok(readFileSync('dist/downloads/probe.zip').equals(Buffer.from(await zip.arrayBuffer())));
  assert.ok(existsSync('dist/examples/probe/index.html'));
  assert.match(readFileSync('dist/specimens/probe.svg', 'utf8'), /Probe/);
  await page.goto(origin);
  const meta = 'demo/probe/demo.json';
  const original = readFileSync(meta, 'utf8');
  writeFileSync(meta, original.replace('Probe', 'New Probe'));
  await expect(item.locator('h3')).toHaveText('New Probe');
  writeFileSync(meta, '{');
  await expect.poll(async () => (await fetch(origin)).status).toBe(500);
  writeFileSync(meta, original);
  await expect(item.locator('h3')).toHaveText('Probe');
  rmSync('demo/probe', { recursive: true });
  await expect(page.locator('.card')).toHaveCount(count);
  await expect(page.locator('.chip')).toHaveCount(categories + 1);
  assert.equal((await fetch(origin + 'downloads/probe.zip')).status, 404);
  await build(vite);
  for (const file of ['downloads/probe.zip', 'demo/probe', 'specimens/probe.svg', 'examples/probe'])
    assert.ok(!existsSync('dist/' + file));
  if (previous)
    assert.doesNotMatch(
      readFileSync('dist/demo/' + previous + '/index.html', 'utf8'),
      /href="\.\.\/probe\//,
    );
  console.log(
    `登録と削除を確認　${count} → ${count + 1} → ${count} 件、${categories} → ${categories + 1} → ${categories} カテゴリ`,
  );
} finally {
  await browser?.close();
  await server?.close();
  process.chdir(root);
  rmSync(sandbox, { recursive: true, force: true });
}
