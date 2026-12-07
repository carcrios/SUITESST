const WA_NUMBER = '573237157915';

function formatCOP(value) {
  return '$' + Math.round(value).toLocaleString('es-CO');
}

/* ============================================================
   Cotizador Interactivo (colapsable desde "Arma tu propia combinación")
   ============================================================ */
const SIZE_META = {
  '10': { label: 'Hasta 10 trabajadores', avgWorkers: 10 },
  '50': { label: '11 a 50 trabajadores', avgWorkers: 40 },
  '150': { label: '51 a 150 trabajadores', avgWorkers: 100 },
  '200': { label: 'Más de 150 trabajadores', avgWorkers: 200 }
};

const SSTA_PRICES = {
  micro: { '10': 220000, '50': null, '150': null, '200': null },
  esencial: { '10': 350000, '50': 480000, '150': 650000, '200': 850000 },
  obra: { '10': 520000, '50': 680000, '150': 900000, '200': 1150000 }
};

const SSTA_LABELS = {
  micro: 'Portal SSTA (Micro 7)',
  esencial: 'Portal SSTA (SG-SST Esencial)',
  obra: 'Portal SSTA (SG-SST + Obra)'
};

const JORNADA_PRICES = {
  '10': { price: 190000, label: 'Control de Jornada (Plan Básico · hasta 25 trab.)' },
  '50': { price: 420000, label: 'Control de Jornada (Plan Profesional · hasta 60 trab.)' },
  '150': { price: 850000, label: 'Control de Jornada (Plan Empresarial · hasta 150 trab.)' },
  '200': { price: 1100000, label: 'Control de Jornada (Empresarial + 50 adicionales)' }
};

const PAUSAS_PRICES = {
  basico: { price: 190000, label: 'Pausas Activas SST (Plan Básico · 30 pers.)' },
  planta: { price: 390000, label: 'Pausas Activas SST (Plan Planta · 150 pers.)' },
  multisede: { price: 790000, label: 'Pausas Activas SST (Plan Multisede)' }
};

const FORMACION_PRICES = {
  '10': { list: 790000, price: 711000, label: 'Formación SST (10 cupos · 10% dto.)' },
  '30': { list: 2370000, price: 1896000, label: 'Formación SST (30 cupos · 20% dto.)' }
};

let currentSize = '50';

function updateCalculator() {
  const optSsta = document.getElementById('opt-ssta');
  const optJornada = document.getElementById('opt-jornada');
  const optPausas = document.getElementById('opt-pausas');
  const optFormacion = document.getElementById('opt-formacion');
  const sstaTierEl = document.getElementById('ssta-tier');
  const pausasTierEl = document.getElementById('pausas-tier');
  const formacionTierEl = document.getElementById('formacion-tier');

  if (!optSsta || !sstaTierEl) return;

  const microOption = sstaTierEl.querySelector('option[value="micro"]');
  if (microOption) {
    const canMicro = currentSize === '10';
    microOption.disabled = !canMicro;
    if (!canMicro && sstaTierEl.value === 'micro') {
      sstaTierEl.value = 'esencial';
    }
  }

  const sstaTier = sstaTierEl.value;
  const sstaPrice = SSTA_PRICES[sstaTier][currentSize] || SSTA_PRICES.esencial[currentSize];
  const jornadaInfo = JORNADA_PRICES[currentSize];
  const pausasInfo = PAUSAS_PRICES[pausasTierEl.value];
  const formacionInfo = FORMACION_PRICES[formacionTierEl.value];

  document.getElementById('price-ssta').textContent = `${formatCOP(sstaPrice)}/mes`;
  document.getElementById('price-jornada').textContent = `${formatCOP(jornadaInfo.price)}/mes`;
  document.getElementById('desc-jornada').textContent =
    `${jornadaInfo.label} · Ahorro de $100.000/mes al combinar con Portal SSTA`;
  document.getElementById('price-pausas').textContent = `${formatCOP(pausasInfo.price)} único`;
  document.getElementById('price-formacion').textContent = `${formatCOP(formacionInfo.price)} único`;

  let monthly = 0;
  let oneTime = 0;
  let monthlySavings = 0;
  let oneTimeSavings = 0;
  const breakdown = [];
  const selectedNames = [];

  const hasSsta = optSsta.checked;
  const hasJornada = optJornada.checked;
  const hasPausas = optPausas.checked;
  const hasFormacion = optFormacion.checked;

  if (hasSsta) {
    monthly += sstaPrice;
    breakdown.push(`${SSTA_LABELS[sstaTier]}: ${formatCOP(sstaPrice)}/mes`);
    selectedNames.push(SSTA_LABELS[sstaTier]);
  }

  if (hasJornada) {
    monthly += jornadaInfo.price;
    breakdown.push(`${jornadaInfo.label}: ${formatCOP(jornadaInfo.price)}/mes`);
    selectedNames.push(jornadaInfo.label);
  }

  if (hasSsta && hasJornada) {
    monthly -= 100000;
    monthlySavings += 100000;
    breakdown.push('Descuento Combo Obra/Suite: -$100.000/mes + instalación de Jornada incluida');
  }

  if (hasPausas) {
    let pPrice = pausasInfo.price;
    if (hasSsta) {
      const dto = Math.round(pPrice * 0.2);
      pPrice -= dto;
      oneTimeSavings += dto;
      breakdown.push(`${pausasInfo.label} (20% dto. con Portal SSTA): ${formatCOP(pPrice)} único`);
    } else {
      breakdown.push(`${pausasInfo.label}: ${formatCOP(pPrice)} único`);
    }
    oneTime += pPrice;
    selectedNames.push(pausasInfo.label);
  }

  if (hasFormacion) {
    oneTime += formacionInfo.price;
    oneTimeSavings += formacionInfo.list - formacionInfo.price;
    breakdown.push(`${formacionInfo.label}: ${formatCOP(formacionInfo.price)} único`);
    selectedNames.push(formacionInfo.label);
  }

  const sumMonthlyEl = document.getElementById('sum-monthly');
  const sumOneTimeWrap = document.getElementById('sum-onetime-wrap');
  const sumOneTimeEl = document.getElementById('sum-onetime');
  const sumSavingsEl = document.getElementById('sum-savings');
  const sumPerDayEl = document.getElementById('sum-per-day');
  const sumBreakdownEl = document.getElementById('sum-breakdown');
  const sumWaBtn = document.getElementById('sum-wa-btn');

  if (selectedNames.length === 0) {
    sumMonthlyEl.innerHTML = '$0<span>/mes</span>';
    sumOneTimeWrap.style.display = 'none';
    sumSavingsEl.style.display = 'none';
    sumPerDayEl.textContent = 'Selecciona al menos 1 módulo para calcular tu cotización.';
    sumBreakdownEl.innerHTML = '';
    sumWaBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
      'Hola Carlos, quiero una cotización de la Suite Digital SST.'
    )}`;
    return;
  }

  sumMonthlyEl.innerHTML = monthly > 0 ? `${formatCOP(monthly)}<span>/mes</span>` : '$0<span>/mes</span>';

  if (oneTime > 0) {
    sumOneTimeWrap.style.display = 'block';
    sumOneTimeEl.textContent = `${formatCOP(oneTime)} COP`;
  } else {
    sumOneTimeWrap.style.display = 'none';
  }

  const savingsParts = [];
  if (monthlySavings > 0) savingsParts.push(`${formatCOP(monthlySavings)}/mes + instalación Jornada incluida`);
  if (oneTimeSavings > 0) savingsParts.push(`${formatCOP(oneTimeSavings)} en pago único`);
  if (savingsParts.length > 0) {
    sumSavingsEl.style.display = 'block';
    sumSavingsEl.textContent = `Ahorro aplicado: ${savingsParts.join(' · ')}`;
  } else {
    sumSavingsEl.style.display = 'none';
  }

  const workers = SIZE_META[currentSize].avgWorkers;
  if (monthly > 0) {
    const perDay = Math.round(monthly / workers / 30);
    sumPerDayEl.textContent = `Equivale aprox. a ${formatCOP(perDay)} por trabajador al día.`;
  } else {
    const perPerson = Math.round(oneTime / workers);
    sumPerDayEl.textContent = `Equivale aprox. a ${formatCOP(perPerson)} por trabajador, una sola vez.`;
  }

  sumBreakdownEl.innerHTML = breakdown.map((line) => `<li>${line}</li>`).join('');

  const waLines = [
    'Hola Carlos, armé esta cotización en la web de la Suite Digital SST:',
    `• Tamaño del equipo: ${SIZE_META[currentSize].label}`,
    ...breakdown.map((b) => `• ${b}`),
    monthly > 0 ? `• Total mensual estimado: ${formatCOP(monthly)}/mes` : '',
    oneTime > 0 ? `• Total pago único estimado: ${formatCOP(oneTime)} COP` : '',
    '¿Podemos agendar una demo de 15 min?'
  ].filter(Boolean);

  sumWaBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waLines.join('\n'))}`;
}

document.addEventListener('DOMContentLoaded', () => {
  // Toggle del cotizador
  const toggleBtn = document.getElementById('toggleCalcBtn');
  const drawer = document.getElementById('cotizador-drawer');
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const isHidden = drawer.hasAttribute('hidden');
      if (isHidden) {
        drawer.removeAttribute('hidden');
        toggleBtn.setAttribute('aria-expanded', 'true');
        toggleBtn.textContent = 'Ocultar cotizador ↑';
        drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        drawer.setAttribute('hidden', '');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.textContent = 'Arma tu propia combinación ↓';
      }
    });
  }

  // Selector de tamaño en el cotizador
  const sizeButtons = document.querySelectorAll('.calc-size-btn');
  sizeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      sizeButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentSize = btn.getAttribute('data-size') || '50';
      updateCalculator();
    });
  });

  ['opt-ssta', 'opt-jornada', 'opt-pausas', 'opt-formacion', 'ssta-tier', 'pausas-tier', 'formacion-tier'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', updateCalculator);
  });

  updateCalculator();

  // Acordeón exclusivo en FAQ
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item && other.open) other.open = false;
        });
      }
    });
  });
});


/* ============================================================
   Diagnóstico calificado -> WhatsApp, Lightbox, Video y Tracking
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Formulario de diagnóstico (3 preguntas -> WhatsApp calificado)
  const diagForm = document.getElementById('diagForm');
  if (diagForm) {
    diagForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const workers = document.getElementById('diag-workers')?.value || 'No especificado';
      const risks = Array.from(document.querySelectorAll('input[name="diag-risk"]:checked')).map((el) => el.value);
      const clients = (document.getElementById('diag-clients')?.value || '').trim() || 'No especificado';

      const msg = [
        'Hola Carlos, completé el diagnóstico rápido en la web de Portal SSTA:',
        `• Trabajadores en operación: ${workers}`,
        `• Trabajos de alto riesgo / operación: ${risks.length ? risks.join(', ') : 'General'}`,
        `• Empresas / clientes para los que trabajamos: ${clients}`,
        '¿Qué plan y tiempos de implementación nos recomiendas?'
      ].join('\n');

      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        window.goatcounter.count({ path: 'click-wa-diagnostico', event: true });
      }
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }

  // 2. Lightbox para ampliar capturas reales
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCap');
  const lbClose = document.getElementById('lightboxClose');

  function closeLightbox() {
    if (lightbox) lightbox.setAttribute('hidden', '');
  }

  document.querySelectorAll('img.zoomable').forEach((img) => {
    img.addEventListener('click', () => {
      if (!lightbox || !lbImg) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      if (lbCap) lbCap.textContent = img.alt || '';
      lightbox.removeAttribute('hidden');
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // 3. Mostrar reproductor de video automáticamente si existe assets/demo-modo-avion.mp4
  const demoVideo = document.getElementById('demoVideo');
  const videoPlaceholder = document.getElementById('videoPlaceholder');
  if (demoVideo && videoPlaceholder) {
    demoVideo.addEventListener('loadedmetadata', () => {
      demoVideo.style.display = 'block';
      videoPlaceholder.style.display = 'none';
    });
  }

  // 4. Tracking ligero de clics a WhatsApp y Demos (cuando actives GoatCounter)
  document.querySelectorAll('[data-track]').forEach((el) => {
    el.addEventListener('click', () => {
      const label = el.getAttribute('data-track');
      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        window.goatcounter.count({ path: `click-${label}`, event: true });
      }
    });
  });
});


/* ============================================================
   Recorrido animado paso a paso (fallback interactivo del video)
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const simImg = document.getElementById('simImg');
  const simBadge = document.getElementById('simBadge');
  const simStepCount = document.getElementById('simStepCount');
  const simCaption = document.getElementById('simCaption');
  const simPlayBtn = document.getElementById('simPlayBtn');
  const simProgressFill = document.getElementById('simProgressFill');

  if (!simImg || !simPlayBtn) return;

  const frames = [
    {
      src: 'assets/screens/ssta-permiso.png',
      badge: '✈ Modo avión · Sin señal',
      online: false,
      caption: '1. Abre el Permiso de Alturas con QR sin internet'
    },
    {
      src: 'assets/screens/ssta-preop.png',
      badge: '✈ Modo avión · Guardado local',
      online: false,
      caption: '2. Diligencia lista de chequeo y preoperacional en campo'
    },
    {
      src: 'assets/screens/ssta-firma.png',
      badge: '✈ Modo avión · Firma en pantalla',
      online: false,
      caption: '3. Inspector y ejecutantes firman con el dedo en el celular'
    },
    {
      src: 'assets/screens/ssta-tablero.png',
      badge: '✓ Señal recuperada · Sincronizado',
      online: true,
      caption: '4. Al volver internet, la evidencia llega sola al tablero'
    }
  ];

  let currentFrame = 0;
  let timer = null;

  function renderFrame(index) {
    const f = frames[index];
    simImg.style.opacity = '0.35';
    setTimeout(() => {
      simImg.src = f.src;
      simImg.alt = f.caption;
      simImg.style.opacity = '1';
    }, 120);
    simBadge.textContent = f.badge;
    simBadge.className = `sim-badge ${f.online ? 'online' : 'offline'}`;
    simStepCount.textContent = `${index + 1} / ${frames.length}`;
    simCaption.textContent = f.caption;
    simProgressFill.style.width = `${((index + 1) / frames.length) * 100}%`;
  }

  function stopSim() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    simPlayBtn.textContent = '▶ Reproducir recorrido';
  }

  function startSim() {
    stopSim();
    simPlayBtn.textContent = '❚❚ Pausar';
    currentFrame = (currentFrame + 1) % frames.length;
    renderFrame(currentFrame);
    timer = setInterval(() => {
      currentFrame = (currentFrame + 1) % frames.length;
      renderFrame(currentFrame);
    }, 2600);
  }

  simPlayBtn.addEventListener('click', () => {
    if (timer) {
      stopSim();
    } else {
      startSim();
    }
  });
});


/* ============================================================
   Generador de Cotización Formal en PDF (1 clic desde cotizador)
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const pdfBtn = document.getElementById('sum-pdf-btn');
  if (!pdfBtn) return;

  pdfBtn.addEventListener('click', () => {
    const companyInput = document.getElementById('calc-company');
    const companyName = (companyInput?.value || '').trim() || 'Empresa Cliente';
    const monthlyText = document.getElementById('sum-monthly')?.textContent?.trim() || '$0/mes';
    const oneTimeWrap = document.getElementById('sum-onetime-wrap');
    const oneTimeText =
      oneTimeWrap && oneTimeWrap.style.display !== 'none'
        ? document.getElementById('sum-onetime')?.textContent?.trim() || ''
        : '';
    const savingsEl = document.getElementById('sum-savings');
    const savingsText =
      savingsEl && savingsEl.style.display !== 'none' ? savingsEl.textContent.trim() : '';
    const perDayText = document.getElementById('sum-per-day')?.textContent?.trim() || '';
    const items = Array.from(document.querySelectorAll('#sum-breakdown li')).map((li) => li.textContent.trim());

    if (items.length === 0) {
      alert('Selecciona al menos un módulo para generar la cotización en PDF.');
      return;
    }

    const now = new Date();
    const fecha = now.toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });
    const consecutivo = `COT-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    const sizeLabel = SIZE_META[currentSize]?.label || '11 a 50 trabajadores';

    const esc = (s) =>
      String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    const rowsHtml = items
      .map((line, i) => `<tr><td style="width:36px;text-align:center;color:#64748b;">${i + 1}</td><td>${esc(line)}</td></tr>`)
      .join('');

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>${consecutivo} — Cotización Suite Digital SST</title>
  <style>
    @page { size: letter; margin: 14mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Inter, Arial, sans-serif; color: #1e293b; background: #fff; line-height: 1.5; }
    .bar { background: #0f1b2d; color: #fff; padding: 22px 26px; border-radius: 12px; border-bottom: 4px solid #d99b26; display: flex; justify-content: space-between; align-items: center; gap: 16px; }
    .bar h1 { font-size: 20px; margin-bottom: 3px; }
    .bar small { color: #cbd5e1; font-size: 12px; display: block; }
    .meta { text-align: right; font-size: 12px; color: #e2e8f0; }
    .meta strong { color: #f6c967; font-size: 14px; display: block; }
    .client-box { margin: 18px 0; padding: 14px 18px; background: #faf8f4; border: 1px solid #e4dfd5; border-radius: 10px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; font-size: 13px; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em; color: #0f1b2d; margin: 16px 0 8px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 16px; }
    th { background: #0f1b2d; color: #fff; text-align: left; padding: 9px 12px; }
    td { padding: 9px 12px; border-bottom: 1px solid #e5e7eb; }
    .totals { background: #0f1b2d; color: #fff; border-radius: 12px; padding: 18px 22px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; margin-bottom: 16px; }
    .totals .val { font-size: 24px; font-weight: 800; color: #f6c967; }
    .totals small { color: #cbd5e1; display: block; font-size: 12px; }
    .savings { background: #e8f6f2; border: 1px solid #b6e3d5; color: #0a5c47; padding: 10px 14px; border-radius: 8px; font-size: 12.5px; font-weight: 700; margin-bottom: 16px; }
    .conds { background: #faf8f4; border: 1px solid #e4dfd5; border-radius: 10px; padding: 14px 18px; font-size: 12px; color: #475569; }
    .conds ul { margin-left: 16px; margin-top: 6px; }
    .conds li { margin-bottom: 4px; }
    .foot { margin-top: 22px; padding-top: 12px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; font-size: 11.5px; color: #64748b; }
    .no-print { margin-bottom: 14px; text-align: right; }
    .no-print button { background: #d99b26; color: #0f1b2d; border: none; padding: 9px 18px; border-radius: 8px; font-weight: 700; cursor: pointer; }
    @media print { .no-print { display: none; } }
  </style>
</head>
<body>
  <div class="no-print">
    <button onclick="window.print()">Guardar / Imprimir PDF</button>
  </div>
  <div class="bar">
    <div>
      <h1>Suite Digital SST · Propuesta Comercial</h1>
      <small>Carlos Andrés Ríos Castillo · Especialista en SST · Licencia SST vigente</small>
      <small>NIT 1018455016-7 · Bogotá D.C., Colombia</small>
    </div>
    <div class="meta">
      <strong>${consecutivo}</strong>
      Fecha: ${esc(fecha)}<br/>
      Vigencia: 15 días calendario
    </div>
  </div>

  <div class="client-box">
    <div><strong>Cliente:</strong> ${esc(companyName)}</div>
    <div><strong>Tamaño del equipo:</strong> ${esc(sizeLabel)}</div>
    <div><strong>Moneda:</strong> Pesos colombianos (COP)</div>
  </div>

  <h2>Detalle de módulos seleccionados</h2>
  <table>
    <thead><tr><th style="width:36px;text-align:center;">#</th><th>Concepto y tarifa</th></tr></thead>
    <tbody>${rowsHtml}</tbody>
  </table>

  ${savingsText ? `<div class="savings">✓ ${esc(savingsText)}</div>` : ''}

  <div class="totals">
    <div>
      <small>Inversión mensual estimada</small>
      <div class="val">${esc(monthlyText)}</div>
      ${perDayText ? `<small>${esc(perDayText)}</small>` : ''}
    </div>
    ${oneTimeText ? `<div style="text-align:right;"><small>Pago único (implementación / cupos)</small><div class="val">${esc(oneTimeText)}</div></div>` : ''}
  </div>

  <div class="conds">
    <strong>Condiciones comerciales y tiempos de implementación:</strong>
    <ul>
      <li><strong>$0 por usuario adicional</strong> en Portal SSTA y Pausas Activas SST. Operación sin señal en obra y datos en la cuenta de Google de su empresa (Ley 1581 de 2012).</li>
      <li><strong>Tiempos de implementación:</strong> Pausas Activas (1 a 2 días hábiles), Control de Jornada (2 a 3 días hábiles), Portal SSTA (1 a 2 semanas con carga desde Excel y capacitación).</li>
      <li><strong>Garantía de piloto de 30 días:</strong> Si en el primer mes el sistema no se adapta a su operación en campo, devolvemos el valor de la instalación.</li>
      <li><strong>Beneficio pago anual:</strong> En planes mensuales, paga 10 meses y recibe 12 completos. Cotización formal según régimen tributario vigente.</li>
    </ul>
  </div>

  <div class="foot">
    <div><strong>Contacto directo:</strong> WhatsApp +57 323 715 7915 · carcrios@gmail.com</div>
    <div>Demos en vivo: carcrios.github.io</div>
  </div>
  <script>window.onload = function(){ setTimeout(function(){ window.print(); }, 250); };</script>
</body>
</html>`;

    const win = window.open('', '_blank', 'width=860,height=900');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    } else {
      alert('Permite las ventanas emergentes en tu navegador para abrir y guardar la cotización en PDF.');
    }
  });
});
