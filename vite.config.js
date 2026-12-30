import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { createServer, defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const ENTRY = '/src/render.jsx';

/**
 * Renders every page to finished HTML: on request in development, and into
 * dist/ after a production build. React runs only here, never in the browser.
 */
function staticPages() {
  let outDir;
  return {
    name: 'static-pages',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = new URL(req.url, 'http://localhost').pathname;
        if (!req.headers.accept?.includes('text/html')) return next();
        try {
          const { renderPage } = await server.ssrLoadModule(ENTRY);
          const template = await readFile(resolve(server.config.root, 'index.html'), 'utf8');
          const page = renderPage(path, await server.transformIndexHtml(path, template));
          res.statusCode = page.status;
          res.setHeader('Content-Type', 'text/html');
          res.end(page.html);
        } catch (error) {
          next(error);
        }
      });
    },
    async closeBundle() {
      const template = await readFile(resolve(outDir, 'index.html'), 'utf8');
      const server = await createServer({
        configFile: false,
        plugins: [react()],
        appType: 'custom',
        server: { middlewareMode: true, hmr: false, ws: false },
        optimizeDeps: { noDiscovery: true },
      });
      try {
        const { paths, renderPage } = await server.ssrLoadModule(ENTRY);
        for (const path of [...paths, '/404']) {
          const file = resolve(outDir, path === '/404' ? '404.html' : `.${path}/index.html`);
          await mkdir(dirname(file), { recursive: true });
          await writeFile(file, renderPage(path, template).html);
        }
      } finally {
        await server.close();
      }
    },
  };
}

export default defineConfig({ plugins: [react(), staticPages()] });
