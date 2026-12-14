const menus = window.PANDA_PREVIEWS;
const money = amount => '$' + amount.toFixed(2);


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
  document.querySelector('.menu-foot a').href = 'menu.html#' + menus[category].id;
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

document.querySelector('.categories').hidden = false;
