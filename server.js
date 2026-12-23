// Production server for the Hostinger Node.js web app: serves the built site from dist/ and runs the /api routes.
import http from 'node:http';
import { createReadStream } from 'node:fs';
import { stat, readFile } from 'node:fs/promises';
import { join, extname, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompress, gzip, constants } from 'node:zlib';
import { promisify } from 'node:util';
import chat from './api/chat.js';
import ticket from './api/ticket.js';
import newsletter from './api/newsletter.js';
import lead from './api/lead.js';

const DIST = join(fileURLToPath(new URL('.', import.meta.url)), 'dist');
const PORT = process.env.PORT || 3000;
const API = { '/api/chat': chat, '/api/ticket': ticket, '/api/newsletter': newsletter, '/api/lead': lead };
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.woff2': 'font/woff2', '.woff': 'font/woff', '.mp4': 'video/mp4',
  '.gltf': 'model/gltf+json', '.glb': 'model/gltf-binary', '.bin': 'application/octet-stream', '.pdf': 'application/pdf', '.webmanifest': 'application/manifest+json' };
const COMPRESS = new Set(['.html', '.js', '.css', '.json', '.svg', '.txt', '.xml', '.gltf', '.webmanifest']);

// Old addresses that moved for good.
const MOVED = { '/method': '/approach', '/resources': '/approach#resources', '/industries': '/services', '/trust': '/trust-center', '/login': '/support', '/signup': '/contact', '/dashboard': '/support' };
// Pages React builds in the browser that have no pre-built HTML file.
const APP_ONLY = /^\/resources\/[a-z0-9-]+$/;

const HEX = 'https://unifiedhive-hex-mohamedahmed2679s-projects.vercel.app';
const SECURITY = {
  'Content-Security-Policy': [
    "default-src 'self'", `script-src 'self' ${HEX}`, "style-src 'self' 'unsafe-inline'", "font-src 'self' data:", "img-src 'self' data: blob: https:",
    `connect-src 'self' blob: data: ${HEX}`, "media-src 'self' blob:", 'frame-src https://outlook.office.com https://www.google.com', "frame-ancestors 'self'",
    "object-src 'none'", "base-uri 'self'", "form-action 'self'",
  ].join('; '),
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
};

const br = promisify(brotliCompress), gz = promisify(gzip);
const packed = new Map(); // compressed copies of text files, kept in memory (dist/ never changes while running)

function wrap(res) {
  res.status = (c) => { res.statusCode = c; return res; };
  res.json = (b) => { if (!res.getHeader('Content-Type')) res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(b)); return res; };
  return res;
}

class HttpError extends Error { constructor(status) { super(`http ${status}`); this.status = status; } }

async function readBody(req, limit = 64 * 1024) {
  let size = 0; const chunks = [];
  for await (const c of req) { size += c.length; if (size > limit) throw new HttpError(413); chunks.push(c); }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { throw new HttpError(400); }
}

// Forms may only be posted by our own pages: JSON body, and an Origin that is one of ours.
const OWN = /^(([a-z0-9-]+\.)*unifiedhive\.com|[a-z0-9-]+\.hostingersite\.com|localhost|127\.0\.0\.1)$/;
function sameSite(req) {
  if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return false;
  if (!req.headers.origin) return true;
  try { return OWN.test(new URL(req.headers.origin).hostname); } catch { return false; }
}

const cacheFor = (file, ext) => {
  if (file.includes(`${sep}assets${sep}`)) return 'public, max-age=31536000, immutable';
  if (ext === '.html') return 'no-cache';
  if (ext === '.xml' || ext === '.txt' || ext === '.json') return 'public, max-age=3600';
  return 'public, max-age=604800, stale-while-revalidate=2592000';
};

async function sendFile(req, res, file, info, status = 200) {
  const ext = extname(file).toLowerCase();
  const etag = `"${info.size.toString(36)}-${Math.round(info.mtimeMs).toString(36)}"`;
  const headers = { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': cacheFor(file, ext), ETag: etag, ...(COMPRESS.has(ext) ? { Vary: 'Accept-Encoding' } : { 'Accept-Ranges': 'bytes' }) };
  if (status === 200 && (req.headers['if-none-match'] || '').split(',').some((t) => t.trim().replace(/^W\//, '') === etag)) { res.writeHead(304, headers); return res.end(); }

  if (COMPRESS.has(ext)) {
    const accept = String(req.headers['accept-encoding'] || '');
    const enc = /\bbr\b/.test(accept) ? 'br' : /\bgzip\b/.test(accept) ? 'gzip' : '';
    const key = `${enc}:${file}:${etag}`;
    let data = packed.get(key);
    if (!data) {
      const raw = await readFile(file);
      data = enc === 'br' ? await br(raw, { params: { [constants.BROTLI_PARAM_QUALITY]: 5, [constants.BROTLI_PARAM_SIZE_HINT]: raw.length } }) : enc === 'gzip' ? await gz(raw) : raw;
      if (enc) packed.set(key, data);
    }
    res.writeHead(status, { ...headers, ...(enc ? { 'Content-Encoding': enc } : {}), 'Content-Length': data.length });
    return res.end(req.method === 'HEAD' ? undefined : data);
  }

  // Images, fonts, models and video are streamed; byte ranges let browsers (Safari in particular) seek videos.
  let start = 0, end = info.size - 1;
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if (range && (range[1] || range[2])) {
    start = range[1] === '' ? Math.max(0, info.size - Number(range[2])) : Number(range[1]);
    end = range[1] !== '' && range[2] !== '' ? Math.min(Number(range[2]), info.size - 1) : info.size - 1;
    if (start >= info.size || end < start) { res.writeHead(416, { 'Content-Range': `bytes */${info.size}` }); return res.end(); }
    status = 206; headers['Content-Range'] = `bytes ${start}-${end}/${info.size}`;
  }
  res.writeHead(status, { ...headers, 'Content-Length': end - start + 1 });
  if (req.method === 'HEAD') return res.end();
  const stream = createReadStream(file, { start, end });
  stream.on('error', () => res.destroy());
  res.on('close', () => stream.destroy());
  return stream.pipe(res);
}

async function find(path) {
  for (const file of [join(DIST, path), join(DIST, path, 'index.html')]) {
    if (!file.startsWith(DIST + sep)) return null;
    try { const info = await stat(file); if (info.isFile()) return { file, info }; } catch { /* try the next one */ }
  }
  return null;
}

const server = http.createServer(async (req, res) => {
  for (const [k, v] of Object.entries(SECURITY)) res.setHeader(k, v);
  try {
    let path;
    try { path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { throw new HttpError(400); }
    if (path.includes('\0')) throw new HttpError(400);

    if (path.startsWith('/api/')) {
      const api = Object.hasOwn(API, path) ? API[path] : null;
      wrap(res);
      if (!api) return res.status(404).json({ error: 'Not found' });
      if (req.method === 'POST') {
        if (!sameSite(req)) return res.status(403).json({ error: 'Forbidden' });
        req.body = await readBody(req);
      }
      return await api(req, res);
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end(); }

    const bare = path.length > 1 ? path.replace(/\/+$/, '') || '/' : path;
    const to = Object.hasOwn(MOVED, bare) ? MOVED[bare] : bare.startsWith('/case-studies/') ? '/outcomes' : null;
    if (to) { res.writeHead(301, { Location: to, 'Cache-Control': 'public, max-age=3600' }); return res.end(); }

    const safe = normalize(bare);
    const hidden = safe.split(/[/\\]/).some((p) => p.startsWith('.') && p !== '.well-known');
    const hit = hidden ? null : await find(safe);
    if (hit) return await sendFile(req, res, hit.file, hit.info);
    if (hidden || extname(safe)) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }); return res.end('Not found'); }
    if (APP_ONLY.test(bare)) { const home = await find('/'); return await sendFile(req, res, home.file, home.info); }
    const missing = (await find('/404')) || (await find('/'));
    return await sendFile(req, res, missing.file, missing.info, 404);
  } catch (e) {
    const status = e instanceof HttpError ? e.status : 500;
    if (status === 500) console.error('Request failed', e?.message);
    if (!res.headersSent) res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify({ error: status === 413 ? 'Message is too long.' : 'Request failed.' }));
  }
});
server.requestTimeout = 30_000;
server.headersTimeout = 15_000;
server.listen(PORT, () => console.log(`Unified Hive site on :${PORT}`));
