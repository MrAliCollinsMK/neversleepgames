(() => {
  const logo = document.querySelector('.brand-logo');
  logo.addEventListener('load', () => {
    logo.hidden = false;
    logo.closest('.brand').classList.add('has-logo');
  }, { once: true });
  logo.src = logo.dataset.src;

  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('navigation');
  const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); };
  menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  document.getElementById('year').textContent = new Date().getFullYear();

  document.querySelectorAll('img[data-fallback-src]').forEach(image => {
    const useFallback = () => {
      image.src = image.dataset.fallbackSrc;
    };
    if (image.complete && image.naturalWidth === 0) {
      useFallback();
    } else {
      image.addEventListener('error', useFallback, { once: true });
    }
  });
})();
