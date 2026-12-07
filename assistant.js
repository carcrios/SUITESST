/* ============================================================
   Asistente Interactivo estilo Coframe — Suite Digital SST
   Responde en vivo dudas de producto, normativa, cursos y precios
   100% client-side (funciona en GitHub Pages sin costos de API)
   ============================================================ */

(function () {
  const WA = '573237157915';

  function norm(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\w\s$]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function cop(n) {
    return '$' + Math.round(n).toLocaleString('es-CO');
  }

  function extractWorkers(text) {
    const m = text.match(/\b(\d{1,4})\s*(trabajador|trabajadores|persona|personas|operario|operarios|empleado|empleados|gente|colaborador|colaboradores|cupo|cupos)\b/i);
    if (m) return parseInt(m[1], 10);
    const m2 = text.match(/\bsomos\s+(\d{1,4})\b/i);
    if (m2) return parseInt(m2[1], 10);
    const m3 = text.match(/\bpara\s+(\d{1,4})\b/i);
    if (m3) return parseInt(m3[1], 10);
    return null;
  }

  function quoteByWorkers(n, q) {
    const isObra = /(obra|altura|caliente|confinad|izaje|contratista|construc|alto riesgo)/.test(q);
    const wantsJornada = /(jornada|nomina|recargo|hora extra|asistencia|biometrico|turno|gps)/.test(q);
    const wantsPausas = /(pausa|activa|sve|molestia|estiramiento)/.test(q);

    let sstaPlan = '';
    let sstaPrice = 0;
    let jornadaPlan = '';
    let jornadaPrice = 0;
    let pausasPlan = '';
    let pausasPrice = 0;

    if (n <= 10) {
      sstaPlan = isObra ? 'Portal SSTA (SG-SST + Obra)' : 'Portal SSTA (Micro 7 o SG-SST Esencial)';
      sstaPrice = isObra ? 520000 : 220000;
      jornadaPlan = 'Control de Jornada Básico (hasta 25 trab.)';
      jornadaPrice = 190000;
      pausasPlan = 'Pausas Activas Básico (hasta 30 pers.)';
      pausasPrice = 190000;
    } else if (n <= 50) {
      sstaPlan = isObra ? 'Portal SSTA (SG-SST + Obra)' : 'Portal SSTA (SG-SST Esencial)';
      sstaPrice = isObra ? 680000 : 480000;
      jornadaPlan = n <= 25 ? 'Control de Jornada Básico (hasta 25 trab.)' : 'Control de Jornada Profesional (hasta 60 trab.)';
      jornadaPrice = n <= 25 ? 190000 : 420000;
      pausasPlan = n <= 30 ? 'Pausas Activas Básico (hasta 30 pers.)' : 'Pausas Activas Planta (hasta 150 pers.)';
      pausasPrice = n <= 30 ? 190000 : 390000;
    } else if (n <= 150) {
      sstaPlan = isObra ? 'Portal SSTA (SG-SST + Obra)' : 'Portal SSTA (SG-SST Esencial)';
      sstaPrice = isObra ? 900000 : 650000;
      jornadaPlan = n <= 60 ? 'Control de Jornada Profesional (hasta 60 trab.)' : 'Control de Jornada Empresarial (hasta 150 trab.)';
      jornadaPrice = n <= 60 ? 420000 : 850000;
      pausasPlan = 'Pausas Activas Planta (hasta 150 pers.)';
      pausasPrice = 390000;
    } else {
      sstaPlan = isObra ? 'Portal SSTA (SG-SST + Obra)' : 'Portal SSTA (SG-SST Esencial)';
      sstaPrice = isObra ? 1150000 : 850000;
      jornadaPlan = 'Control de Jornada Empresarial + adicionales';
      jornadaPrice = 850000 + (n - 150) * 5000;
      pausasPlan = 'Pausas Activas Multisede';
      pausasPrice = 790000;
    }

    const lines = [`Para **${n} trabajadores**, estas son tus opciones exactas (con **$0 por usuario adicional** en Portal SSTA y Pausas Activas):`];
    if (wantsPausas && !isObra && !wantsJornada) {
      lines.push(`• **${pausasPlan}:** ${cop(pausasPrice)} COP pago único (sin mensualidad).`);
    } else if (wantsJornada && !isObra) {
      lines.push(`• **${jornadaPlan}:** ${cop(jornadaPrice)}/mes.`);
      lines.push(`• Si lo combinas con **${sstaPlan}** (${cop(sstaPrice)}/mes), ahorras **$100.000/mes** + instalación de Jornada incluida.`);
    } else {
      lines.push(`• **${sstaPlan}:** ${cop(sstaPrice)}/mes.`);
      lines.push(`• **${jornadaPlan}:** ${cop(jornadaPrice)}/mes (en combo con Portal SSTA ahorras **$100.000/mes** → total **${cop(sstaPrice + jornadaPrice - 100000)}/mes**).`);
      lines.push(`• **${pausasPlan}:** ${cop(pausasPrice)} pago único (o **${cop(Math.round(pausasPrice * 0.8))}** con 20% dto. junto a Portal SSTA).`);
    }
    lines.push('Pago anual en planes mensuales: pagas 10 meses y recibes 12.');

    return {
      title: `Estimado para ${n} trabajadores`,
      body: lines.join('\n'),
      actions: [
        { label: 'Abrir cotizador exacto', href: '#combos', openCalc: true },
        { label: 'Cotizar por WhatsApp', wa: `Hola Carlos, tengo ${n} trabajadores y quiero cotizar la Suite Digital SST.` }
      ]
    };
  }

  const KB = [
    {
      id: 'offline',
      keywords: ['sin senal', 'sin internet', 'offline', 'modo avion', 'cobertura', 'bodega', 'campo', 'sincroniza'],
      title: 'Operación 100% sin señal (modo avión)',
      body:
        'Sí. **Portal SSTA, Control de Jornada y Pausas Activas** funcionan completamente sin internet.\n' +
        '• Los permisos de alto riesgo, ATS, preoperacionales, fotos, firmas en pantalla y marcaciones GPS se guardan en el celular.\n' +
        '• Apenas vuelve la señal, todo se sincroniza automáticamente con fecha y hora real del servidor.',
      actions: [
        { label: 'Ver recorrido en modo avión', href: '#como-funciona' },
        { label: 'Probar Demo Portal SSTA ↗', href: 'https://carcrios.github.io/DEMOSSTA/', external: true }
      ]
    },
    {
      id: 'usuarios',
      keywords: ['por usuario', 'cuantos usuarios', 'supervisores', 'ilimitado', 'trabajador adicional', 'licencia por'],
      title: '$0 por usuario adicional',
      body:
        'En **Portal SSTA** y **Pausas Activas SST** nunca cobramos por usuario: entran todos tus supervisores, contratistas y trabajadores sin costo extra.\n' +
        'En **Control de Jornada** pagas una tarifa fija por rango de trabajadores (hasta 25, 60 o 150), sin cobros por marcación ni equipos biométricos.',
      actions: [
        { label: 'Ver planes y combos', href: '#combos' },
        { label: 'Consultar por WhatsApp', wa: 'Hola Carlos, quiero confirmar el plan ideal para mi equipo.' }
      ]
    },
    {
      id: 'implementacion',
      keywords: ['cuanto tarda', 'implementacion', 'tiempo', 'demora', 'arrancar', 'instalar', 'instalacion', 'montar'],
      title: 'Tiempos reales de implementación',
      body:
        '• **Pausas Activas SST:** 1 a 2 días hábiles (logo, personal y código QR en planta).\n' +
        '• **Control de Jornada:** 2 a 3 días hábiles (sedes/obras, horarios y personal).\n' +
        '• **Portal SSTA:** 1 a 2 semanas (carga masiva desde Excel, tu marca, formatos y 6 horas de capacitación a supervisores).\n' +
        '• **Formación SST:** acceso inmediato al asignar cupos.',
      actions: [
        { label: 'Agendar arranque por WhatsApp', wa: 'Hola Carlos, quiero consultar disponibilidad y tiempos de implementación para mi empresa.' }
      ]
    },
    {
      id: 'auditoria',
      keywords: ['0312', '1072', 'auditoria', 'ministerio', 'arl', 'norma', 'normativa', 'evidencia', 'cliente', 'paquete', 'zip', 'enlace de auditor'],
      title: 'Evidencias listas para auditoría (Res. 0312 y clientes)',
      body:
        'La suite está construida por un **Especialista en SST con licencia vigente** sobre el **Decreto 1072 de 2015** y la **Resolución 0312 de 2019**.\n' +
        '• Genera carpeta de evidencias por estándar mínimo, paquete del mes por cliente/obra en PDF y Excel, y **enlace de auditor con fecha de vencimiento**.\n' +
        '• Nota honesta: te deja toda la evidencia organizada, pero el resultado de una inspección depende siempre de que la empresa ejecute su plan de trabajo.',
      actions: [
        { label: 'Ver bloque para contratistas', href: '#contratistas' },
        { label: 'Brochure Portal SSTA (PDF)', href: 'brochures/brochure-portal-ssta.html' }
      ]
    },
    {
      id: 'datos',
      keywords: ['datos', 'cancelo', 'cancelar', '1581', 'privacidad', 'google', 'dueno', 'exportar', 'excel', 'seguridad'],
      title: 'Tus datos siempre son tuyos (Ley 1581)',
      body:
        'La información queda en la **cuenta de Google de tu empresa**, con acceso por roles (la información de salud solo la ven SST y el administrador).\n' +
        'Si algún día decides cancelar, **toda tu información sigue siendo tuya** y puedes exportar el historial completo a Excel y PDF sin penalidades.',
      actions: [
        { label: 'Ver comparación honesta', href: '#comparacion' }
      ]
    },
    {
      id: 'garantia',
      keywords: ['garantia', 'piloto', 'devolucion', 'devuelven', 'riesgo', '30 dias', 'no sirve', 'no me sirve'],
      title: 'Garantía de piloto de 30 días',
      body:
        'Arrancas con tu operación real durante el primer mes. Si en esos **30 días** el sistema no te sirve o no se adapta a tu equipo en campo, **te devolvemos el valor de la instalación**.',
      actions: [
        { label: 'Ver planes y garantía', href: '#combos' },
        { label: 'Hablar por WhatsApp', wa: 'Hola Carlos, quiero conocer las condiciones del piloto de 30 días.' }
      ]
    },
    {
      id: 'portal-ssta',
      keywords: ['portal ssta', 'ssta', 'permiso', 'permisos', 'alturas', 'ats', 'preoperacional', 'epp', 'furat', 'medevac', 'pesv', 'iso 9001', 'ambiental', 'hseq'],
      title: 'Portal SSTA — Tu SG-SST de campo (60+ módulos)',
      body:
        '• **En campo:** 5 permisos de alto riesgo (alturas, caliente, confinados, izaje, eléctrico), ATS GTC 45, preoperacionales con QR, EPP, charlas firmadas, lectura automática de FURAT y MEDEVAC.\n' +
        '• **En gerencia:** Res. 0312, contratistas, comités, indicadores, PESV, Ambiental e ISO 9001.\n' +
        '• **Planes:** Micro 7 desde **$220.000/mes**, SG-SST Esencial desde **$350.000/mes**, SG-SST + Obra desde **$520.000/mes**, Integral desde **$800.000/mes**. ($0 por usuario).',
      actions: [
        { label: 'Probar Demo Portal SSTA ↗', href: 'https://carcrios.github.io/DEMOSSTA/', external: true },
        { label: 'Brochure y tarifas (PDF)', href: 'brochures/brochure-portal-ssta.html' }
      ]
    },
    {
      id: 'jornada',
      keywords: ['jornada', 'nomina', 'recargo', 'recargos', 'hora extra', 'horas extra', 'prima', 'cesantias', 'desprendible', 'gps', 'biometrico', 'asistencia'],
      title: 'Control de Jornada — Asistencia GPS y nómina colombiana',
      body:
        'Reemplaza relojes biométricos y planillas a mano por el celular del trabajador:\n' +
        '• Marcación con GPS, hora real y foto (funciona sin señal).\n' +
        '• Calcula recargo nocturno, dominical, festivo, horas extra, nómina, desprendibles, prima e intereses según la ley colombiana vigente.\n' +
        '• **Planes:** Básico **$190.000/mes** (25 trab.) · Profesional **$420.000/mes** (60 trab.) · Empresarial **$850.000/mes** (150 trab.).',
      actions: [
        { label: 'Probar Demo Jornada ↗', href: 'https://carcrios.github.io/DEMOJORNADA/', external: true },
        { label: 'Brochure Jornada (PDF)', href: 'brochures/brochure-control-jornada.html' }
      ]
    },
    {
      id: 'formacion',
      keywords: ['curso', 'cursos', 'formacion', 'capacitacion', 'loto', 'brigada', 'copasst', 'convivencia', 'andamios', 'amoniaco', 'sga', 'bpm', 'simulador', 'constancia', 'certificado'],
      title: 'Formación SST — 19 cursos interactivos con QR',
      body:
        'Cursos prácticos de 1, 2 y 4 horas con simuladores táctiles de planta, audio y constancia en PDF firmada por especialista con licencia y **QR verificable**.\n' +
        '• **Desde $49.000/persona** (acceso 12 meses). Ejemplos: LOTO 4h ($119.000), Trabajo en Caliente 4h ($119.000), Izaje/Andamios/Brigada 2h ($89.000), SGA/RETIE 2h ($79.000), COPASST/Convivencia ($69.000), BPM ($49.000).\n' +
        '• **Descuentos:** 10% desde 10 cupos · 20% desde 30 cupos o paquetes por perfil.',
      actions: [
        { label: 'Probar Plataforma ↗', href: 'https://carcrios.github.io/Plataformasst/', external: true },
        { label: 'Catálogo completo (PDF)', href: 'brochures/brochure-formacion-sst.html' }
      ]
    },
    {
      id: 'pausas',
      keywords: ['pausa', 'pausas', 'activa', 'activas', 'sve', 'dme', 'molestia', 'musculo', 'pago unico', 'sin mensualidad'],
      title: 'Pausas Activas SST — Evidencia firmada en pago único',
      body:
        '24 ejercicios con foto real y guía por voz en español, firma con el dedo en pantalla, acta firmada y planilla mensual automáticas, alertas de molestias por segmento corporal (insumo SVE DME) y correo diario a SST.\n' +
        '• **Sin mensualidad obligatoria:** Plan Básico **$190.000** (hasta 30 pers.) · Plan Planta **$390.000** (hasta 150 pers., 2 turnos) · Multisede desde **$790.000**.',
      actions: [
        { label: 'Probar Demo Pausas ↗', href: 'https://carcrios.github.io/DEMO-PAUSAS-ACTIVAS/', external: true },
        { label: 'Brochure Pausas (PDF)', href: 'brochures/brochure-pausas-activas.html' }
      ]
    },
    {
      id: 'precios',
      keywords: ['precio', 'precios', 'cuesta', 'vale', 'tarifa', 'tarifas', 'combo', 'combos', 'plan', 'planes', 'cotizar', 'cotizacion', 'anual', 'iva'],
      title: 'Precios y paquetes integrados (COP)',
      body:
        '• **Arranque Rápido:** **$690.000 pago único** (Pausas Activas Básico + 10 cupos Formación SST).\n' +
        '• **Obra Segura:** **$1.000.000/mes** (Portal SSTA SG-SST + Obra 11–50 trab. + Control de Jornada Pro · ahorras $100.000/mes + instalación de Jornada incluida).\n' +
        '• **Planta Cumplida:** **$480.000/mes** (Portal Esencial 11–50 trab.) + Pausas Activas Planta en **$312.000 único** (20% dto.).\n' +
        '• **Tip:** Escríbeme aquí cuántos trabajadores tienes (ej. *"somos 35 en obra"*) y te doy el estimado exacto.',
      actions: [
        { label: 'Armar mi combinación', href: '#combos', openCalc: true },
        { label: 'Cotizar por WhatsApp', wa: 'Hola Carlos, quiero recibir una cotización formal de la Suite Digital SST.' }
      ]
    },
    {
      id: 'autor',
      keywords: ['quien', 'carlos', 'autor', 'creador', 'experiencia', 'licencia', 'contacto', 'whatsapp', 'correo', 'bogota', 'colombia'],
      title: 'Quién está detrás — Carlos Andrés Ríos Castillo',
      body:
        'Soy **Carlos Andrés Ríos Castillo**, Especialista en Seguridad y Salud en el Trabajo con licencia SST vigente (NIT 1018455016-7, Bogotá D.C.).\n' +
        'Construí estas herramientas trabajando como responsable HSEQ de contratistas para clientes multinacionales en Colombia.\n' +
        '• WhatsApp directo: **+57 323 715 7915** · Correo: **carcrios@gmail.com**.',
      actions: [
        { label: 'Escribir por WhatsApp', wa: 'Hola Carlos, quiero hablar contigo sobre las herramientas SST para mi empresa.' }
      ]
    }
  ];

  function formatRichText(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br>');
  }

  function answerQuestion(raw) {
    const q = norm(raw);
    if (!q) return null;

    // 1. Si menciona número de trabajadores + intención de precio/plan/cotización
    const workers = extractWorkers(raw);
    if (workers && workers > 0 && /(cuesta|vale|precio|plan|cotiz|presupuesto|obra|planta|empresa|somos|tengo|para)/.test(q)) {
      return quoteByWorkers(workers, q);
    }

    // 2. Búsqueda ponderada en base de conocimiento
    let best = null;
    let bestScore = 0;

    KB.forEach((item) => {
      let score = 0;
      item.keywords.forEach((kw) => {
        if (q.includes(kw)) {
          score += kw.includes(' ') ? 3 : 2;
        }
      });
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    });

    if (best && bestScore >= 2) {
      return best;
    }

    // Si solo puso un número de trabajadores
    if (workers && workers > 0) {
      return quoteByWorkers(workers, q);
    }

    // Fallback inteligente directo a WhatsApp con la pregunta exacta
    return {
      title: 'Te respondo esto directamente por WhatsApp',
      body:
        `Recibí tu consulta: *"${raw.trim()}"*.\n` +
        'Para darte una respuesta exacta según tu operación, puedes enviármela en un clic a mi WhatsApp (**+57 323 715 7915**) o probar cualquiera de las preguntas frecuentes de arriba (precios, sin señal, tiempos, auditoría Res. 0312, cursos o nómina).',
      actions: [
        { label: 'Enviar esta pregunta a WhatsApp →', wa: `Hola Carlos, tengo esta consulta sobre la Suite Digital SST: ${raw.trim()}` },
        { label: 'Ver planes y combos', href: '#combos' }
      ]
    };
  }

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('askForm');
    const input = document.getElementById('askInput');
    const thread = document.getElementById('askThread');
    const chips = document.querySelectorAll('.ask-chip');

    if (!form || !input || !thread) return;

    function renderAnswer(questionText) {
      const res = answerQuestion(questionText);
      if (!res) return;

      const actionsHtml = (res.actions || [])
        .map((a) => {
          if (a.wa) {
            const url = `https://wa.me/${WA}?text=${encodeURIComponent(a.wa)}`;
            return `<a href="${url}" target="_blank" rel="noopener" class="ask-act primary">${a.label}</a>`;
          }
          if (a.openCalc) {
            return `<button type="button" class="ask-act" data-open-calc="true">${a.label}</button>`;
          }
          const ext = a.external ? ' target="_blank" rel="noopener"' : '';
          return `<a href="${a.href}"${ext} class="ask-act">${a.label}</a>`;
        })
        .join('');

      thread.innerHTML = `
        <div class="ask-q-bubble">${formatRichText(questionText)}</div>
        <div class="ask-a-card">
          <div class="ask-a-title">${res.title}</div>
          <div class="ask-a-body">${formatRichText(res.body)}</div>
          <div class="ask-a-actions">${actionsHtml}</div>
        </div>
      `;

      thread.querySelectorAll('[data-open-calc="true"]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const drawer = document.getElementById('cotizador-drawer');
          const toggleBtn = document.getElementById('toggleCalcBtn');
          if (drawer && drawer.hasAttribute('hidden') && toggleBtn) {
            toggleBtn.click();
          }
          document.getElementById('combos')?.scrollIntoView({ behavior: 'smooth' });
        });
      });

      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        window.goatcounter.count({ path: 'ask-assistant', event: true });
      }
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      renderAnswer(val);
      input.value = '';
    });

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const q = chip.getAttribute('data-q') || chip.textContent.trim();
        renderAnswer(q);
      });
    });
  });
})();
