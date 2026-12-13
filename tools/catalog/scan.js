import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { inspect, cssLinks } from '../demo/inspect.js';
import { parseMetadata } from './schema.js';
import { orderCatalog } from './order.js';

function at(file, read) {
  try {
    return read();
  } catch (error) {
    throw new Error(file + ' — ' + error.message, { cause: error });
  }
}

// Only publish declared files and the assets subtree. Never follow a symlink.
function filesIn(dir, prefix = '') {
  const files = new Set();
  for (const entry of readdirSync(path.join(dir, prefix), { withFileTypes: true })) {
    const key = prefix + entry.name;
    if (entry.isSymbolicLink()) throw Error(key + ' シンボリックリンクは使用できません');
    if (
      !prefix &&
      ![
        'demo.json',
        'index.html',
        'thumbnail.svg',
        'thumbnail.webp',
        'style.css',
        'script.js',
        'assets',
      ].includes(key)
    )
      continue;
    if (
      entry.name.startsWith('.') ||
      /[\\?#:%]/.test(entry.name) ||
      /\.(env|key|pem|p12|pfx)$/i.test(key)
    )
      throw Error(key + ' 配布できないファイル名です');
    if (entry.isDirectory() && (prefix || key === 'assets')) {
      for (const file of filesIn(dir, key + '/')) files.add(file);
    } else if (entry.isFile() && key !== 'assets') files.add(key);
    else throw Error('不正なファイル ' + key);
  }
  return files;
}

function checkLink(url, from, files, anchor = false, ids) {
  if (url.startsWith('#')) {
    if (anchor && url.length > 1 && !ids.has(decodeURIComponent(url.slice(1))))
      throw Error('リンク先がありません ' + url);
    return;
  }
  if (/^data:/i.test(url) || (anchor && /^(https?:|mailto:|tel:)/i.test(url))) return;
  const name = decodeURIComponent(url.split(/[?#]/)[0]);
  const target = path.posix.join(path.posix.dirname(from), name);
  if (
    /^(\/|[a-z]+:)/i.test(name) ||
    name.includes('\\') ||
    target.startsWith('../') ||
    !files.has(target)
  ) {
    throw Error('相対パスまたは参照先を確認してください ' + url);
  }
}

function readDemo(dir, id) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))
    throw Error('ID は英小文字、数字、区切りのハイフンのみです');
  const files = filesIn(dir);
  const read = (file) => readFileSync(path.join(dir, file), 'utf8');
  for (const file of ['index.html', 'style.css', 'demo.json'])
    if (!files.has(file)) throw Error(file + ' がありません');
  const meta = at('demo.json', () => parseMetadata(read('demo.json')));
  files.delete('demo.json');
  if (files.has('thumbnail.webp') && files.has('thumbnail.svg'))
    throw Error('thumbnail.webp と thumbnail.svg が重複しています');
  const extension = files.has('thumbnail.webp') ? 'webp' : 'svg';
  const thumb = 'thumbnail.' + extension;
  const thumbnailFile = files.delete(thumb) ? path.join(dir, thumb) : null;
  const html = read('index.html');
  const doc = at('index.html', () => {
    const info = inspect(html, meta.dynamicControls);
    for (const { url, anchor } of info.links) checkLink(url, 'index.html', files, anchor, info.ids);
    return info;
  });
  files.delete('index.html');
  for (const file of files)
    if (file.endsWith('.css'))
      at(file, () => {
        for (const url of cssLinks(read(file))) checkLink(url, file, files);
      });
  return {
    ...meta,
    id,
    dir,
    html,
    doc,
    example: doc.example,
    files: [...files].sort(),
    extension,
    thumbnailFile,
  };
}

/** Discover each demo once, then derive all public paths and neighbouring links.
 * @param {string} root Directory containing one subdirectory per style.
 */
export function scan(root = 'demo') {
  const demos = [];
  const categories = new Map();
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    const dir = path.join(root, entry.name);
    if (entry.isSymbolicLink()) throw Error(dir + ' はシンボリックリンクです');
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
    const demo = at(dir, () => readDemo(dir, entry.name));
    const key = demo.category.normalize('NFKC').toLowerCase().replace(/\s/g, '');
    const previous = categories.get(key);
    if (previous && previous.category !== demo.category)
      throw Error(
        `${dir}/demo.json category が ${previous.dir}/demo.json の「${previous.category}」と紛らわしい表記です`,
      );
    categories.set(key, demo);
    demos.push(demo);
  }
  return orderCatalog(demos);
}
