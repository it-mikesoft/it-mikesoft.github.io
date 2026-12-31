// Camera in space: positions around the Sun, point of view, projection. No DOM. Rules are in SPEC.md, section 6.
(function (root) {
const N = root.Nucleo || require('./nucleo.js'), { A, G, RAD, mod } = N;
const KM = 149597870.7;
const CORPI = { Sole: 'Sun', Mercurio: 'Mercury', Venere: 'Venus', Terra: 'Earth', Luna: 'Moon', Marte: 'Mars', Giove: 'Jupiter', Saturno: 'Saturn', Urano: 'Uranus', Nettuno: 'Neptune', Plutone: 'Pluto' };
const RAGGI = { Sole: 695700, Mercurio: 2439.7, Venere: 6051.8, Terra: 6371, Luna: 1737.4, Marte: 3389.5, Giove: 69911, Saturno: 58232, Urano: 25362, Nettuno: 24622, Plutone: 1188.3 }; // km
const PERIODI = { Mercurio: 87.97, Venere: 224.7, Terra: 365.26, Marte: 686.98, Giove: 4332.6, Saturno: 10759, Urano: 30687, Nettuno: 60190, Plutone: 90560 }; // days
const raggio = c => RAGGI[c] / KM;
const piu = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], meno = (a, b) => piu(a, b, -1);
const punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], lungo = a => Math.hypot(...a);
const croce = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const verso = (lon, lat) => [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)];
const angoli = v => ({ lon: mod(Math.atan2(v[1], v[0]) / RAD), lat: Math.atan2(v[2], Math.hypot(v[0], v[1])) / RAD });

const ECL = A.Rotation_EQJ_ECL();
const ruota = v => { const e = A.RotateVector(ECL, v); return [e.x, e.y, e.z]; };
let memoria = new Map();
// Geometric position around the Sun, ecliptic J2000, AU.
function elio(c, t) {
  if (c === 'Sole') return [0, 0, 0];
  const k = c + t; let v = memoria.get(k);
  if (!v) { if (memoria.size > 60000) memoria = new Map(); memoria.set(k, v = ruota(A.HelioVector(CORPI[c], new Date(t)))); }
  return v;
}
const stella = (ra, dec) => { const v = verso(ra, dec); return ruota(new A.Vector(v[0], v[1], v[2], A.MakeTime(new Date(0)))); };

/* State of the camera:
   modo   'dal' (at the centre of a body), 'attorno' (orbits it), 'libera' (anywhere, travelling with it)
   da     the body; dist, az, alt: where the camera is around it ('attorno'); off: offset vector ('libera')
   guarda a body, or '' for a free direction lon, lat; campo: vertical field of view in degrees */
function vista(c, t) {
  const base = elio(c.da, t);
  const pos = c.modo === 'dal' ? base : piu(base, c.modo === 'attorno' ? verso(c.az, c.alt).map(x => x * c.dist) : c.off);
  let d = c.guarda ? meno(elio(c.guarda, t), pos) : null;
  if (!d || lungo(d) < 1e-9) d = verso(c.lon, c.lat);
  const a = angoli(d); return sguardo(pos, a.lon, a.lat, c.campo);
}
function sguardo(pos, lon, la, campo) {
  const lat = Math.max(-89.9, Math.min(89.9, la)), f = verso(lon, lat);
  const r = [Math.sin(lon * RAD), -Math.cos(lon * RAD), 0], u = croce(r, f); // north up: longitudes grow to the left
  return { pos, f, r, u, lon, lat, campo };
}
// Between two views, q from 0 to 1. Distances from the body of arrival change by ratio: millions of km or thousands, same pace.
function volo(p, v, corpo, q) {
  const o = meno(p.pos, corpo), a = meno(v.pos, corpo), lo = lungo(o), la = lungo(a), mix = (x, y) => x * (1 - q) + y * q, gira = (x, y) => mod(x + N.arco(y - x) * q);
  const A0 = lo > 1e-7 ? angoli(o) : angoli(a), A1 = la > 1e-7 ? angoli(a) : A0, d = Math.exp(mix(Math.log(Math.max(lo, 1e-6)), Math.log(Math.max(la, 1e-6))));
  return sguardo(piu(corpo, verso(gira(A0.lon, A1.lon), mix(A0.lat, A1.lat)), d), gira(p.lon, v.lon), mix(p.lat, v.lat), Math.exp(mix(Math.log(p.campo), Math.log(v.campo))));
}
// Camera axes: x right, y up, z forward. infinito = true for a direction (star), without parallax.
const occhio = (v, p, infinito) => { const d = infinito ? p : meno(p, v.pos); return [punto(d, v.r), punto(d, v.u), punto(d, v.f)]; };
const fuoco = (v, h) => h / 2 / Math.tan(v.campo * RAD / 2);
const schermo = (q, F, w, h) => [w / 2 + F * q[0] / q[2], h / 2 - F * q[1] / q[2]];
// Changes of mode keep the camera where it is and the way it looks.
function passa(c, modo, t) {
  const v = vista(c, t), o = meno(v.pos, elio(c.da, t)), n = { ...c, modo, lon: v.lon, lat: v.lat };
  const minimo = raggio(c.da) * 3, d = lungo(o);
  if (modo === 'attorno') { const a = d > minimo ? angoli(o) : { lon: mod(v.lon + 180), lat: 25 }; Object.assign(n, { az: a.lon, alt: a.lat, dist: d > minimo ? d : raggio(c.da) * 40, guarda: c.da, campo: 45 }); }
  if (modo === 'libera') { n.off = d > minimo ? o : verso(v.lon, v.lat).map(x => -x * minimo); }
  if (modo === 'dal' && n.guarda === n.da) n.guarda = '';
  return n;
}
// Path of a body relative to another, between two instants: loops appear when seen from the moving one.
const scia = (c, da, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = Math.round(a + (b - a) * i / n); return meno(elio(c, t), elio(da, t)); });
const orbita = (c, t, n = 180) => Array.from({ length: n + 1 }, (_, i) => elio(c, Math.round(t + PERIODI[c] * G * (i / n - 0.5))));

const C = { CORPI, PERIODI, KM, raggio, piu, meno, croce, punto, lungo, verso, angoli, elio, stella, vista, volo, occhio, fuoco, schermo, passa, scia, orbita };
root.Camera = C;
if (typeof module !== 'undefined') module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
