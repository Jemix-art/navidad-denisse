(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const raiz = document.documentElement, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const azar = (a, b) => a + Math.random() * (b - a), espera = ms => new Promise(r => setTimeout(r, quieto ? 0 : ms));

/* ---- música ---- */
const cancion = $('#cancion'), mini = $('#mini');
let subida;
function volumen(meta, ms) {
  clearInterval(subida); const de = cancion.volume, t0 = performance.now();
  subida = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); cancion.volume = de + (meta - de) * k; if (k === 1) clearInterval(subida); }, 40);
}
function estado() {
  document.body.classList.toggle('pausa', cancion.paused);
  mini.setAttribute('aria-label', cancion.paused ? 'Seguir con la música' : 'Pausar la música');
}
mini.onclick = () => cancion.paused ? cancion.play().catch(estado) : cancion.pause();
cancion.addEventListener('pause', estado); cancion.addEventListener('play', estado);
let sonaba = false; // si sale un momento y vuelve, la música sigue donde iba
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { sonaba = !cancion.paused; cancion.pause(); }
  else if (sonaba) { sonaba = false; cancion.play().catch(estado); }
});

/* ---- papelitos ---- */
const formas = ['polygon(0 10%,100% 0,85% 100%,12% 90%)', 'polygon(50% 0,100% 100%,0 84%)', 'polygon(50% 0,62% 36%,100% 38%,70% 60%,82% 100%,50% 76%,18% 100%,30% 60%,0 38%,38% 36%)', 'polygon(50% 100%,0 42%,6% 12%,28% 2%,50% 22%,72% 2%,94% 12%,100% 42%)'];
formas.push('polygon(62% 0,8% 56%,42% 53%,26% 100%,92% 38%,55% 41%)', 'polygon(50% 0,58% 42%,100% 50%,58% 58%,50% 100%,42% 58%,0 50%,42% 42%)'); // 4 rayo, 5 destello
const tonos = ['#fff', '#7db3ff', '#2f7bff', '#dcebff', '#0a1f5c'], oro = ['#ffd98a', '#f4b942', '#fff3d1', '#fff', '#7db3ff'];
function papelitos(x, y, n, forma, paleta = tonos, fuerza = 1) {
  if (quieto) return;
  n = Math.min(n, 120 - document.getElementsByClassName('papelito').length);
  for (let i = 0; i < n; i++) {
    const e = document.createElement('i'), t = azar(12, forma === 3 ? 38 : 26), a = azar(-Math.PI, 0), v = azar(90, 330) * fuerza, g = azar(-500, 500);
    e.className = 'papelito'; e.style.cssText = `width:${t}px;height:${t}px;background:${paleta[Math.random() * (forma === 3 ? 4 : 5) | 0]};clip-path:${formas[forma ?? Math.random() * 3 | 0]}`;
    document.body.append(e);
    const dx = Math.cos(a) * v, dy = Math.sin(a) * v, p = (X, Y, r, k = 1) => ({ transform: `translate(${x + X}px,${y + Y}px) rotate(${r}deg) scale(${k})` });
    e.animate([{ ...p(0, 0, 0, .2), easing: 'cubic-bezier(.1,.7,.4,1)' }, { ...p(dx, dy, g * .5), offset: .35, easing: 'cubic-bezier(.5,0,.9,.7)' }, { ...p(dx * 1.4, dy + 520, g, .8) }],
      { duration: azar(1500, 2600), fill: 'both' }).onfinish = () => e.remove();
  }
}
const centro = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

/* ---- adornos ---- */
const poner = (caja, n, f) => { caja.innerHTML = Array.from({ length: n }, (_, i) => f(i)).join(''); };
const chico = innerWidth < 700;
poner($('#cielo'), chico ? 26 : 48, i => `<i class="${i % 5 ? '' : 'cruz'}" style="left:${azar(1, 99).toFixed(1)}%;top:${azar(1, 58).toFixed(1)}%;--s:${(i % 5 ? azar(2, 4.5) : azar(11, 20)).toFixed(1)}px;--t:-${azar(0, 6).toFixed(1)}s"></i>`);
const orilla = [[2, 6], [30, -2], [62, 1], [97, 12], [99, 62], [84, 98], [47, 99], [12, 96], [-1, 55]];
poner($('#brillos'), orilla.length, i => `<i style="left:${orilla[i][0]}%;top:${orilla[i][1]}%;--s:${azar(.035, .075).toFixed(3)};--t:-${(i * .73 % 3.4).toFixed(2)}s"></i>`);
poner($('#estrellas'), 16, i => { const a = i / 16 * Math.PI * 2, k = i % 2 ? 1.02 : .9; return `<i style="left:${(50 + Math.cos(a) * 50 * k).toFixed(1)}%;top:${(50 + Math.sin(a) * 50 * k).toFixed(1)}%;--s:${i % 2 ? 12 : 20}px;--t:-${(i * .37).toFixed(2)}s"></i>`; });
$('#vida').insertAdjacentHTML('beforeend', Array.from({ length: chico ? 20 : 34 }, () => { const x = azar(3, 97); return `<i class="lucecita" style="left:${x.toFixed(1)}%;top:${azar(62, 88).toFixed(1)}%;--d:${(x / 45 + azar(0, .8)).toFixed(2)}s;--t:${azar(2.4, 5).toFixed(1)}s"></i>`; }).join('')
  + Array.from({ length: chico ? 7 : 13 }, () => `<i class="chispa" style="left:${azar(4, 96).toFixed(1)}%;--s:${azar(6, 11).toFixed(1)}s;--t:-${azar(0, 11).toFixed(1)}s"></i>`).join(''));
poner($('#luceros'), chico ? 18 : 34, () => { const x = azar(2, 98); return `<i style="left:${x.toFixed(1)}%;top:${azar(6, 62).toFixed(1)}%;--o:${(x / 100).toFixed(2)};--t:-${azar(0, 4).toFixed(1)}s"></i>`; });
$$('.ecu').forEach(e => poner(e, chico ? Math.min(24, +e.dataset.n) : +e.dataset.n, i => `<i style="--k:${(.45 + .55 * Math.abs(Math.sin(i * 1.7 + 1))).toFixed(2)};--t:${azar(.42, .95).toFixed(2)}s"></i>`));
function guirnaldas() {
  $$('.guirnalda').forEach(g => {
    const w = g.clientWidth; if (!w) return;
    const n = Math.max(2, Math.round(w / (w < 700 ? 185 : 310))), p = w / n, hondo = w < 700 ? 22 : 40, m = Math.round(p / 37); let h = '';
    for (let i = 0; i < n; i++) {
      h += `<g class="tramo" style="--t:-${(i * .8).toFixed(1)}s"><path class="cable" d="M${i * p} -2Q${(i + .5) * p} ${hondo * 2} ${(i + 1) * p} -2"/>`;
      for (let j = 1; j < m; j++) { const u = j / m, x = (i + u) * p, y = 4 * hondo * u * (1 - u) - 2; h += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(u - .5) * -36 | 0})" style="--o:${(x / w).toFixed(2)};--t:-${azar(0, 4).toFixed(1)}s"><circle class="brillo" cy="10" r="12"/><path class="casquillo" d="M-3 0h6v5h-6z"/><path class="bombillo" d="M-4 5h8l1 6-5 8-5-8z"/></g>`; }
      h += '</g>';
    }
    g.innerHTML = `<svg width="${w}" height="${hondo + 30}">${h}</svg>`;
  });
}
guirnaldas();

/* ---- abrir el sobre ---- */
const abrir = $('#abrir');
let abriendo = false;
abrir.onclick = async () => {
  if (abriendo) return; abriendo = true;
  cancion.volume = 0; cancion.play().then(() => volumen(.7, 2500)).catch(estado); mini.hidden = false;
  raiz.classList.add('voltea'); await espera(900);
  raiz.classList.add('levanta'); await espera(980);
  raiz.classList.add('abierto'); abrir.disabled = true;
  const [x, y] = centro($('.sobre')); papelitos(x, y - 40, 22); papelitos(x, y - 60, 30, 5, oro, 1.5); nevada = .8;
  await espera(1500); raiz.classList.remove('cerrado');
};
if (history.scrollRestoration) history.scrollRestoration = 'manual';
scrollTo(0, 0);
$$('.z').forEach(z => z.addEventListener('pointerdown', () => { z.classList.remove('toque'); void z.offsetWidth; z.classList.add('toque'); setTimeout(() => z.classList.remove('toque'), 720); papelitos(...centro(z), 7); }));

/* ---- papel rasgado y títulos ---- */
for (const s of $$('.papel,.tarima')) {
  const linea = (b, d) => { let p = '', x = 0; while (x < 1000) { p += `L${x.toFixed(0)} ${(b + azar(-d, d)).toFixed(1)}`; x += azar(5, 16); } return `M0 42${p}L1000 ${b}V42Z`; };
  s.insertAdjacentHTML('afterbegin', `<svg class="rasgado" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path class="f" d="${linea(13, 6)}"/><path class="t" d="${linea(27, 5)}"/></svg>`);
}
for (const h of $$('h2')) h.innerHTML = h.textContent.split(' ').map((p, i) => `<span style="--i:${i}">${p}</span>`).join(' ');

/* ---- entradas ---- */
const mira = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ya'); mira.unobserve(e.target); } }), { threshold: .22, rootMargin: '0px 0px -6% 0px' });
$$('.r,h2,.panorama').forEach(e => mira.observe(e));
const cerca = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('lejos', !e.isIntersecting)), { rootMargin: '80px' });
$$('.escena,.papel').forEach(e => cerca.observe(e));
// El botón de música se atenúa (solo en móvil) si hay texto en la franja inferior de la pantalla.
const debajo = new Set(), franja = new IntersectionObserver(es => {
  es.forEach(e => debajo[e.isIntersecting ? 'add' : 'delete'](e.target)); mini.classList.toggle('encima', debajo.size > 0);
}, { rootMargin: '-90% 0px 0px 0px' });
$$('.texto,.letra,.cartita').forEach(e => franja.observe(e));

/* ---- copos de papel ---- */
// Se dibuja un gajo de 30° con cortes al azar y se repite 12 veces, como un papel doblado.
const R = 270;
function gajo() {
  const c = document.createElement('canvas'); c.width = c.height = R * 2; const g = c.getContext('2d'); g.translate(R, R);
  const pt = (r, a) => [Math.cos(a) * r, Math.sin(a) * r], A = Math.PI / 6;
  g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, 0); g.lineTo(...pt(R * azar(.72, .98), 0)); g.lineTo(...pt(R * azar(.6, .8), A * azar(.3, .6))); g.lineTo(...pt(R * azar(.82, .97), A + .006)); g.fill();
  g.globalCompositeOperation = 'destination-out';
  const corte = p => { g.beginPath(); p.forEach(q => g.lineTo(...q)); g.fill(); };
  for (const lado of [0, 1]) { let r = azar(.13, .24) * R; while (r < R * .8) { const w = azar(.09, .19) * R, h = azar(.45, .8) * A, m = r + w * azar(.2, 1.3), l = lado ? A + .02 : -.02, d = lado ? -1 : 1; corte([pt(r, l), pt(m, l + d * h), pt(m + w * .25, l + d * h * .8), pt(r + w, l)]); r += w + azar(.09, .17) * R; } }
  if (Math.random() < .6) corte([pt(0, 0), pt(R * .1, -.1), pt(R * .06, A / 2), pt(R * .1, A + .1)]);
  return c;
}
function tender(g, w, k, cx, cy, esc, sombra) {
  for (let i = 0; i < 12; i++) {
    const a = Math.min(1, Math.max(0, k * 1.35 - i * .03)); if (i && !a) continue;
    g.save(); g.translate(cx, cy); g.scale(esc, esc); g.rotate(-Math.PI / 2);
    const par = i % 2; g.rotate((par ? i + 1 : i) * Math.PI / 6 * a); if (par) g.scale(1, -1);
    g.drawImage(w, -R, -R); if (sombra && par) { g.globalCompositeOperation = 'source-atop'; g.restore(); continue; } g.restore();
  }
}
const teñir = (c, col) => { const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const g = o.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, o.width, o.height); return o; };
const chicos = [];
function guardar(w) { const c = document.createElement('canvas'); c.width = c.height = 120; const g = c.getContext('2d'); g.shadowColor = '#0a1f5c55'; g.shadowBlur = 5; tender(g, w, 1, 60, 60, 56 / R); chicos.push(c); if (chicos.length > 9) chicos.shift(); }
for (let i = 0; i < 5; i++) guardar(gajo());
const hoja = $('#hoja'), ch = hoja.getContext('2d'), dichoCopo = $('#dicho-copo'), frasesCopo = ['Ese te quedó bonito.', 'Uy, se fue la tijera.', 'Mira, ya está cayendo.', 'Ese salió medio raro. Me gusta.', 'Ya casi hay para un muñeco.'];
let cortes = 0, ultimo = 0;
function recortar() {
  const w = gajo(), a = teñir(w, '#2f7bff'), b = teñir(w, '#0a1f5c'), mio = ++ultimo, t0 = performance.now();
  const cuadro = t => {
    if (mio !== ultimo) return;
    let k = quieto ? 1 : Math.min(1, (t - t0) / 1500); const e = 1 - Math.pow(1 - Math.max(0, (k - .22) / .78), 3), temb = k < .22 ? Math.sin(t / 18) * .05 : 0;
    ch.clearRect(0, 0, 560, 560); ch.save(); ch.translate(280, 280); ch.rotate(temb + (1 - e) * -.5); ch.scale(.8 + e * .2, .8 + e * .2); ch.translate(-280, -280);
    tender(ch, a, e, 280, 280, 1); ch.globalAlpha = .16; ch.globalCompositeOperation = 'source-atop';
    // Dobleces: un gajo sí y otro no, más oscuro.
    for (let i = 1; i < 12; i += 2) { ch.save(); ch.translate(280, 280); ch.rotate(-Math.PI / 2 + (i + 1) * Math.PI / 6 * e); ch.scale(1, -1); ch.drawImage(b, -R, -R); ch.restore(); }
    ch.restore();
    if (k < 1) requestAnimationFrame(cuadro);
  };
  requestAnimationFrame(cuadro); return w;
}
$('#recortar').onclick = () => {
  const w = recortar(), [x, y] = centro(hoja); papelitos(x, y, 14, 1); dichoCopo.textContent = frasesCopo[cortes++ % frasesCopo.length];
  setTimeout(() => { chicos.splice(0, chicos.length > 6 ? 1 : 0); guardar(w); nevada = Math.min(1.7, nevada + .15); }, 900);
};
recortar();

/* ---- nieve ---- */
const nieve = $('#nieve'), cn = nieve.getContext('2d');
// El lienzo va entre el papel de fondo y el contenido: la nieve pasa por detrás de textos y fotos.
let W, H, nevada = .6, copos = [], desl = scrollY;
const mota = document.createElement('canvas'); mota.width = mota.height = 32;
{ const g = mota.getContext('2d'), d = g.createRadialGradient(16, 16, 2, 16, 16, 16); d.addColorStop(0, '#fff'); d.addColorStop(.45, '#ffffffd9'); d.addColorStop(.7, '#a9cdff66'); d.addColorStop(1, '#a9cdff00'); g.fillStyle = d; g.fillRect(0, 0, 32, 32); }
// Tres capas: polvo lejano, copos medios y copos de papel cerca.
const copo = y => {
  const q = Math.random(), capa = q < .5 ? 0 : q < .78 ? 1 : 2;
  return { x: azar(-20, W + 20), y, z: [.35, .65, 1][capa], t: [azar(3, 6), azar(7, 12), azar(15, 32)][capa], f: azar(0, 6.3), g: azar(-1, 1), v: [azar(14, 26), azar(26, 44), azar(36, 66)][capa], c: capa === 2 ? chicos[Math.random() * chicos.length | 0] : null };
};
function medir() { const d = Math.min(devicePixelRatio || 1, 1.75); W = innerWidth; H = innerHeight; nieve.width = W * d; nieve.height = H * d; cn.setTransform(d, 0, 0, d, 0, 0); }
medir();
function nevar(t, dt) {
  const n = Math.round(Math.min(100, 28 + W / 18) * nevada), viento = Math.sin(t / 7300) * 20 + Math.sin(t / 2900) * 8, ds = Math.max(-80, Math.min(80, scrollY - desl)); desl = scrollY;
  while (copos.length < n) copos.push(copo(copos.length < 40 ? azar(0, H) : azar(-H * .6, -40)));
  cn.clearRect(0, 0, W, H);
  for (const c of copos) {
    c.y += c.v * dt - ds * c.z * .3; c.x += viento * c.z * dt;
    if (c.y > H + 40) Object.assign(c, copo(-40)); else if (c.y < -H * .7) c.y = H + 30;
    if (c.x > W + 50) c.x = -45; else if (c.x < -50) c.x = W + 45;
    const x = c.x + Math.sin(t / 1300 + c.f) * 20 * c.z;
    if (!c.c) { cn.globalAlpha = .35 + c.z * .7; cn.drawImage(mota, x - c.t / 2, c.y - c.t / 2, c.t, c.t); cn.globalAlpha = 1; continue; }
    cn.save(); cn.translate(x, c.y); cn.rotate(t / 1500 * c.g + c.f); cn.scale(1, .55 + .45 * Math.abs(Math.cos(t / 900 + c.f))); cn.drawImage(c.c, -c.t / 2, -c.t / 2, c.t, c.t); cn.restore();
  }
}

/* ---- guitarra ---- */
const viola = $('#viola'), cuerdas = $('.cuerdas'), dichoV = $('#dicho-viola'), acordes = [[82.4, 123.5, 164.8, 247], [98, 146.8, 196, 293.7], [110, 164.8, 220, 329.6], [73.4, 110, 146.8, 220]];
cuerdas.innerHTML = [0, 1, 2, 3, 4, 5].map(i => `<path stroke-width="${2.6 - i * .28}"/>`).join('');
const lineas = [...cuerdas.children]; let vibra = 0, acorde = 0, ac;
const trazar = (t = 0) => lineas.forEach((l, i) => { const y = 117 + i * 6.6, k = vibra * Math.sin(t / 13 + i * 2) * 5; l.setAttribute('d', `M168 ${y}Q410 ${y + k * 2} 668 ${y}`); });
trazar();
function rasguear() {
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    const fs = ac.sampleRate, seg = 1.9, buf = ac.createBuffer(1, fs * seg, fs), o = buf.getChannelData(0);
    acordes[acorde % 4].forEach((f, j) => { // cuerda pulsada (Karplus-Strong)
      const n = Math.round(fs / f), d = Float32Array.from({ length: n }, () => azar(-1, 1)), ini = Math.round(j * fs * .022); let ant = 0;
      for (let i = 0; i < o.length - ini; i++) { const k = i % n, v = d[k]; d[k] = (v + ant) * .4985; ant = v; o[i + ini] += v * .4; }
    });
    for (let i = 0; i < o.length; i++) o[i] = Math.tanh(o[i] * 5) * Math.min(1, (o.length - i) / (fs * .5)) * Math.min(1, i / 60);
    const s = ac.createBufferSource(), lp = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; lp.type = 'lowpass'; lp.frequency.value = 3200; g.gain.value = .3;
    s.connect(lp).connect(g).connect(ac.destination); s.start();
  } catch {}
}
const dichosV = ['¡Eso!', 'Otra, otra.', 'Esa casi me sale.', 'Ya tenemos banda.'], tarima = $('#tarima');
let calma, apagon;
viola.onclick = () => {
  rasguear(); volumen(.08, 60); clearTimeout(calma); calma = setTimeout(() => volumen(.7, 900), 1700);
  dichoV.textContent = dichosV[acorde++ % 4]; vibra = 1; viola.classList.add('suena'); setTimeout(() => viola.classList.remove('suena'), 110);
  const r = viola.getBoundingClientRect(); papelitos(r.left + r.width * .3, r.top + r.height * .4, 9, 4, oro, 1.2); papelitos(r.left + r.width * .6, r.top + r.height * .4, 9, 5, oro, 1.2);
  tarima.classList.add('golpe'); clearTimeout(apagon); apagon = setTimeout(() => tarima.classList.remove('golpe'), 420);
};

/* ---- imperio ---- */
const teatro = $('#teatro'), globo = $('#globo'), ordenes = ['Yo no, yo solo cuido.', 'A mí ni me miren.', 'Pregúntenle a la Denisse.', 'Ya votamos. Manda el perrito.'];
let orden = 0, reposo;
teatro.onclick = () => {
  teatro.classList.remove('orden'); globo.classList.remove('di'); void teatro.offsetWidth; teatro.classList.add('orden'); globo.classList.add('di');
  globo.textContent = ordenes[orden++ % ordenes.length]; clearTimeout(reposo); reposo = setTimeout(() => teatro.classList.remove('orden'), 1550);
  papelitos(...centro($('.marco')), 16, 5, oro, 1.5); if (orden % ordenes.length === 0) papelitos(...centro($('.t4')), 14, 3);
};

/* ---- el perrito cartero ---- */
const cartero = $('#cartero'), pista = $('#pista'), cartita = $('#cartita'), brinca = $('.brinca');
function mostrarCartita(si) {
  cartita.classList.remove('sale'); cartita.hidden = !si;
  [cartero, pista].forEach(b => b.setAttribute('aria-expanded', si));
  pista.querySelector('span').textContent = si ? '¡Es para ti!' : 'Abre su cartita';
  if (!si) return;
  // La nota sale desde el sello del sobre (71 %, 33.5 % de la ilustración).
  const r = cartero.getBoundingClientRect(), [x, y] = centro(cartita), sx = r.left + r.width * .71, sy = r.top + r.height * .335;
  cartita.style.setProperty('--ox', `${(sx - x).toFixed(1)}px`); cartita.style.setProperty('--oy', `${(sy - y).toFixed(1)}px`);
  cartita.scrollIntoView({ block: 'nearest' });
  void cartita.offsetWidth; cartita.classList.add('sale');
  papelitos(...centro(cartero), 12, 2, oro, 1.1); papelitos(sx, sy, 10, 5, oro);
}
const tocarPerrito = () => {
  brinca.classList.remove('salta'); void brinca.offsetWidth; brinca.classList.add('salta');
  mostrarCartita(cartita.hidden);
};
const cerrarCartita = () => { const dentro = cartita.contains(document.activeElement); mostrarCartita(false); if (dentro) cartero.focus({ preventScroll: true }); };
cartero.onclick = pista.onclick = tocarPerrito;
$('#cerrar-cartita').onclick = cerrarCartita;
$('#correo').addEventListener('keydown', e => { if (e.key === 'Escape' && !cartita.hidden) cerrarCartita(); });

/* ---- avión de la portada y profundidad de los adornos ---- */
const escena = $('.escena'), ruta = $('#ruta'), nave = $('#nave'), LARGO = ruta.getTotalLength();
function volar(t) {
  const l = (t / 26000 + .13) % 1 * LARGO, p = ruta.getPointAtLength(l), q = ruta.getPointAtLength(Math.min(LARGO, l + 3));
  const a = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI + 30 + Math.sin(t / 700) * 3;
  nave.setAttribute('transform', `translate(${p.x.toFixed(2)} ${(p.y + Math.sin(t / 520) * 2).toFixed(2)}) rotate(${a.toFixed(1)}) scale(.72) translate(-32 -20)`);
}
const capas = $$('.deco[data-v]').map(e => ({ e, v: +e.dataset.v, s: e.closest('.papel') }));
let corrido = -1;
function profundidad() {
  if (scrollY === corrido) return; corrido = scrollY;
  const vistas = capas.filter(c => !c.s.classList.contains('lejos')).map(c => { const r = c.s.getBoundingClientRect(); return [c, (r.top + r.height / 2 - H / 2) * c.v]; });
  vistas.forEach(([c, y]) => { c.e.style.translate = `0 ${y.toFixed(1)}px`; });
}

/* ---- perilla ---- */
const cuanto = $('#cuanto'), dicho = $('#dicho'), amp = $('.amplificador'), nums = $('.numeros');
const dichos = ['Está en cero.', 'Ni se oye.', 'Bajito, bajito.', 'Ya se escucha algo.', 'Así para conversar.', 'Vas por la mitad.', 'Ahí ya se siente.',
  'Ya tiembla la mesa.', 'Se despertó el perrito.', 'Ya se quejaron los vecinos.', 'Dale uno más.', '¡Para que se oiga hasta allá lo mucho que te queremos!'];
const giro = n => -138 + n * 276 / 11;
for (let n = 0; n <= 11; n++) {
  const s = document.createElement('span'), a = giro(n) * Math.PI / 180, r = `min(33vw,${n === 11 ? 130 : 122}px)`;
  s.textContent = n; s.style.transform = `translate(calc(${Math.sin(a).toFixed(3)}*${r}),calc(${(-Math.cos(a)).toFixed(3)}*${r}))`; nums.append(s);
}
function subir() {
  const n = +cuanto.value; $('.boton-p').style.setProperty('--a', giro(n) + 'deg');
  [...nums.children].forEach((s, i) => s.classList.toggle('si', i <= n));
  dicho.textContent = dichos[n]; cuanto.setAttribute('aria-valuetext', n + ' de 11');
  amp.classList.remove('tope'); $('#once').style.setProperty('--v', (n / 11).toFixed(3));
  const [x, y] = centro($('.perilla'));
  if (n === 11) { void amp.offsetWidth; amp.classList.add('tope'); papelitos(x, y, 40, 3, tonos, 2); setTimeout(() => papelitos(x, y, 30, 5, oro, 2), 380); } else if (n) papelitos(x, y, 2, 3);
}
cuanto.addEventListener('input', subir); nums.children[0].classList.add('si');
const per = $('.perilla'); per.style.cssText = 'touch-action:none;cursor:grab';
const apuntar = e => {
  const r = per.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
  if (Math.hypot(x, y) < 14) return;
  const g = Math.atan2(x, -y) * 180 / Math.PI, n = Math.round(Math.max(0, Math.min(11, (g + 138) / 276 * 11)));
  if (n !== +cuanto.value && Math.abs(n - cuanto.value) < 8) { cuanto.value = n; subir(); }
};
per.addEventListener('pointerdown', e => { per.setPointerCapture(e.pointerId); apuntar(e); });
per.addEventListener('pointermove', e => { if (per.hasPointerCapture(e.pointerId)) apuntar(e); });

/* ---- público ---- */
const manos = $('#manos'), gritos = $('#gritos'), gente = $('#gente'), frases = ['¡Otra, otra!', '¡Una más, prima!', '¡Denisse! ¡Denisse!', '¡Otra!'], ultima = $('#ultima');
let toque = 0, finFiesta;
function publico() {
  const w = manos.clientWidth; if (!w) return; const filas = [['#7db3ff', '#5b97f0', 27], ['#4f90ff', '#3377ea', 13], ['#2f63d8', '#234fb8', 0]]; let h = '', lista = [];
  filas.forEach(([c, d, y], f) => { const m = Math.max(62, Math.min(118, w / 7)) * (.8 + f * .16), n = Math.ceil(w / (m * .86)); for (let i = 0; i <= n; i++) lista.push({ c, d, f, m: m * azar(.9, 1.1), x: (i + (f % 2) * .5 + azar(-.12, .12)) / n * w, y: -y + azar(0, 12) }); });
  const orden = lista.map((_, i) => i).sort(() => Math.random() - .5); lista.forEach((p, i) => p.o = orden[i] / lista.length);
  for (const p of lista) h += `<svg data-o="${p.o}" style="left:${p.x.toFixed(0)}px;--w:${p.m.toFixed(0)}px;--y:${p.y.toFixed(0)}%;--b:${30 + (2 - p.f) * 34}px;--g:${azar(-9, 9).toFixed(1)}deg;--t:${azar(0, .35).toFixed(2)}s;color:${p.c};--dedo:${p.d}"><use href="#mano"/></svg>`;
  manos.innerHTML = h; levantar();
}
const levantar = () => [...manos.children].forEach(m => m.classList.toggle('arriba', +m.dataset.o < toque / 4));
gente.onclick = e => {
  gritos.textContent = toque < 4 ? frases[toque] : frases[2 + (toque % 2)]; toque++; levantar();
  ultima.classList.remove('fiesta'); void ultima.offsetWidth; ultima.classList.add('fiesta'); clearTimeout(finFiesta); finFiesta = setTimeout(() => ultima.classList.remove('fiesta'), 3200);
  if (quieto) return;
  const r = manos.getBoundingClientRect();
  [...manos.children].forEach(m => m.animate([{ translate: '0 0' }, { translate: '0 -9%' }, { translate: '0 0' }], { duration: 650, delay: parseFloat(m.style.left) / r.width * 950, easing: 'ease-in-out' }));
  // Confeti en oleada, de un lado al otro.
  for (let i = 0; i < 6; i++) setTimeout(() => papelitos(r.left + r.width * (i + .5) / 6, r.top + r.height * .45, toque >= 4 ? 10 : 5, i % 2 ? 5 : undefined, oro, .8), i * 160);
};
publico(); let ancho = innerWidth;
addEventListener('resize', () => { medir(); corrido = -1; if (innerWidth !== ancho) { ancho = innerWidth; publico(); guirnaldas(); } });

/* ---- un solo reloj ---- */
volar(0);
if (quieto) nieve.remove();
else { let a = 0; requestAnimationFrame(function paso(t) {
  const dt = Math.min(.05, (t - a) / 1000 || 0); a = t; nevar(t, dt);
  profundidad(); if (!escena.classList.contains('lejos')) volar(t);
  if (vibra) { vibra = vibra < .02 ? 0 : vibra * Math.exp(-dt * 2.6); trazar(t); }
  requestAnimationFrame(paso); }); }
})();
