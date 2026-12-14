import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { renderMenu, homeMenus, renderPreview, escapeHTML } from './render-menu.mjs';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const output = resolve(root, 'dist');

export async function buildSite() {
  // The only removable directory is this project's generated dist folder.
  if (dirname(output) !== root || output !== resolve(root, 'dist')) throw new Error('Invalid build output');
  const data = JSON.parse(await readFile(resolve(root, 'data/menu.json'), 'utf8'));
  const menu = renderMenu(data);
  const previews = homeMenus(data);
  const replacements = {NAV:menu.nav, SECTIONS:menu.sections, DISHES:renderPreview(previews.lunch.dishes), DESCRIPTION:escapeHTML(previews.lunch.description), NOTE:escapeHTML(previews.lunch.note)};
  await rm(output, {recursive:true, force:true});
  await mkdir(output, {recursive:true});
  await cp(resolve(root, 'public'), output, {recursive:true});
  for (const file of ['style.css','menu.css','home.js','menu.js']) await cp(resolve(root, 'src', file), resolve(output, file));
  for (const file of ['index.html','menu.html']) {
    const template = await readFile(resolve(root, 'src', file), 'utf8');
    const html = template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
      if (!(key in replacements)) throw new Error(`Unknown template token: ${key}`);
      return replacements[key];
    });
    await writeFile(resolve(output, file), html);
  }
  await writeFile(resolve(output, 'home-data.js'), `window.PANDA_PREVIEWS = ${JSON.stringify(previews)};\n`);
  console.log('Built A: 224 menu entries, 19 categories → dist/');
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) await buildSite();
