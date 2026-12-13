import path from 'node:path';
import { scan } from '../catalog/scan.js';
import { catalogEntry } from '../catalog/order.js';
import { render, sharedFiles, thumbnail } from '../demo/render.js';
import { archive, sourceFiles, standalone } from '../demo/archive.js';

const virtualId = 'virtual:atlas-catalog';
const resolvedId = '\0' + virtualId;
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.zip': 'application/zip',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.json': 'application/json',
};

function previewFile(url, byId) {
  const [, group, key, ...rest] = url.split('/');
  if (group === 'atlas-ui' && !rest.length) {
    const files = sharedFiles();
    if (Object.hasOwn(files, key)) return files[key];
    return;
  }
  if (!key) return;
  const demo = byId.get(key.split('.')[0]);
  if (!demo) return;
  if ('./' + url.slice(1) === demo.thumbnail) return thumbnail(demo);
  if ('./' + url.slice(1) === demo.download) return archive(standalone(demo));
  if (group === 'examples' && key === demo.id) {
    const files = standalone(demo);
    const file = rest.join('/') || 'index.html';
    if (Object.hasOwn(files, file)) return files[file];
  }
}

export function atlas() {
  let records, byId, error;
  function refresh() {
    records = scan();
    byId = new Map(records.map((d) => [d.id, d]));
    error = null;
  }
  return {
    name: 'style-atlas',
    config(_, env) {
      if (env.command === 'build') {
        refresh();
        const pages = [
          'index.html',
          'demo/index.html',
          ...records.map((d) => d.url + 'index.html'),
        ];
        return { build: { rolldownOptions: { input: pages.map((file) => path.resolve(file)) } } };
      }
    },
    resolveId(id) {
      if (id === virtualId) return resolvedId;
    },
    load(id) {
      if (id !== resolvedId) return;
      if (error) throw error;
      return 'export default ' + JSON.stringify(records.map(catalogEntry));
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, { filename }) {
        if (error) throw error;
        const dir = path.dirname(filename);
        if (path.dirname(dir) !== path.resolve('demo')) return;
        const demo = byId.get(path.basename(dir));
        if (!demo) throw Error('登録されていないデモ ' + filename);
        return render(demo, { hosted: true });
      },
    },
    configureServer(server) {
      function reload() {
        try {
          refresh();
        } catch (e) {
          error = e;
        }
        // Invalidate catalog data and reload hosted documents, including their neighbours.
        const mod = server.moduleGraph.getModuleById(resolvedId);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      }
      reload();
      server.watcher.once('ready', reload);
      let timer;
      server.watcher.on('all', (event, file) => {
        const name = path.relative(process.cwd(), file).split(path.sep).join('/');
        if (!name.startsWith('demo/') && !name.startsWith('src/demo-ui/')) return;
        if (!error && event === 'change' && name.startsWith('demo/') && name.endsWith('.css'))
          return;
        clearTimeout(timer);
        timer = setTimeout(reload, 100);
      });
      server.httpServer?.once('close', () => clearTimeout(timer));
      server.middlewares.use((req, res, next) => {
        try {
          const url = decodeURIComponent(req.url.split('?')[0]);
          if (!/^\/(examples|atlas-ui|downloads|specimens)\//.test(url)) return next();
          if (error) return next(error);
          const data = previewFile(url, byId);
          if (data === undefined) return next();
          const ext = url.endsWith('/') ? '.html' : path.extname(url);
          res.setHeader('Content-Type', mime[ext] ?? 'application/octet-stream');
          res.setHeader('Cache-Control', 'no-store');
          res.end(data);
        } catch (e) {
          next(e);
        }
      });
    },
    generateBundle() {
      const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source });
      for (const [name, bytes] of Object.entries(sharedFiles())) emit('atlas-ui/' + name, bytes);
      for (const demo of records) {
        const source = sourceFiles(demo);
        for (const [name, bytes] of Object.entries(source))
          emit('demo/' + demo.id + '/' + name, bytes);
        const files = standalone(demo, source);
        for (const [name, bytes] of Object.entries(files))
          emit('examples/' + demo.id + '/' + name, bytes);
        emit(demo.thumbnail.slice(2), thumbnail(demo));
        emit(demo.download.slice(2), archive(files));
      }
    },
  };
}
