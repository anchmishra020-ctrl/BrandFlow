import { page } from './pages.mjs';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const publicDir = path.resolve('public');
const defaultOrigin = 'https://brandflow-studio.netlify.app';
const origin = (process.env.URL || defaultOrigin).replace(/\/+$/, '');
const placeholderOrigin = 'https://brandflow.example.com';

const routes = [
  '/',
  '/work',
  '/work/kopartner',
  '/services',
  '/about',
  '/creators',
  '/contact',
  '/privacy'
];

rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });
cpSync(publicDir, distDir, { recursive: true });

for (const route of routes) {
  const rendered = page(route);
  if (typeof rendered !== 'string') {
    throw new Error(`Missing page renderer for route: ${route}`);
  }
  const html = rendered.replaceAll(placeholderOrigin, origin);

  for (const [, rawRef] of html.matchAll(/(?:src|poster|href)="\/((?:assets\/[a-z0-9.-]+|style\.css|[a-z0-9-]+\.js|manifest\.webmanifest))(?:\?[^"]*)?"/gi)) {
    const filePath = path.join(publicDir, rawRef);
    if (!existsSync(filePath)) {
      throw new Error(`Route ${route} references missing public file: /${rawRef}`);
    }
  }

  const outFile = route === '/'
    ? path.join(distDir, 'index.html')
    : path.join(distDir, route.slice(1), 'index.html');
  mkdirSync(path.dirname(outFile), { recursive: true });
  writeFileSync(outFile, html, 'utf8');
}

for (const metaFile of ['robots.txt', 'sitemap.xml']) {
  const srcPath = path.join(publicDir, metaFile);
  if (existsSync(srcPath)) {
    const updated = readFileSync(srcPath, 'utf8').replaceAll(placeholderOrigin, origin);
    writeFileSync(path.join(distDir, metaFile), updated, 'utf8');
  }
}

console.log(`Built ${routes.length} BrandFlow pages to dist/ for ${origin}`);
