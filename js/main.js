const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#site-menu');
const desktop = matchMedia('(min-width: 768px)');

function setMenuOpen(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menu.hidden = !open;
}

function updateMenu() {
  const focusInMenu = menu.contains(document.activeElement);
  const focusOnButton = document.activeElement === menuButton;

  menuButton.hidden = desktop.matches;
  setMenuOpen(desktop.matches);

  if (desktop.matches && focusOnButton) {
    menu.querySelector('a').focus();
  }

  if (!desktop.matches && focusInMenu) {
    menuButton.focus();
  }
}

menuButton.addEventListener('click', () => setMenuOpen(menu.hidden));
menuButton.parentElement.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !desktop.matches && !menu.hidden) {
    setMenuOpen(false);
    menuButton.focus();
  }
});
desktop.addEventListener('change', updateMenu);
updateMenu();

const category = document.querySelector('#category');

if (category) {
  const cards = document.querySelectorAll('.cards--catalog .product-card');
  const count = document.querySelector('#catalog-count');

  function filterCatalog() {
    let visible = 0;
    for (const card of cards) {
      card.hidden = category.value !== '' && category.value !== card.id;
      if (!card.hidden) visible++;
    }
    count.textContent = `Показано моделей: ${visible} из ${cards.length}`;
  }

  function followCategoryLink() {
    const target = location.hash.slice(1);
    category.value = Array.from(cards).some(card => card.id === target) ? target : '';
    filterCatalog();
  }

  document.querySelector('#catalog-filter').hidden = false;
  count.hidden = false;
  category.addEventListener('change', () => {
    const url = new URL(location.href);
    url.hash = category.value;
    history.replaceState(null, '', url);
    filterCatalog();
  });
  window.addEventListener('hashchange', followCategoryLink);
  followCategoryLink();
}

const form = document.querySelector('form[data-dialog]');

if (form) {
  const dialog = document.getElementById(form.dataset.dialog);

  // Браузер проверяет обязательные поля перед отправкой.
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    dialog.showModal();
  });
}
