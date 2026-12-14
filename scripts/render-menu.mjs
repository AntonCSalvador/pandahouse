export const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = amount => '$' + amount.toFixed(2);
const order = ['lunch','dinner-combo','fried-special','appetizers','soup','fried-rice','lo-main','chow-mei-fun','chicken','beef','shrimp','pork','vegetable','egg-foo-young','moo-shu','chefs-special','healthy-steamed-dishes','side-order','catering'];
const labels = {'lunch':'Lunch specials','dinner-combo':'Dinner combos','fried-special':'Wings & fried specials','lo-main':'Lo mein','side-order':'Sides & drinks','chefs-special':'Chef’s specials','healthy-steamed-dishes':'Steamed dishes','soup':'Soups','vegetable':'Vegetables'};
const notes = {
  lunch: ['$8.95 each · 11am–3pm, Monday–Saturday.', 'Served with roast pork fried rice. White rice upon request. No egg roll.'],
  'dinner-combo': ['$10.95 each · Available all day.', 'Served with fried rice and an egg roll.'],
  'fried-special': ['Choose an order on its own or add one of the sides listed below.'],
  catering: ['Feeding a group? Call (904) 642-6333 to order catering for your office or home.'],
  'healthy-steamed-dishes': ['Steamed with no oil. Choice of brown, black bean, garlic or white sauce.']
};

export function renderMenu(data) {
  const esc = escapeHTML;
  const categories = [...data.categories].sort((a,b) => order.indexOf(a.id) - order.indexOf(b.id));
  const nav = categories.map(c => `<a href="#${esc(c.id)}">${esc(labels[c.id] || c.name)}</a>`).join('');
  const sections = categories.map(c => {
    const annotation = c.id === 'lunch' ? '$8.95 · 11am–3pm' : c.id === 'dinner-combo' ? '$10.95 · All day' : `${c.items.length} choices`;
    const rows = c.items.map(item => {
      const itemNotes = item.notes.map(n => n.split(' Source spells')[0]);
      const search = [item.code || '', item.name, ...itemNotes].join(' ').toLowerCase();
      const prices = item.prices.map(p => `<div><dt>${p.label !== 'Order' || item.prices.length > 1 ? esc(p.label) : ''}</dt><dd>${money(p.amount)}</dd></div>`).join('');
      return `<article class="menu-item" data-search="${esc(search)}"${item.prices.length > 2 ? ' data-many-prices' : ''}><div class="menu-item-heading"><span class="item-code">${esc(item.code)}</span><h3>${esc(item.name)}${item.spicy ? '<span class="item-spicy">Spicy</span>' : ''}</h3></div><dl class="item-prices">${prices}</dl>${itemNotes.map(n => `<p class="item-note">${esc(n)}</p>`).join('')}</article>`;
    }).join('');
    return `<details class="menu-group" id="${esc(c.id)}"><summary><h2>${esc(labels[c.id] || c.name)}</h2><span>${annotation}</span></summary><div class="category-notes">${(notes[c.id] || c.notes).map(n => `<p>${esc(n)}</p>`).join('')}</div><div class="full-dishes">${rows}</div></details>`;
  }).join('\n');
  return { nav, sections };
}

export function homeMenus(data) {
  const category = id => data.categories.find(c => c.id === id);
  const pick = (id, codes) => category(id).items.filter(i => !codes || codes.includes(i.code)).map(({code,name,prices}) => ({code,name,prices}));
  return {
    lunch: {id:'lunch',description:notes.lunch.join(' '),dishes:pick('lunch',['L1','L4','L5','L10','L12','L13']),note:'A few lunch favorites. Browse all 29 lunch specials.'},
    combos: {id:'dinner-combo',description:notes['dinner-combo'].join(' '),dishes:pick('dinner-combo',['D2','D4','D6','D7','D8','D10']),note:'A few combo favorites. Browse all 29 dinner combos.'},
    noodles: {id:'lo-main',description:'Lo mein, fried rice, chow mei fun and more on the full menu.',dishes:pick('lo-main'),note:'Small and large portions shown. Explore all noodles and rice.'},
    wings: {id:'fried-special',description:'Fried, buffalo or honey wings. Choose an order on its own or add a side.',dishes:pick('fried-special',['A1','A4']),note:'Explore wings, fried shrimp and all fried specials.'}
  };
}

export function renderPreview(items) {
  return items.map(i => `<div class="dish"><span class="dish-number">${escapeHTML(i.code)}</span><span class="dish-name">${escapeHTML(i.name)}</span><span class="dish-price">${i.prices.map(p => money(p.amount)).join(' / ')}</span></div>`).join('');
}
