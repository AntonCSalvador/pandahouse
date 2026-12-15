import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, isAbsolute, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { output } from './build.mjs';

const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.ttf':'font/ttf','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8'};

export function createSiteServer() {
  return createServer(async (request, response) => {
    const fail = (status, message) => { response.writeHead(status, {'Content-Type':'text/plain; charset=utf-8'}); response.end(request.method === 'HEAD' ? undefined : message); };
    if (!['GET','HEAD'].includes(request.method)) { response.setHeader('Allow','GET, HEAD'); return fail(405,'Method not allowed'); }
    let pathname;
    try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
    catch { return fail(400,'Invalid path'); }
    if (/[\\\0:]/.test(pathname) || pathname.split('/').some(part => part.startsWith('.'))) return fail(400,'Invalid path');
    const filename = resolve(output, '.' + (pathname === '/' ? '/index.html' : pathname));
    const rel = relative(output, filename);
    if (rel.startsWith('..') || isAbsolute(rel)) return fail(400,'Invalid path');
    try {
      const content = await readFile(filename);
      response.writeHead(200, {'Content-Type':mime[extname(filename)] || 'application/octet-stream','Content-Length':content.length,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
      response.end(request.method === 'HEAD' ? undefined : content);
    } catch (error) {
      if (['ENOENT','EISDIR','ENOTDIR'].includes(error.code)) return fail(404,'Page not found');
      console.error(error);
      fail(500,'Unable to read page');
    }
  });
}

export function startServer() {
  const port = Number(process.env.PORT || 3000);
  const server = createSiteServer();
  server.on('error', error => { console.error(error.message); process.exitCode = 1; });
  server.listen(port,'127.0.0.1',() => console.log(`Panda House: http://127.0.0.1:${port}/`));
  return server;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) startServer();
