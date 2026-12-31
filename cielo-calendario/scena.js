// Draws what the camera sees on a canvas, and handles dragging, zooming and moving. Always a night sky.
window.creaScena = function (tela, { istante, sistema, glifi, coni, cambia, tocca }) {
  const N = window.Nucleo, K = window.Camera, { RAD, G } = N, davanti = tela.getContext('2d', { alpha: false }), fondale = document.createElement('canvas'), dietro = fondale.getContext('2d', { alpha: false }); let g = davanti;
  const TINTE = { Sole: '#ffd94a', Mercurio: '#f0525b', Venere: '#ffe27a', Terra: '#5b9cf2', Luna: '#f4f1ff', Marte: '#ff7d4d', Giove: '#f3c98b', Saturno: '#e8d6a0', Urano: '#9fe3e6', Nettuno: '#7a9cff', Plutone: '#cbb8a8' };
  const ORG = { R: '#a56be0', F: '#ffd94a', L: '#5b9cf2', U: '#f0525b', x: '#a9a4bd' };
  const DI = { Sole: 'del Sole', Terra: 'della Terra', Luna: 'della Luna' }, DAL = { Sole: 'dal Sole', Terra: 'dalla Terra', Luna: 'dalla Luna' };
  const cam = { modo: 'attorno', da: 'Sole', dist: 4.2, az: 270, alt: 48, off: [0, 0, 0], guarda: 'Sole', lon: 0, lat: 0, campo: 45 };
  const opz = { scie: ['Venere'], periodo: null, stelle: true, orbite: true, fascia: true };
  const stelle = STELLE.map(([ra, dec, m]) => [K.stella(ra, dec), m]), nomi = NOMI_STELLE.map(([ra, dec, n]) => [K.stella(ra, dec), n]);
  const figure = FIGURE.flatMap(([, l]) => l.map(x => x.map(p => K.stella(...p))));
  const polo = K.stella(40.589, 83.537); // Saturn's axis
  const dolce = !matchMedia('(prefers-reduced-motion:reduce)').matches;
  let W = 1, H = 1, posti = [], orbite = {}, scie = { k: '' }, nomiConi = [];

  function traccia(v, F, punti, infinito, base) { // adds a line to the open path, clipped at the plane of the camera
    const e = infinito ? 0.02 : 1e-7, { pos, r, u, f } = v, bx = (base ? base[0] : 0) - (infinito ? 0 : pos[0]), by = (base ? base[1] : 0) - (infinito ? 0 : pos[1]), bz = (base ? base[2] : 0) - (infinito ? 0 : pos[2]), cx = W / 2, cy = H / 2;
    const X = (x, z) => Math.max(-9e4, Math.min(9e4, cx + F * x / z)), Y = (y, z) => Math.max(-9e4, Math.min(9e4, cy - F * y / z));
    let px = 0, py = 0, pz = -1, primo = true;
    for (const p of punti) {
      const a = p[0] + bx, b = p[1] + by, c = p[2] + bz, x = a * r[0] + b * r[1] + c * r[2], y = a * u[0] + b * u[1] + c * u[2], z = a * f[0] + b * f[1] + c * f[2];
      if (primo) { if (z > e) g.moveTo(X(x, z), Y(y, z)); }
      else if (z > e) { if (pz <= e) { const k = (e - pz) / (z - pz); g.moveTo(X(px + (x - px) * k, e), Y(py + (y - py) * k, e)); } g.lineTo(X(x, z), Y(y, z)); }
      else if (pz > e) { const k = (e - pz) / (z - pz); g.lineTo(X(px + (x - px) * k, e), Y(py + (y - py) * k, e)); }
      px = x; py = y; pz = z; primo = false;
    }
  }
  function linea(v, F, punti, infinito, colore, spesso, base) { g.beginPath(); g.strokeStyle = colore; g.lineWidth = spesso; g.lineJoin = 'round'; traccia(v, F, punti, infinito, base); g.stroke(); }
  function faccia(v, F, punti, infinito, colore, forza) { // filled polygon, clipped at the plane of the camera
    const e = infinito ? 0.02 : 1e-7, q = punti.map(p => K.occhio(v, p, infinito)), out = [];
    q.forEach((b, i) => { const a = q[(i + q.length - 1) % q.length]; if (a[2] > e !== b[2] > e) { const k = (e - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, e]); } if (b[2] > e) out.push(b); });
    if (out.length < 3) return;
    const lim = z => Math.max(-9e4, Math.min(9e4, z));
    g.globalAlpha = forza; g.fillStyle = colore; g.beginPath(); for (const p of out) { const [x, y] = K.schermo(p, F, W, H); g.lineTo(lim(x), lim(y)); } g.fill(); g.globalAlpha = 1;
  }
  function disegnaConi(v, F, t) {
    const terra = K.elio('Terra', t), d = K.lungo(K.meno(v.pos, terra)), dentro = d < 1e-6, pr = N.precessione(t), LAT = 6;
    for (const c of coni()) {
      const col = ORG[c.o], k = c.a ?? 1, forza = (c.forte ? 0.2 : 0.09) * k; let bordo, L; g.globalAlpha = k;
      if (c.corpo) { // round cone, 2 degrees wide on each side, ending on the body
        const verso = K.meno(K.elio(c.corpo, t), terra), a = K.angoli(verso); L = K.lungo(verso);
        const f = K.verso(a.lon, a.lat), r = [Math.sin(a.lon * RAD), -Math.cos(a.lon * RAD), 0], u = K.croce(r, f), k = Math.tan(2 * RAD);
        bordo = Array.from({ length: 24 }, (_, i) => K.piu(K.piu(f, r, k * Math.cos(i * 15 * RAD)), u, k * Math.sin(i * 15 * RAD)));
      } else {
        const n = Math.max(2, Math.ceil(c.ampiezza / 3)), lato = s => Array.from({ length: n + 1 }, (_, i) => K.verso(c.inizio - pr + c.ampiezza * i / n, s * LAT));
        bordo = [...lato(-1), ...lato(1).reverse()]; L = Math.max(0.0032, d * 0.32);
      }
      const filo = (p, inf, w) => { g.globalAlpha = k; linea(v, F, p, inf, col, w); g.globalAlpha = 1; };
      if (dentro) { faccia(v, F, bordo, true, col, forza * 1.6); if (c.forte) filo([...bordo, bordo[0]], true, 1.5); continue; }
      const fine = bordo.map(b => K.piu(terra, b, L));
      fine.forEach((p, i) => faccia(v, F, [terra, p, fine[(i + 1) % fine.length]], false, col, forza));
      faccia(v, F, fine, false, col, forza * 1.5);
      filo([...fine, fine[0]], false, c.forte ? 1.8 : 0.8);
      if (!c.corpo) { const m = K.occhio(v, K.piu(terra, K.verso(c.inizio - pr + c.ampiezza / 2, 0), L * 1.22)); const [x, y] = m[2] > 0 ? K.schermo(m, F, W, H) : [-1, 0]; if (x > 20 && x < W - 20) nomiConi.push([c.nome, x, y, col, c.forte, k]); }
      if (!c.corpo) for (const i of [0, bordo.length / 2 - 1, bordo.length / 2, bordo.length - 1]) filo([terra, fine[i]], false, c.forte ? 1.5 : 0.6);
    }
  }
  function scritta(t, x, y, colore, px, peso = 500) {
    g.font = `${peso} ${px}px "Alegreya Sans","Gill Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 3; g.strokeStyle = '#100d28'; g.strokeText(t, x, y); g.fillStyle = colore; g.fillText(t, x, y);
  }
  function sfera(v, c, x, y, r, p) {
    const giu = [0, 0, 0], L = K.meno(giu, p), l = K.lungo(L) || 1, a = K.meno(v.pos, p), d = K.lungo(a);
    if (c === 'Sole') {
      const z = g.createRadialGradient(x, y, r * 0.6, x, y, r * 2.6); z.addColorStop(0, 'rgba(255,217,74,.55)'); z.addColorStop(1, 'rgba(255,217,74,0)');
      g.fillStyle = z; g.beginPath(); g.arc(x, y, r * 2.6, 0, 7); g.fill(); g.fillStyle = '#ffe9a0'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); return;
    }
    const anelli = c === 'Saturno' && r > 4, ap = K.punto(polo, a) / d, giro = Math.atan2(-K.punto(polo, v.u), K.punto(polo, v.r)) + Math.PI / 2;
    const mezzo = davanti => { if (!anelli) return; g.strokeStyle = '#cdbb8a'; g.lineWidth = r * 0.8 * Math.max(0.12, Math.abs(ap)); g.beginPath(); g.ellipse(x, y, r * 1.8, r * 1.8 * Math.abs(ap), giro, davanti === ap > 0 ? 0 : Math.PI, davanti === ap > 0 ? Math.PI : 2 * Math.PI); g.stroke(); };
    mezzo(false);
    g.fillStyle = r > 3 ? '#262145' : TINTE[c]; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    if (r > 3) { // lit side towards the Sun
      const k = K.punto(L, a) / l / d, s = Math.atan2(-K.punto(L, v.u), K.punto(L, v.r));
      g.save(); g.translate(x, y); g.rotate(s); g.fillStyle = TINTE[c]; g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); g.ellipse(0, 0, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, k < 0); g.fill(); g.restore();
    }
    mezzo(true);
  }
  // On a slow computer the picture gets less sharp while it moves, and sharp again when it stops.
  let nitido = 2, prima = 0, media = 16, K0 = 1;
  function passoLento() {
    const ora = performance.now(), d = ora - prima; prima = ora; if (d > 250) { media = 16; return; }
    media += (Math.min(d, 100) - media) * 0.08; const k = Math.min(nitido, window.devicePixelRatio || 1);
    if (media > 23 && k > 1) { nitido = Math.max(1, k - 0.5); media = 16; }
  }
  function misura() {
    const b = tela.getBoundingClientRect(), k = Math.min(nitido, window.devicePixelRatio || 1);
    W = Math.max(50, b.width); H = Math.max(50, b.height);
    if (tela.width !== Math.round(W * k) || tela.height !== Math.round(H * k)) { tela.width = Math.round(W * k); tela.height = Math.round(H * k); }
    K0 = k; g.setTransform(k, 0, 0, k, 0, 0);
  }
  // ---------- gentle movement: zoom that follows, drag that glides, flight between points of view ----------
  const lento = { k: '', dist: 1, campo: 45, ora: 0 }; let partenza = null, spinta = null, muove = false;
  function vistaOra(t) {
    const ora = performance.now(), dt = Math.min(50, ora - lento.ora), k = cam.modo + cam.da; lento.ora = ora; muove = false;
    if (spinta) { const e = Math.exp(-dt / 260); gira(spinta[0] * dt, spinta[1] * dt, true); spinta = spinta.map(x => x * e); if (Math.hypot(...spinta) < 0.015) spinta = null; else muove = true; }
    if (lento.k !== k || !dolce) Object.assign(lento, { k, dist: cam.dist, campo: cam.campo });
    else for (const n of ['dist', 'campo']) { const x = cam[n] / lento[n]; if (Math.abs(Math.log(x)) < 0.001) lento[n] = cam[n]; else { lento[n] *= x ** (1 - Math.exp(-dt / 80)); muove = true; } }
    const v = K.vista({ ...cam, dist: lento.dist, campo: lento.campo }, t);
    if (!partenza) return v;
    const q = (ora - partenza.ora) / 1400; if (q >= 1) { partenza = null; return v; }
    muove = true; return K.volo({ ...partenza, pos: K.piu(K.elio(partenza.da, t), partenza.off) }, v, K.elio(cam.da, t), q * q * q * (q * (6 * q - 15) + 10));
  }
  function viaggia(f) { // f changes the camera; the eye gets there in a second and a half
    const t = istante(), da = cam.da, v = vistaOra(t); spinta = null; f(); lento.k = '';
    partenza = dolce && !tela.hidden && W > 50 ? { da, off: K.meno(v.pos, K.elio(da, t)), lon: v.lon, lat: v.lat, campo: v.campo, ora: performance.now() } : null; cambia();
  }
  let fondoFatto = '', fondoVisto = '';
  function sfondo(v, F, S, t, piccolo) {
    const dentro = (x, y, m = 30) => x > -m && x < W + m && y > -m && y < H + m;
    const lontano = d => { const q = K.occhio(v, d, true); return q[2] > 0.02 ? K.schermo(q, F, W, H) : null; };
    g.fillStyle = '#100d28'; g.fillRect(0, 0, W, H);
    if (opz.stelle) {
      g.beginPath(); g.strokeStyle = 'rgba(79,192,238,.32)'; g.lineWidth = 1; for (const f of figure) traccia(v, F, f, true); g.stroke();
      g.fillStyle = '#fff';
      for (const [d, m] of stelle) { const p = lontano(d); if (p && dentro(...p, 3)) { g.globalAlpha = Math.max(0.35, 1 - m * 0.13); g.beginPath(); g.arc(p[0], p[1], Math.max(0.6, 2.9 - m * 0.45), 0, 7); g.fill(); } }
      g.globalAlpha = 1;
      if (v.campo < 80) for (const [d, n] of nomi) { const p = lontano(d); if (p && dentro(...p)) scritta(n, p[0], p[1] - 11, '#b9b2d8', 12); }
    }
    if (opz.fascia) {
      const cf = S.confini.map(c => ({ ...c, inizio: c.inizio - (S.quadro === 'data' ? N.precessione(t) : 0) }));
      cf.forEach((c, i) => {
        const w = N.mod(cf[(i + 1) % cf.length].inizio - c.inizio), n = Math.max(2, Math.ceil(w / 3));
        linea(v, F, Array.from({ length: n + 1 }, (_, j) => K.verso(c.inizio + w * j / n, 0)), true, ORG[c.organo], 3);
        linea(v, F, [K.verso(c.inizio, -5), K.verso(c.inizio, 5)], true, '#b9b2d8', 1.2);
        const p = lontano(K.verso(c.inizio + w / 2, -4)); if (p && dentro(...p)) scritta(c.nome, p[0], p[1], ORG[c.organo], piccolo + 1, 700);
      });
    }
  }
  function disegna() {
    passoLento(); misura();
    const t = istante(), v = vistaOra(t), F = K.fuoco(v, Math.min(W, H)), S = sistema(), piccolo = W < 500 ? 12 : 14;
    const dentro = (x, y, m = 30) => x > -m && x < W + m && y > -m && y < H + m;
    // Stars and constellations are at infinity: while the camera does not turn, the picture of the previous frame is still right.
    const fermo = [v.lon.toFixed(4), v.lat.toFixed(4), v.campo.toFixed(4), W, H, K0, S.nome, S.confini.map(c => c.inizio), Math.round(N.precessione(t) * 200), opz.stelle, opz.fascia, document.fonts?.status].join();
    if (fermo === fondoFatto) { g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(fondale, 0, 0); g.setTransform(K0, 0, 0, K0, 0, 0); }
    else if (fermo === fondoVisto) { // second frame in a row with the same view: worth keeping
      if (fondale.width !== tela.width || fondale.height !== tela.height) { fondale.width = tela.width; fondale.height = tela.height; }
      g = dietro; g.setTransform(K0, 0, 0, K0, 0, 0); sfondo(v, F, S, t, piccolo); g = davanti; fondoFatto = fermo; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(fondale, 0, 0); g.setTransform(K0, 0, 0, K0, 0, 0);
    } else sfondo(v, F, S, t, piccolo);
    fondoVisto = fermo;
    if (opz.orbite && cam.modo !== 'dal') for (const c of Object.keys(K.PERIODI)) {
      if (!orbite[c] || Math.abs(orbite[c].t - t) > K.PERIODI[c] * G * 0.4) orbite[c] = { t, p: K.orbita(c, t) };
      linea(v, F, orbite[c].p, false, 'rgba(185,178,216,.38)', 1);
    }
    const P = opz.periodo;
    if (P && opz.scie.length) {
      const k = [cam.da, P.da, P.al, opz.scie].join();
      if (scie.k !== k) { const giorni = (P.al - P.da) / G; scie = { k, v: opz.scie.filter(c => c !== cam.da).map(c => [c, K.scia(c, cam.da, P.da, P.al, Math.round(Math.max(240, Math.min(2400, giorni * (c === 'Luna' ? 6 : 1)))))]) }; }
      const base = K.elio(cam.da, t), q = Math.max(0, Math.min(1, (t - P.da) / (P.al - P.da)));
      for (const [c, p] of scie.v) { const i = Math.min(p.length - 2, Math.floor(q * (p.length - 1))), qui = K.meno(K.elio(c, Math.max(P.da, Math.min(P.al, t))), K.elio(cam.da, Math.max(P.da, Math.min(P.al, t)))); g.globalAlpha = 0.3; linea(v, F, [qui, ...p.slice(i + 1)], false, TINTE[c], 1.5, base); g.globalAlpha = 1; linea(v, F, [...p.slice(0, i + 1), qui], false, TINTE[c], 2.6, base); }
    }
    nomiConi = []; disegnaConi(v, F, t); for (const [n, x, y, col, forte, k] of nomiConi) { g.globalAlpha = k; scritta(n, Math.max(40, Math.min(W - 40, x)), y, col, piccolo + (forte ? 5 : 1), 700); } g.globalAlpha = 1;
    posti = [];
    const corpi = Object.keys(K.CORPI).filter(c => !(c === cam.da && cam.modo === 'dal')).map(c => { const p = K.elio(c, t), q = K.occhio(v, p); return { c, p, q, d: K.lungo(q) }; }).sort((a, b) => b.d - a.d);
    const occupati = [];
    for (const { c, p, q, d } of corpi) {
      if (q[2] <= 0) continue;
      const [x, y] = K.schermo(q, F, W, H), vero = F * K.raggio(c) / Math.sqrt(Math.max(1e-18, d * d - K.raggio(c) ** 2)), r = Math.max(c === 'Sole' ? 6 : c === 'Luna' ? 2.4 : 3, vero);
      if (!dentro(x, y, r * 3)) continue;
      sfera(v, c, x, y, Math.min(r, 5000), p);
      posti.push({ c, x, y, r }); occupati.push({ c, x, y, r });
    }
    const messe = [];
    for (const { c, x, y, r } of occupati.reverse().sort((a, b) => (a.c === 'Luna') - (b.c === 'Luna'))) { // nearest first; skip names that would overlap
      const px = x, py = Math.min(H - 12, y + r + 13); if (r > H / 2 || messe.some(m => Math.abs(m[0] - px) < 52 && Math.abs(m[1] - py) < 15) && c !== cam.guarda) continue;
      messe.push([px, py]); scritta(`${glifi[c]} ${c}`, px, py, TINTE[c], piccolo + 1, 700);
    }
    if (muove) cambia();
  }
  function descrivi() { // text for the reader of the selected or watched body
    const t = istante(), v = K.vista(cam, t), S = sistema(), num = n => n.toLocaleString('it', { maximumFractionDigits: n < 0.1 ? 4 : 2 });
    const dove = cam.modo === 'dal' ? `Sei al centro ${DI[cam.da] || 'di ' + cam.da}` : cam.modo === 'attorno' ? `Sei a ${num(cam.dist)} UA ${DAL[cam.da] || 'da ' + cam.da}` : `Voli libero, a ${num(K.lungo(cam.off))} UA ${DAL[cam.da] || 'da ' + cam.da}`;
    const c = cam.guarda; if (!c || (c === cam.da && cam.modo === 'dal')) return dove + '.';
    const d = K.meno(K.elio(c, t), v.pos), a = K.angoli(d), k = N.costellazione(S, a.lon + (S.quadro === 'data' ? N.precessione(t) : 0));
    return `${dove}. ${c}: ${num(K.lungo(d))} UA (${Math.round(K.lungo(d) * K.KM).toLocaleString('it')} km), da qui davanti a ${k.nome}.`;
  }
  // ---------- movements ----------
  const limita = (x, a, b) => Math.max(a, Math.min(b, x));
  function gira(dx, dy, zitto) { // pixels
    if (cam.modo === 'attorno') { cam.az = N.mod(cam.az - dx * 0.35); cam.alt = limita(cam.alt + dy * 0.35, -89, 89); if (cam.guarda !== cam.da) cam.guarda = cam.da; }
    else { const v = K.vista(cam, istante()), k = v.campo / Math.min(W, H); cam.guarda = ''; cam.lat = limita(v.lat + dy * k, -89, 89); cam.lon = N.mod(v.lon + dx * k / Math.max(0.1, Math.cos(v.lat * RAD))); }
    if (!zitto) cambia();
  }
  function zoom(k) { // k > 1: closer
    if (cam.modo === 'attorno') cam.dist = limita(cam.dist / k, K.raggio(cam.da) * 1.6, 120); else cam.campo = limita(cam.campo / k, 0.05, 115);
    cambia();
  }
  function vola(x, y, z) { // steps to the right, up, forward; longer when everything is far
    const t = istante(); if (cam.modo !== 'libera') Object.assign(cam, K.passa(cam, 'libera', t));
    const v = K.vista(cam, t), vicino = Math.min(...Object.keys(K.CORPI).map(c => K.lungo(K.meno(K.elio(c, t), v.pos)) - K.raggio(c))), p = limita(vicino * 0.12, 2e-6, 3);
    cam.lon = v.lon; cam.lat = v.lat;
    let o = cam.off; for (const [d, n] of [[v.r, x], [v.u, y], [v.f, z]]) o = K.piu(o, d, n * p);
    if (K.lungo(o) < 150) cam.off = o; cambia();
  }
  const dita = new Map(); let mosso = 0, passo = null;
  tela.addEventListener('pointerdown', e => { tela.setPointerCapture(e.pointerId); dita.set(e.pointerId, [e.clientX, e.clientY]); spinta = passo = null; if (dita.size === 1) mosso = 0; });
  tela.addEventListener('pointermove', e => {
    const p = dita.get(e.pointerId); if (!p) return;
    const n = [e.clientX, e.clientY], altri = [...dita].filter(([i]) => i !== e.pointerId).map(x => x[1]);
    if (altri.length) { const a = Math.hypot(p[0] - altri[0][0], p[1] - altri[0][1]), b = Math.hypot(n[0] - altri[0][0], n[1] - altri[0][1]); mosso = 99; if (a > 5) zoom(b / a); }
    else { mosso += Math.abs(n[0] - p[0]) + Math.abs(n[1] - p[1]); if (mosso > 4) { gira(n[0] - p[0], n[1] - p[1]); const dt = Math.max(4, e.timeStamp - (passo?.ora || e.timeStamp - 16)), m = i => 0.6 * (n[i] - p[i]) / dt + 0.4 * (passo?.v[i] || 0); passo = { ora: e.timeStamp, v: [m(0), m(1)] }; } }
    dita.set(e.pointerId, n);
  });
  const via = e => {
    if (!dita.delete(e.pointerId) || e.type !== 'pointerup') return;
    if (mosso > 4) { if (dolce && !dita.size && passo && e.timeStamp - passo.ora < 60) { spinta = passo.v; cambia(); } return; }
    const b = tela.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    const p = posti.map(q => ({ ...q, d: Math.hypot(q.x - x, q.y - y) - q.r })).filter(q => q.d < 22).sort((a, b) => a.d - b.d)[0]; if (p) tocca(p.c);
  };
  tela.addEventListener('pointerup', via); tela.addEventListener('pointercancel', via);
  tela.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-limita(e.deltaY, -200, 200) * 0.002)); }, { passive: false });
  tela.addEventListener('keydown', e => {
    const f = { ArrowLeft: () => gira(30, 0), ArrowRight: () => gira(-30, 0), ArrowUp: () => gira(0, 30), ArrowDown: () => gira(0, -30), '+': () => zoom(1.2), '-': () => zoom(1 / 1.2), w: () => vola(0, 0, 1), s: () => vola(0, 0, -1), a: () => vola(-1, 0, 0), d: () => vola(1, 0, 0), e: () => vola(0, 1, 0), q: () => vola(0, -1, 0) }[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (f && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); f(); }
  });
  return { cam, opz, disegna, nitida: () => { nitido = 2; prima = 0; media = 16; }, descrivi, zoom, vola, viaggia, passa: m => { Object.assign(cam, K.passa(cam, m, istante())); } };
};
