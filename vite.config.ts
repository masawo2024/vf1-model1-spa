import { defineConfig, type Plugin } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Dev-only middleware that serves local ROM archives from ./ROMimage
 * without bundling copyrighted ROM images into production builds.
 */
function localRomDevPlugin(): Plugin {
  const romDir = path.resolve(__dirname, 'ROMimage');
  return {
    name: 'local-rom-dev-middleware',
    configureServer(server) {
      server.middlewares.use('/__dev_rom', (req, res, next) => {
        if (!req.url) return next();
        const urlPath = decodeURIComponent(req.url.split('?')[0]);
        if (urlPath === '/list') {
          try {
            const files = fs.existsSync(romDir)
              ? fs.readdirSync(romDir).filter((f) => f.toLowerCase().endsWith('.zip'))
              : [];
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ files }));
          } catch {
            res.statusCode = 500;
            res.end(JSON.stringify({ files: [] }));
          }
          return;
        }
        const safeName = path.basename(urlPath);
        const fullPath = path.join(romDir, safeName);
        if (!fullPath.startsWith(romDir) || !fs.existsSync(fullPath)) {
          res.statusCode = 404;
          res.end('ROM not found');
          return;
        }
        const stat = fs.statSync(fullPath);
        res.setHeader('Content-Type', 'application/zip');
        res.setHeader('Content-Length', String(stat.size));
        fs.createReadStream(fullPath).pipe(res);
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [localRomDevPlugin()],
  server: {
    port: 5173,
    strictPort: true,
  },
});
