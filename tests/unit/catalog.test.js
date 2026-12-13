import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  cpSync,
  mkdtempSync,
  rmSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  symlinkSync,
} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { scan } from '../../tools/catalog/scan.js';
import { catalogEntry } from '../../tools/catalog/order.js';
import { render, thumbnail } from '../../tools/demo/render.js';
import { standalone, archive } from '../../tools/demo/archive.js';
import { inspect } from '../../tools/demo/inspect.js';
import { filterCatalog } from '../../src/shared/search.js';
import { filterUrl, readFilters } from '../../src/shared/filters.js';

function fixture(t) {
  const root = mkdtempSync(path.join(os.tmpdir(), 'atlas-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  function add(id, fields = {}) {
    const dir = path.join(root, id);
    cpSync('tests/fixtures/probe', dir, { recursive: true });
    const file = path.join(dir, 'demo.json');
    writeFileSync(file, JSON.stringify({ ...JSON.parse(readFileSync(file)), ...fields }));
    return dir;
  }
  return { root, add };
}

test('a new folder supplies its title, thumbnail, links, kit and reproducible ZIP', (t) => {
  const { root, add } = fixture(t);
  add('z', { name: 'A & B' });
  add('a', { order: 2 });
  add('b', { order: 2 });
  const added = add('new', { category: 'New' });
  const demos = scan(root);
  assert.deepEqual(
    demos.map((d) => d.id),
    ['a', 'b', 'new', 'z'],
  );
  assert.equal(demos[0].prevId, 'z');
  assert.equal(demos.at(-1).nextId, 'a');
  const last = demos.at(-1);
  assert.match(thumbnail(last).toString(), /A &amp; B/);
  assert.equal(last.example, '観測所｜気象記録');
  assert.ok(!('html' in catalogEntry(last)));
  assert.match(render(last, { hosted: true }), /<header>観測所<atlas-navigation/);
  const files = standalone(last);
  assert.match(render(last), /UI部品を試す/);
  assert.doesNotMatch(render(last), /atlas-navigation|vite-ignore/);
  assert.ok(!files['script.js'] && !files['demo.json']);
  assert.deepEqual(archive(files), archive(standalone(last)));
  rmSync(added, { recursive: true });
  assert.equal(scan(root)[1].nextId, 'z');
});

test('omit the entire kit if static and dynamically created controls cover every kind', (t) => {
  const { root, add } = fixture(t);
  const dir = add('complete', { dynamicControls: ['select'] });
  const file = path.join(dir, 'index.html');
  const html = readFileSync(file, 'utf8').replace(
    '</main>',
    `
   <button>OK</button><textarea></textarea><input type=range>
   <input type=radio><input type=checkbox><details><summary>X</summary></details>
   <dialog></dialog></main>`,
  );
  writeFileSync(file, html);
  const [demo] = scan(root);
  assert.deepEqual(inspect(html).missing, ['select']);
  assert.deepEqual(demo.doc.missing, []);
  assert.doesNotMatch(render(demo), /atlas-kit|preview.js/);
  assert.match(render(demo), /controls.js/);
});

test('search, aliases, saved items, category counts and URL round trip', (t) => {
  const { root, add } = fixture(t);
  add('first', { name: 'Beta', aliases: ['スイス国際様式'] });
  add('second', { name: 'Alpha', category: '活字' });
  const catalog = scan(root);
  const query = '?q=ＢＥＴＡ　すいす&sort=name&category=登録テスト&layout=list&view=saved';
  const categories = new Set(catalog.map((d) => d.category));
  const filters = readFilters(new URLSearchParams(query), categories);
  assert.deepEqual(
    readFilters(filterUrl('https://example.org/style-atlas/', filters).searchParams, categories),
    filters,
  );
  assert.equal(filterCatalog(catalog, filters, new Set()).items.length, 0);
  assert.equal(filterCatalog(catalog, filters, new Set(['first'])).items[0].id, 'first');
  const params = { ...filters, savedOnly: false, q: '' };
  assert.deepEqual(filterCatalog(catalog, params).counts, [
    ['', 2],
    ['登録テスト', 1],
    ['活字', 1],
  ]);
  assert.deepEqual(
    filterCatalog(catalog, { ...params, category: '' }).items.map((d) => d.name),
    ['Alpha', 'Beta'],
  );
});

for (const [name, change, pattern] of [
  ['ID', ({ add }) => add('Invalid'), /Invalid.*ID/],
  ['JSON', ({ dir }) => writeFileSync(dir + '/demo.json', '{'), /demo.json/],
  ['metadata', ({ add }) => add('bad', { nameJa: '' }), /bad.*demo.json.*nameJa/],
  ['missing CSS', ({ dir }) => rmSync(dir + '/style.css'), /style.css/],
  ['multiple headers', ({ edit }) => edit('<header>2</header>'), /data-atlas-nav/],
  ['missing asset', ({ edit }) => edit('<img src="./assets/lost.png">'), /index.html.*lost.png/],
  [
    'CSS escape',
    ({ dir }) => writeFileSync(dir + '/style.css', 'a{background:url("../x.png")}'),
    /style.css.*x.png/,
  ],
  ['unsafe path', ({ edit }) => edit('<a href="%2e%2e/hidden">x</a>'), /index.html.*hidden/],
  ['missing anchor', ({ edit }) => edit('<a href="#lost">x</a>'), /index.html.*lost/],
  ['ambiguous category', ({ add }) => add('other', { category: '登録 ﾃｽﾄ' }), /category/],
  [
    'thumbnail',
    ({ dir }) => ['webp', 'svg'].forEach((ext) => writeFileSync(dir + '/thumbnail.' + ext, '')),
    /thumbnail/,
  ],
  [
    'hidden file',
    ({ dir }) => {
      mkdirSync(dir + '/assets');
      writeFileSync(dir + '/assets/.env', '');
    },
    /\.env/,
  ],
  ['symlink', ({ dir }) => symlinkSync(dir + '/index.html', dir + '/script.js'), /script.js/],
])
  test('reject ' + name, (t) => {
    const { root, add } = fixture(t);
    const dir = add('probe');
    const file = dir + '/index.html';
    const edit = (fragment) =>
      writeFileSync(file, readFileSync(file, 'utf8').replace('</main>', fragment + '</main>'));
    change({ add, dir, edit });
    assert.throws(() => scan(root), pattern);
  });

test('SVG labels and inactive templates do not supply live controls', () => {
  const input = readFileSync('tests/fixtures/probe/index.html', 'utf8');
  const html = input.replace(
    '</main>',
    '<svg><text>Gauge</text></svg><template><select></select></template></main>',
  );
  const doc = inspect(html);
  assert.ok(doc.missing.includes('text') && doc.missing.includes('select'));
});
