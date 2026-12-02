'use strict';

const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs/promises');

const ROOT = path.resolve(__dirname, '..');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.m4a': 'audio/mp4',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

function createServer() {
  return http.createServer(async (req, res) => {
    try {
      // Tự động chuyển hướng trình duyệt từ 127.0.0.1 -> localhost để YouTube Embed & Google reCAPTCHA
      // nhận diện origin chuẩn (tránh YouTube Error 153 trên IP 127.0.0.1)
      const host = req.headers.host || '';
      const accept = req.headers.accept || '';
      if (host.startsWith('127.0.0.1:') && accept.includes('text/html')) {
        const portPart = host.split(':')[1];
        res.writeHead(302, { Location: `http://localhost:${portPart}${req.url || '/'}` }).end();
        return;
      }

      const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const abs = path.resolve(ROOT, rel);
      const ext = path.extname(abs).toLowerCase();
      const type = MIME[ext];
      if (!abs.startsWith(ROOT + path.sep) || !type) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
        return;
      }

      const stat = await fs.stat(abs);
      if (req.headers.range && type.startsWith('audio/')) {
        const match = /bytes=(\d*)-(\d*)/.exec(req.headers.range);
        const start = match && match[1] ? Number(match[1]) : 0;
        const end = match && match[2] ? Math.min(Number(match[2]), stat.size - 1) : stat.size - 1;
        const handle = await fs.open(abs, 'r');
        const buf = Buffer.alloc(end - start + 1);
        await handle.read(buf, 0, buf.length, start);
        await handle.close();
        res.writeHead(206, {
          'Content-Type': type,
          'Content-Range': `bytes ${start}-${end}/${stat.size}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': buf.length,
          'Cache-Control': 'no-store'
        }).end(buf);
        return;
      }

      const body = await fs.readFile(abs);
      const headers = {
        'Content-Type': type,
        'Accept-Ranges': 'bytes',
        'Content-Length': body.length,
        'Cache-Control': 'no-store'
      };
      if (ext === '.html') headers['Referrer-Policy'] = 'strict-origin-when-cross-origin';
      res.writeHead(200, headers).end(body);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
    }
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 8080);
  createServer().listen(port, '127.0.0.1', () => {
    console.log(`Lac Viet Travel server running at http://localhost:${port}`);
  });
}

module.exports = { createServer };
