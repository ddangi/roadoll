import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('./', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' };
const files = new Set(['index.html', 'style.css', 'app.js', 'doll.js', 'wardrobe.js', 'village.js', 'village.css', 'rowoon-shop.js']);
const port = Number(process.env.PORT || 5173);
http.createServer(async (req, res) => {
  try {
    const name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).slice(1) || 'index.html';
    if (!files.has(name)) { res.writeHead(404); res.end('Not found'); return; }
    const data = await readFile(path.join(root, name));
    res.writeHead(200, { 'Content-Type': types[path.extname(name)], 'Cache-Control': 'no-cache' }); res.end(data);
  } catch { res.writeHead(500); res.end('Unable to load file'); }
}).listen(port, '0.0.0.0', () => console.log(`ROADOLL ready: http://localhost:${port}`));
