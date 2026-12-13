import { strict as assert } from 'node:assert';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { unzipSync } from 'fflate';
import { parse } from 'parse5';
import { scan } from './catalog/scan.js';
import { attr, elements, links } from './demo/inspect.js';
import { standalone } from './demo/archive.js';

const dist = path.resolve('dist');
const read = (file) => readFileSync(path.join(dist, file));

function checkPage(file) {
  const doc = parse(read(file).toString());
  const nodes = [...elements(doc)];
  for (const el of nodes) {
    for (const url of links(el)) {
      if (/^(?:#|data:|mailto:|tel:|https?:)/.test(url)) continue;
      const local = decodeURIComponent(url.split(/[?#]/)[0]);
      let target = path.resolve(dist, path.dirname(file), local || path.basename(file));
      if (!target.startsWith(dist + path.sep) && target !== dist)
        throw Error(file + ' — 公開先の外を参照 ' + url);
      if (existsSync(target) && statSync(target).isDirectory())
        target = path.join(target, 'index.html');
      assert.ok(existsSync(target), file + ' — リンク切れ ' + url);
    }
  }
  return nodes;
}

function checkDemo(demo) {
  const { id, prevId, nextId } = demo;
  const hosted = checkPage('demo/' + id + '/index.html');
  const host = hosted.filter((node) => node.tagName === 'atlas-navigation');
  assert.equal(host.length, 1, id + ' ナビ件数');
  assert.equal(attr(host[0], 'data-style'), id);
  const urls = [...elements(host[0])].map((node) => attr(node, 'href'));
  for (const href of [
    '../../',
    '../' + prevId + '/',
    '../' + nextId + '/',
    '../../downloads/' + id + '.zip',
  ]) {
    assert.ok(urls.includes(href), id + ' ナビ ' + href);
  }
  const preview = 'examples/' + id + '/';
  const nodes = checkPage(preview + 'index.html');
  assert.ok(
    !nodes.some((el) => el.tagName === 'atlas-navigation' || attr(el, 'type') === 'module'),
    id + ' 単体版に公開用コードが混入しています',
  );
  const files = unzipSync(read(demo.download));
  const expected = standalone(demo);
  assert.deepEqual(
    Object.keys(files).sort(),
    Object.keys(expected).sort(),
    id + ' ZIP ファイル一覧',
  );
  for (const [name, bytes] of Object.entries(expected)) {
    const source = Buffer.from(bytes);
    assert.ok(source.equals(files[name]), id + ' ZIP ' + name);
    assert.ok(source.equals(read(preview + name)), id + ' 単体プレビュー ' + name);
    if (demo.files.includes(name))
      assert.ok(source.equals(read('demo/' + id + '/' + name)), id + ' 公開ファイル ' + name);
  }
  assert.ok(
    read(demo.thumbnail).equals(expected['specimen.' + demo.extension]),
    id + ' サムネイル',
  );
}

const catalog = scan();
checkPage('index.html');
checkPage('demo/index.html');
for (const demo of catalog) checkDemo(demo);
const zipFiles = existsSync(path.join(dist, 'downloads'))
  ? readdirSync(path.join(dist, 'downloads'))
  : [];
assert.deepEqual(
  zipFiles.sort(),
  catalog.map((item) => item.id + '.zip').sort(),
  '不要な ZIP が残っています',
);
console.log(
  `検証完了　${catalog.length} 件の公開ページ・単体版・ZIP と ${new Set(catalog.map((item) => item.category)).size} カテゴリ`,
);
