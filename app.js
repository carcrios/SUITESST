const WA_BASE = 'https://wa.me/573237157915';

const PROFILES = {
  obra: {
    title: 'Constructora o Contratista de Obra',
    summary:
      'Controla trabajos de alto riesgo en campo sin señal y elimina errores en liquidación de horas extra, recargos y nómina de obra.',
    modules: [
      'Portal SSTA (Plan SG-SST + Obra)',
      'Control de Jornada (Plan Profesional)',
      'Formación SST (LOTO / Caliente / Andamios)'
    ],
    highlightIds: ['ssta', 'jornada'],
    priceLabel: 'Combo desde $840.000/mes',
    priceNote: 'Ahorras $100.000/mes + instalación de Control de Jornada incluida gratis.',
    waText:
      'Hola Carlos, tengo una constructora/empresa contratista y quiero cotizar el Combo Obra Segura (Portal SSTA + Control de Jornada).'
  },
  planta: {
    title: 'Planta Industrial, Bodega o Manufactura',
    summary:
      'Organiza tu auditoría de Res. 0312, genera evidencia firmada de pausas activas para tu SVE DME y capacita operarios sin parar turnos.',
    modules: [
      'Portal SSTA (Plan Esencial)',
      'Pausas Activas SST (Plan Planta)',
      'Formación SST (Paquete Operario / Brigada)'
    ],
    highlightIds: ['ssta', 'pausas', 'formacion'],
    priceLabel: 'Desde $480.000/mes + pago único',
    priceNote: '20% de descuento en Pausas Activas y en paquetes de cursos al llevar Portal SSTA.',
    waText:
      'Hola Carlos, manejamos una planta/bodega y queremos conocer el Combo Planta Cumplida (Portal SSTA + Pausas Activas + Formación).'
  },
  pyme: {
    title: 'Pyme, Comercio o Empresa de Servicios (hasta 25 trabajadores)',
    summary:
      'Cumple los estándares mínimos sin papeleo, controla entradas y salidas desde el celular y cumple la capacitación de comités.',
    modules: [
      'Portal SSTA (Micro 7 o Esencial)',
      'Control de Jornada (Plan Básico)',
      'Formación SST (COPASST y Convivencia)'
    ],
    highlightIds: ['ssta', 'jornada'],
    priceLabel: 'Desde $380.000/mes',
    priceNote: 'Sin equipos biométricos ni licencias por usuario. Implementación rápida.',
    waText:
      'Hola Carlos, somos una Pyme y queremos ver opciones de Portal SSTA y Control de Jornada para nuestro equipo.'
  },
  arranque: {
    title: 'Entrada Rápida (Sin mensualidad obligatoria)',
    summary:
      'Ideal para empezar hoy con bajo presupuesto, mostrar resultados inmediatos a gerencia y validar la calidad de la suite.',
    modules: [
      'Pausas Activas SST (Pago único $190.000)',
      'Formación SST (Desde $49.000/persona o 10 cupos)'
    ],
    highlightIds: ['pausas', 'formacion'],
    priceLabel: 'Combo desde $690.000 único',
    priceNote: 'Queda montado en menos de una semana y sin costos mensuales obligatorios.',
    waText:
      'Hola Carlos, quiero empezar con el Combo Arranque Rápido (Pausas Activas + Cupos de Formación SST).'
  }
};

const SIZE_CONFIG = {
  '10': {
    label: 'Hasta 10 trabajadores',
    workers: 10,
    jornada: {
      title: 'Control de Jornada · Plan Básico',
      short: 'Control de Jornada (Plan Básico)',
      desc: 'GPS, foto offline, turnos, permisos en app e informes en Excel (hasta 25 trab.).',
      price: 190000
    },
    pausas: {
      title: 'Pausas Activas SST · Plan Básico (Pago único)',
      short: 'Pausas Activas SST (Plan Básico)',
      desc: 'Hasta 30 personas, 1 turno, 24 rutinas con voz y registro de asistencia. Sin mensualidad.',
      price: 190000
    }
  },
  '50': {
    label: '11 a 50 trabajadores',
    workers: 35,
    jornada: {
      title: 'Control de Jornada · Plan Profesional',
      short: 'Control de Jornada (Plan Profesional)',
      desc: 'GPS, foto offline, recargos nocturnos/dominicales, horas extra y nómina (hasta 60 trab.).',
      price: 420000
    },
    pausas: {
      title: 'Pausas Activas SST · Plan Planta (Pago único)',
      short: 'Pausas Activas SST (Plan Planta)',
      desc: 'Hasta 150 personas, 2 turnos, firma en pantalla, actas PDF y alertas SVE DME.',
      price: 390000
    }
  },
  '150': {
    label: '51 a 150 trabajadores',
    workers: 100,
    jornada: {
      title: 'Control de Jornada · Plan Empresarial',
      short: 'Control de Jornada (Plan Empresarial)',
      desc: 'Todo Profesional + soporte prioritario y acompañamiento en cierre de nómina (hasta 150 trab.).',
      price: 850000
    },
    pausas: {
      title: 'Pausas Activas SST · Plan Planta (Pago único)',
      short: 'Pausas Activas SST (Plan Planta)',
      desc: 'Hasta 150 personas, 2 turnos, firma en pantalla, actas PDF y alertas SVE DME.',
      price: 390000
    }
  },
  '200': {
    label: 'Más de 150 trabajadores',
    workers: 200,
    jornada: {
      title: 'Control de Jornada · Plan Empresarial 150+',
      short: 'Control de Jornada (Empresarial 150+)',
      desc: 'Base $850.000 (150 trab.) + $5.000 por trabajador adicional (estimado 200 trab.).',
      price: 1100000
    },
    pausas: {
      title: 'Pausas Activas SST · Plan Multisede (Pago único)',
      short: 'Pausas Activas SST (Plan Multisede)',
      desc: 'Más de 150 personas o varias sedes, tablero consolidado e indicadores SG-SST.',
      price: 790000
    }
  }
};

const SSTA_PLANS = {
  micro7: {
    name: 'Portal SSTA (Micro 7)',
    desc: 'Plan anual, matriz de peligros, EPP, exámenes y accidentes (hasta 10 trab., riesgo I–III).',
    prices: { '10': 220000 }
  },
  esencial: {
    name: 'Portal SSTA (SG-SST Esencial)',
    desc: 'Todo el ciclo Res. 0312, indicadores, COPASST, salud, contratistas y auditoría sin papel.',
    prices: { '10': 350000, '50': 480000, '150': 650000, '200': 850000 }
  },
  obra: {
    name: 'Portal SSTA (SG-SST + Obra)',
    desc: 'Todo Esencial + permisos de alto riesgo, ATS GTC 45, preoperacionales QR y control de obra.',
    prices: { '10': 520000, '50': 680000, '150': 900000, '200': 1150000 }
  }
};

const FORMACION_PACKS = {
  '10': {
    name: 'Formación SST (10 cupos · 10% dto.)',
    base: 790000,
    discount: 79000,
    total: 711000
  },
  '30': {
    name: 'Formación SST (30 cupos · 20% dto.)',
    base: 2370000,
    discount: 474000,
    total: 1896000
  }
};

function formatCOP(amount) {
  return '$' + Math.round(amount).toLocaleString('es-CO');
}

function renderProfile(key) {
  const data = PROFILES[key];
  const box = document.getElementById('recommendation-box');
  if (!box || !data) return;

  const waUrl = `${WA_BASE}?text=${encodeURIComponent(data.waText)}`;

  box.innerHTML = `
    <div>
      <h3 style="font-size:1.35rem;color:var(--navy);margin-bottom:8px;">${data.title}</h3>
      <p style="color:var(--text-muted);font-size:0.96rem;">${data.summary}</p>
      <div class="rec-modules">
        ${data.modules.map((m) => `<span class="rec-chip">✓ ${m}</span>`).join('')}
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <a href="#soluciones" class="btn btn-outline btn-sm">Ver módulos resaltados arriba ↑</a>
        <a href="brochures/brochure-suite-maestro.html" class="btn btn-outline btn-sm">Descargar Brochure Maestro</a>
      </div>
    </div>
    <div class="rec-cta-card">
      <small>Inversión estimada</small>
      <div class="rec-price">${data.priceLabel}</div>
      <p>${data.priceNote}</p>
      <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-gold" style="width:100%;">Solicitar cotización por WhatsApp</a>
    </div>
  `;

  document.querySelectorAll('.solution-card').forEach((card) => {
    const mod = card.getAttribute('data-module');
    card.classList.toggle('highlighted', data.highlightIds.includes(mod));
  });
}

function initCalculator() {
  const sizeEl = document.getElementById('calc-size');
  const sstaCheck = document.getElementById('opt-ssta');
  const sstaPlanEl = document.getElementById('opt-ssta-plan');
  const jornadaCheck = document.getElementById('opt-jornada');
  const pausasCheck = document.getElementById('opt-pausas');
  const formacionCheck = document.getElementById('opt-formacion');
  const formacionPackEl = document.getElementById('opt-formacion-pack');

  if (!sizeEl || !sstaCheck || !jornadaCheck || !pausasCheck || !formacionCheck) return;

  const priceSstaEl = document.getElementById('price-ssta');
  const descSstaEl = document.getElementById('desc-ssta');
  const titleJornadaEl = document.getElementById('title-jornada');
  const descJornadaEl = document.getElementById('desc-jornada');
  const priceJornadaEl = document.getElementById('price-jornada');
  const titlePausasEl = document.getElementById('title-pausas');
  const descPausasEl = document.getElementById('desc-pausas');
  const pricePausasEl = document.getElementById('price-pausas');
  const priceFormacionEl = document.getElementById('price-formacion');

  const sizeLabelEl = document.getElementById('calc-size-label');
  const breakdownEl = document.getElementById('calc-breakdown');
  const monthlyTotalEl = document.getElementById('calc-monthly-total');
  const oneTimeTotalEl = document.getElementById('calc-onetime-total');
  const savingsBoxEl = document.getElementById('calc-savings-box');
  const perDayValEl = document.getElementById('calc-per-day-val');
  const waBtnEl = document.getElementById('calc-wa-btn');

  function syncSelectedClasses() {
    [sstaCheck, jornadaCheck, pausasCheck, formacionCheck].forEach((input) => {
      const label = input.closest('.calc-option');
      if (label) label.classList.toggle('selected', input.checked);
    });
  }

  function updateCalculator() {
    const sizeKey = sizeEl.value;
    const sizeCfg = SIZE_CONFIG[sizeKey] || SIZE_CONFIG['50'];

    // Habilitar/deshabilitar Micro 7 según rango de trabajadores
    const microOpt = sstaPlanEl.querySelector('option[value="micro7"]');
    if (microOpt) {
      const allowMicro = sizeKey === '10';
      microOpt.disabled = !allowMicro;
      if (!allowMicro && sstaPlanEl.value === 'micro7') {
        sstaPlanEl.value = 'esencial';
      }
    }

    const sstaPlanKey = sstaPlanEl.value;
    const sstaPlan = SSTA_PLANS[sstaPlanKey] || SSTA_PLANS.obra;
    const sstaPrice = sstaPlan.prices[sizeKey] || SSTA_PLANS.esencial.prices[sizeKey];

    const formacionPackKey = formacionPackEl.value;
    const formacionPack = FORMACION_PACKS[formacionPackKey] || FORMACION_PACKS['10'];

    // Actualizar textos y precios de las opciones
    descSstaEl.textContent = sstaPlan.desc;
    priceSstaEl.textContent = `${formatCOP(sstaPrice)}/mes`;

    titleJornadaEl.textContent = sizeCfg.jornada.title;
    descJornadaEl.textContent = sizeCfg.jornada.desc;
    priceJornadaEl.textContent = `${formatCOP(sizeCfg.jornada.price)}/mes`;

    titlePausasEl.textContent = sizeCfg.pausas.title;
    descPausasEl.textContent = sizeCfg.pausas.desc;
    pricePausasEl.textContent = `${formatCOP(sizeCfg.pausas.price)} único`;

    priceFormacionEl.textContent = `${formatCOP(formacionPack.total)} único`;

    syncSelectedClasses();

    // Calcular totales y descuentos automáticos
    let monthlyTotal = 0;
    let oneTimeTotal = 0;
    let monthlySavings = 0;
    let oneTimeSavings = 0;
    const items = [];
    const savingsNotes = [];
    const waLines = [];

    if (sstaCheck.checked) {
      monthlyTotal += sstaPrice;
      items.push({ label: sstaPlan.name, value: `${formatCOP(sstaPrice)}/mes` });
      waLines.push(`• ${sstaPlan.name}: ${formatCOP(sstaPrice)}/mes`);
    }

    if (jornadaCheck.checked) {
      monthlyTotal += sizeCfg.jornada.price;
      items.push({ label: sizeCfg.jornada.short, value: `${formatCOP(sizeCfg.jornada.price)}/mes` });
      waLines.push(`• ${sizeCfg.jornada.short}: ${formatCOP(sizeCfg.jornada.price)}/mes`);
    }

    if (pausasCheck.checked) {
      let pausasCost = sizeCfg.pausas.price;
      if (sstaCheck.checked) {
        const dto = Math.round(pausasCost * 0.2);
        oneTimeSavings += dto;
        pausasCost -= dto;
        savingsNotes.push(`20% dto. en Pausas Activas (-${formatCOP(dto)})`);
      }
      oneTimeTotal += pausasCost;
      items.push({ label: sizeCfg.pausas.short, value: `${formatCOP(pausasCost)} único` });
      waLines.push(`• ${sizeCfg.pausas.short}: ${formatCOP(pausasCost)} único`);
    }

    if (formacionCheck.checked) {
      oneTimeTotal += formacionPack.total;
      oneTimeSavings += formacionPack.discount;
      items.push({ label: formacionPack.name, value: `${formatCOP(formacionPack.total)} único` });
      waLines.push(`• ${formacionPack.name}: ${formatCOP(formacionPack.total)} único`);
      savingsNotes.push(`Dto. volumen Formación SST (-${formatCOP(formacionPack.discount)})`);
    }

    // Descuento automático Combo Obra Segura (Portal SSTA + Control de Jornada)
    if (sstaCheck.checked && jornadaCheck.checked) {
      monthlySavings += 100000;
      monthlyTotal = Math.max(0, monthlyTotal - 100000);
      items.push({
        label: 'Ahorro Combo (SSTA + Jornada)',
        value: '-$100.000/mes',
        isDiscount: true
      });
      savingsNotes.unshift('-$100.000/mes + instalación de Jornada gratis ($350.000)');
    }

    // Renderizar resumen
    sizeLabelEl.textContent = `Configuración para ${sizeCfg.label}`;

    if (items.length === 0) {
      breakdownEl.innerHTML =
        '<li style="color:#94a3b8;">Selecciona al menos 1 módulo a la izquierda para calcular tu cotización.</li>';
    } else {
      breakdownEl.innerHTML = items
        .map(
          (item) => `
          <li style="display:flex;justify-content:space-between;gap:12px;${
            item.isDiscount ? 'color:#6ee7b7;font-weight:600;' : ''
          }">
            <span>${item.isDiscount ? '★ ' : '✓ '}${item.label}</span>
            <strong style="white-space:nowrap;">${item.value}</strong>
          </li>
        `
        )
        .join('');
    }

    monthlyTotalEl.textContent = formatCOP(monthlyTotal);
    oneTimeTotalEl.textContent = `Pago único estimado: ${formatCOP(oneTimeTotal)} COP`;

    if (monthlySavings > 0 || oneTimeSavings > 0) {
      savingsBoxEl.style.background = 'rgba(16,185,129,0.16)';
      savingsBoxEl.style.borderColor = 'rgba(16,185,129,0.38)';
      savingsBoxEl.style.color = '#a7f3d0';
      savingsBoxEl.innerHTML = `<strong>Ahorro automático aplicado:</strong><br/>${savingsNotes.join(' · ')}`;
    } else {
      savingsBoxEl.style.background = 'rgba(255,255,255,0.06)';
      savingsBoxEl.style.borderColor = 'rgba(255,255,255,0.14)';
      savingsBoxEl.style.color = '#cbd5e1';
      savingsBoxEl.innerHTML =
        'Tip: combina <strong>Portal SSTA + Control de Jornada</strong> (-$100.000/mes) o <strong>Portal SSTA + Pausas Activas</strong> (20% dto.) para activar ahorro automático.';
    }

    // Costo aproximado por trabajador al día
    if (monthlyTotal > 0) {
      const perDay = Math.round(monthlyTotal / 30 / sizeCfg.workers);
      perDayValEl.textContent = `~${formatCOP(perDay)} COP`;
    } else if (oneTimeTotal > 0) {
      const perDay = Math.round(oneTimeTotal / 365 / sizeCfg.workers);
      perDayValEl.textContent = `~${formatCOP(perDay)} COP (año 1)`;
    } else {
      perDayValEl.textContent = '—';
    }

    // Mensaje exacto de WhatsApp
    let waMsg = `Hola Carlos, acabo de armar mi cotización en la web de la Suite Digital SST:\n\n`;
    waMsg += `• Tamaño de empresa: ${sizeCfg.label}\n`;
    if (waLines.length > 0) {
      waMsg += `• Módulos elegidos:\n${waLines.join('\n')}\n\n`;
      if (monthlyTotal > 0) waMsg += `• Inversión mensual estimada: ${formatCOP(monthlyTotal)}/mes\n`;
      if (oneTimeTotal > 0) waMsg += `• Pago único estimado: ${formatCOP(oneTimeTotal)} COP\n`;
      if (savingsNotes.length > 0) waMsg += `• Beneficios aplicados: ${savingsNotes.join(' | ')}\n`;
      waMsg += `\n¿Me ayudas con la cotización formal y una demo de 15 minutos?`;
    } else {
      waMsg = `Hola Carlos, tengo una empresa de ${sizeCfg.label} y quiero asesoría para elegir los módulos de la Suite Digital SST.`;
    }

    waBtnEl.href = `${WA_BASE}?text=${encodeURIComponent(waMsg)}`;
  }

  [sizeEl, sstaCheck, sstaPlanEl, jornadaCheck, pausasCheck, formacionCheck, formacionPackEl].forEach(
    (el) => {
      el.addEventListener('change', updateCalculator);
    }
  );

  // Si el usuario cambia el plan de SSTA o el paquete de Formación, marcar automáticamente ese módulo
  sstaPlanEl.addEventListener('change', () => {
    if (!sstaCheck.checked) {
      sstaCheck.checked = true;
      updateCalculator();
    }
  });

  formacionPackEl.addEventListener('change', () => {
    if (!formacionCheck.checked) {
      formacionCheck.checked = true;
      updateCalculator();
    }
  });

  updateCalculator();
}

function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item && other.open) other.removeAttribute('open');
        });
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.profile-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderProfile(tab.getAttribute('data-profile'));
    });
  });

  renderProfile('obra');
  initCalculator();
  initFaqAccordion();
});
