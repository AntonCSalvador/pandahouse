import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';

test('build publishes A and all menu prices without the studio or archive', async () => {
  const { buildSite } = await import('../scripts/build.mjs');
  await buildSite();
  const home = await readFile('dist/index.html', 'utf8');
  const menu = await readFile('dist/menu.html', 'utf8');
  assert.match(home, /Your usual\./);
  assert.doesNotMatch(home, /iframe|design studio|\?design=|menu-hero|pickup-panel/);
  assert.match(home, /tel:\+19046426333/);
  assert.match(home, /grubhub\.com\/restaurant\/panda-house/);
  assert.match(home, /ubereats\.com\/store\/panda-house/);
  assert.match(home, /rel="icon" href="assets\/favicon.svg"/);
  assert.doesNotMatch(home, /Concept food imagery/);
  assert.equal((home.match(/class="dish"/g) || []).length, 6);
  assert.equal((menu.match(/class="menu-item"/g) || []).length, 224);
  assert.equal((menu.match(/class="menu-group"/g) || []).length, 19);
  for (const filename of ['index.html', 'menu.html']) {
    const html = await readFile(`dist/${filename}`, 'utf8');
    assert.doesNotMatch(html, /\{\{|\?design=|site\.html|Source spells/);
    for (const [, ref] of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
      if (/^[a-z]+:/i.test(ref)) continue;
      const pathname = new URL(ref, `https://example.test/${filename}`).pathname;
      await access(resolve('dist', '.' + (pathname === '/' ? '/index.html' : pathname)));
    }
  }
  await assert.rejects(access('dist/saved'));
  await assert.rejects(access('dist/menu-source-raw.json'));
});

test('preview serves only built public files with correct HTTP behavior', async () => {
  const { createSiteServer } = await import('../scripts/server.mjs');
  const server = createSiteServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    for (const path of ['/', '/menu.html', '/assets/favicon.svg', '/robots.txt', '/sitemap.xml']) {
      const response = await fetch(base + path);
      assert.equal(response.status, 200);
    }
    assert.match((await fetch(base + '/sitemap.xml')).headers.get('content-type'), /application\/xml/);
    const head = await fetch(base + '/', {method:'HEAD'});
    assert.match(head.headers.get('content-type'), /text\/html/);
    assert.equal(await head.text(), '');
    for (const path of ['/missing', '/data/menu.json', '/saved/c/site.html', '/.git/config', '/%2e%2e%5cpackage.json', '/%00', '/%zz']) {
      const response = await fetch(base + path);
      assert.ok([400,404].includes(response.status), `${path}: ${response.status}`);
    }
    assert.equal((await fetch(base + '/', {method:'POST'})).status, 405);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});

test('menu rendering preserves prices and escapes source text', async () => {
  const { renderMenu } = await import('../scripts/render-menu.mjs');
  const data = JSON.parse(await readFile('data/menu.json', 'utf8'));
  for (const [id, price] of [['lunch', 8.95], ['dinner-combo', 10.95]]) {
    const category = data.categories.find(c => c.id === id);
    assert.equal(category.items.length, 29);
    assert.ok(category.items.every(i => i.prices.every(p => p.amount === price)));
  }
  const html = renderMenu(data).sections;
  assert.match(html, /11am–3pm/);
  assert.match(html, /No egg roll/);
  assert.match(html, /Available all day/);
  assert.match(html, /Fried Chicken Wings \(8\)/);
  assert.match(html, /\$11\.55/);
  assert.match(html, /data-search="[^"]*peanuts/);
  assert.match(html, /data-search="[^"]*cream cheese/);
  const copy = structuredClone(data);
  copy.categories[0].items[0].name = '<img src=x onerror=alert(1)>';
  const escaped = renderMenu(copy).sections;
  assert.ok(escaped.includes('&lt;img'));
  assert.ok(!escaped.includes('<img src=x'));
});
