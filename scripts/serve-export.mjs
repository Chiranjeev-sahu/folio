import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const root = path.resolve(process.env.EXPORT_DIR || 'out');
const port = Number(process.env.PORT || 4323);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.txt':'text/plain; charset=utf-8','.xml':'application/xml','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.woff2':'font/woff2','.wav':'audio/wav','.ico':'image/x-icon','.mp4':'video/mp4'};
http.createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url || '/', 'http://localhost').pathname);
    let file = path.resolve(root, '.' + pathname);
    if (file !== root && !file.startsWith(root + path.sep)) { response.writeHead(403).end(); return; }
    let status = 200;
    try {
      if ((await fs.stat(file)).isDirectory()) {
        if (!pathname.endsWith('/')) { response.writeHead(308, {Location:pathname+'/'}).end(); return; }
        file = path.join(file, 'index.html');
      }
    } catch { file = path.join(root, '404.html'); status = 404; }
    const body = await fs.readFile(file);
    const type = types[path.extname(file)] || 'application/octet-stream';
    const compressed = body.length > 512 && /^(text\/|application\/(javascript|json|xml))/.test(type) && /\bgzip\b/.test(request.headers['accept-encoding'] || '');
    response.writeHead(status, {'Content-Type':type,'Cache-Control':'no-cache','Vary':'Accept-Encoding',...(compressed ? {'Content-Encoding':'gzip'} : {})});
    response.end(compressed ? gzipSync(body) : body);
  } catch { response.writeHead(404).end('Not found'); }
}).listen(port, '127.0.0.1', () => console.log(`Static preview: http://127.0.0.1:${port}`));
