const requestedDesign = new URLSearchParams(location.search).get('design') || document.body.dataset.design;
const design = ['a', 'b', 'c'].includes(requestedDesign) ? requestedDesign : 'a';
document.body.dataset.design = design;
if (design === 'b') {
  document.querySelector('.hero-copy').hidden = true;
  document.querySelector('.menu-hero').hidden = false;
  document.querySelector('.menu-hero h1').id = 'menu-hero-title';
  document.querySelector('.hero').setAttribute('aria-labelledby', 'menu-hero-title');
  document.querySelector('.pickup-panel').hidden = false;
}
if (design === 'c') document.getElementById('hero-title').innerHTML = 'Panda<br>House.';
const sourceCategory = id => window.PANDA_MENU.categories.find(c => c.id === id);
const pick = (id, codes) => sourceCategory(id).items.filter(item => codes.includes(item.code));
const menus = {
  lunch: { id: 'lunch', description: '$8.95 | 11am-3pm. Roast pork fried rice; white rice upon request. No egg roll.', dishes: pick('lunch', ['L1','L4','L5','L10','L12','L13']), note: 'A few lunch favorites. Browse all 29 lunch specials.' },
  combos: { id: 'dinner-combo', description: '$10.95 | Available all day. Served with fried rice and an egg roll.', dishes: pick('dinner-combo', ['D2','D4','D6','D7','D8','D10']), note: 'A few combo favorites. Browse all 29 dinner combos.' },
  noodles: { id: 'lo-main', description: 'Lo mein, fried rice, chow mei fun and more on the full menu.', dishes: sourceCategory('lo-main').items, note: 'Small and large portions shown. Explore all noodles and rice.' },
  wings: { id: 'fried-special', description: 'Fried, buffalo or honey wings. Choose an order on its own or add a side.', dishes: pick('fried-special', ['A1','A4']), note: 'Explore wings, fried shrimp and all fried specials.' }
};
const money = amount => '$' + amount.toFixed(2);
document.querySelectorAll('a[href^="menu.html"]').forEach(a => {
  const url = new URL(a.getAttribute('href'), location.href); url.searchParams.set('design', design); a.href = url.href;
});

function selectCategory(category) {
  if (!menus[category]) return;
  document.querySelectorAll('.categories button').forEach(button => {
    const selected = button.dataset.category === category;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  document.getElementById('menu-dishes').setAttribute('aria-labelledby', 'tab-' + category);
  document.getElementById('menu-description').textContent = menus[category].description;
  document.getElementById('preview-note').textContent = menus[category].note;
  document.querySelector('.menu-foot a').href = 'menu.html?design=' + design + '#' + menus[category].id;
  document.getElementById('dish-list').replaceChildren(...menus[category].dishes.map(item => {
    const row = document.createElement('div'); row.className = 'dish';
    const label = document.createElement('span'); label.className = 'dish-number'; label.textContent = item.code; row.append(label);
    const text = document.createElement('span'); text.className = 'dish-name'; text.textContent = item.name; row.append(text);
    const price = document.createElement('span'); price.className = 'dish-price';
    price.textContent = item.prices.length > 2 ? money(item.prices[0].amount) + ' alone' : item.prices.map(p => money(p.amount)).join(' / '); row.append(price);
    if (item.prices.length > 1) {
      const options = document.createElement('span'); options.className = 'dish-options';
      options.textContent = item.prices.length > 2 ? item.prices.slice(1).map(p => p.label + ' ' + money(p.amount)).join('; ') : item.prices.map(p => p.label).join(' / '); row.append(options);
    }
    return row;
  }));
}
document.querySelectorAll('[data-category]').forEach(control => control.addEventListener('click', () => selectCategory(control.dataset.category)));
const tabs = [...document.querySelectorAll('[role=tab]')];
const mobileMenu = matchMedia('(max-width:700px)');
function updateTabOrientation() {
  document.querySelector('[role=tablist]').setAttribute('aria-orientation', mobileMenu.matches ? 'horizontal' : 'vertical');
}
updateTabOrientation();
mobileMenu.addEventListener('change', updateTabOrientation);
tabs.forEach((tab, index) => tab.addEventListener('keydown', event => {
  let next;
  if (event.key === (mobileMenu.matches ? 'ArrowRight' : 'ArrowDown')) next = (index + 1) % tabs.length;
  if (event.key === (mobileMenu.matches ? 'ArrowLeft' : 'ArrowUp')) next = (index + tabs.length - 1) % tabs.length;
  if (event.key === 'Home') next = 0;
  if (event.key === 'End') next = tabs.length - 1;
  if (next !== undefined) { event.preventDefault(); tabs[next].focus(); selectCategory(tabs[next].dataset.category); }
}));
selectCategory('lunch');
