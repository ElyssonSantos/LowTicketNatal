import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Generates a build-time precache manifest (public/precache-manifest.json is emitted to dist/)
 * so the Service Worker knows every built JS, CSS, font, and SVG/PNG asset required by all 5 games.
 */
function pwaPrecacheManifestPlugin() {
  return {
    name: 'pwa-precache-manifest',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(distDir)) return;

      const assets: string[] = ['/', '/index.html', '/manifest.webmanifest'];
      function walk(dir: string) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full);
          } else {
            const rel = '/' + path.relative(distDir, full).replace(/\\/g, '/');
            if (rel !== '/sw.js' && rel !== '/precache-manifest.json') {
              if (!assets.includes(rel)) assets.push(rel);
            }
          }
        }
      }
      walk(distDir);

      const version = `natal-da-familia-v2-${Date.now()}`;
      fs.writeFileSync(
        path.join(distDir, 'precache-manifest.json'),
        JSON.stringify({ version, assets }, null, 2),
        'utf-8'
      );

      // Stamp unique build version into dist/sw.js so PWA updates invalidate stale caches cleanly
      const distSw = path.join(distDir, 'sw.js');
      if (fs.existsSync(distSw)) {
        const swContent = fs.readFileSync(distSw, 'utf-8').replace('__BUILD_VERSION__', version);
        fs.writeFileSync(distSw, swContent, 'utf-8');
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), pwaPrecacheManifestPlugin()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
