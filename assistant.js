/* ============================================================
   Asistente Interactivo — 100% sincronizado con CATALOG y Carrito/PDF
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

    let sstaId = '';
    let sstaPlan = '';
    let sstaPrice = 0;
    let jornadaId = '';
    let jornadaPlan = '';
    let jornadaPrice = 0;
    let pausasId = '';
    let pausasPlan = '';
    let pausasPrice = 0;

    if (n <= 10) {
      sstaId = isObra ? 'ssta-obra-10' : 'ssta-micro';
      sstaPlan = isObra ? 'Portal SSTA (SG-SST + Obra · hasta 10 trab.)' : 'Portal SSTA (Micro 7 · hasta 10 trab.)';
      sstaPrice = isObra ? 520000 : 220000;
      jornadaId = 'jornada-basico';
      jornadaPlan = 'Control de Jornada Básico (hasta 25 trab.)';
      jornadaPrice = 190000;
      pausasId = 'pausas-basico';
      pausasPlan = 'Pausas Activas Básico (hasta 30 pers.)';
      pausasPrice = 190000;
    } else if (n <= 50) {
      sstaId = isObra ? 'ssta-obra-50' : 'ssta-esencial-50';
      sstaPlan = isObra ? 'Portal SSTA (SG-SST + Obra · 11 a 50 trab.)' : 'Portal SSTA (SG-SST Esencial · 11 a 50 trab.)';
      sstaPrice = isObra ? 680000 : 480000;
      jornadaId = n <= 25 ? 'jornada-basico' : 'jornada-pro';
      jornadaPlan = n <= 25 ? 'Control de Jornada Básico (hasta 25 trab.)' : 'Control de Jornada Profesional (hasta 60 trab.)';
      jornadaPrice = n <= 25 ? 190000 : 420000;
      pausasId = n <= 30 ? 'pausas-basico' : 'pausas-planta';
      pausasPlan = n <= 30 ? 'Pausas Activas Básico (hasta 30 pers.)' : 'Pausas Activas Planta (hasta 150 pers.)';
      pausasPrice = n <= 30 ? 190000 : 390000;
    } else {
      sstaId = isObra ? 'ssta-obra-150' : 'ssta-esencial-150';
      sstaPlan = isObra ? 'Portal SSTA (SG-SST + Obra · 51 a 200 trab.)' : 'Portal SSTA (SG-SST Esencial · 51 a 200 trab.)';
      sstaPrice = isObra ? 900000 : 650000;
      jornadaId = n <= 60 ? 'jornada-pro' : 'jornada-emp';
      jornadaPlan = n <= 60 ? 'Control de Jornada Profesional (hasta 60 trab.)' : 'Control de Jornada Empresarial (hasta 150 trab.)';
      jornadaPrice = n <= 60 ? 420000 : 850000;
      pausasId = n <= 150 ? 'pausas-planta' : 'pausas-multi';
      pausasPlan = n <= 150 ? 'Pausas Activas Planta (hasta 150 pers.)' : 'Pausas Activas Multisede';
      pausasPrice = n <= 150 ? 390000 : 790000;
    }

    const lines = [`Para **${n} trabajadores**, estas son las tarifas fijas vigentes (precios finales en COP sin IVA adicional, y **$0 por usuario extra** en Portal SSTA y Pausas):`];
    let recommendedIds = [sstaId];

    if (wantsPausas && !isObra && !wantsJornada) {
      lines.push(`• **${pausasPlan}:** ${cop(pausasPrice)} pago único (montaje en 1 a 2 días hábiles).`);
      recommendedIds = [pausasId];
    } else if (wantsJornada && !isObra) {
      lines.push(`• **${jornadaPlan}:** ${cop(jornadaPrice)}/mes (montaje en 2 a 3 días hábiles).`);
      lines.push(`• **${sstaPlan}:** ${cop(sstaPrice)}/mes.`);
      recommendedIds = [jornadaId];
    } else {
      lines.push(`• **${sstaPlan}:** ${cop(sstaPrice)}/mes *(la versión + Obra incluye los 5 permisos de alto riesgo en campo)*.`);
      lines.push(`• **${jornadaPlan}:** ${cop(jornadaPrice)}/mes.`);
      lines.push(`• **${pausasPlan}:** ${cop(pausasPrice)} pago único.`);
      recommendedIds = wantsJornada ? [sstaId, jornadaId] : [sstaId];
    }

    return {
      title: `Planes recomendados para ${n} trabajadores`,
      body: lines.join('\n'),
      actions: [
        { label: 'Cotizar / Activar →', planIds: recommendedIds },
        { label: 'Hablar por WhatsApp', wa: `Hola Carlos, somos ${n} trabajadores y quiero revisar la propuesta para nuestra empresa.` }
      ]
    };
  }

  const KB = [
    {
      id: 'offline',
      keywords: ['sin senal', 'sin internet', 'offline', 'modo avion', 'cobertura', 'bodega', 'campo', 'sincroniza'],
      title: 'Operación sin señal (modo avión) con sincronización posterior',
      body:
        'Sí. **Portal SSTA, Control de Jornada y Pausas Activas** funcionan completamente sin internet.\n' +
        '• Los permisos de alto riesgo, ATS, preoperacionales, fotos, firmas en pantalla y marcaciones GPS se guardan en el celular.\n' +
        '• Apenas vuelve la señal, todo se sincroniza automáticamente con fecha y hora real del servidor.',
      actions: [
        { label: 'Probar Demo Portal SSTA ↗', href: 'https://carcrios.github.io/DEMOSSTA/', external: true },
        { label: 'Cotizar Portal SSTA →', planIds: ['ssta-obra-50'] }
      ]
    },
    {
      id: 'contabilidad',
      keywords: ['factura', 'facturacion', 'rut', 'iva', 'contabilidad', 'impuesto', 'dian', 'cuenta de cobro', 'legalizar', 'compras', 'permanencia', 'clausula'],
      title: 'Soporte para Compras y Contabilidad (sin permanencia)',
      body:
        '• **Valores finales sin IVA adicional:** Régimen no responsable de IVA (NIT **1018455016-7**). Entregamos propuesta formal con NIT, **RUT actualizado** y soporte contable completo para legalizar el pago en tu empresa.\n' +
        '• **Sin cláusulas de permanencia** y con **garantía de piloto de 30 días** sobre la instalación.',
      actions: [
        { label: 'Ver propuesta formal →', planIds: ['ssta-obra-50'] },
        { label: 'Consultar con Carlos por WhatsApp', wa: 'Hola Carlos, necesito cotización formal y RUT para el área de compras.' }
      ]
    },
    {
      id: 'usuarios',
      keywords: ['por usuario', 'cuantos usuarios', 'supervisores', 'ilimitado', 'trabajador adicional', 'licencia por'],
      title: '$0 por usuario adicional',
      body:
        'En **Portal SSTA** y **Pausas Activas SST** no cobramos por usuario: tus supervisores, contratistas y trabajadores entran sin costo extra dentro del rango de trabajadores de tu plan.\n' +
        'En **Control de Jornada** pagas una tarifa fija por rango de trabajadores (hasta 25, 60 o 150), sin cobros por marcación ni equipos biométricos.',
      actions: [
        { label: 'Ver soluciones', href: '#soluciones' }
      ]
    },
    {
      id: 'implementacion',
      keywords: ['cuanto tarda', 'implementacion', 'tiempo', 'demora', 'arrancar', 'instalar', 'instalacion', 'montar', 'garantia', 'piloto', '30 dias'],
      title: 'Tiempos de implementación y garantía de 30 días',
      body:
        '• **Pausas Activas SST:** 1 a 2 días hábiles (logo, personal y código QR en planta).\n' +
        '• **Control de Jornada:** 2 a 3 días hábiles (obras/sedes, horarios y personal).\n' +
        '• **Portal SSTA:** 1 a 2 semanas (carga masiva desde Excel, tu marca, formatos y 6 horas de capacitación).\n' +
        '• **Garantía de piloto de 30 días:** Si en el primer mes no se adapta a tu operación en campo, devolvemos el valor de la instalación.',
      actions: [
        { label: 'Generar propuesta →', planIds: ['ssta-obra-50'] }
      ]
    },
    {
      id: 'auditoria',
      keywords: ['0312', '1072', 'auditoria', 'ministerio', 'arl', 'norma', 'normativa', 'evidencia', 'cliente', 'paquete', 'zip', 'enlace de auditor'],
      title: 'Evidencias listas para auditoría (Res. 0312 y clientes)',
      body:
        'Construida por un **Especialista en SST con licencia vigente** sobre el **Decreto 1072 de 2015** y la **Resolución 0312 de 2019**.\n' +
        '• Genera carpeta de evidencias por estándar mínimo, paquete del mes por cliente/obra en PDF y Excel, y **enlace de auditor con fecha de vencimiento**.\n' +
        '• Nota honesta: te deja toda la evidencia organizada, pero el resultado de una inspección depende siempre de que la empresa ejecute su plan de trabajo.',
      actions: [
        { label: 'Cotizar Portal SSTA →', planIds: ['ssta-obra-50'] },
        { label: 'Ver brochure ↗', href: 'brochures/brochure-portal-ssta.html', external: true }
      ]
    },
    {
      id: 'datos',
      keywords: ['datos', 'cancelo', 'cancelar', '1581', 'privacidad', 'google', 'dueno', 'exportar', 'excel', 'seguridad', 'terminos', 'legal', 'habeas data', 'donde quedan'],
      title: 'Tus datos siempre son tuyos y sin cláusula de permanencia (Ley 1581)',
      body:
        '• **Sin cláusulas de permanencia:** Los planes mensuales operan mes a mes sin amarres.\n' +
        '• **Propiedad total:** La información vive en la **cuenta Google de tu propia empresa**, con acceso por roles (la información de salud solo la ven SST y el administrador).\n' +
        '• Si algún día finalizas el servicio, **conservas el 100% de tus registros** y puedes exportarlos a Excel en cualquier momento.',
      actions: [
        { label: 'Ver Política Ley 1581 y Términos ↗', href: 'legal.html', external: true },
        { label: 'Ver soluciones', href: '#soluciones' }
      ]
    },
    {
      id: 'portal-ssta',
      keywords: ['portal ssta', 'ssta', 'permiso', 'permisos', 'alturas', 'ats', 'preoperacional', 'epp', 'medevac', 'pesv', 'iso 9001', 'ambiental', 'hseq', 'pve', 'ausentismo', 'reintegro', 'indicadores', 'plan anual', 'matriz', 'personal habilitado'],
      title: 'Portal SSTA — Campo, Planeación, Salud e Indicadores',
      body:
        '• **En campo (planes + Obra):** 5 permisos de alto riesgo firmados en pantalla, ATS alimentado por la matriz GTC 45, preoperacionales con QR, EPP y MEDEVAC.\n' +
        '• **Planear el sistema:** Plan anual, presupuesto, matriz GTC 45, matriz legal y normograma.\n' +
        '• **Personas y salud:** Personal habilitado (cursos, aptitud y seguridad social por vencer), ficha del trabajador, restricciones, PVE, ausentismo y reintegro.\n' +
        '• **Indicadores y gerencia:** Frecuencia, severidad, informes PDF, contratistas, PESV, Ambiental e ISO 9001.',
      actions: [
        { label: 'Cotizar Portal SSTA →', planIds: ['ssta-obra-50'] },
        { label: 'Probar Demo en vivo ↗', href: 'https://carcrios.github.io/DEMOSSTA/', external: true }
      ]
    },
    {
      id: 'jornada',
      keywords: ['jornada', 'nomina', 'nomina electronica', 'preliquidacion', 'recargo', 'recargos', 'hora extra', 'horas extra', 'prima', 'cesantias', 'desprendible', 'gps', 'biometrico', 'asistencia'],
      title: 'Control de Jornada — Asistencia GPS y preliquidación laboral',
      body:
        'Reemplaza relojes biométricos y planillas a mano por el celular del trabajador:\n' +
        '• Marcación con GPS, hora del servidor y foto (funciona sin señal).\n' +
        '• **Preliquidación automática:** Calcula recargo nocturno, dominical, festivo, horas extra, pagos del periodo, desprendibles en app, prima e intereses según la ley colombiana.\n' +
        '• **Alcance contable claro:** Entrega el reporte en Excel listo para tu contador o software contable; **no es proveedor de Nómina Electrónica DIAN**.\n' +
        '• **3 planes claros:** Básico **$190.000/mes** (≤25 trab.) · Profesional **$420.000/mes** (≤60 trab.) · Empresarial **$850.000/mes** (≤150 trab.).',
      actions: [
        { label: 'Cotizar Control de Jornada →', planIds: ['jornada-pro'] },
        { label: 'Probar Demo Jornada ↗', href: 'https://carcrios.github.io/DEMOJORNADA/', external: true }
      ]
    },
    {
      id: 'diferencia-planes',
      keywords: ['diferencia', 'esencial', 'integral', '3 planes', 'tres planes', 'cual plan', 'comparar'],
      title: 'Diferencia entre los 3 planes de Portal SSTA',
      body:
        '• **1. SG-SST Esencial ($480.000/mes ref. 11–50 trab.):** Para 1 sede fija (planta, comercio u oficina). Cubre todo el ciclo Res. 0312, matrices, personal habilitado, salud, PVE, ausentismo, comités e indicadores.\n' +
        '• **2. SG-SST + Obra ($680.000/mes ref. 11–50 trab.):** Suma 1 obra activa y toda la operación crítica en campo sin señal: **5 permisos de alto riesgo firmados en pantalla**, ATS alimentado por la matriz GTC 45, preoperacionales QR y MEDEVAC.\n' +
        '• **3. Integral HSEQ ($980.000/mes ref. 11–50 trab.):** Amplía a 2 sedes + 2 obras y agrega **PESV (Seguridad Vial), Gestión Ambiental e ISO 9001**.',
      actions: [
        { label: 'Cotizar SG-SST + Obra →', planIds: ['ssta-obra-50'] },
        { label: 'Probar Demo en vivo ↗', href: 'https://carcrios.github.io/DEMOSSTA/', external: true }
      ]
    },
    {
      id: 'formacion',
      keywords: ['curso', 'cursos', 'top 3', 'top', '49000', '49 000', 'formacion', 'capacitacion', 'loto', 'brigada', 'copasst', 'convivencia', 'andamios', 'amoniaco', 'sga', 'bpm', 'simulador', 'constancia', 'certificado'],
      title: 'Top 3 modalidades en Formación SST (19 cursos con QR)',
      body:
        '• **Top 1 · Curso Operativo Individual (desde $49.000):** LOTO Operarios 1h o Manipulación BPM 2h en **$49.000**; cursos técnicos 2h (SGA, RETIE, Izaje, Brigada, Comités) entre **$69.000 y $89.000**; y especializados 4h (LOTO, Caliente, Vigía) en **$119.000**.\n' +
        '• **Top 2 · Ruta Operario de Planta ($396.000):** 4 certificaciones clave (LOTO 4h + Trabajo en Caliente 4h + RETIE 2h + Herramientas 2h = 12 horas con simuladores y QR).\n' +
        '• **Top 3 · Paquete Empresa 10 cupos ($790.000):** 10 códigos asignables + panel corporativo con carga masiva desde Excel.',
      actions: [
        { label: 'Cotizar Top 1 (desde $49.000) →', planIds: ['form-1h'] },
        { label: 'Cotizar Ruta Operario 4 cursos →', planIds: ['form-operario'] },
        { label: 'Explorar los 19 cursos ↗', href: 'https://carcrios.github.io/Plataformasst/', external: true }
      ]
    },
    {
      id: 'equipos-celulares',
      keywords: ['celular', 'celulares', 'android', 'iphone', 'app store', 'play store', 'descargar', 'memoria', 'tablet'],
      title: 'Funciona en cualquier Android o iPhone sin tiendas de apps',
      body:
        '• No necesitas comprar tablets especiales ni pedirle al trabajador que descargue apps pesadas de tiendas.\n' +
        '• Se abre con un enlace o código QR en cualquier Android o iPhone y se fija en la pantalla de inicio en 5 segundos, consumiendo mínimo espacio y operando sin señal.',
      actions: [
        { label: 'Ver soluciones', href: '#soluciones' }
      ]
    },
    {
      id: 'modular-integracion',
      keywords: ['empezar con una', 'por separado', 'integrar', 'combinar', 'varias', 'suite', 'modulo'],
      title: '100% modular: empieza por una o combina las que necesites',
      body:
        '• Cada aplicación funciona de forma independiente: puedes arrancar hoy solo con **Pausas Activas** ($190.000 o $390.000 pago único) o **Control de Jornada**, y activar **Portal SSTA** después.\n' +
        '• Si necesitas combinar 2 o más soluciones en una misma propuesta formal, agrégala en la tarjeta y suma la otra con **"+ Agregar otra solución"** en el panel lateral.',
      actions: [
        { label: 'Configurar mi propuesta', href: '#soluciones' }
      ]
    },
    {
      id: 'pausas',
      keywords: ['pausa', 'pausas', 'activa', 'activas', 'sve', 'dme', 'molestia', 'musculo', 'pago unico', 'sin mensualidad'],
      title: 'Pausas Activas SST — Por qué es pago único y cómo apoya el SVE DME',
      body:
        '• **Sin mensualidades obligatorias:** Queda montada sobre la cuenta Google de tu empresa y GitHub Pages, sin servidores externos que generen renta mensual.\n' +
        '• **Evidencia real y SVE DME:** 24 ejercicios con voz en español, firma con el dedo al finalizar, acta y planilla mensual automáticas, aviso de adaptación de ejercicios (sin mostrar nombres ni diagnósticos) y alerta al 3er reporte de molestia corporal.\n' +
        '• **Pago único:** Básico **$190.000** (≤30 pers.) · Planta **$390.000** (≤150 pers., 2 turnos) · Multisede desde **$790.000**.',
      actions: [
        { label: 'Cotizar Pausas Activas →', planIds: ['pausas-planta'] },
        { label: 'Probar Demo Pausas ↗', href: 'https://carcrios.github.io/DEMO-PAUSAS-ACTIVAS/', external: true }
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

    const workers = extractWorkers(raw);
    if (workers && workers > 0 && /(cuesta|vale|precio|plan|cotiz|presupuesto|obra|planta|empresa|somos|tengo|para|sirve|elegir)/.test(q)) {
      return quoteByWorkers(workers, q);
    }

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

    if (workers && workers > 0) {
      return quoteByWorkers(workers, q);
    }

    return {
      title: 'Te respondo esto directamente por WhatsApp',
      body:
        `Recibí tu consulta: *"${raw.trim()}"*.\n` +
        'Envíamela en un clic a mi WhatsApp (**+57 323 715 7915**) para darte una respuesta exacta según tu operación, o selecciona una solución arriba para generar tu propuesta.',
      actions: [
        { label: 'Enviar consulta por WhatsApp →', wa: `Hola Carlos, tengo esta consulta sobre tus soluciones SST: ${raw.trim()}` },
        { label: 'Ver las 4 soluciones', href: '#soluciones' }
      ]
    };
  }

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('askForm');
    const input = document.getElementById('askInput');
    const thread = document.getElementById('askThread');
    const chips = document.querySelectorAll('.ask-chip');

    if (!form || !input || !thread) return;

    function renderAnswer(questionText, topicId = null) {
      const res = topicId
        ? KB.find((item) => item.id === topicId) || answerQuestion(questionText)
        : answerQuestion(questionText);
      if (!res) return;

      const actionsHtml = (res.actions || [])
        .map((a) => {
          if (a.planIds) {
            return `<button type="button" class="ask-act primary" data-load-plans="${a.planIds.join(',')}">${a.label}</button>`;
          }
          if (a.wa) {
            const url = `https://wa.me/${WA}?text=${encodeURIComponent(a.wa)}`;
            return `<a href="${url}" target="_blank" rel="noopener" class="ask-act primary">${a.label}</a>`;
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

      thread.querySelectorAll('[data-load-plans]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ids = (btn.getAttribute('data-load-plans') || '').split(',').filter(Boolean);
          if (typeof window.loadPlansIntoCart === 'function') {
            window.loadPlansIntoCart(ids);
          }
        });
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      chips.forEach((c) => c.classList.remove('active'));
      renderAnswer(val);
      input.value = '';
    });

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        const q = chip.getAttribute('data-q') || chip.textContent.trim();
        const topic = chip.getAttribute('data-topic') || null;
        renderAnswer(q, topic);
      });
    });
  });
})();
