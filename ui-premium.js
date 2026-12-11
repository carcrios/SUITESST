/* UI premium liviana (sin librerías). Respeta prefers-reduced-motion. */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  root.classList.add('ui-js');

  // 1. Menú tipo vidrio al bajar
  const nav = document.querySelector('.navbar');
  const onScroll = () => { if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 24); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Barra fija de celular y WhatsApp: se muestran al pasar el encabezado
  const hero = document.getElementById('inicio');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver((en) => {
      document.body.classList.toggle('past-hero', !en[0].isIntersecting);
    }, { threshold: 0.15 }).observe(hero);
  } else {
    document.body.classList.add('past-hero');
  }

  if (reduce) { root.classList.add('ui-reduced'); return; }

  // 2. Aparición escalonada al hacer scroll
  const groups = [
    '.section-header', '.trust-item', '.shop-card', '.ask-a-card', '.pricing-model > div',
    '.selector-section h2', 'footer .container > *'
  ];
  const items = [];
  groups.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.setProperty('--rd', (Math.min(i, 5) * 0.09) + 's');
      items.push(el);
    });
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-in'));
  }

  // 3. Parallax suave en la foto del encabezado
  const heroImg = document.querySelector('.hero-clean .hero-photo-frame img');
  if (heroImg) {
    let ticking = false;
    const move = () => {
      const y = Math.min(window.scrollY, 700);
      heroImg.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
      ticking = false;
    };
    move();
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
  }

  // 4. (Sin contador de precios: los precios se muestran siempre tal cual los pone el sitio)

  // 5. Desvanecido suave al ir a otra página del sitio
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest && ev.target.closest('a[href]');
    if (!a || ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.shiftKey || a.target === '_blank') return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || /^(https?:|mailto:|tel:)/.test(href) || a.hasAttribute('download')) return;
    ev.preventDefault();
    root.classList.add('is-leaving');
    setTimeout(() => { window.location.href = href; }, 220);
  });
  window.addEventListener('pageshow', () => root.classList.remove('is-leaving'));
})();
