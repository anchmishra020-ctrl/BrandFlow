import http from 'node:http';
import {createReadStream} from 'node:fs';
import {mkdir,writeFile,stat} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {page} from './pages.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 3000);
const limits = new Map();
setInterval(() => {for(const [k,v] of limits) if(v.until < Date.now()) limits.delete(k)}, 60000).unref();

const types = {
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain'
};

async function enquiry(req, res) {
  const reply = (code, message) => {
    const json = req.headers.accept?.includes('application/json');
    res.writeHead(code, {
      'Content-Type': json ? 'application/json' : 'text/html; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    res.end(json ? JSON.stringify({message}) : '<!doctype html><title>BrandFlow enquiry</title><main><h1>' + message + '</h1><a href="/contact">Return to contact</a></main>');
  };

  let raw = '';
  for await(const chunk of req) {
    raw += chunk.toString();
    if(Buffer.byteLength(raw) > 20000) return reply(413, 'Please shorten your message and try again.');
  }
  const fields = Object.fromEntries(new URLSearchParams(raw));
  const record = {id: randomUUID(), createdAt: new Date().toISOString()};
  for(const k of ['name','company','email','service','brief','budget','timeline']) {
    const v = (fields[k] || '').trim();
    if((!v && !['budget','timeline'].includes(k)) || v.length > (k === 'brief' ? 4000 : 160)) return reply(400, 'Please check the required fields and try again.');
    record[k] = v;
  }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email) || fields.privacy !== 'on') return reply(400, 'Enter a valid email and acknowledge the privacy notice.');
  const k = req.socket.remoteAddress;
  let limit = limits.get(k);
  if(!limit || limit.until < Date.now()) {limit = {count: 0, until: Date.now() + 600000}; limits.set(k, limit)}
  if(limit.count >= 5) return reply(429, 'Please try again in ten minutes.');
  limit.count++;
  const dir = process.env.ENQUIRY_DIR || path.join(root, 'private', 'enquiries');
  try {
    await mkdir(dir, {recursive: true});
    await writeFile(path.join(dir, record.id + '.json'), JSON.stringify({...record, privacyAcknowledged: true}), {flag: 'wx', mode: 0o600})
  } catch {
    limit.count--;
    return reply(503, 'Your enquiry could not be saved. Please try again.')
  }
  reply(201, 'Thank you. Your campaign enquiry has been received.');
}

// Security and cache headers
function securityHeaders(res, isHtml = false) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  if (isHtml) {
    res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; video-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'");
  }
}

function cacheHeaders(res, extname) {
  if (extname === '.html' || extname === '') {
    res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  } else if (['.css', '.js'].includes(extname)) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (['.webp', '.jpg', '.png', '.mp4', '.webm', '.woff2'].includes(extname)) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (['.xml', '.webmanifest', '.txt'].includes(extname)) {
    res.setHeader('Cache-Control', 'public, max-age=86400');
  } else {
    res.setHeader('Cache-Control', 'public, max-age=3600');
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost').pathname;
    if (url === '/api/enquiry' && req.method === 'POST') return await enquiry(req, res);
    if (!['HEAD', 'GET'].includes(req.method)) { res.writeHead(405); return res.end() }
    const html = page(url);
    if (typeof html === 'string') {
      securityHeaders(res, true);
      cacheHeaders(res, '.html');
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.end(html)
    }
    if (!/^\/(assets\/[a-z0-9-]+\.(jpg|png|webp|mp4|webm|woff2)|style\.css|(?:site|studio-three|studio-gsap|studio-scene|studio-mobile|archive-scroll-trigger|creator-archive|campaign-screening|campaign-lenis|campaign-motion)\.js|robots\.txt|sitemap\.xml|manifest\.webmanifest)$/.test(url)) {
      res.writeHead(404);
      return res.end('Page not found')
    }
    const filename = path.join(root, 'public', url);
    const {size} = await stat(filename);
    const ext = path.extname(filename);
    res.setHeader('Content-Type', types[ext]);
    res.setHeader('Accept-Ranges', 'bytes');
    securityHeaders(res);
    cacheHeaders(res, ext);
    let start = 0, end = size - 1;
    if (req.headers.range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      if (m && (m[1] || m[2])) {
        start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
        end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1
      }
      if (!m || (!m[1] && !m[2]) || start > end || start >= size) {
        res.writeHead(416, {'Content-Range': 'bytes */' + size});
        return res.end()
      }
      res.statusCode = 206;
      res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + size)
    }
    res.setHeader('Content-Length', end - start + 1);
    if (req.method === 'HEAD') return res.end();
    const stream = createReadStream(filename, {start, end});
    res.on('close', () => stream.destroy());
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  } catch {
    if (!res.headersSent) {
      res.writeHead(404);
      securityHeaders(res);
    }
    res.end()
  }
});

server.listen(port, process.env.HOST || '127.0.0.1', () => console.log('BrandFlow running at http://localhost:' + port));
