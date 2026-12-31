// Core of the sky map: positions, calendar systems, events. No DOM. Rules are in SPEC.md.
// Browser: load lib/astronomy first, then this file; everything is in window.Nucleo. Node: require('./nucleo.js').
(function (root) {
const A = root.Astronomy || require('./lib/astronomy-2.1.19.min.js');
const H = 3600e3, G = 24 * H, RAD = Math.PI / 180;

// ---------- parameters ----------
const CORPI = { Luna: 'Moon', Sole: 'Sun', Mercurio: 'Mercury', Venere: 'Venus', Marte: 'Mars', Giove: 'Jupiter',
  Saturno: 'Saturn', Urano: 'Uranus', Nettuno: 'Neptune', Plutone: 'Pluto' };
const NOMI = Object.keys(CORPI), PIANETI = NOMI.slice(1);
const ORGANI = { Ariete: 'U', Toro: 'R', Gemelli: 'F', Cancro: 'L', Leone: 'U', Vergine: 'R', Bilancia: 'F', Scorpione: 'L',
  Ofiuco: 'L', Sagittario: 'U', Capricorno: 'R', Acquario: 'F', Pesci: 'L' };
const DODICI = Object.keys(ORGANI).filter(n => n !== 'Ofiuco'), TREDICI = Object.keys(ORGANI);
const uniti = (nomi, gradi) => nomi.map((n, i) => ({ nome: n, inizio: gradi[i], organo: ORGANI[n] }));
// quadro: 'stelle' = J2000 longitude (fixed to the stars), 'data' = longitude of date (equinox of date).
const SISTEMI = {
  thun: { nome: 'Thun', nota: 'calcolato con tutte le regole: pause, trigoni, apogeo', quadro: 'stelle', regole: 'thun',
    confini: uniti(DODICI, [29.76, 53.79, 89.60, 117.45, 138.69, 173.51, 219.64, 237.48, 268.59, 298.54, 326.66, 351.60]) },
  grub: { nome: 'Fogli di Hof Grub', nota: 'simulazione delle Monatskonstellationen, 13 costellazioni', quadro: 'data',
    confini: uniti(TREDICI, [29, 53, 89, 117, 138, 173, 219, 238, 248, 268, 298, 326, 351]) },
  carta: { nome: 'Carta dei pianeti 2016', nota: 'confini misurati sulla carta di Herrischried', quadro: 'data',
    confini: uniti(DODICI, [31, 51, 89, 117, 137, 173, 222, 241, 269, 300, 327, 348]) },
  iau: { nome: 'Astronomico (IAU)', nota: 'confini ufficiali delle costellazioni sull’eclittica', quadro: 'stelle',
    confini: uniti(TREDICI, [28.69, 53.42, 90.15, 117.99, 138.04, 173.86, 217.82, 241.05, 247.64, 266.24, 299.66, 327.49, 351.66]) },
  siderale: { nome: 'Siderale a parti uguali', nota: '12 parti da 30°, origine a 23,857° J2000 (Lahiri)', quadro: 'stelle',
    confini: uniti(DODICI, DODICI.map((_, i) => 23.857 + 30 * i)) },
  tropicale: { nome: 'Segni tropicali', nota: '12 segni da 30° dall’equinozio, non costellazioni', quadro: 'data',
    confini: uniti(DODICI, DODICI.map((_, i) => 30 * i)) },
  dornach: { nome: 'Dornach', nota: 'confini da copiare dal tuo Sternkalender', quadro: 'data', confini: null },
};
const NODI_PIANETI = { Mercurio: [-25, 13], Venere: [-34, 13], Marte: [-44, 6] };
const MAGGIORI = { congiunzione: 0, quadratura: 90, trigono: 120, opposizione: 180 };
const MINORI = { semiquintile: 36, semiquadrato: 45, quintile: 72, sesquiquadrato: 135, biquintile: 144 };
const LENTI = ['Urano', 'Nettuno', 'Plutone'];
const FASI = { 'luna nuova': 0, 'primo quarto': 90, 'luna piena': 180, 'ultimo quarto': 270 };

// ---------- positions ----------
let memoria = new Map();
function ricorda(chiave, f) {
  let v = memoria.get(chiave);
  if (v === undefined) {
    if (memoria.size > 300000) memoria = new Map();
    memoria.set(chiave, v = f());
  }
  return v;
}
const mod = x => ((x % 360) + 360) % 360, arco = x => mod(x + 180) - 180;
const sfera = v => ({ lon: mod(Math.atan2(v.y, v.x) / RAD), lat: Math.atan2(v.z, Math.hypot(v.x, v.y)) / RAD, r: Math.hypot(v.x, v.y, v.z) });
const ECL = A.Rotation_EQJ_ECL();
const vettore = (c, t, aberrazione) => c === 'Luna' ? A.GeoMoon(new Date(t)) : A.GeoVector(CORPI[c], new Date(t), aberrazione);
// Fixed to the stars: astrometric, ecliptic J2000. lon, lat in degrees; r in AU.
const stelle = (c, t) => ricorda('s' + c + t, () => sfera(A.RotateVector(ECL, vettore(c, t, false))));
// Of date: apparent, true ecliptic and equator of date.
const data = (c, t) => ricorda('d' + c + t, () => {
  const v = vettore(c, t, true), T = A.MakeTime(new Date(t));
  return Object.assign(sfera(A.RotateVector(A.Rotation_EQJ_ECT(T), v)), { dec: sfera(A.RotateVector(A.Rotation_EQJ_EQD(T), v)).lat });
});
// Longitude shift from J2000 to date near the ecliptic: turns a star-fixed border into one of date.
const precessione = t => { const T = (t - Date.UTC(2000, 0, 1, 12)) / (36525 * G); return 1.396971 * T + 0.0003086 * T * T; };
const separa = (p, q) => Math.acos(Math.min(1, Math.sin(p.lat * RAD) * Math.sin(q.lat * RAD) +
  Math.cos(p.lat * RAD) * Math.cos(q.lat * RAD) * Math.cos((p.lon - q.lon) * RAD))) / RAD;

// ---------- instants ----------
function zeri(f, a, b, ore, tolleranza = 1000) {
  const out = [];
  let t = a, v = f(a);
  while (t < b) {
    const n = t + ore * H, w = f(n);
    if ((v < 0) !== (w < 0) && Math.abs(w - v) < 90) {
      let x = t, y = n;
      while (y - x > tolleranza) { const m = (x + y) / 2; if ((f(m) < 0) === (v < 0)) x = m; else y = m; }
      out.push({ t: Math.round(y), su: w > v });
    }
    t = n; v = w;
  }
  return out;
}
// The same search in five-day pieces on the same grid, with a pause after each: long calculations do not stop the animation.
function* cerca(f, a, b, ore) { const out = []; for (let x = a; x < b; x += 5 * G) { out.push(...zeri(f, x, Math.min(b, x + 5 * G), ore)); yield; } return out; }
const finisci = g => { let r; do r = g.next(); while (!r.done); return r.value; };
const pendenza = f => t => f(t + H) - f(t - H);

// ---------- local time ----------
const formati = {};
function locale(t, fuso) {
  const f = formati[fuso] ||= new Intl.DateTimeFormat('en-GB', { timeZone: fuso, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
  const o = {};
  for (const p of f.formatToParts(new Date(t))) o[p.type] = +p.value;
  return { a: o.year, m: o.month, g: o.day, h: o.hour, min: o.minute, s: o.second };
}
const comeUtc = l => Date.UTC(l.a, l.m - 1, l.g, l.h, l.min, l.s);
const scarto = (t, fuso) => comeUtc(locale(t, fuso)) - Math.floor(t / 1000) * 1000;
// Repeated hour: first occurrence. Missing hour: offset in force before the change.
function istante(a, m, g, h, min, fuso) {
  const u = Date.UTC(a, m - 1, g, h, min), prima = u - scarto(u - G, fuso), dopo = u - scarto(u + G, fuso);
  return prima + scarto(prima, fuso) === u || dopo + scarto(dopo, fuso) !== u ? prima : dopo;
}
const giorniDelMese = (a, m) => new Date(Date.UTC(a, m, 0)).getUTCDate();
const iso = (a, m, g) => `${a}-${String(m).padStart(2, '0')}-${String(g).padStart(2, '0')}`;

// ---------- systems ----------
const costellazione = (sistema, lon) => { const c = sistema.confini, l = mod(lon); let k = c[c.length - 1]; for (const x of c) if (mod(x.inizio) <= l && (mod(k.inizio) > l || mod(x.inizio) > mod(k.inizio))) k = x; return k; };
const luna = (sistema, t) => (sistema.quadro === 'stelle' ? stelle : data)('Luna', t).lon;
// Borders in longitudes of date, for drawing.
const confiniDellaData = (sistema, t) => sistema.confini.map(c => ({ ...c, inizio: mod(c.inizio + (sistema.quadro === 'stelle' ? precessione(t) : 0)) }));

function pasqua(y) {
  const a = y % 19, d = Math.floor, b = d(y / 100), c = y % 100;
  const h = (19 * a + b - d(b / 4) - d((b - d((b + 8) / 25) + 1) / 3) + 15) % 30;
  const q = (32 + 2 * (b % 4) + 2 * d(c / 4) - h - c % 4) % 7, m = d((a + 11 * h + 22 * q) / 451), k = h + q - 7 * m + 114;
  return { a: y, m: d(k / 31), g: k % 31 + 1 };
}

// Thun rules between two UTC midnights: returns the function stato(t).
const fatti = new Map(); // the last few ranges, asked again by the views
const thun = (a, b, fuso) => finisci(thunPassi(a, b, fuso));
function* thunPassi(a, b, fuso) {
  const k = [a, b, fuso].join();
  if (!fatti.has(k)) { const v = yield* calcolaThun(a, b, fuso); if (fatti.size > 11) fatti.delete(fatti.keys().next().value); fatti.set(k, v); }
  return fatti.get(k);
}
function* calcolaThun(a, b, fuso) {
  const S = SISTEMI.thun, pause = [], tri = [], apogei = [], eventi = [];
  const pausa = (t, da, al, perche) => { pause.push([t + da * H, t + al * H, perche]); eventi.push([t, perche]); };
  for (const { t } of yield* cerca(t => stelle('Luna', t).lat, a, b, 3)) pausa(t, -4.5, 4.5, 'nodo lunare');
  for (const { t, su } of yield* cerca(pendenza(t => stelle('Luna', t).r), a, b, 3))
    if (su) pausa(t, -12.8, 13.3, 'perigeo'); else apogei.push([t - 9 * H, t + 3.5 * H]);
  for (const [c, [da, al]] of Object.entries(NODI_PIANETI))
    for (const { t } of yield* cerca(t => stelle(c, t).lat, a, b, 24)) pausa(t, da, al, 'nodo di ' + c);
  for (const c of PIANETI.slice(1, -1))
    for (const { t } of yield* cerca(t => arco(stelle('Luna', t).lon - stelle(c, t).lon), a, b, 6))
      if (Math.min(...[-4, -3, -2, -1, 0, 1, 2, 3, 4].map(k => separa(stelle('Luna', t + k * H), stelle(c, t + k * H)))) < 1.1)
        pausa(t, -3, 3, 'Luna su ' + c);
  for (let y = new Date(a).getUTCFullYear(); y <= new Date(b).getUTCFullYear(); y++) {
    const p = pasqua(y), v = new Date(Date.UTC(p.a, p.m - 1, p.g - 2));
    pause.push([istante(p.a, v.getUTCMonth() + 1, v.getUTCDate(), 0, 0, fuso), istante(p.a, p.m, p.g, 7, 0, fuso), 'Pasqua']);
  }
  const organi = lon => new Set([-1.5, 0, 1.5].map(k => costellazione(S, lon + k).organo));
  for (const [i, p] of PIANETI.entries()) for (const q of PIANETI.slice(i + 1)) {
    for (const angolo of [120, 240])
      for (const { t } of yield* cerca(t => arco(stelle(p, t).lon - stelle(q, t).lon - angolo), a, b, 24)) {
        const altri = organi(stelle(q, t).lon);
        for (const o of organi(stelle(p, t).lon)) if (altri.has(o)) tri.push([t, o, `trigono ${p}-${q}`]);
      }
  }
  return { eventi, stato(t) {
    const base = costellazione(S, luna(S, t)).organo, p = pause.filter(x => x[0] <= t && t < x[1]);
    if (p.length) return { o: 'x', perche: [...new Set(p.map(x => x[2]))].join(', ') };
    const v = tri.filter(x => x[0] - 6 * H <= t && t < x[0] + 4.5 * H)
      .sort((x, y) => Math.abs(x[0] - t) - Math.abs(y[0] - t) || (x[1] !== base) - (y[1] !== base) || 'RFLU'.indexOf(x[1]) - 'RFLU'.indexOf(y[1]))[0];
    if (v) return { o: v[1], perche: v[1] === base ? '' : v[2] };
    if (base !== 'U' && base !== 'F' && apogei.some(x => x[0] <= t && t < x[1])) return { o: 'F', perche: 'apogeo' };
    return { o: base, perche: '' };
  } };
}
const svolte = (a, b) => zeri(pendenza(t => data('Luna', t).dec), a, b, 3);

// One month: for each day the 24 organs of every system, planting time, and the reasons for Thun.
const mese = (anno, m, fuso, ids) => finisci(mesePassi(anno, m, fuso, ids));
function* mesePassi(anno, m, fuso, ids) {
  const n = giorniDelMese(anno, m), a = Date.UTC(anno, m - 1, 1) - 40 * G, b = Date.UTC(anno, m - 1, n + 1) + 40 * G;
  const T = ids.includes('thun') ? yield* thunPassi(a, b, fuso) : null, giri = yield* cerca(pendenza(t => data('Luna', t).dec), a, b, 3), giorni = [];
  for (let i = 0; i < n; i++) {
    const ore = Array.from({ length: 24 }, (_, h) => istante(anno, m, i + 1, h, 30, fuso)), o = {}, perche = [];
    for (const id of ids) {
      const S = SISTEMI[id];
      if (!S.confini) continue;
      o[id] = ore.map((t, h) => { if (S.regole !== 'thun') return costellazione(S, luna(S, t)).organo; const s = T.stato(t); perche[h] = s.perche; return s.o; }).join('');
    }
    const tp = ore.map(t => { let k = 0; for (const s of giri) if (s.t + (s.su ? -0.7 : 1.5) * H <= t) k = s.su ? 0 : 1; return k; }).join('');
    giorni.push({ d: iso(anno, m, i + 1), g: i + 1, ore, o, perche, tp }); yield;
  }
  return giorni;
}

// ---------- monthly sheet (Hof Grub rules) ----------
function foglio(anno, m, fuso, luogo) {
  const S = SISTEMI.grub, n = giorniDelMese(anno, m), a = Date.UTC(anno, m - 1, 1) - 2 * G, b = Date.UTC(anno, m - 1, n + 1) + 2 * G, ev = [];
  const L = c => t => data(c, t).lon, piu = (t, tipo, altro = {}) => ev.push({ t, tipo, ...altro });
  for (const c of S.confini) for (const z of zeri(t => arco(L('Luna')(t) - c.inizio), a, b, 3)) if (z.su) piu(z.t, 'ingresso', { corpo: 'Luna', costellazione: c.nome });
  for (const [nome, k] of Object.entries(FASI)) for (const z of zeri(t => arco(L('Luna')(t) - L('Sole')(t) - k), a, b, 6)) if (z.su) piu(z.t, 'fase', { nome });
  for (const z of zeri(pendenza(t => stelle('Luna', t).r), a, b, 3)) piu(z.t, z.su ? 'perigeo' : 'apogeo');
  for (const z of svolte(a, b)) piu(z.t, z.su ? 'massima sud' : 'massima nord');
  for (const z of zeri(t => data('Luna', t).dec, a, b, 3)) piu(z.t, 'equatore');
  for (const c of NOMI.filter(c => c !== 'Sole' && !LENTI.includes(c))) for (const z of zeri(t => data(c, t).lat, a, b, c === 'Luna' ? 3 : 24)) piu(z.t, 'nodo', { corpo: c, verso: z.su ? 'ascendente' : 'discendente' });
  for (const c of PIANETI) {
    if (c !== 'Sole') for (const z of zeri(t => arco(L(c)(t + 6 * H) - L(c)(t - 6 * H)), a, b, 24)) piu(z.t, 'stazione', { corpo: c, moto: z.su ? 'diretto' : 'retrogrado' });
    S.confini.forEach((k, i) => { for (const z of zeri(t => arco(L(c)(t) - k.inizio), a, b, 24)) piu(z.t, 'ingresso', { corpo: c, costellazione: z.su ? k.nome : S.confini[(i + 12) % 13].nome }); });
  }
  const aspetto = (p, q, nome, k, passo) => { for (const s of k % 180 ? [k, -k] : [k]) for (const z of zeri(t => arco(L(p)(t) - L(q)(t) - s), a, b, passo)) {
    let v = nome;
    if (p === 'Luna' && !k && !LENTI.includes(q)) { let d = 9; for (let i = -8; i < 9; i++) d = Math.min(d, separa(data('Luna', z.t + i * H / 2), data(q, z.t + i * H / 2))); if (d <= 1.3) v = 'occultazione'; }
    piu(z.t, 'aspetto', { aspetto: v, corpi: [p, q] });
  } };
  for (const q of PIANETI) for (const [nome, k] of Object.entries(MAGGIORI)) aspetto('Luna', q, nome, k, 6);
  PIANETI.forEach((p, i) => PIANETI.slice(i + 1).forEach(q => {
    const altri = LENTI.includes(p) || LENTI.includes(q) ? MINORI : { quintile: 72 };
    for (const [nome, k] of Object.entries({ ...MAGGIORI, ...altri })) aspetto(p, q, nome, k, 24);
    for (const [nome, s] of [['parallelo', -1], ['controparallelo', 1]]) for (const z of zeri(t => data(p, t).dec + s * data(q, t).dec, a, b, 12)) piu(z.t, 'aspetto', { aspetto: nome, corpi: [p, q] });
  }));
  for (const c of ['Sole', 'Luna']) for (const [tipo, verso] of [['sorge', 1], ['tramonta', -1]]) for (const t of sorgere(c, verso, a, b, luogo)) piu(t, tipo, { corpo: c });
  const giorni = Array.from({ length: n }, (_, i) => ({ d: iso(anno, m, i + 1), g: i + 1, eventi: [] }));
  for (const e of ev.sort((x, y) => x.t - y.t)) {
    const l = locale(e.t + 30000, fuso); // round to the minute before choosing the day
    if (l.a === anno && l.m === m) giorni[l.g - 1].eventi.push({ ora: `${String(l.h).padStart(2, '0')}:${String(l.min).padStart(2, '0')}`, ...e });
  }
  return giorni;
}
function sorgere(c, verso, a, b, luogo) {
  const oss = new A.Observer(luogo.lat, luogo.lon, 0), out = [];
  let t = a;
  while (t < b) {
    const r = A.SearchRiseSet(CORPI[c], oss, verso, new Date(t), Math.min(3, (b - t) / G));
    if (!r) { t += 3 * G; continue; } // polar day or night
    out.push(r.date.getTime()); t = r.date.getTime() + 5 * 60e3;
  }
  return out;
}

// ---------- drawing geometry ----------
const SCALE = { Sole: 1, Mercurio: 1, Venere: 1, Marte: 1, Giove: 0.608, Saturno: 0.357, Urano: 0.173, Nettuno: 0.120, Plutone: 0.115 }; // in units of 1 AU of the Sun
// Point on the chart, Earth at the origin, y upwards; unit = AU of the Sun.
const traccia = (c, t) => { const p = data(c, t), r = p.r * Math.cos(p.lat * RAD) * SCALE[c]; return [r * Math.cos(p.lon * RAD), r * Math.sin(p.lon * RAD)]; };
// Azimuth (from north, eastwards) and altitude for a fixed J2000 star (ra, dec degrees) or a body.
function orizzonte(t, luogo) {
  const T = A.MakeTime(new Date(t)), oss = new A.Observer(luogo.lat, luogo.lon, 0);
  const R = A.CombineRotation(A.Rotation_EQJ_EQD(T), A.Rotation_EQD_HOR(T, oss));
  const giu = v => { const h = A.RotateVector(R, v), r = Math.hypot(h.x, h.y, h.z); return { az: mod(-Math.atan2(h.y, h.x) / RAD), alt: Math.asin(h.z / r) / RAD }; };
  const M = R.rot; // same as giu, for unit vectors already made: many stars, every frame
  return { T,
    diretta: (x, y, z) => ({ az: mod(-Math.atan2(M[0][1] * x + M[1][1] * y + M[2][1] * z, M[0][0] * x + M[1][0] * y + M[2][0] * z) / RAD), alt: Math.asin(Math.max(-1, Math.min(1, M[0][2] * x + M[1][2] * y + M[2][2] * z))) / RAD }),
    stella: (ra, dec) => giu(new A.Vector(Math.cos(dec * RAD) * Math.cos(ra * RAD), Math.cos(dec * RAD) * Math.sin(ra * RAD), Math.sin(dec * RAD), T)),
    corpo: c => { const e = A.Equator(CORPI[c], T, oss, true, true), h = A.Horizon(T, oss, e.ra, e.dec, null); return { az: h.azimuth, alt: h.altitude }; },
    eclittica: (lon, lat = 0) => { const v = A.RotateVector(A.Rotation_ECT_EQJ(T), new A.Vector(Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), T)); return giu(v); } };
}
// Ecliptic of date for a fixed star.
function stellaEclittica(t) {
  const T = A.MakeTime(new Date(t)), R = A.Rotation_EQJ_ECT(T);
  return (ra, dec) => sfera(A.RotateVector(R, new A.Vector(Math.cos(dec * RAD) * Math.cos(ra * RAD), Math.cos(dec * RAD) * Math.sin(ra * RAD), Math.sin(dec * RAD), T)));
}
function lunazioni(a, b) { // new and full moons, with eclipses
  const out = [];
  for (const [k, nome] of [[0, 'nuova'], [180, 'piena']]) for (const z of zeri(t => arco(data('Luna', t).lon - data('Sole', t).lon - k), a, b, 24)) if (z.su) {
    const e = k ? A.SearchLunarEclipse(new Date(z.t - G)).peak : A.SearchGlobalSolarEclipse(new Date(z.t - G)).peak;
    out.push({ t: z.t, nome, eclissi: Math.abs(e.date.getTime() - z.t) < G, lon: data('Luna', z.t).lon, lat: data('Luna', z.t).lat });
  }
  return out.sort((x, y) => x.t - y.t);
}
const fase = t => mod(data('Luna', t).lon - data('Sole', t).lon);

// Cones from the Earth, in longitudes of date. stato = { o, perche } in force now; scelte = { luna, segni, pianeti }.
// A sector { nome, inizio, ampiezza, o, forte } or a body { corpo, o, forte }.
function coni(sistema, t, stato, scelte) {
  const cf = confiniDellaData(sistema, t), qui = costellazione(sistema, luna(sistema, t)).nome, out = [];
  const tri = scelte.luna && /^trigono ([^-]+)-(.+)$/.exec(stato.perche || ''), coppia = tri ? [tri[1], tri[2]] : [];
  cf.forEach((c, i) => {
    const mio = scelte.luna && c.nome === qui;
    if (mio || scelte.segni) out.push({ nome: c.nome, inizio: c.inizio, ampiezza: mod(cf[(i + 1) % cf.length].inizio - c.inizio), o: mio ? stato.o : c.organo, forte: !!mio });
  });
  for (const c of PIANETI) if (coppia.includes(c)) out.push({ corpo: c, o: stato.o, forte: true });
    else if (scelte.pianeti) out.push({ corpo: c, o: costellazione(sistema, (sistema.quadro === 'stelle' ? stelle : data)(c, t).lon).organo, forte: false });
  return out;
}

const N = { A, H, G, RAD, NOMI, PIANETI, ORGANI, DODICI, TREDICI, SISTEMI, SCALE, uniti, mod, arco, stelle, data, precessione, zeri, locale, istante, scarto, iso, giorniDelMese,
  costellazione, luna, confiniDellaData, thun, coni, mese, mesePassi, foglio, traccia, orizzonte, stellaEclittica, lunazioni, fase, svolte };
root.Nucleo = N;
if (typeof module !== 'undefined') module.exports = N;
})(typeof window !== 'undefined' ? window : globalThis);
