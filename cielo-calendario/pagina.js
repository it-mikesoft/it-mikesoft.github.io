// The page: controls, chart, sky, calendar and monthly sheet. All the calculations are in nucleo.js.
{
const N = window.Nucleo, { H, G, RAD, SISTEMI, mod } = N, $ = id => document.getElementById(id);
const T = '\uFE0E', SEGNI = [...'♈♉♊♋♌♍♎♏♐♑♒♓'].map(x => x + T);
const GLIFI = Object.fromEntries(Object.entries({ Luna: '☾', Sole: '☉', Mercurio: '☿', Venere: '♀', Marte: '♂', Giove: '♃', Saturno: '♄', Urano: '♅', Nettuno: '♆', Plutone: '♇' }).map(([k, v]) => [k, v + T]));
// Colours follow the ether of each planet, as in the Hof Grub explanations: warmth red, light yellow, chemical blue.
const TINTE = { Sole: 'var(--sun)', Mercurio: 'var(--U)', Venere: 'var(--F)', Marte: 'var(--L)', Giove: 'var(--F)', Saturno: 'var(--U)', Urano: 'var(--bg)', Nettuno: 'var(--bg)', Plutone: 'var(--bg)' };
const NOMI_O = { R: 'radici', F: 'fiori', L: 'foglie', U: 'frutti', x: 'pausa' }, SIGLE = { R: 'radice', F: 'fiore', L: 'foglia', U: 'frutto', x: 'pausa' };
const LUOGHI = [['Basilea', 47.5, 7.5, 'Europe/Zurich'], ['Dornach', 47.48, 7.62, 'Europe/Zurich'], ['Berlino', 52.52, 13.4, 'Europe/Berlin'], ['Milano', 45.46, 9.19, 'Europe/Rome'], ['Roma', 41.9, 12.5, 'Europe/Rome'], ['Palermo', 38.12, 13.36, 'Europe/Rome'], ['Londra', 51.5, -0.12, 'Europe/London'], ['New York', 40.71, -74, 'America/New_York'], ['Quito', -0.18, -78.47, 'America/Guayaquil'], ['Sydney', -33.87, 151.2, 'Australia/Sydney']];
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'], GIORNI = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
const gs = (a, m, g) => GIORNI[new Date(Date.UTC(a, m - 1, g)).getUTCDay()], due = n => String(n).padStart(2, '0');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

// ---------- state ----------
const s = { t: Math.floor(Date.now() / 1000) * 1000, li: 4, lat: 41.9, lon: 12.5, fuso: 'Europe/Rome', posto: 'gps', vista: 'spazio', unita: 'ora', per: null, svelto: 1, sa: 'thun', sb: 'grub', dornach: null, quadro: 'data', coni: { luna: true, segni: false, pianeti: false } };
const CHIAVE = 'cielo-calendario-1';
try { const v = JSON.parse(localStorage.getItem(CHIAVE) || '{}'); for (const k of ['sa', 'sb', 'dornach', 'quadro', 'coni', ...(v.posto === 'scelto' ? ['posto', 'li', 'lat', 'lon', 'fuso'] : [])]) if (k in v) s[k] = v[k]; } catch {}
const conserva = () => { try { const { t, vista, unita, per, svelto, ...r } = s; if (s.posto === 'gps') for (const k of ['li', 'lat', 'lon', 'fuso']) delete r[k]; localStorage.setItem(CHIAVE, JSON.stringify(r)); } catch {} };
const fusoValido = f => { try { new Intl.DateTimeFormat('it', { timeZone: f }); return !!f; } catch { return false; } };
if (!fusoValido(s.fuso)) s.fuso = 'Europe/Rome';
function dornach() {
  const v = s.dornach && N.TREDICI.filter(n => Number.isFinite(s.dornach[n])).map(n => ({ nome: n, inizio: s.dornach[n], organo: N.ORGANI[n] }));
  SISTEMI.dornach.confini = v && v.length >= 12 ? v : null; SISTEMI.dornach.quadro = s.quadro;
}
dornach();
const attivi = () => Object.keys(SISTEMI).filter(k => SISTEMI[k].confini);
const loc = () => N.locale(s.t, s.fuso);
const VISTE = ['spazio', 'carta', 'cielo'];
if (VISTE.includes(location.hash.slice(1))) s.vista = location.hash.slice(1);

// ---------- drawing helpers ----------
const p1 = n => Math.round(n * 10) / 10;
const pol = (r, lon) => [p1(r * Math.cos(lon * RAD)), p1(-r * Math.sin(lon * RAD))];
const cerchio = (x, y, r, a = '') => `<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`;
const testo = (x, y, t, a = '', gira = 0) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" ${gira ? `transform="rotate(${p1(gira)} ${x} ${y})"` : ''} ${a}>${t}</text>`;
const dritto = lon => { let g = 90 - lon; return Math.cos(g * RAD) < -0.01 ? g + 180 : g; };
function disco(x, y, r, k, a = '') { // lit part of the Moon, phase k in degrees
  const c = Math.cos(k * RAD), cresce = k < 180, e = p1(Math.abs(c) * r);
  return `<g ${a}>${cerchio(x, y, r, 'fill="var(--ink)" stroke="var(--ink)"')}<path fill="var(--luce,#fffbe6)" d="M${x} ${y - r}A${r} ${r} 0 0 ${cresce ? 1 : 0} ${x} ${y + r}A${e} ${r} 0 0 ${(c > 0) === cresce ? 0 : 1} ${x} ${y - r}Z"/></g>`;
}
const R0 = 705, PG = 13.8, UA = 143; // ecliptic radius, units per degree of latitude, units per AU of the Sun

// ---------- cones ----------
// What the calendar chosen on top says now; Thun rules are skipped only when time runs too fast.
const troppoVeloce = () => inMoto && ritmoOre() > 96;
function influenza() {
  const S = SISTEMI[s.sa], c = N.costellazione(S, N.luna(S, s.t));
  return { ...(S.regole && !troppoVeloce() ? statoThun(s.t) : { o: c.organo, perche: '' }), nome: c.nome };
}
const sfuma = new Map(); let oraConi = 0;
function coniOra() { // while time runs, cones fade in and out (a: 0 to 1); above the speed limit the Moon's is off, or it would flash
  const lista = N.coni(SISTEMI[s.sa], s.t, influenza(), troppoVeloce() ? { ...s.coni, luna: false } : s.coni), ora = performance.now(), q = inMoto ? 1 - Math.exp(-Math.min(60, ora - oraConi) / 170) : 1; oraConi = ora;
  const vivi = new Map(lista.map(c => [(c.nome || c.corpo) + c.o + c.forte, c]));
  for (const [k, c] of vivi) sfuma.set(k, { c, a: sfuma.get(k)?.a || 0 });
  for (const [k, d] of sfuma) { d.a += ((vivi.has(k) ? 1 : 0) - d.a) * q; if (d.a < 0.02 && !vivi.has(k)) sfuma.delete(k); }
  return [...sfuma.values()].map(d => ({ ...d.c, a: d.a }));
}
function coniCarta() {
  return coniOra().map(c => {
    const a = c.corpo ? N.data(c.corpo, s.t).lon - 2 : c.inizio, w = c.corpo ? 4 : c.ampiezza, [x, y] = pol(838, a), [u, v] = pol(838, a + w);
    return `<path d="M0 0L${x} ${y}A838 838 0 ${w > 180 ? 1 : 0} 0 ${u} ${v}Z" fill="var(--${c.o})" fill-opacity="${c.forte ? 0.34 : 0.14}" stroke="var(--${c.o})" stroke-width="${c.forte ? 3 : 1}" opacity="${c.a}"/>`;
  }).join('');
}
function coniCielo(O, P) {
  const quadri = (a, w, h, c) => { let d = ''; const n = Math.max(1, Math.ceil(w / 2)); for (let i = 0; i < n; i++) { const q = [[i, -h], [i + 1, -h], [i + 1, h], [i, h]].map(([k, l]) => O.eclittica(a + w * k / n, l)); if (q.some(p => p.alt > 0) && q.every(p => p.alt > -25)) d += 'M' + q.map(p => P(p)).join('L') + 'Z'; } return `<path d="${d}" fill="var(--${c.o})" stroke="var(--${c.o})" stroke-width=".6" opacity="${(c.forte ? 0.55 : 0.25) * c.a}"/>`; };
  const aloni = coniOra().map(c => { if (!c.corpo) return quadri(c.inizio, c.ampiezza, 7, c); const p = O.corpo(c.corpo); return p.alt > 0 ? cerchio(...P(p), 24, `fill="var(--${c.o})" opacity="${(c.forte ? 0.7 : 0.45) * c.a}"`) : ''; });
  return `<clipPath id="volta"><circle r="440"/></clipPath><g clip-path="url(#volta)">${aloni.join('')}</g>`;
}
// ---------- planet chart ----------
let annoFatto = 0, strati = '';
function anno(a) {
  if (annoFatto === a) return strati;
  annoFatto = a;
  const da = Date.UTC(a, 0, 1), al = Date.UTC(a + 1, 4, 1), meta = Date.UTC(a, 6, 1); let o = '';
  for (const r of [924, 900, 866, 853]) o += cerchio(0, 0, r, `fill="none" stroke="var(--ink)" stroke-width="${r === 924 ? 2 : 1}"`);
  o += cerchio(0, 0, R0, 'fill="none" stroke="var(--ink)"');
  let tac = '';
  for (let i = 0; i < 360; i++) { const [x, y] = pol(853, i), [u, v] = pol(i % 5 ? 860 : 866, i); tac += `M${x} ${y}L${u} ${v}`; }
  for (let i = 0; i < 360; i += 5) o += testo(...pol(883, i), i + (i % 30 ? '' : '°'), `font-size="${i % 30 ? 17 : 24}" ${i % 30 ? '' : 'font-weight="700"'}`, dritto(i));
  SEGNI.forEach((g, i) => { o += testo(...pol(912, i * 30 + 17.5), g, 'font-size="22"', dritto(i * 30 + 17.5)); });
  o += `<path d="${tac}" stroke="var(--ink)" fill="none"/>`;
  const ec = N.stellaEclittica(meta), punto = (ra, dec) => { const e = ec(ra, dec); return e.lat > -9 && e.lat < 10.4 ? pol(R0 + PG * e.lat, e.lon) : null; };
  let fig = '', st = '';
  for (const [, linee] of FIGURE) for (const l of linee) for (let i = 1; i < l.length; i++) { const p = punto(...l[i - 1]), q = punto(...l[i]); if (p && q) fig += `M${p}L${q}`; }
  for (const [ra, dec, m] of STELLE) { const p = punto(ra, dec); if (p) st += cerchio(...p, p1(Math.max(1.5, 6.5 - m * 1.1))); }
  o += `<path d="${fig}" stroke="var(--fig)" stroke-width="1.6" fill="none"/><g fill="var(--ink)">${st}</g>`;
  for (const [ra, dec, n] of NOMI_STELLE) { const p = punto(ra, dec); if (p) o += testo(p[0], p[1] - 15, n, 'font-size="16"'); }
  let banda = '';
  for (let t = da; t <= al; t += 6 * H) { const m = N.data('Luna', t); banda += (banda ? 'L' : 'M') + pol(R0 + PG * m.lat, m.lon); }
  o += `<path d="${banda}" fill="none" stroke="var(--moon)" stroke-width="1.1" opacity=".75"/>`;
  for (const l of N.lunazioni(da, al)) {
    const [x, y] = pol(R0 + PG * l.lat, l.lon), d = new Date(l.t), [u, v] = pol(R0 + PG * l.lat - 34, l.lon);
    o += cerchio(x, y, 9, `fill="${l.nome === 'nuova' ? '#1d1838' : '#fffbe6'}" stroke="var(--ink)" stroke-width="1.5"`) + testo(u, v, `${d.getUTCDate()}.${d.getUTCMonth() + 1}${d.getUTCFullYear() > a ? '.' + String(a + 1).slice(2) : ''}`, 'font-size="19"') + (l.eclissi ? testo(u, v + 16, l.nome === 'nuova' ? 'ecl. Sole' : 'ecl. Luna', 'font-size="14"') : '');
  }
  for (const c of N.PIANETI) {
    let d = '', punti = '';
    for (let t = da; t <= al; t += 2 * G) { const [x, y] = N.traccia(c, t); d += (d ? 'L' : 'M') + p1(x * UA) + ' ' + p1(-y * UA); }
    const lento = ['Urano', 'Nettuno', 'Plutone'].includes(c);
    o += `<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="${lento ? 5 : 7}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${TINTE[c]}" stroke-width="${lento ? 3 : 4.6}" stroke-linejoin="round"/>`;
    if (!lento) for (let m = 0; m < 17; m++) {
      const t = Date.UTC(a, m, 1), [x, y] = N.traccia(c, t).map(v => v * UA), f = c === 'Giove' || c === 'Saturno', [cx, cy] = f ? centro(c, a) : [0, 0], r = Math.hypot(x - cx, y - cy) || 1, k = 1 + (c === 'Sole' ? -15 : 15) / r;
      punti += cerchio(p1(x), p1(-y), 3.4, `fill="${m > 11 ? 'var(--bg)' : 'var(--ink)'}" stroke="var(--ink)"`) + (m < 12 ? testo(p1(cx + (x - cx) * k), p1(-(cy + (y - cy) * k)), m + 1, 'font-size="14" font-weight="700" class="alone"') : '');
    }
    o += punti;
  }
  // Inset: true proportions around the Sun on 1 July; and the Sun at noon through the year.
  o += `<g transform="translate(-820 -820)">${testo(0, 128, 'Proporzioni vere, 1° luglio', 'font-size="16"')}`;
  const T0 = N.A.MakeTime(new Date(meta));
  for (const [c, en] of [['Terra', 'Earth'], ['Giove', 'Jupiter'], ['Saturno', 'Saturn'], ['Urano', 'Uranus'], ['Nettuno', 'Neptune']]) { const v = N.A.HelioVector(en, T0), e = N.A.RotateVector(N.A.Rotation_EQJ_ECL(), v), r = Math.hypot(e.x, e.y); o += cerchio(0, 0, p1(r * 3.6), 'fill="none" stroke="var(--line)"') + cerchio(p1(e.x * 3.6), p1(-e.y * 3.6), 3.5, `fill="var(--ink)"`) + (c === 'Terra' ? '' : testo(p1(e.x * 3.6) + 13, p1(-e.y * 3.6) - 5, GLIFI[c], 'font-size="18"')); }
  o += cerchio(0, 0, 2.5, 'fill="var(--sun)"') + '</g><g transform="translate(838 -810)">';
  let an = ''; const nm = [];
  for (let t = da + 12 * H; t < Date.UTC(a + 1, 0, 1); t += 5 * G) { const q = N.A.MakeTime(new Date(t)), e = N.A.EquatorFromVector(N.A.RotateVector(N.A.Rotation_EQJ_EQD(q), N.A.GeoVector('Sun', q, true))); const x = p1(N.arco(N.A.SiderealTime(q) * 15 - e.ra * 15) * 4 * 2.6), y = p1(-e.dec * 4.4); an += (an ? 'L' : 'M') + x + ' ' + y; const D = new Date(t); if (D.getUTCDate() <= 5) nm.push(testo(x + (x > 0 ? 13 : -13), y, D.getUTCMonth() + 1, 'font-size="13"')); }
  o += `<path d="${an}Z" fill="none" stroke="var(--sun)" stroke-width="3"/><path d="M-60 0H60M0 -112V112" stroke="var(--ink)" stroke-width="1"/>${nm.join('')}${testo(0, 135, 'Sole a mezzogiorno medio', 'font-size="16"')}</g>`;
  return strati = o;
}
const centro = (c, a) => { let x = 0, y = 0; for (let m = 0; m < 12; m++) { const p = N.traccia(c, Date.UTC(a, m, 1)); x += p[0]; y += p[1]; } return [x / 12 * UA, y / 12 * UA]; };
let cartaFatta = '';
function carta() { // fixed layer once per year and calendar, moving layer at every instant
  const S = SISTEMI[s.sa], k = [loc().a, s.sa, JSON.stringify(s.dornach), s.quadro].join();
  if (cartaFatta !== k || !$('mobili')) {
    cartaFatta = k; const cf = N.confiniDellaData(S, s.t); let f = anno(loc().a);
    cf.forEach((c, i) => {
      const w = mod(cf[(i + 1) % cf.length].inizio - c.inizio), m = c.inizio + w / 2, [x, y] = pol(615, c.inizio), [u, v] = pol(853, c.inizio), [a1, b1] = pol(845, c.inizio), [a2, b2] = pol(845, c.inizio + w);
      f += `<path d="M${a1} ${b1}A845 845 0 ${w > 180 ? 1 : 0} 0 ${a2} ${b2}" fill="none" stroke="var(--${c.organo})" stroke-width="13"/><path d="M${x} ${y}L${u} ${v}" stroke="var(--ink)" stroke-width="1.5"/>` + testo(...pol(w < 14 ? 640 : 818, m), c.nome, 'font-size="27" font-weight="700" class="alone"', dritto(m));
    });
    $('mappa').setAttribute('viewBox', '-946 -946 1892 1892');
    $('mappa').innerHTML = `<style>.alone{paint-order:stroke;stroke:var(--bg);stroke-width:5px}</style><g id="coni-g"></g><g>${f}</g><g id="mobili"></g>`;
    $('mappa').ariaLabel = `Carta dei pianeti del ${loc().a}, Terra al centro. Confini: ${S.nome}.`;
  }
  const m = N.data('Luna', s.t), [x, y] = pol(R0 + PG * m.lat, m.lon), [u, v] = pol(838, m.lon);
  let o = `<path d="M0 0L${u} ${v}" stroke="var(--moon)" stroke-width="2.5"/>` + cerchio(0, 0, 9, 'fill="var(--bg)" stroke="var(--ink)" stroke-width="2"') + cerchio(0, 0, 3, 'fill="var(--ink)"') + testo(0, 24, 'Terra', 'font-size="16" class="alone"') + disco(x, y, 23, N.fase(s.t));
  for (const c of N.PIANETI) { const [a, b] = N.traccia(c, s.t).map(v => v * UA); o += cerchio(p1(a), p1(-b), 18, 'fill="var(--bg)" stroke="var(--ink)" stroke-width="2.5"') + testo(p1(a), p1(-b), GLIFI[c], 'font-size="27"'); }
  $('coni-g').innerHTML = coniCarta(); $('mobili').innerHTML = o;
}

// ---------- local sky ----------
const versore = (ra, dec) => [Math.cos(dec * RAD) * Math.cos(ra * RAD), Math.cos(dec * RAD) * Math.sin(ra * RAD), Math.sin(dec * RAD)];
const LINEE_C = FIGURE.flatMap(([, l]) => l.map(x => x.map(p => versore(...p)))), STELLE_C = STELLE.map(([ra, dec, m]) => [versore(ra, dec), Math.round(Math.max(0.6, 3.6 - m * 0.62) * 2.5) / 2.5]);
function cielo() {
  const O = N.orizzonte(s.t, s), S = SISTEMI[s.sa], P = p => [p1(-Math.sin(p.az * RAD) * (90 - p.alt) / 90 * 440), p1(-Math.cos(p.az * RAD) * (90 - p.alt) / 90 * 440)];
  const sole = O.corpo('Sole'), n = Math.max(0, Math.min(1, (sole.alt + 14) / 16)), mix = (a, b) => a.map((v, i) => Math.round(v + (b[i] - v) * n));
  const fondo = `rgb(${mix([20, 16, 52], [96, 158, 214])})`, velo = p1(1 - n * 0.75);
  let fig = '', st = '', o = cerchio(0, 0, 440, `fill="${fondo}"`) + coniCielo(O, P);
  for (const l of LINEE_C) { let q = null; for (const w of l) { const p = O.diretta(...w), su = p.alt > 0 ? P(p) : null; if (su && q) fig += (q.dopo ? '' : 'M' + q) + 'L' + su; if (su) su.dopo = !!q; q = su; } }
  const gruppi = {}; for (const [w, r] of STELLE_C) { const p = O.diretta(...w); if (p.alt > 0) gruppi[r] = (gruppi[r] || '') + 'M' + P(p) + 'h0'; } // stars of one size in one path
  for (const r in gruppi) st += `<path d="${gruppi[r]}" stroke-width="${2 * r}"/>`;
  o += `<g opacity="${velo}"><path d="${fig}" stroke="#7fb8e8" stroke-width=".8" fill="none" opacity=".6"/><g stroke="#fff" stroke-linecap="round">${st}</g>`;
  for (const [ra, dec, k] of NOMI_STELLE) { const p = O.stella(ra, dec); if (p.alt > 4) { const [x, y] = P(p); o += testo(x, y - 10, k, 'font-size="12" style="fill:#e6e2ff"'); } }
  o += '</g>'; let e = '', su = false;
  for (let l = 0; l <= 360; l += 2) { const p = O.eclittica(l); if (p.alt > 0) { e += (su ? 'L' : 'M') + P(p); su = true; } else su = false; }
  o += `<path d="${e}" fill="none" stroke="#ffb3de" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  const cf = N.confiniDellaData(S, s.t);
  cf.forEach((c, i) => { const p = O.eclittica(c.inizio), w = mod(cf[(i + 1) % cf.length].inizio - c.inizio), m = O.eclittica(c.inizio + w / 2); if (p.alt > 0) o += cerchio(...P(p), 3.5, 'fill="#ffb3de"'); if (m.alt > 6) { const [x, y] = P(m); o += testo(x, y + 20, c.nome, 'font-size="15" font-weight="700" style="fill:#ffd3ec"'); } });
  for (const c of [...N.PIANETI, 'Luna']) { const p = O.corpo(c); if (p.alt < 0) continue; const [x, y] = P(p); o += c === 'Luna' ? disco(x, y, 13, N.fase(s.t), 'style="--ink:#0d0a26"') : cerchio(x, y, c === 'Sole' ? 14 : 11, `fill="${c === 'Sole' ? '#ffd52e' : '#fff'}"`) + testo(x, y, GLIFI[c], 'font-size="17" style="fill:#1d1838"'); }
  o += cerchio(0, 0, 440, 'fill="none" stroke="var(--ink)" stroke-width="3"');
  for (const [l, x, y] of [['Nord', 0, -462], ['Sud', 0, 464], ['Est', -466, 0], ['Ovest', 468, 0]]) o += testo(x, y, l, 'font-size="20" font-weight="700"');
  $('mappa').setAttribute('viewBox', '-496 -486 992 972'); $('mappa').innerHTML = o;
  $('mappa').ariaLabel = `Il cielo sopra: ${nomeLuogo()}, come steso sulla testa: zenit al centro, orizzonte sul bordo, est a sinistra. Tratteggio: eclittica, con i confini del sistema ${S.nome}.`;
}
const nomeLuogo = () => s.li === -2 ? 'La tua posizione' : s.li < 0 ? `${Math.abs(s.lat)}° ${s.lat < 0 ? 'S' : 'N'}, ${Math.abs(s.lon)}° ${s.lon < 0 ? 'O' : 'E'}` : LUOGHI[s.li][0];

// ---------- now ----------
let thunCorrente = null;
function statoThun(t) { // rules around the current month, kept until the month or time zone changes
  const l = loc(), k = `${l.a}-${l.m}-${s.fuso}`;
  if (thunCorrente?.k !== k) thunCorrente = { k, ...N.thun(Date.UTC(l.a, l.m - 1, 1) - 40 * G, Date.UTC(l.a, l.m, 1) + 40 * G, s.fuso) };
  return thunCorrente.stato(t);
}
function dici() { // the answer in one glance: organ, constellation, date
  const i = influenza(), l = loc(), d = $('dice').children, n = i.o === 'x' ? 'Pausa' : NOMI_O[i.o][0].toUpperCase() + NOMI_O[i.o].slice(1);
  d[0].style.background = `var(--${i.o})`; if (d[1].textContent !== n) d[1].textContent = n;
  const t = `Luna in ${i.nome}${i.perche ? ', ' + i.perche : ''}`; if (d[2].textContent !== t) d[2].textContent = t;
  $('dice').classList.toggle('via', troppoVeloce());
  $('quando').textContent = inMoto && (s.unita === 'anno' || s.unita === 'otto') ? `${MESI[l.m - 1]} ${l.a}` : `${gs(l.a, l.m, l.g)} ${l.g} ${MESI[l.m - 1]} ${l.a}` + (s.unita === 'otto' ? '' : `, ${due(l.h)}:${due(l.min)}${aSecondi() ? ':' + due(l.s) : ''}`);
}
function adesso() {
  const l = loc(), k = N.fase(s.t), O = N.orizzonte(s.t, s), m = O.corpo('Luna'), veloce = troppoVeloce();
  const fasi = ['luna nuova', 'falce crescente', 'primo quarto', 'gibbosa crescente', 'luna piena', 'gibbosa calante', 'ultimo quarto', 'falce calante'];
  $('cielo').textContent = `${nomeLuogo()}. Luna: ${fasi[Math.round(k / 45) % 8]}, illuminata al ${Math.round((1 - Math.cos(k * RAD)) * 50)}%, ${m.alt > 0 ? `alta ${Math.round(m.alt)}° sull’orizzonte` : 'sotto l’orizzonte'}.`;
  $('stato').innerHTML = attivi().map(id => {
    const S = SISTEMI[id], c = N.costellazione(S, N.luna(S, s.t)), q = S.regole && !veloce ? statoThun(s.t) : { o: c.organo, perche: '' };
    return `<div class="sis"><span class="org ${q.o}">${SIGLE[q.o]}</span><span><b>${esc(S.nome)}</b><br><small>${q.perche ? esc(q.perche) : esc(S.nota)}</small></span><span>${c.nome}</span></div>`;
  }).join('') + (SISTEMI.dornach.confini ? '' : '<div class="sis"><span class="org x">?</span><span><b>Dornach</b><br><small>servono i confini del tuo Sternkalender: <a href="#dornach" id="apri">inseriscili</a></small></span><span></span></div>');
}
function zodiaco() {
  const lu = N.data('Luna', s.t).lon;
  $('zod').innerHTML = attivi().map(id => {
    const cf = N.confiniDellaData(SISTEMI[id], s.t);
    const pezzi = cf.flatMap((c, i) => { const w = mod(cf[(i + 1) % cf.length].inizio - c.inizio), f = c.inizio + w, b = (x, y, n) => `<i class="${c.organo}" style="left:${x / 3.6}%;width:${(y - x) / 3.6}%" title="${c.nome} da ${c.inizio.toFixed(1)}°">${n && y - x > 13 ? c.nome : ''}</i>`; return f > 360 ? [b(c.inizio, 360, f - 360 < 13), b(0, f - 360, f - 360 >= 13)] : [b(c.inizio, f, true)]; });
    return `<div><span>${esc(SISTEMI[id].nome)}</span><span class="bar">${pezzi.join('')}<u style="left:${lu / 3.6}%"></u></span></div>`;
  }).join('');
}

// ---------- month ----------
let fattoMese = '', giorni = [], fogli = [], fattoFoglio = '';
const striscia = o => { let p = 0, c = []; for (let i = 1; i <= 24; i++) if (o[i] !== o[p]) { c.push(`var(--${o[p]}) ${p / .24}% ${i / .24}%`); p = i; } return `background:linear-gradient(90deg,${c.join(',')})`; };
function calendario() {
  const l = loc(), k = [l.a, l.m, s.fuso, s.sa, s.sb, JSON.stringify(s.dornach), s.quadro].join();
  if (k !== fattoMese) {
    fattoMese = k; giorni = N.mese(l.a, l.m, s.fuso, [...new Set([s.sa, s.sb])]);
    $('titolo-mese').textContent = `${MESI[l.m - 1][0].toUpperCase()}${MESI[l.m - 1].slice(1)} ${l.a}, due calendari a confronto`;
    let tot = 0, ug = 0, senza = 0, us = 0;
    for (const g of giorni) for (let h = 0; h < 24; h++) { const a = g.o[s.sa][h], b = g.o[s.sb][h]; tot++; ug += a === b; if (a !== 'x' && b !== 'x') { senza++; us += a === b; } }
    const pc = (a, b) => (100 * a / b).toFixed(1).replace('.', ',') + '%';
    $('misure').innerHTML = `<div><div class="num">${pc(ug, tot)}</div>ore uguali</div>` + (senza < tot ? `<div><div class="num">${pc(us, senza)}</div>uguali fuori dalle pause</div><div><div class="num">${tot - senza}</div>ore di pausa</div>` : '');
    $('giorni').innerHTML = giorni.map(g => `<div class="g" data-g="${g.g}"><button type="button">${gs(l.a, l.m, g.g)} ${g.g}</button><svg viewBox="-12 -12 24 24" style="--ink:light-dark(#4b4470,#08061a);--luce:light-dark(#fff,#f4f1ff)">${disco(0, 0, 10, N.fase(g.ore[12]))}</svg><div class="st" title="${esc([...new Set(g.perche.filter(Boolean))].join('; '))}"><div style="${striscia(g.o[s.sa])}"></div><div style="${striscia(g.o[s.sb])}"></div><div class="tp" style="${striscia(g.tp.replace(/1/g, 't').replace(/0/g, 'n'))}"></div></div></div>`).join('');
  }
  document.querySelectorAll('.g').forEach(r => { const qui = +r.dataset.g === l.g; r.classList.toggle('qui', qui); r.querySelector('u')?.remove(); if (qui) { const u = document.createElement('u'); u.style.left = (l.h + l.min / 60) / .24 + '%'; r.querySelector('.st').append(u); } });
}
const ASP = { congiunzione: '☌', occultazione: '●', quadratura: '□', trigono: '△', opposizione: '☍', quintile: 'Q', semiquintile: '⊥', semiquadrato: '∠', sesquiquadrato: '⚼', biquintile: '±', parallelo: '∥', controparallelo: '∦' };
const giudizio = e => e.tipo === 'nodo' && e.corpo === 'Luna' ? 'no' : e.tipo !== 'aspetto' ? '' : ['trigono', 'opposizione'].includes(e.aspetto) ? 'si' : ['congiunzione', 'occultazione', 'quadratura'].includes(e.aspetto) ? 'no' : '';
function foglio() {
  const l = loc(), k = [l.a, l.m, s.fuso, s.lat, s.lon].join();
  if (k !== fattoFoglio) {
    fattoFoglio = k; fogli = N.foglio(l.a, l.m, s.fuso, s);
    const col = N.PIANETI.filter(c => c !== 'Sole'); col.splice(2, 0, 'Sole');
    const righe = fogli.map(g => {
      const ore = (tipo, corpo, f) => g.eventi.filter(e => e.tipo === tipo && (!corpo || e.corpo === corpo)).map(f || (e => e.ora)).join('<br>');
      const celle = [`<th scope="row" style="font-size:14px">${gs(l.a, l.m, g.g)} ${g.g}</th>`, ore('sorge', 'Sole') + ' ' + ore('tramonta', 'Sole'), ore('ingresso', 'Luna', e => `${SEGNO(e.costellazione)} ${e.costellazione} ${e.ora}`), ore('fase', '', e => `${e.nome} ${e.ora}`), ore('apogeo', '', e => 'Ag ' + e.ora) + ore('perigeo', '', e => 'Pg ' + e.ora), ore('nodo', 'Luna', e => `<span class="no">${e.verso === 'ascendente' ? '☊' : '☋'} ${e.ora}</span>`), [ore('massima nord', '', e => 'alta ' + e.ora), ore('massima sud', '', e => 'bassa ' + e.ora), ore('equatore', '', e => 'equatore ' + e.ora)].filter(Boolean).join('<br>'), [ore('sorge', 'Luna', e => '↑' + e.ora), ore('tramonta', 'Luna', e => '↓' + e.ora)].filter(Boolean).join(' ')];
      for (const c of col) celle.push(g.eventi.filter(e => (e.tipo === 'aspetto' && e.corpi[1] === c) || (e.tipo === 'aspetto' && e.corpi[0] === 'Luna' && e.corpi[1] === c) || (e.corpo === c && ['stazione', 'ingresso', 'nodo'].includes(e.tipo))).map(e => `<span class="${giudizio(e)}">${e.tipo === 'aspetto' ? GLIFI[e.corpi[0]] + ASP[e.aspetto] + ' ' + e.ora : e.tipo === 'stazione' ? (e.moto === 'diretto' ? 'diretto' : 'retrogrado') : e.tipo === 'nodo' ? (e.verso === 'ascendente' ? '☊ ' : '☋ ') + e.ora : SEGNO(e.costellazione) + ' ' + e.costellazione}</span>`).join('<br>'));
      return `<tr data-g="${g.g}">${celle.map((x, i) => i ? `<td>${x}</td>` : x).join('')}</tr>`;
    });
    $('foglio').innerHTML = `<thead><tr><th style="font-size:14px">${MESI[l.m - 1]}</th><th>${GLIFI.Sole} sole</th><th>${GLIFI.Luna} costellazione</th><th>${GLIFI.Luna} fase</th><th>Ag/Pg</th><th>☊/☋</th><th>altezza</th><th>${GLIFI.Luna} luna</th>${col.map(c => `<th title="${c}">${GLIFI[c]}</th>`).join('')}</tr></thead><tbody>${righe.join('')}</tbody>`;
  }
  document.querySelectorAll('#foglio tr[data-g]').forEach(r => r.classList.toggle('qui', +r.dataset.g === l.g));
  const dici = e => ({ aspetto: () => `${e.corpi[0]} ${GLIFI[e.corpi[0]]} ${ASP[e.aspetto]} ${GLIFI[e.corpi[1]]} ${e.corpi[1]}, ${e.aspetto}`, ingresso: () => `${e.corpo} entra in ${e.costellazione}`, fase: () => e.nome, nodo: () => `${e.corpo} al nodo ${e.verso}`, stazione: () => `${e.corpo} diventa ${e.moto}`, sorge: () => `${e.corpo} sorge`, tramonta: () => `${e.corpo} tramonta`, equatore: () => 'Luna all’equatore', perigeo: () => 'Luna al perigeo', apogeo: () => 'Luna all’apogeo', 'massima nord': () => 'Luna nel punto più alto, inizia a scendere', 'massima sud': () => 'Luna nel punto più basso, inizia a salire' })[e.tipo]();
  const minori = ['parallelo', 'controparallelo', 'semiquintile', 'semiquadrato', 'sesquiquadrato', 'biquintile', 'quintile'];
  $('eventi').innerHTML = fogli[l.g - 1].eventi.filter(e => !minori.includes(e.aspetto)).map(e => `<li><span class="soft">${e.ora}</span><span>${dici(e)}</span></li>`).join('');
}
const SEGNO = n => n === 'Ofiuco' ? '' : SEGNI[N.DODICI.indexOf(n)];

// ---------- time line ----------
const UNITA = { ora: ['Un’ora, ogni secondo', 's', 60, H], giorno: ['Un giorno', 'h', 24, 24 * H], mese: ['Un mese', 'g', 45, 30.44 * G], anno: ['Un anno', 'm', 60, 365.25 * G], otto: ['Otto anni', 'a', 80, 2922 * G] }; // name, step, seconds to play, length
let inMoto = false, chiestoGiro = 0, periodoOra = [0, 0], mesi = new Map(), lineaFatta = '';
const durata = () => s.unita === 'scelto' ? (s.per[2] || 20) : UNITA[s.unita][2];
const ampiezza = () => s.unita === 'scelto' ? s.per[1] - s.per[0] : UNITA[s.unita][3];
const ritmoOre = () => s.svelto ? ampiezza() / H / durata() * s.svelto : 1 / 3600; // simulated hours per second; speed 0 is real time
const aSecondi = () => vivo || s.unita === 'ora' || !s.svelto;
function estremi() {
  const { a, m, g } = loc(), z = (a, m, g) => N.istante(a, m, g, 0, 0, s.fuso);
  if (s.unita === 'scelto') return s.per;
  if (s.unita === 'ora') { const l = loc(), da = Math.floor(s.t / 1000) * 1000 - (l.min * 60 + l.s) * 1000; return [da, da + H]; }
  if (s.unita === 'giorno') { const d = new Date(Date.UTC(a, m - 1, g + 1)); return [z(a, m, g), z(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate())]; }
  if (s.unita === 'mese') return [z(a, m, 1), m === 12 ? z(a + 1, 1, 1) : z(a, m + 1, 1)];
  if (s.unita === 'anno') return [z(a, 1, 1), z(a + 1, 1, 1)];
  const b = 2027 + Math.floor((a - 2027) / 8) * 8; return [z(b, 1, 1), z(b + 8, 1, 1)];
}
function datiMese(a, m) {
  const k = chiaveMese(a, m);
  if (!mesi.has(k)) { if (mesi.size > 24) mesi.clear(); mesi.set(k, N.mese(a, m, s.fuso, [s.sa])); }
  return mesi.get(k);
}
const chiaveMese = (a, m) => [a, m, s.fuso, s.sa, JSON.stringify(s.dornach), s.quadro].join();
let lavoro = null, chiaveLavoro = '';
function prepara(ms) { // next month, a few milliseconds at a time, so that the change of month does not jerk; true = still to do
  if (ritmoOre() > 96) return false;
  const l = loc(), [a, m] = l.m === 12 ? [l.a + 1, 1] : [l.a, l.m + 1], k = chiaveMese(a, m); if (mesi.has(k)) return false;
  if (chiaveLavoro !== k) { chiaveLavoro = k; lavoro = N.mesePassi(a, m, s.fuso, [s.sa]); }
  for (const fine = performance.now() + ms; performance.now() < fine;) { const r = lavoro.next(); if (r.done) { if (mesi.size > 24) mesi.clear(); mesi.set(k, r.value); chiaveLavoro = ''; return false; } }
  return true;
}
const riposo = () => { if (!inMoto && prepara(5)) setTimeout(riposo, 25); };
function tratti(da, al) { // coloured pieces [from, to, organ, planting time]
  const ore = (al - da) / H, l = loc(), S = SISTEMI[s.sa], out = [];
  if (s.unita === 'ora') { const tp = datiMese(l.a, l.m).find(g => g.g === l.g).tp[l.h] === '1'; for (let t = da; t < al; t += 60000) out.push([t, t + 60000, S.regole ? statoThun(t + 30000).o : N.costellazione(S, N.luna(S, t + 30000)).organo, tp]); return out; }
  if (s.unita === 'giorno' || s.unita === 'mese') { for (const g of datiMese(l.a, l.m)) if (s.unita === 'mese' || g.g === l.g) g.ore.forEach((t, h) => out.push([t - H / 2, t + H / 2, g.o[s.sa][h], g.tp[h] === '1'])); return out; }
  if (ore > 24 * 500) return out;
  const p = ore < 200 ? H / 2 : 6 * H, T = S.regole && ore < 24 * 62 ? N.thun(Math.floor(da / G) * G - 40 * G, Math.ceil(al / G) * G + 40 * G, s.fuso) : null;
  for (let t = da; t < al; t += p) out.push([t, t + p, T ? T.stato(t + p / 2).o : N.costellazione(S, N.luna(S, t + p / 2)).organo, false]);
  return out;
}
function tacche(da, al) {
  const out = [], l = N.locale(da, s.fuso), z = (a, m, g, h = 0) => N.istante(a, m, g, h, 0, s.fuso), g = (al - da) / G, stretto = $('tempo').clientWidth < 560;
  if (s.unita === 'ora') for (let i = 0; i < 60; i += stretto ? 15 : 5) out.push([da + i * 60000, `${l.h}:${due(i)}`]);
  else if (g <= 3) for (let t = da; t < al; t += H) { const h = N.locale(t, s.fuso).h; if (h % (stretto ? 6 : 3) === 0 || g < 0.6) out.push([t, h + ':00']); }
  else if (g <= 62) for (let i = 0; i < g; i++) { const t = da + i * G + 2 * H, q = N.locale(t, s.fuso); if (!stretto || q.g % 5 === 0 || q.g === 1) out.push([z(q.a, q.m, q.g), q.g]); }
  else if (g <= 500) for (let i = 0; i < 18; i++) { const k = l.a * 12 + l.m - 1 + i, t = z(Math.floor(k / 12), k % 12 + 1, 1); if (t < al) out.push([t, MESI[k % 12].slice(0, stretto ? 1 : 3)]); }
  else for (let a = l.a; a <= l.a + g / 365 + 1; a++) { const t = z(a, 1, 1); if (t < al && (g < 5000 || a % Math.ceil(g / 3650) === 0)) out.push([t, a]); }
  return out.filter(x => x[0] >= da);
}
let largo = 0, alto = 0;
function linea() { // the picture is redrawn only when it changes; the cursor moves on its own
  const [da, al] = periodoOra, c = $('linea'); if (!largo) { largo = c.clientWidth; alto = c.clientHeight; } const W = largo, Q = alto; if (!W) return;
  const chiave = [da, al, s.sa, s.fuso, JSON.stringify(s.dornach), s.quadro, W, Q].join(), X = t => (t - da) / (al - da) * W;
  if (lineaFatta !== chiave) {
    const k = Math.min(2, devicePixelRatio || 1), st = getComputedStyle(document.body), f = c.getContext('2d');
    lineaFatta = chiave; c.width = Math.round(W * k); c.height = Math.round(Q * k); f.scale(k, k);
    const colori = {}; for (const o of 'RFLUx') { $('chiave2').style.color = `var(--${o})`; colori[o] = getComputedStyle($('chiave2')).color; } $('chiave2').style.color = '';
    f.fillStyle = colori.x; f.globalAlpha = 0.35; f.fillRect(0, 0, W, Q - 20); f.globalAlpha = 1;
    const pezzi = []; for (const x of tratti(da, al)) { const u = pezzi[pezzi.length - 1]; if (u && u[2] === x[2] && u[3] === x[3]) u[1] = x[1]; else pezzi.push([...x]); }
    for (const [a, b, o, tp] of pezzi) { f.fillStyle = colori[o]; f.fillRect(X(a), 0, X(b) - X(a) + 0.6, Q - 24); if (tp) { f.fillStyle = st.color; f.fillRect(X(a), Q - 23, X(b) - X(a) + 0.6, 3); } }
    f.font = '14px "Alegreya Sans","Gill Sans",sans-serif'; f.fillStyle = st.color; f.textBaseline = 'bottom';
    let fine = -9; for (const [t, n] of tacche(da, al)) { const x = X(t), w = f.measureText(n).width; f.globalAlpha = 0.5; f.fillRect(x, Q - 24, 1, 7); f.globalAlpha = 1; if (x > fine + 5 && x + w < W) { f.fillText(n, x + 3, Q + 1); fine = x + w; } }
  }
  $('cursore').style.transform = `translateX(${Math.max(2, Math.min(W - 2, X(s.t)))}px)`;
}

// ---------- update ----------
let attesa = 0, ultimo = 0, vivo = true, battito = false, minutoFatto = 0; // battito: a tick of the live clock, which leaves the tables alone until the minute changes
function mostra() {
  if (!(s.t >= periodoOra[0] && s.t < periodoOra[1]) || s.unita === 'scelto' || periodoOra.u !== s.unita + s.fuso) { periodoOra = [...estremi()]; periodoOra.u = s.unita + s.fuso; scena.opz.periodo = { da: periodoOra[0], al: periodoOra[1] }; }
  if (s.vista === 'spazio') inquadra(); else if (s.vista === 'cielo') cielo(); else carta();
  linea(); $('corsa').value = 10000 * (s.t - periodoOra[0]) / (periodoOra[1] - periodoOra[0]);
  if (!inMoto || s.unita === 'ora' || performance.now() - ultimo > 150) { ultimo = performance.now(); dici(); $('corsa').setAttribute('aria-valuetext', $('quando').textContent); $('adesso').hidden = vivo; }
  const minuto = Math.floor(s.t / 60000);
  if (!inMoto && !(battito && minuto === minutoFatto)) { minutoFatto = minuto; clearTimeout(attesa); attesa = setTimeout(sotto, 200); }
}
// The parts below the map are worked out only when someone looks at them.
const SOTTO = [['s-ora', () => { adesso(); foglio(); }], ['zod', zodiaco], ['s-mese', calendario], ['s-foglio', foglio]], inVista = new Set(), vecchi = new Set(SOTTO.map(x => x[0]));
let primaVolta = true;
function sotto() {
  if (inMoto) return; for (const [id] of SOTTO) vecchi.add(id);
  for (const [id, f] of SOTTO) if (primaVolta || inVista.has(id)) { f(); vecchi.delete(id); }
  primaVolta = false; riposo();
}
const guardiano = new IntersectionObserver(v => { for (const e of v) { const id = e.target.id; if (!e.isIntersecting) inVista.delete(id); else { inVista.add(id); if (!primaVolta && !inMoto && vecchi.delete(id)) SOTTO.find(x => x[0] === id)[1](); } } });
for (const [id] of SOTTO) guardiano.observe($(id));
const LIMITI = [Date.UTC(1700, 0, 2), Date.UTC(2200, 0, 1) - 60000];
function vai(t, fine, adesso) { vivo = !!adesso; if (!fine) ultimo = 0; s.t = Math.max(LIMITI[0], Math.min(LIMITI[1], fine ? Math.round(t) : adesso ? Math.floor(t / 1000) * 1000 : s.unita === 'ora' ? Math.round(t / 1000) * 1000 : Math.round(t / 60000) * 60000)); mostra(); }
function sposta(n, u) { // keep the local clock time for days, months and years
  const l = loc(); if (u === 's') return vai(s.t + n * 1000); if (u === 'h') return vai(s.t + n * H);
  let { a, m, g } = l;
  if (u === 'g') { const d = new Date(Date.UTC(a, m - 1, g + n)); [a, m, g] = [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()]; }
  else { const k = a * 12 + m - 1 + n * (u === 'a' ? 12 : 1); a = Math.floor(k / 12); m = k % 12 + 1; g = Math.min(g, N.giorniDelMese(a, m)); }
  vai(N.istante(a, m, g, l.h, l.min, s.fuso));
}
const ICONE = { via: 'M5 3L21 12L5 21Z', pausa: 'M5 3H10V21H5ZM14 3H19V21H14Z' };
let frena = false, forza = 0; // forza: 0 still, 1 full speed
const dolce = !matchMedia('(prefers-reduced-motion:reduce)').matches;
const tasto = () => { const va = inMoto && !frena; $('gioca').innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${va ? ICONE.pausa : ICONE.via}"/></svg>`; $('gioca').ariaLabel = va ? 'Pausa' : 'Avvia'; };
function ferma() { if (!inMoto) return; inMoto = frena = false; forza = 0; cancelAnimationFrame(chiestoGiro); tasto(); scena.nitida(); mostra(); }
function parte() { // one player: goes on into the next period; a chosen period stops at its end
  if (inMoto) return; clearTimeout(attesa); vivo = false;
  if (s.unita === 'scelto' && !(s.t >= s.per[0] && s.t < s.per[1] - 60000)) s.t = s.per[0];
  inMoto = true; frena = false; forza = 0; tasto(); let prima = performance.now(), esatto = s.t, messo = s.t;
  const giro = ora => {
    if (!inMoto) return; const dt = Math.max(0, Math.min(s.svelto ? 50 : 1100, ora - prima)); // a slow frame does not become a leap
    {
      prima = ora; forza = Math.max(0, Math.min(1, forza + (frena ? -dt / 350 : dt / 900)));
      if (frena && !forza) return ferma();
      if (messo !== s.t) esatto = s.t; // moved by hand
      let t = esatto += dt / 1000 * ritmoOre() * H * forza * forza * (3 - 2 * forza);
      if (s.unita === 'ora') { // whole seconds; up to normal speed none is skipped: a late frame slows down instead
        t = Math.floor(t / 1000) * 1000; const dopo = Math.floor(s.t / 1000) * 1000 + 1000; if (s.svelto <= 1 && t > dopo) { t = dopo; esatto = Math.min(esatto, t + 1000); }
      }
      if (s.unita === 'scelto' && t >= s.per[1]) { s.t = s.per[1]; return ferma(); }
      if (t >= LIMITI[1]) return ferma();
      vai(t, true); messo = s.t; prepara(3);
    }
    chiestoGiro = requestAnimationFrame(giro);
  };
  chiestoGiro = requestAnimationFrame(giro);
}
$('gioca').onclick = () => { if (!inMoto) return parte(); frena = !frena; tasto(); };
addEventListener('keydown', e => {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Escape' && !$('opzioni').hidden) return opzioni(false);
  if (/^(INPUT|SELECT|BUTTON|SUMMARY|A)$/.test(e.target.tagName) && e.target.id !== 'corsa') return;
  if (e.key === ' ') { e.preventDefault(); $('gioca').click(); } else if (e.key === '+') zoom(1.4); else if (e.key === '-') zoom(1 / 1.4);
});
const passoOra = () => s.unita === 'scelto' ? (ampiezza() < 3 * G ? 'h' : ampiezza() < 400 * G ? 'g' : 'm') : UNITA[s.unita][1];
$('corsa').onkeydown = e => { const n = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key]; if (n) { e.preventDefault(); ferma(); sposta(n, passoOra()); } };
$('corsa').oninput = e => { vai(periodoOra[0] + (periodoOra[1] - periodoOra[0]) * Math.min(0.99999, e.target.value / 10000)); };
$('adesso').onclick = () => { ferma(); if (s.unita === 'scelto') { storia = -1; scegliUnita('mese'); } vai(Date.now(), false, true); $('gioca').focus({ preventScroll: true }); };
{ const batti = () => { if (vivo && !inMoto && !document.hidden && Math.floor(Date.now() / 1000) * 1000 !== s.t) { battito = true; try { vai(Date.now(), false, true); } finally { battito = false; } } }; // the page opens on now and follows it, second by second
  const conta = () => { batti(); setTimeout(conta, 1005 - Date.now() % 1000); }; setTimeout(conta, 1005 - Date.now() % 1000); document.addEventListener('visibilitychange', batti); }
$('svelto').onchange = e => { s.svelto = +e.target.value; };
function menuCosa() {
  const v = (k, n) => `<option value="${k}">${n}</option>`;
  $('cosa').innerHTML = `<optgroup label="Periodo">${Object.entries(UNITA).map(([k, x]) => v(k, x[0])).join('')}${v('scelto', 'Periodo a scelta')}</optgroup><optgroup label="Simulazioni">${STORIE.map((x, i) => v(i, x[0])).join('')}</optgroup>`;
  $('cosa').value = storia >= 0 ? storia : s.unita;
}
function scegliUnita(u) { s.unita = u; menuCosa(); mostra(); }
$('cosa').onchange = e => { const v = e.target.value; if (v === 'scelto') { menuCosa(); opzioni(true); $('p-da').focus(); } else if (v in UNITA) { storia = -1; scegliUnita(v); } else racconta(+v); };

// ---------- space ----------
const CORPI3 = Object.keys(window.Camera.CORPI), GL = { ...GLIFI, Terra: '♁' + T }, K3 = window.Camera;
let chiesto = 0, storia = -1;
const scena = window.creaScena($('tela'), { istante: () => s.t, sistema: () => SISTEMI[s.sa], glifi: GL, coni: coniOra, tocca: c => { scena.cam.modo === 'attorno' ? vaiA(c) : guarda(c); }, cambia: () => { if (inMoto) return; cancelAnimationFrame(chiesto); chiesto = requestAnimationFrame(inquadra); } });
let puntoFatto = '';
function inquadra() {
  if (s.vista !== 'spazio') return;
  scena.disegna(); const c = scena.cam, k = [c.modo, c.da, c.guarda].join(); if (k !== puntoFatto) { puntoFatto = k; menuPunto(); $('c-guarda').value = c.guarda; }
  if (!$('opzioni').hidden) $('c-dove').textContent = scena.descrivi();
}
const DISTANZE = { Sole: 4.2, Terra: 0.0095, Saturno: 0.0035 }, SCIE = { Sole: ['Mercurio', 'Venere', 'Terra', 'Marte'], Terra: ['Luna'] };
function vaiA(c, modo = scena.cam.modo === 'dal' ? 'dal' : 'attorno') {
  scena.viaggia(() => { const m = scena.cam, prima = m.guarda && m.guarda !== c ? m.guarda : m.da !== c ? m.da : c === 'Terra' ? 'Luna' : 'Terra';
  if (modo === 'attorno') { Object.assign(m, { modo, da: c, guarda: c, dist: DISTANZE[c] || K3.raggio(c) * 14, az: 255, alt: c === 'Saturno' ? 18 : 38, campo: 45 }); scena.opz.scie = SCIE[c] || []; }
  else Object.assign(m, { modo: 'dal', da: c, guarda: c === 'Terra' && prima === 'Sole' && scena.cam.guarda === 'Sole' ? 'Luna' : prima, campo: 55 });
  }); storia = -1; menuCosa(); rifaiScie();
}
const AL = { Sole: ['al Sole', 'dal Sole'], Terra: ['alla Terra', 'dalla Terra'], Luna: ['alla Luna', 'dalla Luna'] }, nomeAl = (c, i) => AL[c]?.[i] || (i ? 'da ' : 'a ') + c;
function menuPunto() {
  const c = scena.cam, v = (k, n) => `<option value="${k}">${n}</option>`, libera = c.modo === 'libera' && s.vista === 'spazio';
  $('punto').innerHTML = (libera ? v('libera', 'Volo libero') : '') + `<optgroup label="Spazio">${CORPI3.map(k => v('attorno:' + k, 'Attorno ' + nomeAl(k, 0))).join('')}</optgroup><optgroup label="Visto da">${CORPI3.map(k => v('dal:' + k, 'Visto ' + nomeAl(k, 1))).join('')}</optgroup><optgroup label="Mappe">${v('carta', 'Carta dei pianeti')}${v('cielo', 'Cielo sopra di te')}</optgroup>`;
  $('punto').value = s.vista !== 'spazio' ? s.vista : libera ? 'libera' : c.modo + ':' + c.da;
}
$('punto').onchange = e => { const [m, c] = e.target.value.split(':'); if (!c) { if (m !== 'libera') scegliVista(m); return; } if (s.vista !== 'spazio') scegliVista('spazio'); vaiA(c, m); };
function guarda(c) { scena.viaggia(() => { const m = scena.cam, v = K3.vista(m, s.t); if (m.modo === 'attorno' && c !== m.da) scena.passa('libera'); if (!(m.modo === 'dal' && c === m.da)) Object.assign(m, { lon: v.lon, lat: v.lat, guarda: c }); }); }
$('c-guarda').innerHTML = '<option value="">dove trascino</option>' + CORPI3.map(c => `<option>${c}</option>`).join(''); $('c-guarda').onchange = e => guarda(e.target.value);
const VOLO = [['Avanti', 0, 0, 1], ['Indietro', 0, 0, -1], ['Sinistra', -1, 0, 0], ['Destra', 1, 0, 0], ['Su', 0, 1, 0], ['Giù', 0, -1, 0]];
$('volo').innerHTML = VOLO.map((v, i) => `<button type="button" data-i="${i}">${v[0]}</button>`).join('');
{ let tiene = 0; const basta = () => { clearInterval(tiene); tiene = 0; }; // hold to keep flying
  $('volo').addEventListener('pointerdown', e => { const i = e.target.dataset.i; if (!i) return; basta(); tiene = setInterval(() => scena.vola(...VOLO[i].slice(1)), 60); });
  for (const k of ['pointerup', 'pointerleave', 'pointercancel']) $('volo').addEventListener(k, basta); addEventListener('blur', basta);
  $('volo').onclick = e => { const i = e.target.dataset.i; if (i) scena.vola(...VOLO[i].slice(1)); }; }
const interruttori = (id, voci, legge, scrive) => { const f = () => { $(id).innerHTML = voci.map(([k, n]) => `<label class="spunta"><input type="checkbox" data-k="${k}"${legge(k) ? ' checked' : ''}>${n}</label>`).join(''); }; f(); $(id).onchange = e => { const k = e.target.dataset.k; if (k) { scrive(k); mostra(); } }; return f; };
interruttori('opz', [['stelle', 'Stelle'], ['orbite', 'Orbite'], ['fascia', 'Costellazioni']], k => scena.opz[k], k => { scena.opz[k] = !scena.opz[k]; });
interruttori('coni-voci', [['luna', 'Luna'], ['pianeti', 'Pianeti'], ['segni', 'Tutti i segni']], k => !!s.coni[k], k => { s.coni[k] = !s.coni[k]; conserva(); });
const rifaiScie = interruttori('scie', CORPI3.map(c => [c, c]), k => scena.opz.scie.includes(k), k => { const v = scena.opz.scie; scena.opz.scie = v.includes(k) ? v.filter(x => x !== k) : [...v, k]; });
let ingrandita = 1; // zoom of chart and sky, around the centre or the point dragged to
const centroVista = [0, 0];
function zoom(k) { if (s.vista === 'spazio') return scena.zoom(k); ingrandita = Math.max(1, Math.min(8, ingrandita * k)); if (ingrandita === 1) centroVista.fill(0); lente(); }
function lente() { const m = $('mappa'), c = (1 - 1 / ingrandita) * 50; for (const i of [0, 1]) centroVista[i] = Math.max(-c, Math.min(c, centroVista[i])); m.style.transform = `scale(${ingrandita}) translate(${-centroVista[0]}%,${-centroVista[1]}%)`; m.style.cursor = ingrandita > 1 ? 'grab' : ''; m.style.touchAction = ingrandita > 1 ? 'none' : 'pan-y'; }
$('mappa').addEventListener('wheel', e => { if (e.ctrlKey || ingrandita > 1 || e.deltaY < 0) { e.preventDefault(); zoom(Math.exp(-Math.max(-200, Math.min(200, e.deltaY)) * 0.002)); } }, { passive: false });
{ const dita = new Map(); const m = $('mappa');
  m.addEventListener('pointerdown', e => { dita.set(e.pointerId, [e.clientX, e.clientY]); if (ingrandita > 1) m.setPointerCapture(e.pointerId); });
  m.addEventListener('pointermove', e => { const p = dita.get(e.pointerId); if (!p) return; const n = [e.clientX, e.clientY], q = [...dita].find(([i]) => i !== e.pointerId)?.[1], b = $('palco'); if (q) { const a = Math.hypot(p[0] - q[0], p[1] - q[1]); if (a > 5) zoom(Math.hypot(n[0] - q[0], n[1] - q[1]) / a); } else if (ingrandita > 1) { centroVista[0] -= (n[0] - p[0]) / b.clientWidth / ingrandita * 100; centroVista[1] -= (n[1] - p[1]) / b.clientHeight / ingrandita * 100; lente(); } dita.set(e.pointerId, n); });
  for (const k of ['pointerup', 'pointercancel', 'pointerleave']) m.addEventListener(k, e => dita.delete(e.pointerId)); }

// ---------- ready-made simulations ----------
const U = (...x) => Date.UTC(...x), DALTERRA = { modo: 'dal', da: 'Terra', campo: 50 };
const STORIE = [ // name, period (unit or from, to, seconds), camera, trails
  ['Luna, un mese', 'mese', { modo: 'attorno', da: 'Terra', guarda: 'Terra', dist: 0.0095, az: 255, alt: 38, campo: 45 }, ['Luna']],
  ['Pianeti, un anno', 'anno', { modo: 'attorno', da: 'Sole', guarda: 'Sole', dist: 4.2, az: 270, alt: 48, campo: 45 }, SCIE.Sole],
  ['Marte torna indietro', [U(2026, 9, 1), U(2027, 6, 1), 40], { ...DALTERRA, guarda: '', lon: 147, lat: 3 }, ['Marte']],
  ['Stella di Venere', 'otto', { modo: 'attorno', da: 'Terra', guarda: 'Terra', dist: 5, az: 270, alt: 85, campo: 45 }, ['Venere']],
  ['Eclissi, 2 agosto 2027', [U(2027, 7, 2, 7), U(2027, 7, 2, 13), 20], { ...DALTERRA, guarda: 'Sole', campo: 4 }, []]];
function racconta(i) {
  const v = STORIE[i]; ferma(); vivo = false; storia = i; if (s.vista !== 'spazio') scegliVista('spazio');
  riprendi(v[2], v[3]); if (Array.isArray(v[1])) { s.per = v[1]; s.t = v[1][0]; scegliUnita('scelto'); } else { s.unita = v[1]; if (v[1] === 'otto') s.t = Date.UTC(2027, 0, 2); s.t = estremi()[0]; scegliUnita(v[1]); }
  parte();
}
function riprendi(c, scie) { scena.viaggia(() => Object.assign(scena.cam, c)); if (scie) { scena.opz.scie = scie; rifaiScie(); } }
const daCampo = v => { const m = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(v); return m ? N.istante(+m[1], +m[2], +m[3], +m[4], +m[5], s.fuso) : NaN; };
$('p-via').onclick = () => {
  const a = daCampo($('p-da').value), b = daCampo($('p-al').value);
  if (!(b - a >= H) || a < LIMITI[0] || b > LIMITI[1]) return $('p-msg').textContent = 'Scegli un inizio e una fine, almeno un’ora dopo, fra il 1700 e il 2199.';
  $('p-msg').textContent = ''; ferma(); storia = -1; s.per = [a, b, 30]; s.t = a; scegliUnita('scelto'); opzioni(false); parte();
};

// ---------- controls ----------
function scegliVista(v) {
  s.vista = v; const sp = v === 'spazio'; $('tela').hidden = !sp; $('mappa').toggleAttribute('hidden', sp); $('palco').classList.toggle('notte', sp);
  ingrandita = 1; centroVista.fill(0); lente(); if (!sp) { cartaFatta = ''; $('mappa').innerHTML = ''; } try { history.replaceState(null, '', '#' + v); } catch {} menuPunto(); mostra();
  if (dolce) $(sp ? 'tela' : 'mappa').animate([{ opacity: 0 }, { opacity: 1 }], 350);
}
addEventListener('hashchange', () => { const v = location.hash.slice(1); if (VISTE.includes(v)) scegliVista(v); });
const perCampo = t => { const l = N.locale(t, s.fuso); return `${l.a}-${due(l.m)}-${due(l.g)}T${due(l.h)}:${due(l.min)}`; };
function opzioni(si) { if (si) { const l = loc(); $('data').value = N.iso(l.a, l.m, l.g); $('c-dove').textContent = s.vista === 'spazio' ? scena.descrivi() : ''; $('p-da').value = perCampo(periodoOra[0]); $('p-al').value = perCampo(periodoOra[1]); } $('opzioni').hidden = !si; $('o-apri').setAttribute('aria-expanded', si); (si ? $('o-chiudi') : $('o-apri')).focus({ preventScroll: true }); }
$('o-apri').onclick = () => opzioni($('opzioni').hidden); $('o-chiudi').onclick = () => opzioni(false);
const cambiaUnitaSeScelto = () => { if (s.unita === 'scelto') { storia = -1; scegliUnita('mese'); } };
$('mp').onclick = () => { ferma(); cambiaUnitaSeScelto(); sposta(-1, 'm'); }; $('md').onclick = () => { ferma(); cambiaUnitaSeScelto(); sposta(1, 'm'); };
$('data').onchange = e => { const [a, m, g] = e.target.value.split('-').map(Number), l = loc(); if (g && a >= 1700 && a < 2200) { ferma(); cambiaUnitaSeScelto(); vai(N.istante(a, m, g, l.h, l.min, s.fuso)); } };
$('stato').onclick = e => { if (e.target.id === 'apri') { e.preventDefault(); $('dornach').open = true; $('dornach').scrollIntoView(); } };
$('luogo').innerHTML = '<option value="gps">La mia posizione</option>' + LUOGHI.map((l, i) => `<option value="${i}">${l[0]}</option>`).join('') + '<option value="-1">Altro luogo</option>';
$('fusi').innerHTML = (Intl.supportedValuesOf?.('timeZone') || []).map(f => `<option>${f}</option>`).join('');
const campiLuogo = () => { $('luogo').value = s.posto === 'gps' ? 'gps' : s.li; $('libero').hidden = s.posto === 'gps' || s.li >= 0; $('lat').value = s.lat; $('lon').value = s.lon; $('fuso').value = s.fuso; };
const ROMA = LUOGHI.findIndex(l => l[0] === 'Roma');
function posizione() { // position and time zone of the device; only in memory, rounded to about a kilometre
  const f = Intl.DateTimeFormat().resolvedOptions().timeZone, stesso = LUOGHI.findIndex(l => l[3] === f); s.posto = 'gps';
  s.li = f === LUOGHI[ROMA][3] || stesso < 0 ? ROMA : stesso; [, s.lat, s.lon] = LUOGHI[s.li]; if (fusoValido(f)) s.fuso = f;
  const no = () => { if (s.posto === 'gps') $('gps').textContent = `Qui il browser non dà la posizione: uso ${LUOGHI[s.li][0]}. Puoi scegliere un altro luogo.`; };
  $('gps').textContent = 'Aspetto la posizione dal browser.'; if (!navigator.geolocation) return no();
  navigator.geolocation.getCurrentPosition(p => { if (s.posto !== 'gps') return; s.li = -2; s.lat = Math.round(p.coords.latitude * 100) / 100; s.lon = Math.round(p.coords.longitude * 100) / 100; $('gps').textContent = 'Posizione letta dal dispositivo. Resta in questa pagina: non è salvata né inviata.'; if (!inMoto) mostra(); }, no, { timeout: 15000, maximumAge: 600000 });
}
$('luogo').onchange = e => { if (e.target.value === 'gps') { posizione(); campiLuogo(); conserva(); return mostra(); } s.posto = 'scelto'; $('gps').textContent = ''; s.li = +e.target.value; if (s.li >= 0) [, s.lat, s.lon, s.fuso] = LUOGHI[s.li]; campiLuogo(); conserva(); mostra(); };
for (const [k, max] of [['lat', 89], ['lon', 180]]) $(k).onchange = e => { const v = parseFloat(e.target.value); if (Math.abs(v) <= max) { s[k] = v; conserva(); mostra(); } else e.target.value = s[k]; };
$('fuso').onchange = e => { if (fusoValido(e.target.value)) { s.fuso = e.target.value; conserva(); mostra(); } else e.target.value = s.fuso; };
function scelte() { $('sc').innerHTML = attivi().map(i => `<option value="${i}">${SISTEMI[i].nome}</option>`).join(''); for (const k of ['sa', 'sb']) { if (!SISTEMI[s[k]]?.confini) s[k] = k === 'sa' ? 'thun' : 'grub'; $(k).innerHTML = attivi().map(i => `<option value="${i}">${SISTEMI[i].nome}</option>`).join(''); $(k).value = s[k]; } $('sc').value = s.sa; }
for (const k of ['sa', 'sb', 'sc']) $(k).onchange = e => { s[k === 'sc' ? 'sa' : k] = e.target.value; $('sa').value = $('sc').value = s.sa; conserva(); mostra(); };
$('campi').innerHTML = N.TREDICI.map(n => `<label>${n}<input type="number" id="d-${n}" min="0" max="359.99" step="0.01"></label>`).join('');
const riempi = () => { for (const n of N.TREDICI) $('d-' + n).value = s.dornach?.[n] ?? ''; $('quadro').value = s.quadro; };
$('salva').onclick = () => {
  const v = {}; for (const n of N.TREDICI) if ($('d-' + n).value !== '') v[n] = +$('d-' + n).value;
  const k = N.TREDICI.filter(n => n in v), giro = k.reduce((a, n, i) => a + mod(v[k[(i + 1) % k.length]] - v[n]), 0);
  if (N.DODICI.some(n => !(n in v))) return $('msg').textContent = 'Manca qualche costellazione: servono tutte e dodici.';
  if (k.some(n => !(v[n] >= 0 && v[n] < 360)) || Math.abs(giro - 360) > 0.01) return $('msg').textContent = 'I gradi devono crescere da Ariete a Pesci, fra 0 e 360, con un solo passaggio per 0°.';
  s.dornach = v; s.quadro = $('quadro').value; dornach(); s.sb = 'dornach'; scelte(); conserva(); $('msg').textContent = 'Fatto: Dornach è fra i sistemi e nel confronto del mese.'; mostra();
};
$('togli').onclick = () => { s.dornach = null; dornach(); riempi(); scelte(); conserva(); $('msg').textContent = 'Confini tolti.'; mostra(); };
$('giorni').onclick = e => { const r = e.target.closest('.g'); if (!r) return; const st = e.target.closest('.st'), l = loc(); let h = l.h, min = l.min; if (st) { const b = st.getBoundingClientRect(), v = Math.max(0, Math.min(1439, Math.round((e.clientX - b.left) / b.width * 1440))); h = Math.floor(v / 60); min = v % 60; } ferma(); cambiaUnitaSeScelto(); vai(N.istante(l.a, l.m, +r.dataset.g, h, min, s.fuso)); };
$('chiave').innerHTML = Object.entries(NOMI_O).map(([k, n]) => `<span><i style="background:var(--${k})"></i>${n}</span>`).join('') + '<span><i style="background:var(--t);height:4px"></i>Tempo di Piantagione, Luna discendente</span><span class="soft">Ogni riga va dalle 0 alle 24: tocca un punto per andarci.</span>';
$('chiave2').innerHTML = Object.entries(NOMI_O).map(([k, n]) => `<span><i style="background:var(--${k})"></i>${n}</span>`).join('');
document.documentElement.style.setProperty('--t', 'var(--ink)'); document.documentElement.style.setProperty('--n', 'transparent');
$('gioca').title = 'Barra spaziatrice';
const osserva = new ResizeObserver(() => { largo = 0; linea(); inquadra(); }); osserva.observe($('tempo')); osserva.observe($('palco'));
const ricolora = () => { lineaFatta = ''; linea(); };
new MutationObserver(ricolora).observe(document.documentElement, { attributeFilter: ['data-theme'] }); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', ricolora); document.fonts?.ready.then(ricolora);
const parti = d => {
  if (d?.t) { s.t = d.t; s.vista = VISTE.includes(d.vista) ? d.vista : 'spazio'; if (d.per || d.unita in UNITA) { s.unita = d.unita; s.per = d.per; } }
  if (d?.cam) riprendi(d.cam, d.scie); else riprendi(STORIE[0][2], STORIE[0][3]);
  if (d?.vivo) s.t = Math.floor(Date.now() / 1000) * 1000; vivo = d?.vivo ?? !d?.t; if (s.posto === 'gps') posizione();
  riempi(); campiLuogo(); scelte(); tasto(); scegliUnita(UNITA[s.unita] || s.per ? s.unita : 'ora'); scegliVista(s.vista);
};
window.claude?.hot?.snapshot?.(() => ({ t: s.t, vivo, vista: s.vista, unita: s.unita, per: s.per, cam: { ...scena.cam }, scie: scena.opz.scie }));
if (window.claude?.hot?.ready) window.claude.hot.ready(parti); else parti(window.claude?.hot?.data);
}
