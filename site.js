const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
const mobile = window.matchMedia('(max-width: 830px)');

function closeMenu({ returnFocus = false } = {}) {
  menuButton.setAttribute('aria-expanded', 'false');
  if (returnFocus) menuButton.focus();
}

menuButton.hidden = false;
navigation.closest('.site-header').classList.add('menu-ready');

menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  const menuIsOpen = menuButton.getAttribute('aria-expanded') === 'true';
  if (event.key === 'Escape' && menuIsOpen) closeMenu({ returnFocus: true });
});

mobile.addEventListener('change', () => closeMenu());

function openLinkedService() {
  const matchedService = [...document.querySelectorAll('.service-list details')]
    .find((service) => '#' + service.id === location.hash);
  if (matchedService) matchedService.open = true;
}

window.addEventListener('hashchange', openLinkedService);
openLinkedService();
