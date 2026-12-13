import { readFileSync } from 'node:fs';
import path from 'node:path';
import { strToU8, zipSync } from 'fflate';
import { render, sharedFiles, thumbnail } from './render.js';

export function sourceFiles(demo) {
  return Object.fromEntries(
    demo.files.map((file) => [file, readFileSync(path.join(demo.dir, file))]),
  );
}

export function standalone(demo, source = sourceFiles(demo)) {
  const files = {
    ...source,
    'index.html': strToU8(render(demo)),
    ['specimen.' + demo.extension]: thumbnail(demo),
  };
  for (const [key, value] of Object.entries(sharedFiles(demo.doc.missing.length > 0)))
    files['atlas-ui/' + key] = strToU8(value);
  return files;
}

export function archive(files) {
  return zipSync(files, { mtime: new Date(2000, 0, 1), level: 6 });
}
