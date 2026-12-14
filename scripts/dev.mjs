import { watch } from 'node:fs';
import { resolve } from 'node:path';
import { buildSite, root } from './build.mjs';
import { startServer } from './server.mjs';

await buildSite();
const server = startServer();
let timer;
let queue = Promise.resolve();
const watchers = ['src','data','public'].map(folder => watch(resolve(root,folder), {recursive:true}, () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    queue = queue.then(buildSite).catch(error => console.error('Build failed:',error.message));
  }, 150);
}));
function stop() { clearTimeout(timer); watchers.forEach(w => w.close()); server.close(); }
process.on('SIGINT',stop);
process.on('SIGTERM',stop);
