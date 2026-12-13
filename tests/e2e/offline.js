import { unzipSync } from 'fflate';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

export async function openArchive(page, id, info) {
  const files = unzipSync(readFileSync(`dist/downloads/${id}.zip`));
  const root = info.outputPath(id);
  for (const [name, data] of Object.entries(files)) {
    const file = path.resolve(root, name);
    if (!file.startsWith(root + path.sep)) throw Error('ZIP path ' + name);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, data);
  }
  await page.context().setOffline(true);
  await page.goto(pathToFileURL(path.join(root, 'index.html')).href);
}
