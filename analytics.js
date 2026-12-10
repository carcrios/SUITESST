/* ============================================================
   Analítica sin cookies con GoatCounter (gratis, Ley 1581).
   PARA ACTIVARLA: cree su cuenta en https://www.goatcounter.com
   y escriba el código elegido abajo (ej. 'carcrios').
   Mientras esté vacío, no se envía nada.
   ============================================================ */
const GOATCOUNTER_CODE = ''; // <-- reemplazar, ej. 'carcrios'

(function () {
  if (!GOATCOUNTER_CODE) {
    window.sstTrack = function () {};
    return;
  }
  window.goatcounter = { endpoint: 'https://' + GOATCOUNTER_CODE + '.goatcounter.com/count', allow_local: false };
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', window.goatcounter.endpoint);
  document.head.appendChild(s);

  const queue = [];
  window.sstTrack = function (name, title) {
    const send = () => window.goatcounter.count({ path: 'evento-' + name, title: title || name, event: true });
    if (window.goatcounter && window.goatcounter.count) send(); else queue.push(send);
  };
  s.addEventListener('load', () => { while (queue.length) queue.shift()(); });

  // Eventos por clic (delegados): no requieren tocar la lógica del sitio
  const RULES = [
    ['.wa-fab', 'whatsapp-flotante'],
    ['#approveQuoteWaBtn', 'aprobar-cotizacion-whatsapp'],
    ['.add-cart-btn', 'cotizar-activar'],
    ['#openCartBtn, #mobileCartBtn', 'abrir-cotizacion'],
    ['#cartPdfBtn', 'ver-propuesta-pdf'],
    ['#printQuoteBtn', 'imprimir-propuesta'],
    ['#shareQuoteBtn', 'compartir-propuesta'],
    ['a[href*="contrato-servicio"]', 'abrir-contrato'],
    ['a[href*="brochure"]', 'abrir-brochure'],
    ['a[href*="DEMO"], a[href*="Plataformasst"], .demo-link-btn', 'abrir-demo'],
    ['.problem-toggle', 'ver-solucion-problema'],
    ['a[href^="mailto:"]', 'correo'],
    ['a[href*="wa.me"]', 'whatsapp-enlace']
  ];
  document.addEventListener('click', (ev) => {
    for (const [sel, name] of RULES) {
      const el = ev.target.closest && ev.target.closest(sel);
      if (el) {
        const extra = el.getAttribute('data-demo-name') || el.getAttribute('data-select') || '';
        window.sstTrack(extra ? name + '-' + extra.toLowerCase().replace(/[^a-z0-9]+/g, '-') : name, name);
        return;
      }
    }
  }, true);
  document.addEventListener('submit', (ev) => {
    if (ev.target && ev.target.id === 'checkoutForm') window.sstTrack('enviar-formulario-cotizacion');
  }, true);
})();
