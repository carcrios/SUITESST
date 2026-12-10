/* ============================================================
   Contrato Marco B2B — Auto-diligenciado seguro y limpieza PII
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('printContractBtn')?.addEventListener('click', () => {
    window.print();
  });

  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const today = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  const el = document.getElementById('contractDate');
  if (el) el.textContent = today;
  const signFecha = document.getElementById('fSignFecha');
  if (signFecha) signFecha.textContent = today;

  const q = new URLSearchParams(window.location.search);
  const clean = (key, max = 220) => (q.get(key) || '').trim().slice(0, max);
  const set = (id, key) => {
    const val = clean(key);
    const node = document.getElementById(id);
    if (val && node) node.textContent = val;
  };

  set('fEmpresa', 'empresa');
  set('fNit', 'nit');
  set('fContacto', 'contacto');
  set('fSolucion', 'solucion');
  set('fLimites', 'limites');
  set('fRef', 'ref');
  set('fUnico', 'unico');
  set('fMensual', 'mensual');

  const ref = clean('ref', 60);
  if (ref) {
    const c = document.getElementById('fConsecutivo');
    if (c) c.textContent = ref.replace(/^COT-/, 'OS-');
  }
  const emp = clean('empresa', 120);
  if (emp) {
    const se = document.getElementById('fSignEmpresa');
    if (se) se.textContent = [emp, clean('nit', 30)].filter(Boolean).join(' · NIT ');
  }

  // Limpia datos corporativos de la barra de dirección tras poblar el contrato (Ley 1581)
  if (window.location.search && window.history?.replaceState) {
    window.history.replaceState({}, document.title, window.location.pathname);
  }
});
