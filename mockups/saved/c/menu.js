const search = document.getElementById('menu-search');
const groups = [...document.querySelectorAll('.menu-group')];
const count = document.getElementById('result-count');
const empty = document.querySelector('.menu-empty');
let savedOpen = null;
function filterMenu() {
  const terms = search.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  if (terms.length && !savedOpen) savedOpen = new Set(groups.filter(g => g.open).map(g => g.id));
  let total = 0;
  groups.forEach(group => {
    let matches = 0;
    group.querySelectorAll('.menu-item').forEach(item => {
      item.hidden = !terms.every(term => item.dataset.search.includes(term));
      if (!item.hidden) matches++;
    });
    group.hidden = matches === 0;
    if (terms.length) group.open = matches > 0;
    else if (savedOpen) group.open = savedOpen.has(group.id);
    total += matches;
  });
  if (!terms.length) savedOpen = null;
  count.textContent = terms.length ? `${total} matching ${total === 1 ? 'dish' : 'dishes'}` : '19 categories · Browse or search below';
  empty.hidden = total > 0;
}
search.addEventListener('input', filterMenu);
document.getElementById('clear-search').addEventListener('click', () => { search.value = ''; filterMenu(); search.focus(); });
function openHash() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.classList.contains('menu-group')) { search.value = ''; filterMenu(); target.open = true; target.scrollIntoView(); }
}
document.querySelectorAll('.menu-jump a').forEach(link => link.addEventListener('click', () => {
  search.value = ''; filterMenu();
  document.getElementById(link.hash.slice(1)).open = true;
}));
window.addEventListener('hashchange', openHash);
openHash();
const design = new URLSearchParams(location.search).get('design');
if (['a','b','c'].includes(design)) document.querySelectorAll('a[href^="site.html?design=a"]').forEach(a => a.href = a.getAttribute('href').replace('design=a','design='+design));
