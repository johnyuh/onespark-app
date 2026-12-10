'use strict';
const menu = document.querySelector('#menu');
const ids = new Set(['#ai-ip', '#soc-training', '#genealogy']);
function reveal() {
  if (ids.has(location.hash)) document.querySelector(location.hash).open = true;
}
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (link && menu.contains(link)) {
    const ref = link.getAttribute('href');
    const target = document.querySelector(ref);
    if (ids.has(ref)) target.open = true;
    menu.open = false;
    (ids.has(ref) ? target.querySelector('summary') : target.querySelector('h2'))?.focus({preventScroll:true});
  } else if (!menu.contains(event.target)) {
    menu.open = false;
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
window.addEventListener('hashchange', reveal);
reveal();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js', {updateViaCache:'none'}).catch(() => {});
  });
}
