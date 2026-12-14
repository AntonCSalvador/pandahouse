"""Regenerate checked-in menu assets from the verified restaurant menu JSON."""
import json
from pathlib import Path
from html import escape as esc

root = Path(__file__).parent
data = json.loads((root / 'menu-source.json').read_text(encoding='utf-8'))
(root / 'menu-data.js').write_text('window.PANDA_MENU = ' + json.dumps(data, ensure_ascii=False) + ';\n', encoding='utf-8')
home = (root / 'site.html').read_text(encoding='utf-8')
icons = home[home.index('<svg class="icons"'):home.index('<header')]
header = home[home.index('<header'):home.index('<main')].replace('href="#"', 'href="site.html?design=a"').replace('href="menu.html"', 'href="#menu-list"').replace('href="#visit"', 'href="site.html?design=a#visit"')
footer = home[home.index('<footer'):home.index('</body>')].replace('href="#"', 'href="site.html?design=a"').replace('href="menu.html"', 'href="site.html?design=a"').replace('>View full menu</a>', '>Back to home</a>').replace('>View menu</a>', '>Back to home</a>')
labels = {'lunch':'Lunch specials','dinner-combo':'Dinner combos','fried-special':'Wings & fried specials','lo-main':'Lo mein','side-order':'Sides & drinks','chefs-special':"Chef’s specials",'healthy-steamed-dishes':'Steamed dishes','soup':'Soups','chicken':'Chicken','beef':'Beef','shrimp':'Shrimp','pork':'Pork','vegetable':'Vegetables','egg-foo-young':'Egg foo young','moo-shu':'Moo shu','chow-mei-fun':'Chow mei fun','fried-rice':'Fried rice'}
order = ['lunch','dinner-combo','fried-special','appetizers','soup','fried-rice','lo-main','chow-mei-fun','chicken','beef','shrimp','pork','vegetable','egg-foo-young','moo-shu','chefs-special','healthy-steamed-dishes','side-order','catering']
cats = sorted(data['categories'], key=lambda c:order.index(c['id']))
notes = {
 'lunch':['$8.95 each · 11am–3pm, Monday–Saturday.','Served with roast pork fried rice. White rice upon request. No egg roll.'],
 'dinner-combo':['$10.95 each · Available all day.','Served with fried rice and an egg roll.'],
 'fried-special':['Choose an order on its own or add one of the sides listed below.'],
 'catering':['Feeding a group? Call (904) 642-6333 to order catering for your office or home.'],
 'healthy-steamed-dishes':['Steamed with no oil. Choice of brown, black bean, garlic or white sauce.'],
}
sections=[]
for cat in cats:
 name=labels.get(cat['id'],cat['name'])
 annotation=f"{len(cat['items'])} choices"
 if cat['id']=='lunch': annotation='$8.95 · 11am–3pm'
 if cat['id']=='dinner-combo': annotation='$10.95 · All day'
 catnotes=notes.get(cat['id'],cat['notes'])
 rows=[]
 for item in cat['items']:
  prices=''.join(f'<div><dt>{esc(p["label"]) if p["label"]!="Order" or len(item["prices"])>1 else ""}</dt><dd>${p["amount"]:.2f}</dd></div>' for p in item['prices'])
  spicy='<span class="item-spicy">Spicy</span>' if item['spicy'] else ''
  detail=''.join(f'<p class="item-note">{esc(n.split(" Source spells")[0])}</p>' for n in item['notes'])
  search=esc(((item['code'] or '')+' '+item['name']).lower(),quote=True)
  rows.append(f'<article class="menu-item" data-search="{search}"'+(' data-many-prices' if len(item['prices'])>2 else '')+f'><div class="menu-item-heading"><span class="item-code">{esc(item["code"] or "")}</span><h3>{esc(item["name"])}{spicy}</h3></div><dl class="item-prices">{prices}</dl>{detail}</article>')
 sections.append(f'<details class="menu-group" id="{cat["id"]}"'+''+f'><summary><h2>{esc(name)}</h2><span>{annotation}</span></summary><div class="category-notes">'+''.join(f'<p>{esc(n)}</p>' for n in catnotes)+'</div><div class="full-dishes">'+''.join(rows)+'</div></details>')
nav=''.join(f'<a href="#{c["id"]}">{esc(labels.get(c["id"],c["name"]))}</a>' for c in cats)
page=f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Full menu & prices — Panda House</title><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="menu.css"><script src="menu.js" defer></script></head>
<body class="menu-page"><a class="skip" href="#main">Skip to menu</a>{icons}{header}
<main id="main"><div class="menu-intro"><h1>The whole menu.</h1><p>Find your favorite, then call to order. From wings and lunch specials to noodles, chef’s specials and a meal for the whole table.</p><a class="button" href="tel:+19046426333"><svg><use href="#phone"/></svg>Call to order <span>(904) 642-6333</span></a></div>
<div class="menu-shell"><div class="menu-tools"><div class="menu-search"><label for="menu-search">Find a dish</label><input type="search" id="menu-search" placeholder="Try wings, sesame chicken, or lo mein" autocomplete="off"></div><p class="result-count" id="result-count" role="status">19 categories · Browse or search below</p></div>
<nav class="menu-jump" aria-label="Jump to a menu category">{nav}</nav><div id="menu-list">{''.join(sections)}</div>
<div class="menu-empty" hidden><h2>No dishes found.</h2><p>Try a dish name or ingredient, or browse the categories.</p><button class="button" id="clear-search">Clear search</button></div>
<p class="menu-source-note">Prices shown are for the restaurant menu. Delivery service prices may differ. <a href="https://sites.google.com/view/panda-house/www" target="_blank" rel="noopener">Restaurant’s original menu</a>.</p></div></main>{footer}</body></html>'''
(root / 'menu.html').write_text(page,encoding='utf-8')
print(f'Rendered {len(cats)} categories and {sum(len(c["items"]) for c in cats)} menu entries.')
