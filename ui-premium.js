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

/* ===== v26: brochure dentro de la página ===== */
(function () {
  var modal;
  function build() {
    modal = document.createElement('div');
    modal.className = 'brochure-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Brochure');
    modal.innerHTML =
      '<div class="bm-panel">' +
        '<div class="bm-bar">' +
          '<strong class="bm-title">Brochure</strong>' +
          '<div class="bm-actions">' +
            '<button type="button" class="btn btn-outline btn-sm bm-print">Descargar PDF</button>' +
            '<button type="button" class="btn btn-gold btn-sm bm-quote">Cotizar</button>' +
            '<button type="button" class="bm-close" aria-label="Cerrar">✕</button>' +
          '</div>' +
        '</div>' +
        '<iframe class="bm-frame" title="Brochure" loading="lazy"></iframe>' +
      '</div>';
    document.body.appendChild(modal);
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    modal.querySelector('.bm-close').addEventListener('click', close);
    modal.querySelector('.bm-print').addEventListener('click', function () {
      try { modal.querySelector('.bm-frame').contentWindow.print(); } catch (e) { window.open(modal.dataset.href, '_blank', 'noopener'); }
    });
    modal.querySelector('.bm-quote').addEventListener('click', function () {
      var target = document.querySelector(modal.dataset.card || '#soluciones');
      close();
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
  }
  function open(href, title, card) {
    if (!modal) build();
    modal.dataset.href = href;
    modal.dataset.card = card || '';
    modal.querySelector('.bm-title').textContent = title || 'Brochure';
    var fr = modal.querySelector('.bm-frame');
    fr.onload = function () {
      try { var st = fr.contentDocument.createElement('style'); st.textContent = '.print-toolbar{display:none!important}'; fr.contentDocument.head.appendChild(st); } catch (e) {}
    };
    fr.src = href;
    modal.classList.add('open');
    document.body.classList.add('bm-lock');
  }
  function close() {
    modal.classList.remove('open');
    document.body.classList.remove('bm-lock');
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.js-brochure');
    if (!a) return;
    e.preventDefault();
    var card = a.closest('.shop-card');
    var h = card && card.querySelector('h3');
    open(a.getAttribute('href'), h ? 'Brochure · ' + h.textContent.trim() : 'Brochure', card && card.id ? '#' + card.id : '');
  }, true);
})();

/* ===== v27: Portal por nivel de estándares + complementos ===== */
(function () {
  var input = document.getElementById('plan-ssta');
  if (!input) return;
  var card = input.closest('.shop-card') || document;
  function sync() {
    var lv = card.querySelector('.ssta-level.active');
    var ad = card.querySelector('.ssta-addon.active');
    var id = 'ssta-' + (lv ? lv.dataset.level : '60') + (ad && ad.dataset.addon ? '-' + ad.dataset.addon : '');
    input.value = id;
    if (typeof updateLiveCardPrices === 'function') updateLiveCardPrices('plan-ssta');
  }
  card.addEventListener('click', function (e) {
    var t = e.target.closest('.ssta-level, .ssta-addon');
    if (!t) return;
    var cls = t.classList.contains('ssta-level') ? '.ssta-level' : '.ssta-addon';
    card.querySelectorAll(cls).forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
    t.classList.add('active'); t.setAttribute('aria-selected', 'true');
    sync();
  });
  setTimeout(sync, 0);
})();

/* ===== v28: al tocar una pregunta, mostrar la respuesta ===== */
(function () {
  var thread = document.getElementById('askThread');
  if (!thread || !window.MutationObserver) return;
  var pending = false;
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.ask-chip, #askForm button')) pending = true;
  }, true);
  document.addEventListener('submit', function (e) { if (e.target.id === 'askForm') pending = true; }, true);
  new MutationObserver(function () {
    if (!pending) return;
    pending = false;
    setTimeout(function () {
      var last = thread.lastElementChild || thread;
      var top = last.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }, 60);
  }).observe(thread, { childList: true, subtree: true });
})();

/* ===== v31: selector rápido de plan (tamaño + riesgo ARL) ===== */
(function () {
  var box = document.getElementById('mi-plan');
  if (!box || typeof CATALOG === 'undefined') return;
  var out = document.getElementById('qpResult');
  var jor = document.getElementById('qpJornada');
  var obra = document.getElementById('qpObra');
  function val(q) { var b = box.querySelector('[data-q="' + q + '"] .qp-opt.active'); return b ? b.dataset.v : ''; }
  function cop(n) { return '$' + Math.round(n).toLocaleString('es-CO'); }
  var R = ['', 'I', 'II', 'III', 'IV', 'V'];
  function render() {
    var size = +val('size'), risk = +val('risk') || 1;
    if (size > 200) {
      out.innerHTML = '<p class="qp-plan"><strong>Para más de 200 personas armamos una propuesta a tu medida.</strong></p>' +
        '<a class="btn btn-gold" href="https://wa.me/' + (typeof WA_NUMBER !== 'undefined' ? WA_NUMBER : '') + '?text=' + encodeURIComponent('Hola Carlos, somos más de 200 trabajadores y quiero una propuesta SST.') + '" target="_blank" rel="noopener">Pedir propuesta por WhatsApp</a>';
      return;
    }
    var level = (risk >= 4 || size > 50) ? '60' : size > 10 ? '21' : '7';
    var ids = ['ssta-' + level + (obra.checked ? '-obra' : '')];
    if (jor.checked) ids.push(size <= 25 ? 'jornada-basico' : size <= 60 ? 'jornada-pro' : 'jornada-emp');
    var month = 0, once = 0, rows = '';
    ids.forEach(function (id) {
      var p = CATALOG[id]; if (!p) return;
      month += p.price; once += p.setupFee || 0;
      rows += '<li><strong>' + p.name + '</strong><span>' + cop(p.price) + '/mes</span></li>';
    });
    var sizeTxt = size <= 10 ? 'hasta 10 personas' : size <= 50 ? 'de 11 a 50 personas' : 'más de 50 personas';
    var why = 'Tu empresa: <strong>' + sizeTxt + '</strong> y <strong>riesgo ' + R[risk] + '</strong>. ';
    why += level === '60'
      ? (risk >= 4 ? 'Con riesgo IV o V la Resolución 0312 te exige los <strong>60 estándares</strong>, sin importar cuántas personas tengas.' : 'Con más de 50 personas la Resolución 0312 te exige los <strong>60 estándares</strong>.')
      : level === '21' ? 'De 11 a 50 personas con riesgo I, II o III, la Resolución 0312 te exige <strong>21 estándares</strong>.'
      : 'Hasta 10 personas con riesgo I, II o III, la Resolución 0312 te exige <strong>7 estándares</strong>.';
    if (obra.checked) why += ' Sumamos el <strong>Módulo Obra</strong> para tus permisos de alto riesgo.';
    out.innerHTML = '<p class="qp-why">' + why + '</p><span class="qp-label">Tu plan recomendado</span><ul class="qp-list">' + rows + '</ul>' +
      '<div class="qp-total"><span class="qp-big">' + cop(month) + ' <small>/ mes</small></span>' +
      (once ? '<span class="qp-once">+ ' + cop(once) + ' una sola vez para dejarlo funcionando</span>' : '') + '</div>' +
      '<button type="button" class="btn btn-gold qp-go">Agregar a mi propuesta →</button>';
    out.querySelector('.qp-go').onclick = function () { if (typeof loadPlansIntoCart === 'function') loadPlansIntoCart(ids); };
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('.qp-opt'); if (!b) return;
    b.parentElement.querySelectorAll('.qp-opt').forEach(function (x) { x.classList.remove('active'); });
    b.classList.add('active'); render();
  });
  jor.addEventListener('change', render);
  obra.addEventListener('change', render);
  render();
})();

/* ===== v34: seguir agregando apps desde el carrito ===== */
document.addEventListener('click', function (e) {
  if (!e.target.closest || !e.target.closest('#cartMoreBtn')) return;
  if (typeof closeCart === 'function') closeCart();
  var sol = document.getElementById('soluciones');
  if (sol) setTimeout(function () { sol.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 250);
});
