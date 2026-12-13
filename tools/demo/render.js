import { readFileSync } from 'node:fs';
import { renderKit } from '../../src/demo-ui/kit/render.js';

const ui = new URL('../../src/demo-ui/', import.meta.url);
const read = (name) => readFileSync(new URL(name, ui), 'utf8');
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = (value) => String(value).replace(/[&<>"']/g, (c) => entities[c]);

function navigation(demo) {
  const reference = demo.references
    .map(({ label, url }) => `<p><a class="ref" href="${escape(url)}">${escape(label)}</a></p>`)
    .join('');
  const slots = { navCss: read('navigation/style.css'), reference };
  return read('navigation/template.html').replace(
    /{{(\w+)}}/g,
    (_, key) => slots[key] ?? escape(demo[key]),
  );
}

export function thumbnail(demo) {
  if (demo.thumbnailFile) return readFileSync(demo.thumbnailFile);
  const size = Math.min(48, 510 / Math.max(1, Array.from(demo.name).length));
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
    <rect width="640" height="400" fill="#e7ebdf"/>
    <path d="M44 70H596M44 320H596" stroke="#23372e"/>
    <g fill="#23372e" font-family="system-ui,sans-serif">
      <text x="44" y="210" font-size="${size}" font-weight="700">${escape(demo.name)}</text>
      <text x="44" y="290" font-size="22">${escape(demo.category)}</text>
    </g></svg>`);
}

export function sharedFiles(withKit = true) {
  const files = {
    'base.css': read('controls/base.css'),
    'controls.css': read('controls/controls.css'),
    'controls.js': read('controls/controls.js'),
  };
  if (withKit) files['preview.js'] = read('kit/preview.js');
  return files;
}

export function render(demo, { hosted = false } = {}) {
  const { doc, html } = demo;
  const kit = renderKit(doc.missing, escape(demo.example.split('｜')[0]), escape(demo.description));
  const prefix = hosted ? '../../atlas-ui/' : './atlas-ui/';
  const ignore = hosted ? ' vite-ignore' : '';
  const css = (name) => `<link${ignore} rel="stylesheet" href="${prefix}${name}.css">\n`;
  const script = (name) => `<script${ignore} defer src="${prefix}${name}.js"></script>\n`;
  const additions = [
    [doc.css, css('base')],
    [doc.head, css('controls') + script('controls') + (kit ? script('preview') : '')],
    [doc.footer, kit + '\n'],
  ];
  if (doc.scene !== null) additions.push([doc.scene, ` data-scene="${demo.id}"`]);
  if (hosted) {
    for (const offset of doc.ignore) additions.push([offset, ignore]);
    additions.push([doc.nav, navigation(demo)]);
    additions.push([
      doc.footer,
      '<script type="module" src="/src/demo-ui/navigation/index.js"></script>\n',
    ]);
  }
  // Apply from right to left so earlier offsets are still valid.
  return additions
    .sort(([a], [b]) => b - a)
    .reduce((result, [at, text]) => result.slice(0, at) + text + result.slice(at), html);
}
