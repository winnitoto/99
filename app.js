const routes = {
  home: ['首页', 'assets/nav-home.svg', 'assets/home/home-active.svg'],
  market: ['行情', 'assets/home/market-inactive.svg', 'assets/nav-market.svg'],
  space: ['空间', 'assets/nav-space.svg', 'assets/space/tab-active.svg'],
  wallet: ['钱包', 'assets/nav-wallet.svg', 'assets/wallet/tab-active.svg'],
};

function showPage() {
  const hash = location.hash.slice(1);
  const page = Object.hasOwn(routes, hash) ? hash : 'home';
  for (const [id, [, normal, selected]] of Object.entries(routes)) {
    const active = page === id;
    const link = document.querySelector('nav a[href="#' + id + '"]');
    document.getElementById(id).hidden = !active;
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
    link.querySelector('img').src = active ? selected : page === 'wallet' && id === 'space' ? 'assets/wallet/space-inactive.svg' : normal;
  }
  document.body.dataset.page = page;
  document.title = routes[page][0] + ' · UOOQ';
  document.querySelector('.toolbar').hidden = page === 'wallet';
  document.querySelector('.space-add').hidden = page !== 'space';
  document.querySelector('.scan').hidden = page === 'space';
  document.querySelector('#search').hidden = page === 'space';
  document.querySelector('#space-search').hidden = page !== 'space';
  document.querySelector('.status img').src = page === 'home' ? 'assets/home/status.svg' : 'assets/status.svg';
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showPage);
showPage();

const services = document.querySelector('.services');
const allServices = document.getElementById('all-services');
allServices.addEventListener('click', () => {
  const expanded = services.classList.toggle('expanded');
  allServices.setAttribute('aria-expanded', String(expanded));
});

const serviceInfo = document.getElementById('service-info');
for (const button of document.querySelectorAll('.account-actions button, .service-strip button, [data-preview]')) {
  button.addEventListener('click', () => {
    document.getElementById('service-name').textContent = button.getAttribute('aria-label') || button.textContent;
    serviceInfo.showModal();
  });
}
