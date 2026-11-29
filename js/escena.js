/* NEXO · rediseño 2026: movimiento del sitio.
   1) Portada "lluvia de pedidos"  2) Cabecera que cambia de tono y logo que se despliega  3) Comparadores antes/después
   4) Precios que cuentan  5) Foco de luz, inclinación e imán (solo con mouse). Todo respeta "reducir movimiento". */
const $ = id => document.getElementById(id);
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const conMouse = matchMedia('(hover: hover) and (pointer: fine)');
const tramo = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
const suave = t => t * t * (3 - 2 * t);

/* ===== 1) Portada: avisos reales de venta flotando en profundidad. Al bajar vuelan hacia ti y aparece la demo en vivo ===== */
(() => {
  const hero = document.querySelector('.hero'), ll = $('lluvia'); if (!hero || !ll) return;
  const I = { // íconos de trazo, mismo grosor
    chat: '<path d="M4 5h16v11H9l-5 4z"/>', bolsa: '<path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0"/>', cal: '<path d="M4 6h16v14H4zM4 10h16M9 3v5M15 3v5"/>',
    lupa: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>', estrella: '<path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z"/>',
    ojo: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>', graf: '<path d="M4 20V10M10 20V5M16 20v-7M22 20H2"/>',
    ok: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.6 2.6L16 9.6"/>', campana: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>', mesa: '<path d="M3 8h18M5 8v11M19 8v11M8 8l1-4h6l1 4"/>'};
  const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
  // [estilo, ícono, título, dato, x%, y%, profundidad]
  const N = [
    ['msg', 'chat', '¿Tienen cita para mañana?', '23:40', 12, 17, -120],
    ['ok', 'bolsa', 'Nuevo pedido #1051', '$680', 85, 15, -60],
    ['', 'cal', 'Cita confirmada', 'Jueves · 11:00', 89, 52, -260],
    ['goo', 'lupa', 'Estética Alma', 'Abierto ahora · 4.8 ★', 9, 55, -300],
    ['', 'estrella', 'Reseña nueva ★★★★★', '“Me contestaron al momento”', 19, 86, -80],
    ['', 'ojo', '3 personas', 'viendo tu menú ahora', 79, 86, -160],
    ['ok', 'graf', 'Ventas de hoy', '$18,420 ▲', 31, 8, -520],
    ['ok', 'ok', 'Pago recibido', '$1,150', 67, 6, -420],
    ['msg me', 'chat', 'Listo, te lo aparto.', '23:41 ✓✓', 6, 34, -640],
    ['', 'campana', 'Recordatorio enviado', 'Mañana · 9:00', 94, 31, -700],
    ['', 'mesa', 'Mesa 4 → Cocina', '2 tacos al pastor', 41, 94, -600],
    ['ok', 'bolsa', 'Apartado: Playera M', '$340', 60, 92, -480]];
  const nota = ([cl, ic, t, d, x, y, z], k) => `<div class="aviso ${cl}" style="--x:${x}%;--y:${y}%;--f:${(5 + (k % 4) * 1.3).toFixed(1)}s;--o:${(1 - Math.abs(z) / 1100).toFixed(2)};--bl:${(Math.abs(z) / 420).toFixed(1)}px"><div class="aviso-in">${ico(ic)}<div><b>${t}</b><span>${d}</span></div></div></div>`;
  ll.innerHTML = N.map(nota).join('');
  // En celular: dos carriles que corren de lado (mismos avisos), arriba y abajo del título
  const carril = (lista, cls) => `<div class="carril ${cls}" aria-hidden="true"><div>${[...lista, ...lista].map(nota).join('')}</div></div>`;
  $('heroT').insertAdjacentHTML('beforebegin', carril(N.slice(0, 6), 'c1'));
  $('heroT').insertAdjacentHTML('afterend', carril(N.slice(6), 'c2'));

  const notas = [...ll.children].map((el, k) => ({el, x: N[k][4], y: N[k][5], z: N[k][6]}));
  const T = $('heroT'), D = $('heroDemo'), C = $('hxCap'), B = hero.querySelector('.baja');
  const fija = matchMedia('(min-width: 900px) and (min-height: 640px)');
  let mx = 0, my = 0, raf = 0;

  function pinta() {
    raf = 0;
    const modo = !quieto.matches && fija.matches;
    hero.classList.toggle('fija', modo);
    if (!modo) { // sin escena fija: la portada es normal y la demo va debajo
      notas.forEach(n => {n.el.style.transform = ''; n.el.style.opacity = ''});
      [T, D, C, B].forEach(e => {if (e) {e.style.transform = ''; e.style.opacity = ''}});
      return;
    }
    const r = hero.getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
    const p = tramo(-r.top / Math.max(1, r.height - vh), 0, 1);
    const vuelo = suave(tramo(p, 0, .42));
    notas.forEach(n => {
      const z = n.z + vuelo * 1500, abre = 1 + vuelo * 1.4, prof = (1100 + n.z) / 1100;
      const dx = (n.x - 50) / 100 * vw * (abre - 1) + mx * 28 * prof, dy = (n.y - 50) / 100 * vh * (abre - 1) + my * 20 * prof;
      n.el.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,${z.toFixed(0)}px)`;
      n.el.style.opacity = (1 - tramo(z, 380, 820)).toFixed(3);
    });
    const t = tramo(p, .06, .3);
    T.style.opacity = (1 - t).toFixed(3); T.style.transform = `translateY(${(-90 * t).toFixed(1)}px) scale(${(1 - .08 * t).toFixed(3)})`;
    const e = suave(tramo(p, .14, .5));
    D.style.opacity = tramo(p, .1, .26).toFixed(3);
    D.style.transform = `translateY(${((1 - e) * 55).toFixed(2)}vh) perspective(1400px) rotateX(${((1 - e) * 22).toFixed(2)}deg) scale(${(.82 + .18 * e).toFixed(3)})`;
    C.style.opacity = tramo(p, .5, .62).toFixed(3);
    if (B) B.style.opacity = (1 - tramo(p, 0, .08)).toFixed(3);
  }
  const pide = () => {if (!raf) raf = requestAnimationFrame(pinta)};
  addEventListener('scroll', pide, {passive: true}); addEventListener('resize', pide);
  quieto.addEventListener?.('change', pide); fija.addEventListener?.('change', pide);
  if (conMouse.matches) addEventListener('pointermove', ev => {mx = ev.clientX / innerWidth * 2 - 1; my = ev.clientY / innerHeight * 2 - 1; if (scrollY < innerHeight * 3) pide()}, {passive: true});
  pinta();
})();

/* ===== 2) Cabecera: transparente, toma el tono de lo que tiene detrás. El logo se despliega al bajar. Enlace activo ===== */
(() => {
  const cab = document.querySelector('.cab'), R = document.documentElement; if (!cab) return;
  const zonas = [...document.querySelectorAll('[data-tono]')].filter(e => e !== cab);
  const links = [...document.querySelectorAll('.cab-l a')];
  let raf = 0;
  function mira() {
    raf = 0;
    R.classList.toggle('scr', scrollY > 40);
    const y = cab.getBoundingClientRect().bottom - 6;
    const z = zonas.find(s => {const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y});
    cab.dataset.tono = z ? z.dataset.tono : 'oscuro';
    const mid = innerHeight * .45;
    let act = null;
    links.forEach(a => {const s = document.querySelector(a.getAttribute('href')); if (s) {const r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) act = a}});
    links.forEach(a => a.classList.toggle('on', a === act));
  }
  addEventListener('scroll', () => {if (!raf) raf = requestAnimationFrame(mira)}, {passive: true}); addEventListener('resize', mira); mira();
})();

/* ===== 3) Comparadores: se abren solos al bajar y luego se pueden deslizar ===== */
(() => {
  const cs = [...document.querySelectorAll('.cmp-v')]; if (!cs.length) return;
  cs.forEach(c => {
    const r = c.querySelector('.cmp-r');
    const pon = v => {c.style.setProperty('--c', v + '%'); r.value = v};
    r.addEventListener('input', () => {c.dataset.tocado = 1; pon(r.value)});
    c._pon = pon;
  });
  let raf = 0;
  function guia() {
    raf = 0; if (quieto.matches) return;
    cs.forEach(c => {
      if (c.dataset.tocado) return;
      const b = c.getBoundingClientRect(), vh = innerHeight;
      c._pon(Math.round(92 - 42 * suave(tramo(vh - b.top, vh * .1, vh * .6))));
    });
  }
  addEventListener('scroll', () => {if (!raf) raf = requestAnimationFrame(guia)}, {passive: true}); guia();
})();

/* ===== 4) Precios: cuentan hasta su valor la primera vez que se ven ===== */
(() => {
  const ps = [...document.querySelectorAll('.pk-p b[data-n]')]; if (!ps.length || quieto.matches || !('IntersectionObserver' in window)) return;
  const fmt = n => '$' + Math.round(n).toLocaleString('es-MX');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target, fin = +el.dataset.n, t0 = performance.now(), dur = 1100;
    const paso = now => {const t = Math.min(1, (now - t0) / dur); el.textContent = fmt(fin * (1 - Math.pow(2, -10 * t))); if (t < 1) requestAnimationFrame(paso); else el.textContent = fmt(fin)};
    requestAnimationFrame(paso);
  }), {threshold: .6});
  ps.forEach(p => io.observe(p));
})();

/* ===== 5) Foco de luz que sigue al cursor, inclinación suave e imán en botones (solo con mouse) ===== */
(() => {
  if (!conMouse.matches) return;
  const R = document.documentElement, LUZ = '.sv-c,.pk-c,.pr-foto';
  let ev = null, raf = 0, cur = null, mag = null;
  function tick() {
    raf = 0; const e = ev;
    R.style.setProperty('--gx', e.clientX + 'px'); R.style.setProperty('--gy', e.clientY + 'px');
    const c = e.target.closest && e.target.closest(LUZ);
    if (c) {const r = c.getBoundingClientRect(); c.style.setProperty('--px', (e.clientX - r.left) + 'px'); c.style.setProperty('--py', (e.clientY - r.top) + 'px')}
    if (quieto.matches) return;
    const t = e.target.closest && e.target.closest('.pk-c,.pr-foto');
    if (cur && cur !== t) {cur.classList.remove('tl'); cur.style.removeProperty('--rx'); cur.style.removeProperty('--ry')}
    if (t) {
      const r = t.getBoundingClientRect();
      t.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 6).toFixed(2) + 'deg');
      t.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - .5) * 6).toFixed(2) + 'deg');
      t.classList.add('tl');
    }
    cur = t;
    const b = e.target.closest && e.target.closest('.btn');
    if (mag && mag !== b) mag.style.translate = '';
    if (b) {const r = b.getBoundingClientRect(); b.style.translate = (((e.clientX - r.left) / r.width - .5) * 10).toFixed(1) + 'px ' + (((e.clientY - r.top) / r.height - .5) * 8).toFixed(1) + 'px'}
    mag = b;
  }
  addEventListener('pointermove', e => {ev = e; if (!raf) raf = requestAnimationFrame(tick)}, {passive: true});
})();
