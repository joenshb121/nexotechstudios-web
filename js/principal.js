/* NEXO TECH STUDIOS · rediseño 2026: datos oficiales (iguales al sitio publicado) y su presentación */
(() => {
    const $ = id => document.getElementById(id), R = document.documentElement, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SV = {web: 'Página web ($4,500)', wab: 'Web + WhatsApp ($7,900)', sis: 'Web + Sistema ($12,000)', aut: 'Atención 24/7 por WhatsApp ($18,500)', ia: 'Asistente con IA', app: 'Sistema o app a la medida', db: 'Reportes de mi negocio', logo: 'Logo o identidad de marca', otro: 'No sé, quiero que me orienten'};
    const IC = {web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M10 13l-2 2 2 2M14 13l2 2-2 2"/>', sw: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>', db: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>', ia: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>'};

    /* Servicios: las cuatro con la misma estructura */
    const SVC = [['web', 'Páginas web', 'Aparece en Google y recibe más mensajes.'],
    ['sw', 'Sistemas y apps', 'Ordena tu negocio sin libretas ni Excel.'],
    ['db', 'Reportes y datos', 'Conoce cuánto vendes y qué se te acaba.'],
    ['ia', 'WhatsApp automático e IA', 'Deja de perder clientes por no contestar.']];
    /* Paquetes: escalera de 4 (cada uno incluye el anterior) + a la medida.
       [nombre, para qué, precio, incluye, ideal para, no incluye, cambios, servicio del cotizador, etiqueta] */
    const PK = [
      ['Página web', 'Aparece en Google y recibe más mensajes.', '4,500', ['Diseño con tu logo y tus colores', 'Se ve bien en celular y computadora', 'Botón para que te escriban por WhatsApp', 'Hasta 5 secciones: inicio, servicios, precios, ubicación y contacto', 'Lista para aparecer en Google'], 'Despachos, consultorios y profesionistas', 'Fotos y textos (nos los pasas tú)', '2 rondas de cambios incluidas', SV.web],
      ['Web + WhatsApp', 'Tu WhatsApp contesta aunque estés ocupado.', '7,900', ['Todo lo de Página web', 'WhatsApp Business con tu catálogo y precios', 'Mensaje de bienvenida y de "fuera de horario" automáticos', 'Respuestas rápidas a las preguntas de siempre', 'Liga para que tus clientes agenden'], 'Salones, barberías, tiendas y restaurantes', 'Conversaciones automáticas completas (eso es Atención 24/7)', '2 rondas de cambios incluidas', SV.wab, 'Ideal para empezar'],
      ['Web + Sistema', 'Tus clientes, citas y productos en un solo lugar.', '12,000', ['Todo lo de Web + WhatsApp', 'Hasta 10 secciones', 'Catálogo, agenda o lista de clientes (hasta 3)', 'Panel para cambiar precios y textos sin pedirnos nada', 'Respaldos de tu información'], 'Consultorios, gimnasios y tiendas con catálogo', 'Que el WhatsApp conteste y agende solo', '2 rondas de cambios · o en 3 mensualidades sin intereses', SV.sis],
      ['Atención 24/7', 'Deja de perder clientes por no contestar.', '18,500', ['Todo lo de Web + Sistema', 'WhatsApp oficial que contesta a cualquier hora', 'Confirma citas y toma pedidos', 'Recordatorios automáticos a tus clientes', 'Hasta 3 conversaciones automáticas (ej. citas, pedidos y dudas)'], 'Consultorios, restaurantes y negocios con citas', 'Lo que Meta cobra por algunos mensajes (ver abajo)', '3 rondas de cambios · o en 3 mensualidades sin intereses', SV.aut]
    ];
    const MED = [
      ['Asistente con IA', 'Resuelve las dudas de tus clientes a cualquier hora.', '26,500', ['Todo lo de Web + Sistema', 'Asistente que contesta con tu catálogo y precios', 'Se puede sumar a tu WhatsApp'], 'Tiendas con muchos productos e inmobiliarias', 'El pago por uso de la IA (ver abajo)', '3 rondas de cambios · o en 3 mensualidades sin intereses', SV.ia],
      ['Sistema o app a la medida', 'Ordena tu negocio sin libretas ni Excel.', '35,000', ['Usuarios con distintos permisos', 'Panel de control', 'Alcance y entregas por escrito'], 'Escuelas, empresas medianas y negocios con sucursales', 'Funciones fuera de lo acordado', 'Cambios definidos en la propuesta · o en 3 mensualidades sin intereses', SV.app],
      ['Reportes de tu negocio', 'Conoce cuánto vendes y qué se te acaba.', '4,500', ['Ordenamos tus Excel o sistemas actuales', 'Tablero con ventas, clientes o inventario', 'Respaldos'], 'Negocios que ya venden y quieren ver sus números', 'Página web o sistema (se cotizan aparte)', 'Alcance definido en la propuesta', SV.db]
    ];

    /* Servicios: mosaico. La especialidad principal (WhatsApp automático) va en grande, con su chat en movimiento */
    const MINI = {
      ia: `<div class="sv-chat" aria-hidden="true"><p class="mi">¿Cuánto cuesta el corte?</p><p class="mo">$180. Hoy tengo 5:30 o 6:15. ¿Cuál te aparto?</p><p class="mi">5:30 porfa</p><p class="mo">Listo, quedó a las 5:30. Te mando recordatorio.</p></div>`,
      web: `<div class="sv-g" aria-hidden="true"><span>estética cerca de mí</span><b>Estética Alma</b><i>Abierto ahora · Escríbenos por WhatsApp</i></div>`,
      sw: `<ul class="sv-l" aria-hidden="true"><li>Mesa 4 · 2 tacos <em>En cocina</em></li><li>Mesa 7 · 1 pozole <em>Listo</em></li></ul>`,
      db: `<div class="sv-b" aria-hidden="true">${[34, 52, 41, 66, 58, 80, 72, 94].map(h => `<i style="--h:${h}%"></i>`).join('')}</div>`};
    const ORDEN = ['ia', 'web', 'sw', 'db'];
    $('sv').innerHTML = ORDEN.map(k => SVC.find(s => s[0] === k)).map(s => `<article class="sv-c sv-${s[0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[s[0]]}</svg><h3>${s[1]}</h3><p>${s[2]}</p>${MINI[s[0]]}<a href="#paquetes">Ver paquetes →</a></article>`).join('');

    /* Paquetes: escalera de 4 (cada uno incluye el anterior) + a la medida. Datos en PK y MED (no cambiar sin revisar las propuestas) */
    const card = ([n, d, p, i, id, no, rv, s, t], k, nivel) => `<article class="pk-c${t ? ' rec' : ''}">
      <div class="pk-h">${nivel ? `<span class="pk-n" role="img" aria-label="Nivel ${k + 1} de 4">${[0, 1, 2, 3].map(j => `<i${j <= k ? ' class="si"' : ''}></i>`).join('')}</span>` : ''}${t ? `<span class="pk-tag">${t}</span>` : ''}</div>
      <h3>${n}</h3><p class="pk-d">${d}</p>
      <p class="pk-p"><b data-n="${p.replace(/,/g, '')}">$${p}</b><small>desde · pago único · MXN</small></p>
      <ul>${i.map(x => `<li>${x}</li>`).join('')}</ul>
      <dl><dt>Ideal para</dt><dd>${id}</dd><dt>No incluye</dt><dd>${no}</dd></dl>
      <p class="pk-rv">${rv}</p>
      <a class="btn ${t ? 'b1' : 'b3'}" href="#cotizador" data-svc="${s}">Cotizar ${n}</a></article>`;
    $('pkg').innerHTML = PK.map((x, k) => card(x, k, true)).join('');
    $('pkm').innerHTML = MED.map((x, k) => card(x, k, false)).join('');

    /* Estilos de portada: 5 tipos según el giro (marcas de ejemplo) */
    const ES = [
      ['promocional', 'Promocional', 'Restaurantes, fondas y mariscos', 'taqueriaelcomal.com',
        `<div class="v-promo"><div class="v-txt"><small>Taquería El Comal</small><h4>Tacos al pastor<br><em>3 x $60</em></h4><p>Todos los martes. Pide para llevar o a domicilio.</p><span class="v-b">Ver menú</span></div><img src="img/estilo-promocional.jpg" alt="Plato de tacos al pastor"></div>`],
      ['impacto', 'Impacto', 'Gyms, deportes y ropa de gym', 'fuerzanorte.mx',
        `<div class="v-imp"><img src="img/estilo-impacto.jpg" alt="Hombre entrenando con pesa rusa"><div class="v-txt"><small>Fuerza Norte Gym</small><h4>Modo<br>fit.</h4><p>Primera semana gratis. Sin plazos forzosos.</p><span class="v-b">Únete hoy</span></div></div>`],
      ['minimalista', 'Minimalista', 'Tiendas de producto y accesorios', 'tiemporeal.mx',
        `<div class="v-min"><div class="v-txt"><small>Tiempo Real</small><h4>Clásico.<br>Para diario.</h4><p>Relojes de piel hechos para durar.</p><span class="v-b">Ver colección</span></div><div class="v-foto"><img src="img/estilo-minimalista.jpg" alt="Reloj de piel café"><div class="v-card"><b>Reloj Clásico 40 mm</b><span>$2,890</span><i>Apartar por WhatsApp</i></div></div></div>`],
      ['comercial', 'Comercial', 'Muebles, catálogos y tiendas grandes', 'casamadera.com.mx',
        `<div class="v-com"><div class="v-top"><img src="img/estilo-comercial.jpg" alt="Sala con sillón gris"><div class="v-txt"><small>Casa Madera</small><h4>Muebles que se quedan.</h4><span class="v-b">Ver catálogo</span></div></div><div class="v-prods"><div><i></i><b>Sillón Lino 3 pl.</b><span>$12,400</span></div><div><i></i><b>Mesa de centro</b><span>$3,150</span></div><div><i></i><b>Lámpara de piso</b><span>$1,890</span></div><p class="v-dots" aria-hidden="true"><b></b><b></b><b></b></p></div></div>`],
      ['inmersivo', 'Inmersivo', 'Inmobiliarias, despachos y arquitectura', 'residencialalba.mx',
        `<div class="v-inm"><img src="img/estilo-inmersivo.jpg" alt="Casa moderna iluminada de noche"><div class="v-txt"><small>Residencial Alba</small><h4>Vivir de noche<br>también es vivir bien.</h4><span class="v-b">Agendar visita</span></div><div class="v-proy"><div><b>Casa 04</b><span>3 rec · 220 m²</span></div><div><b>Casa 07</b><span>4 rec · 280 m²</span></div></div></div>`]];
    const tabs = $('esTabs'), vista = $('esVista');
    tabs.innerHTML = ES.map(([id, n], k) => `<button role="tab" id="t-${id}" aria-controls="esVista" aria-selected="${k === 0}" tabindex="${k === 0 ? 0 : -1}">${n}</button>`).join('');
    function verEstilo(k, foco) {
      const [id, n, para, url, html] = ES[k];
      [...tabs.children].forEach((b, j) => {b.setAttribute('aria-selected', j === k); b.tabIndex = j === k ? 0 : -1});
      vista.innerHTML = html; vista.dataset.estilo = id; vista.setAttribute('aria-labelledby', 't-' + id);
      $('esUrl').textContent = url; $('esPara').innerHTML = `<b>${n}.</b> Ideal para: ${para}.`;
      if (foco) tabs.children[k].focus();
    }
    vista.setAttribute('role', 'tabpanel');
    tabs.addEventListener('click', e => {const b = e.target.closest('button'); if (b) verEstilo([...tabs.children].indexOf(b))});
    tabs.addEventListener('keydown', e => {
      const k = [...tabs.children].findIndex(b => b.getAttribute('aria-selected') === 'true');
      const m = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key];
      if (m) {e.preventDefault(); verEstilo((k + m + ES.length) % ES.length, true)}
    });
    verEstilo(0);

    /* Cotizador: arma el mensaje y lo abre en WhatsApp o en el correo */
    const sel = $('qs'); sel.innerHTML = Object.values(SV).map(v => `<option>${v}</option>`).join('');
    function msg() {return [`Hola, soy ${$('qn').value.trim() || '(mi nombre)'}.`, `Quiero cotizar: ${sel.value}.`, $('qb').value.trim() && `Mi negocio: ${$('qb').value.trim()}.`, $('qd').value.trim() && `Detalles: ${$('qd').value.trim()}`, '¿Me compartes una propuesta?'].filter(Boolean).join('\n')}
    function build() {$('qa').href = 'https://wa.me/525574631184?text=' + encodeURIComponent(msg()); $('qe').href = 'mailto:business@nexotechstudios.com?subject=' + encodeURIComponent('Cotización: ' + sel.value) + '&body=' + encodeURIComponent(msg())}
    document.querySelectorAll('.q input,.q textarea,.q select').forEach(e => e.addEventListener('input', build)); build();
    [$('qa'), $('qe')].forEach(a => a.addEventListener('click', e => {const m = $('qm'); if ($('qn').value.trim().length < 2) {e.preventDefault(); m.textContent = 'Escribe tu nombre para saber con quién hablar.'; m.className = 'mal'; $('qn').focus(); return} build(); m.className = 'bien'; m.textContent = 'Abriendo tu cotización lista para enviar.'}));
    document.addEventListener('click', e => {const a = e.target.closest('[data-svc]'); if (a) {sel.value = a.dataset.svc; build()} });
    document.querySelectorAll('.mm a').forEach(a => a.addEventListener('click', () => a.closest('details').open = false));
})();
