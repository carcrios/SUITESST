/* ============================================================
   Motor Comercial B2B — Propuesta Formal WebView-Proof + Wompi
   Sincronizado con Compras/Contabilidad DIAN, Móvil y Asistente
   ============================================================ */

const WOMPI_PUBLIC_KEY = 'pub_prod_QXNHD8ubCaewH0KbXqE7rzPNAgbJuIgv';
// Dirección /exec del Apps Script que firma cada pago (el secreto de integridad vive allá, nunca aquí).
// Mientras esté vacía, "Comprar" envía el pedido por WhatsApp.
const WOMPI_SIGN_URL = '';
const WA_NUMBER = '573237157915';

const CATALOG = {
  // Portal SSTA por nivel de estándares (Res. 0312) + complementos
  'ssta-7': {
    "id": "ssta-7",
    "group": "ssta",
    "name": "Portal SSTA · 7 estándares",
    "scope": "Hasta 10 trabajadores · riesgo I, II o III",
    "price": 190000,
    "setupFee": 590000,
    "billing": "monthly",
    "planTitle": "Incluye en 7 estándares:",
    "includes": [
      "Los 7 estándares mínimos de la Res. 0312 listos para auditoría.",
      "Plan anual, matriz de peligros, capacitaciones y evidencias en un solo lugar.",
      "Alertas de lo que se vence y enlace para el auditor."
    ],
    "unitAnchor": "Para empresas de hasta 10 trabajadores · riesgo I, II o III."
  },
  'ssta-7-obra': {
    "id": "ssta-7-obra",
    "group": "ssta",
    "name": "Portal SSTA · 7 estándares + Módulo Obra",
    "scope": "Hasta 10 trabajadores · riesgo I, II o III",
    "price": 390000,
    "setupFee": 990000,
    "billing": "monthly",
    "planTitle": "Incluye en 7 estándares + Módulo Obra:",
    "includes": [
      "Los 7 estándares mínimos de la Res. 0312 listos para auditoría.",
      "Plan anual, matriz de peligros, capacitaciones y evidencias en un solo lugar.",
      "Alertas de lo que se vence y enlace para el auditor.",
      "Módulo Obra: 5 permisos de alto riesgo firmados en el celular sin señal, análisis de riesgo por tarea e inspección de equipos con QR."
    ],
    "unitAnchor": "Para empresas de hasta 10 trabajadores · riesgo I, II o III."
  },
  'ssta-7-hseq': {
    "id": "ssta-7-hseq",
    "group": "ssta",
    "name": "Portal SSTA · 7 estándares + Obra y HSEQ",
    "scope": "Hasta 10 trabajadores · riesgo I, II o III",
    "price": 660000,
    "setupFee": 1690000,
    "billing": "monthly",
    "planTitle": "Incluye en 7 estándares + Obra y HSEQ:",
    "includes": [
      "Los 7 estándares mínimos de la Res. 0312 listos para auditoría.",
      "Plan anual, matriz de peligros, capacitaciones y evidencias en un solo lugar.",
      "Alertas de lo que se vence y enlace para el auditor.",
      "Módulo Obra: 5 permisos de alto riesgo sin señal, análisis de riesgo por tarea e inspección de equipos.",
      "Módulo HSEQ: Seguridad vial (PESV), Gestión Ambiental e ISO 9001."
    ],
    "unitAnchor": "Para empresas de hasta 10 trabajadores · riesgo I, II o III."
  },
  'ssta-21': {
    "id": "ssta-21",
    "group": "ssta",
    "name": "Portal SSTA · 21 estándares",
    "scope": "11 a 50 trabajadores · riesgo I, II o III",
    "price": 420000,
    "setupFee": 1500000,
    "billing": "monthly",
    "planTitle": "Incluye en 21 estándares:",
    "includes": [
      "Los 21 estándares de la Res. 0312: plan anual, presupuesto, matriz de peligros, matriz legal e indicadores.",
      "Personal habilitado, restricciones, seguimiento a la salud, ausentismo, reintegro y EPP.",
      "COPASST, Convivencia, emergencias, contratistas e informes gerenciales."
    ],
    "unitAnchor": "Para empresas de 11 a 50 trabajadores · riesgo I, II o III."
  },
  'ssta-21-obra': {
    "id": "ssta-21-obra",
    "group": "ssta",
    "name": "Portal SSTA · 21 estándares + Módulo Obra",
    "scope": "11 a 50 trabajadores · riesgo I, II o III",
    "price": 620000,
    "setupFee": 1900000,
    "billing": "monthly",
    "planTitle": "Incluye en 21 estándares + Módulo Obra:",
    "includes": [
      "Los 21 estándares de la Res. 0312: plan anual, presupuesto, matriz de peligros, matriz legal e indicadores.",
      "Personal habilitado, restricciones, seguimiento a la salud, ausentismo, reintegro y EPP.",
      "COPASST, Convivencia, emergencias, contratistas e informes gerenciales.",
      "Módulo Obra: 5 permisos de alto riesgo firmados en el celular sin señal, análisis de riesgo por tarea e inspección de equipos con QR."
    ],
    "unitAnchor": "Para empresas de 11 a 50 trabajadores · riesgo I, II o III."
  },
  'ssta-21-hseq': {
    "id": "ssta-21-hseq",
    "group": "ssta",
    "name": "Portal SSTA · 21 estándares + Obra y HSEQ",
    "scope": "11 a 50 trabajadores · riesgo I, II o III",
    "price": 890000,
    "setupFee": 2600000,
    "billing": "monthly",
    "planTitle": "Incluye en 21 estándares + Obra y HSEQ:",
    "includes": [
      "Los 21 estándares de la Res. 0312: plan anual, presupuesto, matriz de peligros, matriz legal e indicadores.",
      "Personal habilitado, restricciones, seguimiento a la salud, ausentismo, reintegro y EPP.",
      "COPASST, Convivencia, emergencias, contratistas e informes gerenciales.",
      "Módulo Obra: 5 permisos de alto riesgo sin señal, análisis de riesgo por tarea e inspección de equipos.",
      "Módulo HSEQ: Seguridad vial (PESV), Gestión Ambiental e ISO 9001."
    ],
    "unitAnchor": "Para empresas de 11 a 50 trabajadores · riesgo I, II o III."
  },
  'ssta-60': {
    "id": "ssta-60",
    "group": "ssta",
    "name": "Portal SSTA · 60 estándares",
    "scope": "Más de 50 trabajadores o riesgo IV y V (obras, alturas, químicos)",
    "price": 620000,
    "setupFee": 1900000,
    "billing": "monthly",
    "planTitle": "Incluye en 60 estándares:",
    "includes": [
      "Los 60 estándares de la Res. 0312 completos, con indicadores y auditoría interna.",
      "Seguimiento a la salud, personal habilitado por tarea crítica y control de contratistas.",
      "COPASST, emergencias, investigación de incidentes e informes gerenciales."
    ],
    "unitAnchor": "Para empresas de más de 50 trabajadores o riesgo IV y V (obras, alturas, químicos)."
  },
  'ssta-60-obra': {
    "id": "ssta-60-obra",
    "group": "ssta",
    "name": "Portal SSTA · 60 estándares + Módulo Obra",
    "scope": "Más de 50 trabajadores o riesgo IV y V (obras, alturas, químicos)",
    "price": 820000,
    "setupFee": 2300000,
    "billing": "monthly",
    "planTitle": "Incluye en 60 estándares + Módulo Obra:",
    "includes": [
      "Los 60 estándares de la Res. 0312 completos, con indicadores y auditoría interna.",
      "Seguimiento a la salud, personal habilitado por tarea crítica y control de contratistas.",
      "COPASST, emergencias, investigación de incidentes e informes gerenciales.",
      "Módulo Obra: 5 permisos de alto riesgo firmados en el celular sin señal, análisis de riesgo por tarea e inspección de equipos con QR."
    ],
    "unitAnchor": "Para empresas de más de 50 trabajadores o riesgo IV y V (obras, alturas, químicos)."
  },
  'ssta-60-hseq': {
    "id": "ssta-60-hseq",
    "group": "ssta",
    "name": "Portal SSTA · 60 estándares + Obra y HSEQ",
    "scope": "Más de 50 trabajadores o riesgo IV y V (obras, alturas, químicos)",
    "price": 1090000,
    "setupFee": 3000000,
    "billing": "monthly",
    "planTitle": "Incluye en 60 estándares + Obra y HSEQ:",
    "includes": [
      "Los 60 estándares de la Res. 0312 completos, con indicadores y auditoría interna.",
      "Seguimiento a la salud, personal habilitado por tarea crítica y control de contratistas.",
      "COPASST, emergencias, investigación de incidentes e informes gerenciales.",
      "Módulo Obra: 5 permisos de alto riesgo sin señal, análisis de riesgo por tarea e inspección de equipos.",
      "Módulo HSEQ: Seguridad vial (PESV), Gestión Ambiental e ISO 9001."
    ],
    "unitAnchor": "Para empresas de más de 50 trabajadores o riesgo IV y V (obras, alturas, químicos)."
  },

  // Control de Jornada (Mensualidad + implementación acompañada $200.000)
  'jornada-basico': {
    id: 'jornada-basico',
    group: 'jornada',
    name: 'Control de Jornada · Plan Básico',
    scope: 'Hasta 25 trabajadores (marcación GPS/foto, turnos y Excel)',
    price: 120000,
    setupFee: 200000,
    billing: 'monthly',
    planTitle: 'Incluye en Plan Básico (hasta 25 trabajadores):',
    includes: [
      'Marcación de entrada y salida en celular con GPS, foto y hora real (opera sin señal).',
      'Programación de horarios, turnos y alertas de llegadas tarde o ausencias.',
      'Solicitud y aprobación de permisos en un toque + reporte de horas en Excel.'
    ],
    unitAnchor: 'Equivale a $4.800/mes por trabajador.'
  },
  'jornada-pro': {
    id: 'jornada-pro',
    group: 'jornada',
    name: 'Control de Jornada · Plan Profesional',
    scope: 'Hasta 60 trabajadores (+ recargos, horas extra, preliquidación y prima — insumo contable, no Nómina Electrónica DIAN)',
    price: 290000,
    setupFee: 200000,
    billing: 'monthly',
    planTitle: 'Incluye todo Básico + Recargos y Preliquidación (hasta 60 trab.):',
    includes: [
      'Cálculo automático de recargo nocturno, dominical, festivo y horas extra de ley.',
      'Preliquidación del periodo en Excel para tu contador + desprendible en el celular.',
      'Cálculo de prima de servicios, intereses a cesantías y supervisores por obra.'
    ],
    unitAnchor: 'Equivale a $4.830/mes por trabajador.'
  },
  'jornada-emp': {
    id: 'jornada-emp',
    group: 'jornada',
    name: 'Control de Jornada · Plan Empresarial',
    scope: 'Hasta 150 trabajadores (+ cierre de preliquidación acompañado — insumo contable, no Nómina Electrónica DIAN)',
    price: 590000,
    setupFee: 200000,
    billing: 'monthly',
    planTitle: 'Incluye todo Profesional + Operación por grupos de trabajo (hasta 150 trab.):',
    includes: [
      'Acompañamiento directo en cada cierre quincenal o mensual de preliquidación.',
      'Soporte prioritario con respuesta el mismo día y capacitación a supervisores.',
      'Revisión mensual de alertas e indicadores de ausentismo y horas extra.'
    ],
    unitAnchor: 'Equivale a $3.930/mes por trabajador.'
  },

  // Formación SST (Pago único, sin cobro de instalación)
  'form-1h': {
    id: 'form-1h',
    group: 'formacion',
    name: 'Formación SST · Top 1: Curso Operativo Individual',
    scope: 'Manipulación de Alimentos BPM (2h) · acceso 12 meses + constancia QR',
    price: 49000,
    priceLabel: 'Desde $49.000 / cupo',
    setupFee: 0,
    billing: 'once',
    allowQty: true,
    planTitle: 'Top 1 · Curso individual a elección (acceso 12 meses):',
    includes: [
      'Entrada ($49.000): Manipulación de Alimentos BPM (2h).',
      'Técnicos 2h ($69.000–$89.000): SGA, RETIE, Izaje, Andamios, Brigada o COPASST.',
      'Especializados 4h ($119.000): LOTO Completo, Trabajo en Caliente o Vigía + constancia QR.'
    ],
    unitAnchor: 'Puedes ajustar el número de cupos con (+) en tu propuesta · sin costo de montaje.'
  },
  'form-comite': {
    id: 'form-comite',
    group: 'formacion',
    name: 'Formación SST · Cupo Comités 2h',
    scope: 'COPASST o Comité de Convivencia (2h) · acceso 12 meses + QR',
    price: 69000,
    setupFee: 0,
    billing: 'once',
    allowQty: true,
    unitAnchor: 'Ideal para certificar integrantes de COPASST y Convivencia sin frenar operación.'
  },
  'form-1': {
    id: 'form-1',
    group: 'formacion',
    name: 'Formación SST · Cupo Individual Técnico 2h',
    scope: 'SGA, RETIE, Herramientas, Mecánica, Soldadura o Almacenamiento · 12 meses + QR',
    price: 79000,
    setupFee: 0,
    billing: 'once',
    allowQty: true,
    unitAnchor: 'Otros cursos entre $49.000 (BPM) y $119.000 (4h) en el catálogo del brochure.'
  },
  'form-riesgo': {
    id: 'form-riesgo',
    group: 'formacion',
    name: 'Formación SST · Cupo Alto Riesgo / Brigada 2h',
    scope: 'Izaje, Andamios, Amoniaco, Primeros Auxilios o Brigada',
    price: 89000,
    setupFee: 0,
    billing: 'once',
    allowQty: true,
    unitAnchor: 'Escenarios prácticos de planta con verificación pública por código QR.'
  },
  'form-4h': {
    id: 'form-4h',
    group: 'formacion',
    name: 'Formación SST · Cupo Especializado 4h',
    scope: 'LOTO (4h), Trabajo en Caliente (4h) o Vigía de Incendios (4h) · 12 meses',
    price: 119000,
    setupFee: 0,
    billing: 'once',
    allowQty: true,
    unitAnchor: 'Formación intensiva de 4 horas con simulador táctil y constancia QR.'
  },
  'form-operario': {
    id: 'form-operario',
    group: 'formacion',
    name: 'Formación SST · Top 2: Ruta Operario de Planta (4 cursos)',
    scope: 'Incluye LOTO 4h + Trabajo en Caliente 4h + Riesgo Eléctrico 2h + Herramientas 2h',
    price: 396000,
    priceLabel: '$396.000 · 4 cursos',
    setupFee: 0,
    billing: 'once',
    allowQty: true,
    planTitle: 'Top 2 · Ruta completa para 1 operario (12 horas de formación con constancia; educación informal):',
    includes: [
      'Bloqueo de Energías LOTO (4 h) + Seguridad en Trabajo en Caliente (4 h).',
      'Riesgo Eléctrico RETIE (2 h) + Herramientas Eléctricas Portátiles (2 h).',
      'Simuladores táctiles en el celular y 4 constancias firmadas con código QR.'
    ],
    unitAnchor: '4 certificaciones clave para habilitar personal técnico · acceso por 12 meses.'
  },
  'form-10': {
    id: 'form-10',
    group: 'formacion',
    name: 'Formación SST · Top 3: Paquete Empresa 10 Cupos',
    scope: '10 códigos asignables en cursos técnicos 2h + panel corporativo Excel',
    price: 790000,
    priceLabel: '$790.000 · 10 cupos',
    setupFee: 0,
    billing: 'once',
    allowQty: true,
    planTitle: 'Top 3 · Paquete corporativo para grupos de trabajo o áreas (10 cupos):',
    includes: [
      '10 cupos asignables entre SGA, RETIE, Soldadura, Mecánica, Herramientas o Cargas.',
      'Panel de empresa con carga masiva de trabajadores desde plantilla Excel.',
      'Seguimiento en vivo de avance, calificaciones y descarga masiva de constancias QR.'
    ],
    unitAnchor: '$79.000 por cupo · habilitación inmediata del panel corporativo.'
  },
  'form-30': {
    id: 'form-30',
    group: 'formacion',
    name: 'Formación SST · 30 Cupos Corporativos Técnicos 2h',
    scope: '30 códigos asignables (cursos técnicos de $79.000) + panel de empresa Excel',
    price: 2370000,
    setupFee: 0,
    billing: 'once',
    allowQty: true,
    unitAnchor: '$79.000 por cupo · seguimiento en vivo de avance, notas y constancias QR.'
  },

  // Pausas Activas SST (Pago único de implementación, sin mensualidad)
  'pausas-basico': {
    id: 'pausas-basico',
    group: 'pausas',
    name: 'Pausas Activas SST · Plan Básico',
    scope: 'Hasta 30 personas · 1 turno (implementación completa con logo y QR)',
    price: 190000,
    setupFee: 0,
    billing: 'once',
    planTitle: 'Incluye en Plan Básico (hasta 30 personas · 1 turno):',
    includes: [
      'Instancia propia configurada con el logo de tu empresa, personal y código QR.',
      'Las 24 rutinas ilustradas con guía por voz en español y cronómetro de 5 min.',
      'Historial de asistencia, exportación a Excel y 1 capacitación al líder.'
    ],
    unitAnchor: 'Pago único ($6.330 por persona una sola vez) · sin mensualidades.'
  },
  'pausas-planta': {
    id: 'pausas-planta',
    group: 'pausas',
    name: 'Pausas Activas SST · Plan Planta',
    scope: 'Hasta 150 personas · 2 turnos (actas firmadas, alertas SVE DME y cierre diario)',
    price: 390000,
    setupFee: 0,
    billing: 'once',
    planTitle: 'Incluye todo Básico + Firma Grupal y SVE Osteomuscular (hasta 150 pers.):',
    includes: [
      'Modo grupal en 2 turnos: cada asistente firma con el dedo y genera acta + planilla mensual.',
      'Reporte de molestias por segmento corporal con alerta al 3er aviso para tu SVE DME.',
      'Aviso discreto de adaptación de ejercicios (sin nombres ni diagnósticos) y correo diario de cierre a SST con estados, nunca con detalle clínico.'
    ],
    unitAnchor: 'Pago único ($2.600 por persona una sola vez) · mantenimiento opcional $60.000/mes.'
  },
  'pausas-multi': {
    id: 'pausas-multi',
    group: 'pausas',
    name: 'Pausas Activas SST · Plan Multisede (Base)',
    scope: 'Varias sedes o razones sociales (tablero consolidado y entrega de código)',
    price: 790000,
    priceLabel: 'Desde $790.000 · único',
    setupFee: 0,
    billing: 'once',
    planTitle: 'Incluye todo Planta + Consolidado Corporativo Multisede:',
    includes: [
      'Despliegue independiente por sede o razón social con turnos y rutinas propios.',
      'Tablero gerencial consolidado de cumplimiento e indicadores del SG-SST.',
      'Capacitación en cada sede y entrega del código en la cuenta de la empresa.'
    ],
    unitAnchor: 'Valor base en pago único · ajustado al número de sedes.'
  }
};

let cart = [];

function formatCOP(n) {
  return '$' + Math.round(n).toLocaleString('es-CO');
}

function navigateToWhatsApp(url) {
  const isMobileOrWebView = /Android|iPhone|iPad|iPod|WhatsApp|LinkedInApp|FBAN|FBAV|Instagram/i.test(
    navigator.userAgent
  );
  if (isMobileOrWebView) {
    window.location.href = url;
  } else {
    window.open(url, '_blank', 'noopener');
  }
}

function updateLiveCardPrices(onlyId = null) {
  document.querySelectorAll('[data-price-for]').forEach((badge) => {
    const selId = badge.getAttribute('data-price-for');
    if (onlyId && selId !== onlyId) return;
    const sel = selId ? document.getElementById(selId) : null;
    const item = sel ? CATALOG[sel.value] : null;
    if (item) {
      badge.textContent = item.priceLabel
        ? item.priceLabel
        : item.billing === 'monthly'
          ? `${formatCOP(item.price)} / mes`
          : `${formatCOP(item.price)} · pago único`;
      const setupEl = badge.parentElement && badge.parentElement.querySelector('.setup-tag');
      if (setupEl) {
        setupEl.textContent = item.billing === 'monthly'
          ? (item.setupFee > 0 ? `+ ${formatCOP(item.setupFee)} una sola vez para dejarlo funcionando` : 'Sin costo de arranque')
          : (item.group === 'formacion' ? 'Sin costo de implementación' : 'Incluye implementación');
      }
      const anchorEl = document.querySelector(`[data-anchor-for="${selId}"]`);
      if (anchorEl) anchorEl.textContent = item.unitAnchor || '';

      const incEl = document.querySelector(`[data-includes-for="${selId}"]`);
      if (incEl && Array.isArray(item.includes)) {
        incEl.classList.remove('plan-anim');
        void incEl.offsetWidth;
        incEl.innerHTML = `
          <div class="plan-inc-title">${item.planTitle || 'Qué incluye esta opción:'}</div>
          <ul class="plan-inc-list">
            ${item.includes.map((line) => `<li>${line}</li>`).join('')}
          </ul>
        `;
        incEl.classList.add('plan-anim');
      }
    }
  });
}

function loadCart() {
  try {
    const raw = localStorage.getItem('sst_cart_v4');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        cart = parsed.filter((it) => CATALOG[it.id]);
      }
    }
  } catch (_) {
    cart = [];
  }
}

function saveCart() {
  try {
    localStorage.setItem('sst_cart_v4', JSON.stringify(cart));
  } catch (_) {}
}

function addItemToCart(itemId, openAfter = false) {
  const prod = CATALOG[itemId];
  if (!prod) return;

  if (!prod.allowQty) {
    cart = cart.filter((it) => CATALOG[it.id]?.group !== prod.group);
    cart.push({ id: itemId, qty: 1 });
  } else {
    const existing = cart.find((it) => it.id === itemId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: itemId, qty: 1 });
    }
  }

  saveCart();
  renderCart();
  if (openAfter) {
    openCart();
  } else {
    showToast(`Agregado: ${prod.name}`);
  }
}

function loadPlansIntoCart(planIds) {
  if (!Array.isArray(planIds) || planIds.length === 0) return;
  planIds.forEach((id) => {
    const prod = CATALOG[id];
    if (!prod) return;
    cart = cart.filter((it) => CATALOG[it.id]?.group !== prod.group);
    cart.push({ id, qty: 1 });
  });
  saveCart();
  renderCart();
  openCart();
}

function calculateCart() {
  let monthlyTotal = 0;
  let onceProductsTotal = 0;
  let setupTotal = 0;
  const lines = [];
  const setupLines = [];

  cart.forEach((it) => {
    const p = CATALOG[it.id];
    if (!p) return;
    const sub = p.price * it.qty;
    if (p.billing === 'monthly') {
      monthlyTotal += sub;
      lines.push({ ...it, prod: p, unitPrice: p.price, lineTotal: sub, labelBilling: 'Mensual' });
      if (p.setupFee > 0) {
        setupTotal += p.setupFee;
        setupLines.push({
          name: `Implementación inicial · ${p.name}`,
          scope: 'Carga de datos desde Excel, configuración de marca y capacitación inicial (cubierta por garantía 30 días)',
          amount: p.setupFee
        });
      }
    } else {
      onceProductsTotal += sub;
      lines.push({ ...it, prod: p, unitPrice: p.price, lineTotal: sub, labelBilling: 'Pago único' });
    }
  });

  const totalOneTime = onceProductsTotal + setupTotal;
  return {
    lines,
    setupLines,
    monthlyTotal,
    onceProductsTotal,
    setupTotal,
    totalOneTime,
    firstDisbursement: monthlyTotal + totalOneTime
  };
}

function updateMobileStickyBar(totalQty, calc) {
  const mBtn = document.getElementById('mobileCartBtn');
  const mWa = document.querySelector('.wa-fab');
  if (mBtn) {
    if (totalQty > 0) {
      const mainVal = calc.monthlyTotal > 0 ? `${formatCOP(calc.monthlyTotal)}/mes` : formatCOP(calc.totalOneTime);
      mBtn.textContent = `Ver propuesta (${totalQty}) · ${mainVal}`;
    } else {
      mBtn.textContent = 'Cotizar / Comprar';
    }
  }
  if (mWa) {
    if (totalQty > 0) {
      const names = calc.lines.map((l) => l.prod.name).join(', ');
      mWa.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
        `Hola Carlos, estoy revisando en la web: ${names}. Quiero confirmar alcance e implementación.`
      )}`;
    } else {
      mWa.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
        'Hola Carlos, quiero información de las soluciones SST para mi empresa.'
      )}`;
    }
  }
}

function renderCart() {
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const totalsEl = document.getElementById('cartTotals');
  const dualEl = document.getElementById('cartTotalsDual');
  const subNoteEl = document.getElementById('cartSubNote');
  const pickerDetails = document.getElementById('drawerPickerDetails');

  const totalQty = cart.reduce((acc, it) => acc + it.qty, 0);
  if (countEl) countEl.textContent = String(totalQty);

  const calc = calculateCart();
  updateMobileStickyBar(totalQty, calc);
  updatePayButton();

  if (!itemsEl || !totalsEl) return;

  if (cart.length === 0) {
    if (pickerDetails) pickerDetails.open = true;
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <p>Aún no has seleccionado una solución.</p>
        <small>Elige una opción arriba para generar tu propuesta formal con NIT o activar en línea.</small>
      </div>
    `;
    totalsEl.setAttribute('hidden', '');
    return;
  }

  if (pickerDetails) pickerDetails.open = false;
  totalsEl.removeAttribute('hidden');

  itemsEl.innerHTML = calc.lines
    .map((line) => {
      const qtyControls = line.prod.allowQty
        ? `<div class="cart-qty">
             <button type="button" data-qty-id="${line.id}" data-delta="-1" aria-label="Restar">−</button>
             <span>${line.qty}</span>
             <button type="button" data-qty-id="${line.id}" data-delta="1" aria-label="Sumar">+</button>
           </div>`
        : '';
      const setupSub =
        line.prod.setupFee > 0
          ? `<small style="display:block;color:var(--muted);font-size:0.74rem;">+ implementación única: ${formatCOP(line.prod.setupFee)}</small>`
          : '';
      return `
        <div class="cart-item">
          <div class="cart-item-info">
            <strong>${line.prod.name}</strong>
            <span>${formatCOP(line.unitPrice)} · ${line.labelBilling}</span>
            ${setupSub}
          </div>
          <div class="cart-item-right">
            ${qtyControls}
            <button type="button" class="cart-remove" data-remove-id="${line.id}" aria-label="Quitar">Quitar</button>
          </div>
        </div>
      `;
    })
    .join('');

  itemsEl.querySelectorAll('[data-remove-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-remove-id');
      cart = cart.filter((it) => it.id !== id);
      saveCart();
      renderCart();
    });
  });

  itemsEl.querySelectorAll('[data-qty-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-qty-id');
      const delta = parseInt(btn.getAttribute('data-delta') || '0', 10);
      const target = cart.find((it) => it.id === id);
      if (!target) return;
      target.qty += delta;
      if (target.qty <= 0) {
        cart = cart.filter((it) => it.id !== id);
      }
      saveCart();
      renderCart();
    });
  });

  // Desglose dual claro: Mensualidad separada de Pago Único / Implementación
  const blocks = [];
  if (calc.monthlyTotal > 0) {
    blocks.push(`
      <div class="cart-total-row">
        <span>Mensualidad del servicio</span>
        <strong>${formatCOP(calc.monthlyTotal)}<small style="font-size:0.85rem;font-weight:500;">/mes</small></strong>
      </div>
    `);
  }
  if (calc.totalOneTime > 0) {
    const labelOnce =
      calc.setupTotal > 0 && calc.onceProductsTotal > 0
        ? 'Pago único (cupos + implementación)'
        : calc.setupTotal > 0
          ? 'Implementación inicial única'
          : 'Inversión de pago único';
    blocks.push(`
      <div class="cart-total-row ${calc.monthlyTotal > 0 ? 'sub-row' : ''}">
        <span>${labelOnce}</span>
        <strong>${formatCOP(calc.totalOneTime)}</strong>
      </div>
    `);
  }
  if (dualEl) dualEl.innerHTML = blocks.join('');

  if (subNoteEl) {
    subNoteEl.textContent =
      calc.setupTotal > 0
        ? 'La implementación inicial incluye carga desde Excel, configuración y garantía de devolución de 30 días.'
        : 'Valores finales en COP sin IVA adicional.';
  }
}

function openCart() {
  const overlay = document.getElementById('cartOverlay');
  if (overlay) {
    overlay.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeCart() {
  const overlay = document.getElementById('cartOverlay');
  if (overlay) {
    overlay.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('cartToast');
  if (!toast) return;
  toast.textContent = msg;
  toast.removeAttribute('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.setAttribute('hidden', '');
  }, 2500);
}

function validateCustomerFields() {
  const companyEl = document.getElementById('chkCompany');
  const phoneEl = document.getElementById('chkPhone');
  const emailEl = document.getElementById('chkEmail');
  const company = (companyEl?.value || '').trim();
  const phone = (phoneEl?.value || '').trim();
  const email = (emailEl?.value || '').trim();

  if (!company) {
    companyEl?.focus();
    showToast('Escribe la razón social o nombre para la propuesta');
    return null;
  }
  if (!phone && !email) {
    phoneEl?.focus();
    showToast('Ingresa tu WhatsApp o correo de contacto');
    return null;
  }
  const phoneDigits = phone.replace(/\D/g, '').replace(/^57(?=\d{10}$)/, '');
  if (phone && !/^(3\d{9}|60\d{8})$/.test(phoneDigits)) {
    phoneEl?.focus();
    showToast('Revisa el celular: debe tener 10 dígitos (ej. 3001234567)');
    return null;
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    emailEl?.focus();
    showToast('Revisa el correo electrónico');
    return null;
  }
  const nitRaw = (document.getElementById('chkNit')?.value || '').trim();
  if (nitRaw && !/^\d{6,10}(-?\d)?$/.test(nitRaw.replace(/[.\s]/g, ''))) {
    document.getElementById('chkNit')?.focus();
    showToast('Revisa el NIT (ej. 900123456-7)');
    return null;
  }
  return {
    company,
    nit: (document.getElementById('chkNit')?.value || '').trim(),
    phone,
    email
  };
}

let payFallback = false; // true si falló la firma: el siguiente toque va por WhatsApp

// Solo se cobra en línea lo que tiene precio cerrado; lo que dice "Desde" se confirma por WhatsApp.
function canPayOnline() {
  return Boolean(WOMPI_PUBLIC_KEY && WOMPI_SIGN_URL) && !payFallback && cart.length > 0 &&
    cart.every((it) => CATALOG[it.id] && !/^desde/i.test(CATALOG[it.id].priceLabel || ''));
}

function updatePayButton() {
  const payBtn = document.getElementById('cartPayBtn');
  if (!payBtn) return;
  payBtn.textContent = canPayOnline()
    ? `Pagar ${formatCOP(calculateCart().firstDisbursement)} en línea →`
    : 'Pedir link de pago por WhatsApp →';
}

async function requestSignedPayment() {
  const items = cart.map((it) => `${it.id}:${it.qty}`).join(',');
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    const res = await fetch(`${WOMPI_SIGN_URL}?items=${encodeURIComponent(items)}`, { signal: ctrl.signal });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'firma');
    return data;
  } finally {
    clearTimeout(timer);
  }
}

function goToWompi(signed, customer) {
  const fields = {
    'public-key': WOMPI_PUBLIC_KEY,
    currency: 'COP',
    'amount-in-cents': signed.amountInCents,
    reference: signed.reference,
    'signature:integrity': signed.signature,
    'redirect-url': window.location.origin + window.location.pathname
  };
  if (customer.email) fields['customer-data:email'] = customer.email;
  const form = document.createElement('form');
  form.method = 'GET';
  form.action = 'https://checkout.wompi.co/p/';
  Object.entries(fields).forEach(([name, value]) => {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = name;
    input.value = String(value);
    form.appendChild(input);
  });
  document.body.appendChild(form);
  form.submit();
}

async function payOnline(e) {
  e.preventDefault();
  if (cart.length === 0) return;

  const customer = validateCustomerFields();
  if (!customer) return;

  const calc = calculateCart();
  if (!canPayOnline()) {
    sendOrderByWhatsApp(customer, calc);
    return;
  }

  const payBtn = document.getElementById('cartPayBtn');
  payBtn.disabled = true;
  payBtn.textContent = 'Preparando el pago…';
  try {
    const signed = await requestSignedPayment();
    // Si el precio firmado no es el que vio el cliente, no se cobra.
    if (signed.amountInCents !== Math.round(calc.firstDisbursement * 100)) throw new Error('monto');
    goToWompi(signed, customer);
  } catch (_) {
    payFallback = true;
    showToast('No pudimos abrir el pago en línea. Toca de nuevo y te enviamos el link por WhatsApp.');
  } finally {
    payBtn.disabled = false;
    updatePayButton();
  }
}

function sendOrderByWhatsApp(customer, calc) {
  const ref = `SST-${Date.now()}`;
  const orderMsg = [
    `Hola Carlos, solicito link de pago Wompi (PSE / Nequi / Tarjeta) o datos de transferencia empresarial (${ref}):`,
    `• Empresa: ${customer.company}`,
    customer.nit ? `• NIT / CC: ${customer.nit}` : '',
    customer.phone ? `• WhatsApp: ${customer.phone}` : '',
    customer.email ? `• Correo: ${customer.email}` : '',
    '• Detalle seleccionado:',
    ...calc.lines.map((l) => `  - ${l.prod.name} (x${l.qty}): ${formatCOP(l.lineTotal)} (${l.labelBilling})`),
    ...calc.setupLines.map((s) => `  - ${s.name}: ${formatCOP(s.amount)} (Pago único)`),
    calc.monthlyTotal > 0 ? `• Mensualidad: ${formatCOP(calc.monthlyTotal)}/mes` : '',
    calc.totalOneTime > 0 ? `• Pago único / Implementación: ${formatCOP(calc.totalOneTime)} COP` : ''
  ]
    .filter(Boolean)
    .join('\n');

  navigateToWhatsApp(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(orderMsg)}`);
}

/* ============================================================
   Visor de Propuesta Formal WebView-Proof (iOS/Android WhatsApp + PC)
   ============================================================ */
let currentQuoteSummaryText = '';

function openQuoteModal() {
  if (cart.length === 0) return;
  const customer = validateCustomerFields();
  if (!customer) return;

  const calc = calculateCart();
  const now = new Date();
  const fecha = now.toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });
  const pad = (n) => String(n).padStart(2, '0');
  const consecutivo = `COT-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;

  const esc = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  let idx = 1;
  const productRows = calc.lines
    .map(
      (l) => `
      <tr>
        <td style="text-align:center;color:#667085;">${idx++}</td>
        <td>
          <strong>${esc(l.prod.name)}</strong>
          <div style="font-size:11.5px;color:#667085;">${esc(l.prod.scope || '')}</div>
        </td>
        <td style="text-align:center;">${l.qty}</td>
        <td style="text-align:center;">${esc(l.labelBilling)}</td>
        <td style="text-align:right;">${esc(formatCOP(l.unitPrice))}</td>
        <td style="text-align:right;font-weight:700;">${esc(formatCOP(l.lineTotal))}</td>
      </tr>`
    )
    .join('');

  const setupRows = calc.setupLines
    .map(
      (s) => `
      <tr>
        <td style="text-align:center;color:#667085;">${idx++}</td>
        <td>
          <strong>${esc(s.name)}</strong>
          <div style="font-size:11.5px;color:#667085;">${esc(s.scope)}</div>
        </td>
        <td style="text-align:center;">1</td>
        <td style="text-align:center;">Pago único</td>
        <td style="text-align:right;">${esc(formatCOP(s.amount))}</td>
        <td style="text-align:right;font-weight:700;">${esc(formatCOP(s.amount))}</td>
      </tr>`
    )
    .join('');

  const summaryBoxes = [];
  if (calc.monthlyTotal > 0) {
    summaryBoxes.push(`
      <div>
        <span>Tarifa mensual del servicio</span>
        <strong>${esc(formatCOP(calc.monthlyTotal))} COP / mes</strong>
      </div>
    `);
  }
  if (calc.totalOneTime > 0) {
    summaryBoxes.push(`
      <div style="${calc.monthlyTotal > 0 ? 'text-align:right;' : ''}">
        <span>${calc.setupTotal > 0 ? 'Implementación / Pago único inicial' : 'Inversión total pago único'}</span>
        <strong>${esc(formatCOP(calc.totalOneTime))} COP</strong>
      </div>
    `);
  }

  const sheetEl = document.getElementById('quoteSheet');
  if (!sheetEl) return;

  sheetEl.innerHTML = `
    <div class="qs-head">
      <div class="qs-brand">
        <img src="assets/logo-cr.png" alt="Logo Carlos Ríos" />
        <div>
          <h1>Propuesta Comercial y Alcance Técnico</h1>
          <small>Carlos Andrés Ríos Castillo · Especialista en Seguridad y Salud en el Trabajo</small>
          <small>Licencia SST vigente · NIT 1018455016-7 · Bogotá D.C., Colombia</small>
        </div>
      </div>
      <div class="qs-meta">
        <strong>${consecutivo}</strong>
        <div>Fecha: ${esc(fecha)}</div>
        <div>Vigencia: 15 días calendario</div>
      </div>
    </div>

    <div class="qs-client">
      <div><strong>Cliente:</strong> ${esc(customer.company)}</div>
      <div><strong>NIT / CC:</strong> ${esc(customer.nit || 'Por registrar en alta')}</div>
      <div><strong>Contacto:</strong> ${esc([customer.phone, customer.email].filter(Boolean).join(' · '))}</div>
    </div>

    <div class="qs-table-wrap">
      <table class="qs-table">
        <thead>
          <tr>
            <th style="width:32px;text-align:center;">#</th>
            <th>Solución y alcance operativo</th>
            <th style="width:52px;text-align:center;">Cant.</th>
            <th style="width:92px;text-align:center;">Periodicidad</th>
            <th style="width:105px;text-align:right;">Vr. Unitario</th>
            <th style="width:110px;text-align:right;">Subtotal COP</th>
          </tr>
        </thead>
        <tbody>
          ${productRows}
          ${setupRows}
        </tbody>
      </table>
    </div>

    <div class="qs-totals">
      ${summaryBoxes.join('')}
    </div>

    <div class="qs-notes">
      <strong>Condiciones comerciales, tributarias y de implementación (Compras y Contabilidad):</strong>
      <ul>
        <li><strong>Régimen tributario y facturación:</strong> Persona Natural No Responsable de IVA (NIT 1018455016-7, domicilio Bogotá D.C.). Los valores cotizados son finales sin IVA adicional. Se emite Cuenta de Cobro para generación de Documento Soporte (DSNO — Res. DIAN 000167 de 2021).</li>
        <li><strong>Kit de Alta de Proveedor incluido:</strong> Para creación en su sistema de compras se entrega RUT actualizado, Certificación Bancaria, copia de Cédula, Licencia SST vigente y planilla PILA de Seguridad Social como independiente cuando aplique.</li>
        <li><strong>Medios de pago aceptados:</strong> Transferencia bancaria empresarial ACH contra Orden de Compra o pago en línea vía Wompi (PSE, Tarjeta corporativa o Nequi).</li>
        <li><strong>Alcance, datos y términos legales:</strong> $0 por usuario adicional en Portal SSTA y Pausas Activas. Sin cláusulas de permanencia. Información alojada en la cuenta Google del cliente (Ley 1581 de 2012). Control de Jornada entrega preliquidación laboral e insumo Excel (no reemplaza Nómina Electrónica DIAN). Política de datos y términos completos en <em>carcrios.github.io/SUITESST/legal.html</em>.</li>
        <li><strong>Garantía de devolución de 30 días:</strong> Si durante los primeros 30 días calendario el sistema no se adapta a su operación real en campo, se reembolsa el 100% del valor pagado por implementación inicial, según las condiciones de la cláusula sexta del contrato.</li>
      </ul>
    </div>

    <div class="qs-sign">
      <div>
        <div class="qs-sign-line">Carlos Andrés Ríos Castillo</div>
        <small>Especialista en Seguridad y Salud en el Trabajo · Licencia SST vigente</small>
        <small>NIT 1018455016-7 · WhatsApp +57 323 715 7915 · carcrios@gmail.com</small>
      </div>
      <div style="text-align:right;font-size:11.5px;color:#667085;">
        Documento generado en línea<br/>Referencia: <strong>${consecutivo}</strong>
      </div>
    </div>
  `;

  currentQuoteSummaryText = [
    `Hola Carlos, generé la propuesta formal ${consecutivo} para ${customer.company}${customer.nit ? ` (NIT ${customer.nit})` : ''}:`,
    ...calc.lines.map((l) => `• ${l.prod.name} (x${l.qty}): ${formatCOP(l.lineTotal)} (${l.labelBilling})`),
    ...calc.setupLines.map((s) => `• ${s.name}: ${formatCOP(s.amount)}`),
    'Por favor envíame el Kit de Alta de Proveedor (RUT y certificación bancaria) o link de pago para avanzar.'
  ].join('\n');

  const approveBtn = document.getElementById('approveQuoteWaBtn');
  if (approveBtn) {
    approveBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(currentQuoteSummaryText)}`;
  }

  const shareBtn = document.getElementById('shareQuoteBtn');
  if (shareBtn) {
    if (typeof navigator.share === 'function') {
      shareBtn.removeAttribute('hidden');
    } else {
      shareBtn.setAttribute('hidden', '');
    }
  }

  closeCart();
  const modal = document.getElementById('quoteModal');
  if (modal) {
    modal.removeAttribute('hidden');
    document.body.classList.add('printing-quote');
    document.body.style.overflow = 'hidden';
  }
}

function closeQuoteModal() {
  const modal = document.getElementById('quoteModal');
  if (modal) {
    modal.setAttribute('hidden', '');
    document.body.classList.remove('printing-quote');
    document.body.style.overflow = '';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  renderCart();
  updateLiveCardPrices();

  // Al volver de Wompi llega ?id=...: el resultado definitivo lo confirma Wompi.
  if (WOMPI_SIGN_URL && new URLSearchParams(window.location.search).get('id')) {
    showToast('Volviste de Wompi. Revisa en tu correo el resultado del pago.');
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  ['plan-ssta', 'plan-jornada', 'plan-formacion', 'plan-pausas'].forEach((id) => {
    document.getElementById(id)?.addEventListener('change', () => updateLiveCardPrices(id));
  });

  // Pestañas interactivas por plan (muestran qué incluye y actualizan precio al instante)
  document.querySelectorAll('.plan-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-plan-target');
      const planVal = tab.getAttribute('data-plan-value');
      const hiddenInput = targetId ? document.getElementById(targetId) : null;
      if (!hiddenInput || !planVal) return;

      hiddenInput.value = planVal;
      document
        .querySelectorAll(`.plan-tab[data-plan-target="${targetId}"]`)
        .forEach((btn) => {
          const isActive = btn === tab;
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });

      updateLiveCardPrices(targetId);
    });
  });

  // Soporte de puente por URL desde los 4 demos (?cotizar=ssta-obra-50)
  const urlPlan = new URLSearchParams(window.location.search).get('cotizar');
  if (urlPlan && CATALOG[urlPlan]) {
    addItemToCart(urlPlan, true);
    if (window.history && window.history.replaceState) {
      window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
    }
  }

  // Abrir / cerrar Drawer
  document.getElementById('openCartBtn')?.addEventListener('click', openCart);
  document.getElementById('mobileCartBtn')?.addEventListener('click', () => {
    if (cart.length > 0) {
      openCart();
    } else {
      document.getElementById('soluciones')?.scrollIntoView({ behavior: 'smooth' });
    }
  });
  document.getElementById('closeCartBtn')?.addEventListener('click', closeCart);
  document.getElementById('cartOverlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'cartOverlay') closeCart();
  });

  // Visor de Propuesta Formal WebView-Proof
  document.getElementById('cartPdfBtn')?.addEventListener('click', openQuoteModal);
  document.getElementById('closeQuoteBtn')?.addEventListener('click', closeQuoteModal);
  document.getElementById('printQuoteBtn')?.addEventListener('click', () => {
    window.print();
  });
  document.getElementById('shareQuoteBtn')?.addEventListener('click', async () => {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Propuesta Comercial · Soluciones SST Carlos Ríos',
          text: currentQuoteSummaryText
        });
      } catch (_) {}
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuoteModal();
      closeCart();
    }
  });

  document.querySelectorAll('.add-cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selId = btn.getAttribute('data-select');
      const sel = selId ? document.getElementById(selId) : null;
      if (sel && sel.value) {
        addItemToCart(sel.value, true);
        const pdfB = document.getElementById('cartPdfBtn'), payB = document.getElementById('cartPayBtn');
        const buy = btn.dataset.mode === 'buy';
        if (pdfB && payB) {
          pdfB.classList.toggle('btn-gold', !buy); pdfB.classList.toggle('btn-outline', buy);
          payB.classList.toggle('btn-gold', buy); payB.classList.toggle('btn-outline', !buy);
          if (buy) payB.parentNode.insertBefore(payB, pdfB); else pdfB.parentNode.insertBefore(pdfB, payB);
        }
        if (buy) {
          setTimeout(() => {
            const f = document.getElementById('chkCompany') || document.querySelector('#cartDrawer input');
            if (f) { f.scrollIntoView({ behavior: 'smooth', block: 'center' }); f.focus({ preventScroll: true }); }
          }, 350);
        }
      }
    });
  });

  document.getElementById('drawerAddBtn')?.addEventListener('click', () => {
    const picker = document.getElementById('drawerPlanSelect');
    if (picker && picker.value) {
      addItemToCart(picker.value, false);
    }
  });

  document.getElementById('checkoutForm')?.addEventListener('submit', payOnline);

  // Memoria de retorno cuando el usuario vuelve tras probar un Demo
  let pendingDemoPlan = null;
  let pendingDemoName = '';
  const returnBar = document.getElementById('demoReturnBar');
  const returnText = document.getElementById('demoReturnText');
  const returnAct = document.getElementById('demoReturnAction');
  const returnClose = document.getElementById('demoReturnClose');

  document.querySelectorAll('.demo-link-btn').forEach((link) => {
    link.addEventListener('click', () => {
      const selId = link.getAttribute('data-demo-select');
      const sel = selId ? document.getElementById(selId) : null;
      pendingDemoPlan = sel?.value || null;
      pendingDemoName = link.getAttribute('data-demo-name') || 'la aplicación';
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && pendingDemoPlan && returnBar && returnText) {
      returnText.textContent = `¿Ya probaste ${pendingDemoName}?`;
      returnBar.removeAttribute('hidden');
    }
  });

  returnAct?.addEventListener('click', () => {
    if (pendingDemoPlan) {
      addItemToCart(pendingDemoPlan, true);
      pendingDemoPlan = null;
    }
    returnBar?.setAttribute('hidden', '');
  });

  returnClose?.addEventListener('click', () => {
    pendingDemoPlan = null;
    returnBar?.setAttribute('hidden', '');
  });

  window.openSuiteCart = openCart;
  window.loadPlansIntoCart = loadPlansIntoCart;
});

// Problemas dinámicos: aparición escalonada y solución desplegable
(function () {
  const sec = document.getElementById('problemas');
  if (!sec) return;
  sec.classList.add('js-problems');
  const cards = sec.querySelectorAll('.problem-card');
  cards.forEach((card, i) => {
    card.style.setProperty('--d', (i * 0.12) + 's');
    const btn = card.querySelector('.problem-toggle');
    if (btn) btn.addEventListener('click', () => {
      const open = card.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.firstChild.textContent = open ? 'Ocultar solución ' : 'Ver cómo se resuelve ';
    });
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    cards.forEach((c) => io.observe(c));
  } else {
    cards.forEach((c) => c.classList.add('in'));
  }
})();
