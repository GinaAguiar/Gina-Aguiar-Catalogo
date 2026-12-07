// Menu responsivo e indicação da seção selecionada.
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu-principal');
const links = [...menu.querySelectorAll('a')];
document.documentElement.classList.add('js');
function setMenu(open) {
  menu.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  toggle.firstElementChild.textContent = open ? '×' : '☰';
}
function selectLink() {
  links.forEach(link => {
    if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
links.forEach(link => link.addEventListener('click', () => setMenu(false)));
window.addEventListener('hashchange', selectLink);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    setMenu(false);
    toggle.focus();
  }
});
window.matchMedia('(max-width:767px)').addEventListener('change', () => setMenu(false));
selectLink();
