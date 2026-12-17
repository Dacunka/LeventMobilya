const menu = document.querySelector('.menu');
const links = document.querySelector('#links');
const mobile = matchMedia('(max-width: 850px)');

function setMenu(open) {
  menu.hidden = !mobile.matches;
  links.hidden = mobile.matches && !open;
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '×' : '☰';
}

setMenu(false);
mobile.addEventListener('change', () => setMenu(false));
menu.onclick = () => setMenu(links.hidden);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !links.hidden) {
    setMenu(false);
    menu.focus();
  }
});
for (const type of ['click', 'focusin']) {
  document.addEventListener(type, event => {
    if (!menu.contains(event.target) && !links.contains(event.target)) setMenu(false);
  });
}
