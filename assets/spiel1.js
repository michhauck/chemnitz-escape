// Spiel 1: Vom Kloster zur Stadt
// Sensor-, GPS- und Mauerlogik stammen aus der Testversion Kapitel 4–6.
(() => {
const T = window.TEXT;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fill = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ? v : d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
function toast(m) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = m; document.body.append(d); setTimeout(() => d.remove(), 2800); }
const vib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
async function wake() { try { await navigator.wakeLock.request('screen'); } catch (e) {} }

// ---------- Einstellungen (gleicher Speicher wie die Testversion) ----------
const DEF = {
  hack: {dur:30,start:150,end:50,minArc:100,fast2:450,fast3:700},
  thr: {minArc:75,start:150,end:50,min:5,max:7},
  carry: {dur:120,away:35,back:12,squats:3,squatAcc:3,maxTilt:20,drop:12,perLeg:10},
  build: {unit:20},
  gps: {maxAcc:20,avg:3},
  def: {rounds:8,dist:30,dev:45,home:15,target:360},
  bucket: {practice:20,secPerPass:6,tilt:15,tiltLoss:10,jerk:4,jerkLoss:3,rot:120,rotLoss:5,pourG:7,rollback:1.2}
};
let CFG = load('chg-cfg', null) || JSON.parse(JSON.stringify(DEF));
for (const g in DEF) CFG[g] = Object.assign({}, DEF[g], CFG[g] || {});

// ---------- Spielstand ----------
const S0 = {step:'prolog', players:2, sim:false, got:0, k1:null, k3:null, k2hints:0, k2light:false,
  hacked:0, legs:0, turn:0, turnLog:[], wall:{}, score:null, points:null, defPct:null, firePct:null,
  k7:[], quiz:{}, quizSeed:0, team:'', urkId:null};
let S = Object.assign({}, S0, load('chs1-state', {}));
const keep = () => save('chs1-state', S);
const LETTERS = 'CIVITAS';

// ---------- Ton ----------
let AC = null;
function ac() { if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AC = new C(); } if (AC.state === 'suspended') AC.resume(); return AC; }
function play(notes, type) { const a = ac(); if (!a) return 0; let t = a.currentTime + .05; const t0 = t;
  for (const [f, d] of notes) { if (f) { const o = a.createOscillator(), fl = a.createBiquadFilter(), g = a.createGain(); o.type = type || 'sawtooth'; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = f * 3.5;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.32, t + .05); g.gain.setValueAtTime(.32, Math.max(t + .06, t + d - .07)); g.gain.linearRampToValueAtTime(0, t + d);
    o.connect(fl); fl.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + .02); } t += d + .07; }
  return (t - t0) * 1000; }
const MEL = {
  N: {name:'Klostertor (Nord)', deg:0, notes:[[392,.8],[0,.2],[392,.8]], desc:'zwei lange Töne'},
  O: {name:'Johannistor (Ost)', deg:90, notes:[[523,.18],[523,.18],[659,.8]], desc:'kurz – kurz – lang'},
  S: {name:'Chemnitzer Tor (Süd)', deg:180, notes:[[294,.45],[440,.45],[294,.7]], desc:'tief – hoch – tief'},
  W: {name:'Nikolaitor (West)', deg:270, notes:[[587,.35],[494,.35],[392,.75]], desc:'drei Töne absteigend'},
  F: {name:'Feuer!', notes:[[880,.14],[660,.14],[880,.14],[660,.14],[880,.14],[660,.14],[880,.14],[660,.14],[0,.25],[880,.14],[660,.14],[880,.14],[660,.14]], desc:'schnelles Sturmläuten'}
};
const beep = () => { play([[1046,.12],[0,.05],[1318,.18]], 'sine'); vib([120,60,120]); };
const splash = () => { play([[392,.12],[523,.12],[659,.12],[784,.3]], 'triangle'); vib(200); };
const fanfare = () => play([[523,.15],[659,.15],[784,.15],[1046,.5]], 'triangle');

// ---------- Sensoren ----------
const Sens = {subs:new Set(), g:[0,0,9.81], on:false, t:0, last:null,
  async ask() { try {
      if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') { const r = await DeviceMotionEvent.requestPermission(); if (r !== 'granted') { toast('Bewegungssensoren nicht erlaubt'); return false; } }
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') { try { await DeviceOrientationEvent.requestPermission(); } catch (e) {} }
    } catch (e) { toast('Sensor-Erlaubnis fehlgeschlagen: ' + e.message); return false; }
    ac(); if (!this.on) { addEventListener('devicemotion', e => this.h(e)); this.on = true; } return true; },
  h(e) { const t = performance.now(), dt = this.t ? Math.min(.1, (t - this.t) / 1000) : .016; this.t = t;
    const a = e.accelerationIncludingGravity || {}, ax = a.x || 0, ay = a.y || 0, az = a.z || 0, k = .12, g = this.g;
    g[0] += (ax - g[0]) * k; g[1] += (ay - g[1]) * k; g[2] += (az - g[2]) * k;
    const gm = Math.hypot(g[0], g[1], g[2]) || 1;
    const tilt = Math.acos(Math.min(1, Math.abs(g[2]) / gm)) * 180 / Math.PI;
    const la = e.acceleration; const lin = (la && la.x != null) ? Math.hypot(la.x, la.y, la.z) : Math.abs(Math.hypot(ax, ay, az) - 9.81);
    const r = e.rotationRate || {}, w = [r.alpha || 0, r.beta || 0, r.gamma || 0], rot = Math.hypot(w[0], w[1], w[2]);
    const vert = (ax * g[0] + ay * g[1] + az * g[2]) / gm - gm;
    const d = {t, dt, gz:g[2], gm, tilt, lin, rot, w, vert}; this.last = d; for (const f of this.subs) f(d); },
  sub(f) { this.subs.add(f); return () => this.subs.delete(f); }};
function SwingTracker() { return {ref:null, list:[], act:false, I:[0,0,0], peak:0,
  feed(d, c) { if (!this.act && d.rot > c.start) { this.act = true; this.I = [0,0,0]; this.peak = 0; }
    if (this.act) { for (let i = 0; i < 3; i++) this.I[i] += d.w[i] * d.dt; this.peak = Math.max(this.peak, d.rot);
      if (d.rot < c.end) { this.act = false; const arc = Math.hypot(...this.I); if (arc < 25) return null;
        if (!this.ref) this.ref = this.I.map(x => x / arc);
        const s = Math.sign(this.I[0] * this.ref[0] + this.I[1] * this.ref[1] + this.I[2] * this.ref[2]) || 1;
        const sw = {s, arc, peak:this.peak}; this.list.push(sw); return sw; } } return null; },
  liveArc() { return this.act ? Math.hypot(...this.I) : 0; },
  fastDir() { const m = {1:[], '-1':[]}; for (const x of this.list) m[x.s].push(x.peak); const av = a => a.length ? a.reduce((p, q) => p + q, 0) / a.length : -1; return av(m[1]) >= av(m['-1']) ? 1 : -1; },
  valid(c, from) { const f = this.fastDir(); return this.list.slice(from || 0).filter(x => x.s === f && x.arc >= c.minArc); }}; }

// ---------- GPS ----------
const Geo = {id:null, fix:null, subs:new Set(),
  start() { if (this.id != null) return true; if (!navigator.geolocation) { toast('Kein GPS verfügbar'); return false; }
    this.id = navigator.geolocation.watchPosition(p => { const c = p.coords; this.fix = {lat:c.latitude, lon:c.longitude, acc:c.accuracy, t:Date.now()}; for (const f of this.subs) f(this.fix); },
      e => toast('GPS: ' + e.message), {enableHighAccuracy:true, maximumAge:0, timeout:20000}); return true; },
  sub(f) { this.subs.add(f); return () => this.subs.delete(f); }};
function origin(sec) { return new Promise(res => { const pts = []; let t1 = 0; const first = Date.now();
  const off = Geo.sub(c => { if (c.acc <= CFG.gps.maxAcc) { pts.push(c); if (!t1) t1 = Date.now(); } });
  const id = setInterval(() => { const now = Date.now(); if ((t1 && now - t1 >= sec * 1000) || now - first > 30000) { clearInterval(id); off();
    if (!pts.length && Geo.fix) pts.push(Geo.fix); if (!pts.length) return res(null);
    res({lat:pts.reduce((s, p) => s + p.lat, 0) / pts.length, lon:pts.reduce((s, p) => s + p.lon, 0) / pts.length}); } }, 250); }); }
function rel(o, c) { const dy = (c.lat - o.lat) * 110540, dx = (c.lon - o.lon) * 111320 * Math.cos(o.lat * Math.PI / 180); return {d:Math.hypot(dx, dy), b:(Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360}; }
const angDiff = (a, b) => Math.abs(((a - b + 540) % 360) - 180);

// ---------- Mauer (versteckter Algorithmus) ----------
const N = 7, GATES = {'0,3':'Kloster­tor', '3,6':'Johannis­tor', '6,3':'Chemn. Tor', '3,0':'Nikolai­tor'};
const RIVER = new Set(['1,0','2,0','4,0','5,0','6,0']), NE = new Set(['0,4','0,5','0,6','1,6','2,6']);
const RING = []; for (let c = 0; c < N; c++) RING.push([0, c]); for (let r = 1; r < N; r++) RING.push([r, N - 1]); for (let c = N - 2; c >= 0; c--) RING.push([N - 1, c]); for (let r = N - 2; r > 0; r--) RING.push([r, 0]);
const key = p => p[0] + ',' + p[1];
const GATEIDX = RING.map((p, i) => GATES[key(p)] ? i : -1).filter(i => i >= 0);
const WALL = RING.map((p, i) => ({k:key(p), i})).filter(x => !GATES[x.k]);
function weight(x) { const L = RING.length; let dt = 99; for (const g of GATEIDX) { const d = Math.abs(g - x.i); dt = Math.min(dt, d, L - d); }
  let w = dt === 1 ? 1.8 : dt === 2 ? 1.3 : 1; if (RIVER.has(x.k)) w *= .5; if (NE.has(x.k)) w *= 1.1; return w; }
function fh(h) { const sig = 1 / (1 + Math.exp(-(h - 4) / .7)); return sig * (1 + .35 * Math.log1p(Math.max(0, h - 4))); }
function wallScore(wall) { let W = 0, M = 0; const s = {};
  for (const x of WALL) { const v = wall[x.k] || {h:0, d:0}; s[x.k] = fh(+v.h || 0) * (+v.d || 0); const w = weight(x); W += w; M += w * s[x.k]; }
  const mean = M / W; if (mean <= 0) return 0; let weak = 0; for (const x of WALL) weak = Math.max(weak, weight(x) * Math.max(0, .6 * mean - s[x.k]) / mean);
  const SS = mean * Math.exp(-2.5 * weak); return 40 * (1 - Math.exp(-SS / 2.2)); }
const wallCost = wall => WALL.reduce((t, x) => { const v = wall[x.k] || {h:0, d:0}; return t + 10 * (+v.h || 0) * (+v.d || 0); }, 0);
const rawStones = () => Math.min(S.hacked, S.legs * CFG.carry.perLeg);
const scaledStones = () => Math.round(rawStones() * 4 / Math.max(1, S.players));
const material = () => scaledStones() * CFG.build.unit;

// ---------- Ablauf ----------
let cleanup = []; const clean = () => { cleanup.forEach(f => { try { f(); } catch (e) {} }); cleanup = []; };
const every = (f, ms) => { const id = setInterval(f, ms); cleanup.push(() => clearInterval(id)); };
const ORDER = ['prolog','spieler','k1','k1p','k1e','k2','k2p','k2e','k3','k3p','k3e','k4','k4q','k4w','k4e','k5','k5p','k5e','k6','k6p','k6e','k7','k7p','k7e','fin','epi','quiz','bye','urk'];
const STEPNAME = {prolog:'Prolog', k1:'Kapitel 1', k2:'Kapitel 2', k3:'Kapitel 3', k4:'Kapitel 4', k4q:'Kapitel 4: Steine', k4w:'Kapitel 4: Mauer', k5:'Kapitel 5', k5p:'Kapitel 5: Angriff', k6:'Kapitel 6', k6p:'Kapitel 6: Eimerkette', k7:'Kapitel 7', k7p:'Kapitel 7: Bleichwiese', fin:'Finale', epi:'Epilog', urk:'Urkunde'};
const R = {};
function go(step) { clean(); S.step = step; keep(); chronik(); (R[step] || R.prolog)(); scrollTo(0, 0); }
const next = () => go(ORDER[ORDER.indexOf(S.step) + 1]);
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { e.preventDefault(); go(b.dataset.go); } const n = e.target.closest('[data-next]'); if (n) { e.preventDefault(); next(); } });

function chronik() { $('#chronik').innerHTML = [...LETTERS].map((l, i) => `<i class="${i < S.got ? '' : 'e'}">${i < S.got ? l : '·'}</i>`).join(''); }
function award(i) { if (S.got < i + 1) { S.got = i + 1; keep(); chronik(); fanfare(); } }

// ---------- Bausteine für Szenen ----------
const IMG = {
  dilich: ['assets/img/dilich-1628.jpg', 'Wilhelm Dilich, Ansicht von Chemnitz, um 1628'],
  merian: ['assets/img/merian-1650.jpg', 'Matthäus Merian, Chemnitz, 1650'],
  aster: ['assets/img/aster-1789.jpg', 'F. G. Aster, Grundriss von Chemnitz, 1789 (Staatsbibliothek zu Berlin)'],
  schreib: ['assets/img/schreibstube.webp', 'Schreibstube (Zeichnung)'],
  stein: ['assets/img/steinbruch.webp', 'Steinbruch (Zeichnung)'],
  turm: ['assets/img/tuermer.webp', 'Der Türmer (Zeichnung)'],
  privileg: ['assets/img/bleichprivileg.webp', 'Bleichprivileg 1357 (Nachgestaltung für das Spiel)']
};
function pic(k, cls, pos) { const [src, cap] = IMG[k]; return `<figure class="pic ${cls || ''}"><img src="${src}" alt="${esc(cap)}" style="${pos ? 'object-position:' + pos : ''}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`; }
const AV = {jung:'assets/img/kilian-jung.webp', alt:'assets/img/kilian-alt.webp'};
function say(paras, who) { return `<div class="say"><div class="av" style="background-image:url(${AV[who || 'jung']})" aria-hidden="true"></div><div class="bub"><b class="who">Kilian</b>${paras.map(p => `<p>${esc(p)}</p>`).join('')}</div></div>`; }
const erz = t => `<p class="erz">${esc(t)}</p>`;
const info = t => `<details class="info"><summary>Was ist daran historisch?</summary><p>${esc(t)}</p></details>`;
const head = (c) => `<div class="kicker">${esc(c.titel.split(':')[0])} · ${esc(c.jahr)}</div><h1>${esc(c.titel.split(': ')[1])}</h1>`;
const letter = (i, txt) => `<div class="letter"><div class="L">${LETTERS[i]}</div><div><b>Kilians Chronik</b><br>${esc(txt || 'Kilian schreibt einen neuen Buchstaben in seine Chronik.')}</div></div>`;
const simRow = btns => S.sim ? `<div class="row" style="margin-top:8px">${btns.map(([id, t]) => `<button class="sim" id="${id}">${t}</button>`).join('')}</div>` : '';
const who = () => ORDER.indexOf(S.step) >= ORDER.indexOf('k4') ? 'alt' : 'jung';

// =========================================================
// Prolog
R.prolog = () => {
  $('#app').innerHTML = `<div class="kicker">Spiel 1 · 1136–1357</div><h1>Vom Kloster zur Stadt</h1>
  <figure class="pic duo" style="background-image:linear-gradient(rgba(243,234,215,.35),rgba(243,234,215,.35)),url(assets/img/dilich-1628.jpg)"><img src="assets/img/kilian-jung.webp" alt="Kilian, ein Junge im braunen Wollkittel, winkt"><figcaption>Kilian · Hintergrund: Dilich um 1628</figcaption></figure>
  ${say(T.prolog.kilian)}
  <div class="card">${T.prolog.hinweis.map(p => `<p>${esc(p)}</p>`).join('')}<button data-next>Start</button></div>`;
};
R.spieler = () => {
  $('#app').innerHTML = `<h1>Bevor es losgeht</h1>${say([T.prolog.frage])}
  <div class="card"><label for="pl"><b>Anzahl Spieler</b></label>
  <div class="row" style="margin:8px 0"><button class="s" id="mi" style="min-width:56px">−</button><span class="mid" id="pv">${S.players}</span><button class="s" id="pl" style="min-width:56px">+</button></div>
  <p class="mut">Ihr könnt auch allein spielen. Die Sportaufgaben werden auf die Spielerzahl umgerechnet.</p>
  <p class="mut">Tipp: Die Seite braucht später Bewegungssensoren und GPS. Erlaubt beides, wenn das Handy fragt.</p>
  <button id="ok">Los geht's</button></div>`;
  const upd = d => { S.players = Math.max(1, Math.min(12, S.players + d)); keep(); $('#pv').textContent = S.players; };
  $('#mi').onclick = () => upd(-1); $('#pl').onclick = () => upd(1);
  $('#ok').onclick = () => { ac(); toast(T.prolog.los); play([[523,.2],[659,.2],[784,.4]], 'triangle'); next(); };
};

// =========================================================
// Kapitel 1: Tagesplan
const K1 = {
  slots: [[390,60],[465,75],[555,75],[705,15],[765,135],[915,165],[1140,45]],
  fixed: [[360,390,'Laudes'],[450,465,'Prim'],[540,555,'Terz'],[630,705,'Gründungszeremonie','zer'],[720,735,'Sext'],[735,765,'Mittagessen'],[900,915,'Non'],[1080,1110,'Vesper'],[1110,1140,'Abendessen'],[1185,1215,'Komplet']],
  tasks: {
    Steine:['Steine für den Kirchenbau schleppen',120,''], Brot:['Brot backen',90,'Ofen erst nach dem Mittagessen heiß'], Kraeuter:['Kräutergarten jäten',75,''],
    Kerzen:['Kerzen ziehen',60,'vor der Vesper fertig'], Wasser:['Wasser vom Fluss holen',45,'vor dem Brotbacken'], Pergament:['Pergament glätten',45,'nach dem Tinte anrühren'],
    Ziegen:['Ziegen melken',30,'vor der Terz'], Fegen:['Kirche fegen',30,'vor der Zeremonie'], Betten:['Gästebetten richten',30,'vor der Zeremonie'],
    Huehner:['Hühner füttern',15,''], Tinte:['Tinte anrühren',15,''], Tische:['Tische decken',15,'direkt vor dem Mittagessen']
  }
};
const hm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
function k1order(list) { // innerhalb eines Zeitfensters sinnvoll sortieren
  const pr = n => ({Wasser:0, Tinte:0, Ziegen:0, Fegen:1, Betten:1, Brot:2, Pergament:2})[n] ?? 1;
  return [...list].sort((a, b) => pr(a) - pr(b)); }
function k1check(pl) { const F = T.k1.fehler;
  const where = {}; pl.forEach((l, i) => l.forEach(n => where[n] = i));
  if (Object.keys(where).length < 12) return F.fehlt;
  for (let i = 0; i < 7; i++) { const s = pl[i].reduce((a, n) => a + K1.tasks[n][1], 0); if (s !== K1.slots[i][1]) return F.luecke; }
  if (where.Ziegen > 1) return F.ziegen;
  if (where.Betten > 2) return F.zerem;
  if (where.Fegen > 2) return F.fegen;
  if (where.Tische !== 3) return F.tische;
  if (where.Brot < 4) return F.brot;
  if (where.Wasser > where.Brot) return F.wasser;
  if (where.Tinte > where.Pergament) return F.tinte;
  if (where.Kerzen > 5) return F.kerzen;
  return null; }
R.k1 = () => { const c = T.k1;
  $('#app').innerHTML = head(c) + pic('dilich', '', '88% 50%') + erz(c.erz) + say(c.kilian) + `<button data-next>Tag planen</button>`; };
R.k1p = () => { const c = T.k1; if (!S.k1) { S.k1 = [[], [], [], [], [], [], []]; keep(); } let sel = null;
  const draw = () => { const pl = S.k1, placed = new Set(pl.flat());
    const items = [...K1.fixed.map(f => ({t:f[0], h:`<div class="fix ${f[3] || ''}"><b>${hm(f[0])}–${hm(f[1])}</b>${f[2]}</div>`})),
      ...K1.slots.map((s, i) => { const sum = pl[i].reduce((a, n) => a + K1.tasks[n][1], 0); let t = s[0];
        const cards = k1order(pl[i]).map(n => { const st = t; t += K1.tasks[n][1]; return `<button class="chip placed" data-rm="${n}">${hm(st)} ${esc(K1.tasks[n][0])}<small>${K1.tasks[n][1]} Min.</small></button>`; }).join('');
        return {t:s[0], h:`<div class="slot ${sum === s[1] ? 'full' : sum > s[1] ? 'over' : ''}" data-slot="${i}"><div class="hd"><b>${hm(s[0])}–${hm(s[0] + s[1])} frei</b><span>${sum} / ${s[1]} Min.</span></div><div class="bar"><i style="width:${Math.min(100, sum / s[1] * 100)}%"></i></div><div class="chips">${cards || '<span class="mut">Karte wählen, dann hier tippen</span>'}</div></div>`}; })]
      .sort((a, b) => a.t - b.t).map(x => x.h).join('');
    const pool = Object.keys(K1.tasks).filter(n => !placed.has(n)).map(n => `<button class="chip ${sel === n ? 'on' : ''}" data-pick="${n}">${esc(K1.tasks[n][0])} · ${K1.tasks[n][1]} Min.<small>${esc(K1.tasks[n][2] || 'keine Regel')}</small></button>`).join('');
    $('#app').innerHTML = head(c) + `<div class="task">${esc(c.aufgabe)}</div>
    <div class="card"><h3>Kilians Wachstafel</h3><div class="chips">${pool || '<span class="ok">Alle Arbeiten sind eingeplant.</span>'}</div></div>
    <div class="day">${items}</div><p class="msg" id="msg"></p><button id="chk">Tagesplan prüfen</button> <button class="s" id="rs">Alles zurücklegen</button>`;
    $$('[data-pick]').forEach(b => b.onclick = () => { sel = sel === b.dataset.pick ? null : b.dataset.pick; draw(); });
    $$('[data-slot]').forEach(el => el.onclick = e => { if (e.target.closest('[data-rm]')) return; if (!sel) { toast('Wählt zuerst eine Karte von der Wachstafel.'); return; } S.k1[+el.dataset.slot].push(sel); sel = null; keep(); draw(); });
    $$('[data-rm]').forEach(b => b.onclick = () => { const n = b.dataset.rm; S.k1 = S.k1.map(l => l.filter(x => x !== n)); keep(); draw(); });
    $('#rs').onclick = () => { S.k1 = [[], [], [], [], [], [], []]; keep(); draw(); };
    $('#chk').onclick = () => { const err = k1check(S.k1); const m = $('#msg');
      if (err) { m.className = 'msg no'; m.textContent = '„' + err + '“'; vib(200); } else { award(0); next(); } };
  }; draw(); };
R.k1e = () => { const c = T.k1;
  $('#app').innerHTML = head(c) + say(c.ende) + letter(0, c.chronik) + info(c.info) + `<button data-next>${esc(c.weiter)}</button>`; };

// =========================================================
// Kapitel 2: Die radierte Urkunde
const K2W = [["donec","bis, solange bis"],["fratres","die Brüder (Mönche)"],["per se","selbst"],["regere","verwalten, lenken"],["valeant","sie können"],["advocatia","die Vogtei (der weltliche Schutz)"],["donamus","wir schenken"],["possidendam","zu besitzen"],["marchio","der Markgraf"],["et","und"],["heredibus","den Erben"],["eius","seinen"],["in perpetuum","für immer"],["tenendam","zu halten"],["forum","der Markt"],["locus","der Ort"]];
function lev(a, b) { const m = a.length, n = b.length; let p = Array.from({length:n + 1}, (_, j) => j);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
R.k2 = () => { const c = T.k2;
  $('#app').innerHTML = head(c) + pic('schreib') + erz(c.erz) + say(c.kilian) + `<button data-next>Urkunde untersuchen</button>`; };
R.k2p = () => { const c = T.k2;
  $('#app').innerHTML = head(c) + `<div class="task">${esc(c.aufgabe)}</div>
<div class="urk ${S.k2light ? 'light' : ''}" id="urk"><article class="parch" aria-label="Urkunde König Konrads III., nachgestaltet">
<p class="elong hand"><svg class="chrismon" viewBox="0 0 60 40" aria-hidden="true"><path d="M8 4c18 2 30 10 30 18S26 38 10 36" fill="none" stroke="#2a1a0e" stroke-width="3.2"/><path d="M30 2v36M20 20h20M24 10l12 20M36 10 24 30" stroke="#2a1a0e" stroke-width="2.2"/></svg><span>In nomine sancte et individue trinitatis. Cunradus divina favente clementia Romanorum rex secundus.</span></p>
<p class="pbody hand">Notum sit omnibus Christi fidelibus tam futuris quam presentibus, quod nos monasterium sancte Marie in loco, qui dicitur Kamenicz, a predecessore nostro Lothario imperatore augusto fundatum et dotatum regia auctoritate confirmamus. Forum quoque publicum eidem loco concedimus et sub nostram tuitionem suscipimus. Advocatiam autem marchioni Cunrado a predecessoribus nostris commissam nos etiam commendamus, <span class="rasur"><span class="under" aria-hidden="true">et her<b>e</b>dibus eius in perp<b>e</b>tuum tenendam</span><span class="over">donec fratres per se regere valeant dictam advocatiam, quam eisdem regia donamus potestate ex integro et libere possidendam.</span></span>Huius rei testes sunt: Fredericus Magdeburgensis archiepiscopus, Embrico et alii quam plures.</p>
<div class="foot"><div class="sig hand">Signum domni Cunradi Romanorum regis secundi.
<svg class="mono hand2" viewBox="0 0 120 120" aria-label="Monogramm des Königs"><g fill="none" stroke="#2a1a0e" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"><path d="M61 8c-2 30 1 70-1 104M14 61c30-3 62 2 92-2"/><path d="M15 30c-2 20 1 40-1 60M105 31c2 20-1 40 1 59"/><path d="M34 26c-14 0-18 10-18 14M86 26c14 0 18 10 18 14"/><path d="M38 96l22-30 22 30"/></g><g font-family="Mea Culpa,cursive" font-size="15" fill="#2a1a0e"><text x="64" y="22">C</text><text x="2" y="24">V</text><text x="108" y="24">N</text><text x="64" y="54">R</text><text x="40" y="78">A</text><text x="72" y="78">D</text><text x="64" y="118">S</text></g></svg>
Data anno dominice incarnationis MCXLIII, indictione VI, regnante Cunrado Romanorum rege secundo. Actum Cize feliciter. Amen.</div>
<svg class="seal hand2" viewBox="0 0 160 160" aria-label="Rotes Wachssiegel mit thronendem König"><defs><radialGradient id="wx" cx="40%" cy="35%"><stop offset="0" stop-color="#d0322f"/><stop offset=".7" stop-color="#9a1418"/><stop offset="1" stop-color="#6b0b0e"/></radialGradient><path id="cc" d="M80 80m-58 0a58 58 0 1 1 116 0a58 58 0 1 1-116 0"/></defs>
<path d="M80 6c22 1 40 6 54 22s21 34 19 54-10 40-27 53-38 20-58 17S31 141 19 125 3 92 7 70 26 25 45 14 64 5 80 6z" fill="url(#wx)"/><circle cx="80" cy="80" r="50" fill="none" stroke="#5e0a0c" stroke-width="2.5"/>
<text font-family="Mea Culpa,cursive" font-size="12.5" fill="#f3b3a8" letter-spacing="1"><textPath href="#cc">+ SI' CVNRADI REGIS ROMANORVM +</textPath></text>
<g stroke="#5e0a0c" stroke-width="3" fill="none" stroke-linecap="round"><path d="M62 112h36M66 112v-18h28v18"/><circle cx="80" cy="56" r="9"/><path d="M72 46l4-8 4 6 4-6 4 8"/><path d="M80 65v28M80 72l-16 10M80 72l14 8"/><path d="M62 82v-26"/><path d="M58 56l4-7 4 7"/><circle cx="96" cy="82" r="5"/></g></svg>
</div></article></div>
<div class="card"><div class="row"><button class="s" id="lamp" ${S.k2hints ? '' : 'hidden'}>${S.k2light ? 'Streiflicht aus' : 'Streiflicht an'}</button></div>
<form id="f" class="row" style="margin-top:8px"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Lateinischer Wortlaut unter der Rasur" style="flex:1 1 240px"><button type="submit">Prüfen</button></form>
<p class="msg" id="msg"></p>
<details><summary><b>Wortliste Latein – Deutsch</b></summary><ul class="words">${K2W.map(([a, b]) => `<li><i>${a}</i> – ${b}</li>`).join('')}</ul></details>
<div id="hints"></div><button class="s" id="more"></button>
<p class="mut" style="font-size:13px">Nachgestaltung für das Spiel. Echt sind Aussteller, Jahr, Ort Zeitz, Erzbischof Friedrich von Magdeburg als Zeuge, das gefälschte Siegel mit seiner Umschrift und die überschriebene Stelle „donec … possidendam“. Der übrige lateinische Text und der radierte Wortlaut darunter sind für das Rätsel erfunden.</p></div>`;
  const hints = () => { $('#hints').innerHTML = c.hinweise.slice(0, S.k2hints).map(h => `<p class="hint">${esc(h)}</p>`).join(''); $('#more').hidden = S.k2hints >= c.hinweise.length; $('#more').textContent = S.k2hints ? 'Noch ein Hinweis' : 'Hilfe'; $('#lamp').hidden = !S.k2hints; }; hints();
  $('#more').onclick = () => { S.k2hints++; keep(); hints(); };
  $('#lamp').onclick = () => { S.k2light = !S.k2light; keep(); $('#urk').classList.toggle('light', S.k2light); $('#lamp').textContent = S.k2light ? 'Streiflicht aus' : 'Streiflicht an'; };
  $('#f').onsubmit = e => { e.preventDefault(); const v = $('#ans').value.toLowerCase().replace(/[^a-z]/g, ''); const d = lev(v, 'etheredibuseiusinperpetuumtenendam'); const m = $('#msg');
    if (d <= 4) { award(1); next(); } else if (d <= 8) { m.className = 'msg no'; m.textContent = c.fast; } else { m.className = 'msg no'; m.textContent = c.falsch; vib(200); } };
  // Handschrift-Effekt: Wörter leicht versetzen
  let r = 11; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  const walk = n => { for (const ch of [...n.childNodes]) { if (ch.nodeType === 3) { const f = document.createDocumentFragment(); ch.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) { f.append(t); return; } const sp = document.createElement('span'); sp.className = 'w'; sp.textContent = t; sp.style.transform = `translateY(${((rnd() - .5) * 2.4).toFixed(2)}px) rotate(${((rnd() - .5) * 1.6).toFixed(2)}deg)`; sp.style.opacity = (.82 + rnd() * .18).toFixed(2); f.append(sp); }); ch.replaceWith(f); } else if (ch.nodeType === 1 && ch.tagName !== 'svg' && !ch.classList.contains('rasur') && !ch.classList.contains('under')) walk(ch); } };
  $$('.pbody,.elong span,.sig,.over').forEach(walk);
};
R.k2e = () => { const c = T.k2;
  $('#app').innerHTML = head(c) + say(c.ende) + letter(1) + info(c.info) + `<button data-next>Weiter</button>`; };

// =========================================================
// Kapitel 3: Wer wohnt wo?
const K3 = (() => {
  const LM = {'0,3':'Kloster­tor','1,2':'Kirche','1,3':'Rathaus','2,0':'Nikolai­tor','2,2':'Markt','2,3':'Markt','2,5':'Johannis­tor','4,2':'Chemnitzer Tor'};
  const NAME = {'0,3':'Klostertor','1,2':'Kirche','1,3':'Rathaus','2,0':'Nikolaitor','2,2':'Markt','2,3':'Markt','2,5':'Johannistor','4,2':'Chemnitzer Tor'};
  const P = ['Pfarrer','Küster','Lehrer','Torwächter Klostertor','Torwächter Nikolaitor','Torwächter Johannistor','Torwächter Chemnitzer Tor','Ratsherr','Tuchhändler','Goldschmied','Apotheker','Gerber','Färber','Brauer','Bader','Müller','Bäcker','Schmied','Wirt','Seiler','Fleischer','Schuster'];
  const d = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
  const lm = n => Object.keys(NAME).filter(k => NAME[k] === n).map(k => k.split(',').map(Number));
  const md = (p, n) => Math.min(...lm(n).map(q => d(p, q)));
  const gd = p => Math.min(...['Klostertor','Nikolaitor','Johannistor','Chemnitzer Tor'].map(g => md(p, g)));
  const river = p => p[1] === 0 || p[0] === 4, wall = p => p[0] === 0 || p[0] === 4 || p[1] === 0 || p[1] === 5;
  const TW = {'Torwächter Klostertor':'Klostertor','Torwächter Nikolaitor':'Nikolaitor','Torwächter Johannistor':'Johannistor','Torwächter Chemnitzer Tor':'Chemnitzer Tor'};
  const GR = [
    ['Pfarrer und Küster direkt neben der Kirche, der Lehrer höchstens 2 Felder davon.', A => md(A.Pfarrer, 'Kirche') === 1 && md(A['Küster'], 'Kirche') === 1 && md(A.Lehrer, 'Kirche') <= 2],
    ['Jeder der 4 Torwächter direkt neben seinem Tor.', A => Object.keys(TW).every(t => md(A[t], TW[t]) === 1)],
    ['Ratsherr direkt neben dem Rathaus; Tuchhändler und Goldschmied direkt am Markt; Apotheker höchstens 2 Felder vom Markt.', A => md(A.Ratsherr, 'Rathaus') === 1 && md(A['Tuchhändler'], 'Markt') === 1 && md(A.Goldschmied, 'Markt') === 1 && md(A.Apotheker, 'Markt') <= 2],
    ['Gerber, Färber, Brauer, Bader und Müller am Fluss.', A => ['Gerber','Färber','Brauer','Bader','Müller'].every(n => river(A[n])), 'fluss'],
    ['Bäcker höchstens 2 Felder vom Markt.', A => md(A['Bäcker'], 'Markt') <= 2],
    ['Schmied und Wirt direkt neben einem Tor.', A => gd(A.Schmied) === 1 && gd(A.Wirt) === 1],
    ['Seiler an der Mauer.', A => wall(A.Seiler)],
    ['Gerber, Färber und Fleischer mindestens 3 Felder von Ratsherr, Tuchhändler, Goldschmied und Apotheker.', A => ['Gerber','Färber','Fleischer'].every(a => ['Ratsherr','Tuchhändler','Goldschmied','Apotheker'].every(b => d(A[a], A[b]) >= 3)), 'gestank'],
    ['Bäcker, Schmied und Brauer nie direkt nebeneinander.', A => d(A['Bäcker'], A.Schmied) > 1 && d(A['Bäcker'], A.Brauer) > 1 && d(A.Schmied, A.Brauer) > 1],
    ['Fleischer und Schuster direkt neben dem Gerber.', A => d(A.Fleischer, A.Gerber) === 1 && d(A.Schuster, A.Gerber) === 1]
  ];
  const ZR = [
    ['Wirt neben dem Brauer.', A => d(A.Wirt, A.Brauer) === 1],
    ['Wirt mindestens 4 Felder vom Pfarrer.', A => d(A.Wirt, A.Pfarrer) >= 4, 'wirt'],
    ['Bader und Müller keine Nachbarn.', A => d(A.Bader, A['Müller']) !== 1],
    ['Lehrer neben dem Apotheker.', A => d(A.Lehrer, A.Apotheker) === 1],
    ['Tuchhändler direkt am Johannistor.', A => md(A['Tuchhändler'], 'Johannistor') === 1],
    ['Bader höchstens 2 Felder vom Torwächter am Johannistor.', A => d(A.Bader, A['Torwächter Johannistor']) <= 2],
    ['Mühle in Reihe E.', A => A['Müller'][0] === 4],
    ['Fleischer am Fluss.', A => river(A.Fleischer)]
  ];
  const SAY = {
    fluss: 'Färber und Gerber brauchen den Fluss. Ohne Wasser können sie nicht arbeiten.',
    gestank: 'Der Gerber neben dem Tuchhändler? Der bringt mich um, das Tuch riecht danach wochenlang.',
    wirt: 'Der Wirt so nah am Pfarrer? Das gibt jeden Sonntag Ärger.'
  };
  const SHORT = {'Torwächter Klostertor':'Torw. Kloster­tor','Torwächter Nikolaitor':'Torw. Nikolai­tor','Torwächter Johannistor':'Torw. Johannis­tor','Torwächter Chemnitzer Tor':'Torw. Chemn. Tor'};
  return {LM, P, GR, ZR, SAY, SHORT, river};
})();
R.k3 = () => { const c = T.k3;
  $('#app').innerHTML = head(c) + pic('aster', '', '78% 62%') + erz(c.erz) + say(c.kilian) + `<button data-next>Stadtplan öffnen</button>`; };
R.k3p = () => { const c = T.k3; if (!S.k3) { S.k3 = {}; keep(); } let sel = null;
  const draw = () => { const A = S.k3, used = new Set(Object.values(A));
    let g = '<div></div>' + [1,2,3,4,5,6].map(n => `<div class="lab">${n}</div>`).join('');
    for (let r = 0; r < 5; r++) { g += `<div class="lab">${'ABCDE'[r]}</div>`;
      for (let col = 0; col < 6; col++) { const k = r + ',' + col;
        if (K3.LM[k]) g += `<div class="h lm">${K3.LM[k]}</div>`;
        else { const who = Object.keys(A).find(n => A[n] === k);
          g += `<div class="h hs ${K3.river([r, col]) ? 'river' : ''} ${who ? 'filled' : ''} ${sel && !who ? 'tgt' : ''}" data-h="${k}">${who ? esc(K3.SHORT[who] || who) : ''}</div>`; } } }
    const pool = K3.P.filter(n => !A[n]).map(n => `<button class="chip ${sel === n ? 'on' : ''}" data-p="${esc(n)}">${esc(n)}</button>`).join('');
    $('#app').innerHTML = head(c) + `<div class="task">${esc(c.aufgabe)} Spalte 1 und Reihe E liegen am Fluss (blau markiert), alle Randfelder an der Mauer. Abstände zählen waagerecht und senkrecht.</div>
    <div class="town">${g}</div>
    <div class="card"><h3>Berufe (${K3.P.length - Object.keys(A).length} übrig)</h3><div class="chips">${pool || '<span class="ok">Alle Berufe haben ein Haus.</span>'}</div>
    <p class="mut">Beruf antippen, dann ein Haus. Ein belegtes Haus antippen, um den Beruf zurückzunehmen.</p></div>
    <p class="msg" id="msg"></p><button id="chk">Plan dem Vogt zeigen</button> <button class="s" id="rs">Alle zurücknehmen</button>
    <div class="card"><h3>Grundregeln</h3><ol class="rules">${K3.GR.map(x => `<li>${esc(x[0])}</li>`).join('')}</ol><h3>Zusatzregeln</h3><ol class="rules">${K3.ZR.map(x => `<li>${esc(x[0])}</li>`).join('')}</ol></div>`;
    $$('[data-p]').forEach(b => b.onclick = () => { sel = sel === b.dataset.p ? null : b.dataset.p; draw(); });
    $$('[data-h]').forEach(el => el.onclick = () => { const k = el.dataset.h, who = Object.keys(S.k3).find(n => S.k3[n] === k);
      if (who) { delete S.k3[who]; if (sel) S.k3[sel] = k; sel = null; } else if (sel) { S.k3[sel] = k; sel = null; } else toast('Wählt zuerst einen Beruf.');
      keep(); draw(); });
    $('#rs').onclick = () => { S.k3 = {}; keep(); draw(); };
    $('#chk').onclick = () => { const m = $('#msg'); const left = K3.P.length - Object.keys(S.k3).length;
      if (left) { m.className = 'msg no'; m.textContent = `Es fehlen noch ${left} Berufe.`; return; }
      const A = {}; for (const n in S.k3) A[n] = S.k3[n].split(',').map(Number);
      const bad = [...K3.GR, ...K3.ZR].find(x => !x[1](A));
      if (!bad) { award(2); next(); return; }
      m.className = 'msg no'; m.textContent = bad[2] ? '„' + K3.SAY[bad[2]] + '“' : 'Der Vogt runzelt die Stirn: „' + bad[0] + '“ Diese Regel ist noch nicht erfüllt.'; vib(200); };
  }; draw(); };
R.k3e = () => { const c = T.k3;
  $('#app').innerHTML = head(c) + say(c.ende) + letter(2) + info(c.info) + `<button data-next>Weiter</button>`; };

// =========================================================
// Kapitel 4: Steine und Mauer
function countdown(el, then) { let n = 3; el.innerHTML = `<div class="big">${n}</div>`; const id = setInterval(() => { n--; if (n > 0) { el.innerHTML = `<div class="big">${n}</div>`; play([[660,.12]], 'sine'); } else { clearInterval(id); play([[990,.25]], 'sine'); then(); } }, 1000); cleanup.push(() => clearInterval(id)); }
R.k4 = () => { const c = T.k4;
  $('#app').innerHTML = head(c) + pic('aster', '', '40% 45%') + erz(c.erz) + say(c.kilian, 'alt') + `<button data-next>Zum Steinbruch</button>`; };
R.k4q = () => { const c = T.k4, n = S.players, total = n * 2, t = S.turn, done = t >= total;
  const a = rawStones(), b = scaledStones();
  const fertig = fill(n < 4 ? c.fertigWenige : n > 4 ? c.fertigViele : c.fertigVier, {a, b});
  $('#app').innerHTML = head(c) + pic('stein') + `<div class="task">${esc(c.aufgabe)}</div>
  <div class="card"><div class="row" style="gap:26px"><div><div class="mut">Gehauen</div><div class="mid">${S.hacked}</div></div><div><div class="mut">Transportiert</div><div class="mid">${S.legs * CFG.carry.perLeg}</div></div><div><div class="mut">Gebaut</div><div class="mid">${a}</div></div></div></div>
  ${!done ? `<div class="card"><h2>Spieler ${Math.floor(t / 2) + 1}, Durchgang ${t % 2 + 1} von 2</h2><div class="row"><button id="h">Steine hauen</button><button id="c">Steine transportieren</button></div></div>`
    : say([fertig], 'alt') + `<button data-next>Zur Mauerplanung</button>`}
  ${S.turnLog.length ? `<details class="info"><summary>Bisherige Durchgänge</summary><div class="log">${S.turnLog.map(esc).join('\n')}</div></details>` : ''}`;
  if ($('#h')) $('#h').onclick = hackRun; if ($('#c')) $('#c').onclick = carryRun;
};
function afterTurn(stones) { return say([fill(T.k4.nachDurchgang, {n:stones})], 'alt') + `<button data-go="k4q">Zurück zum Steinbruch</button>`; }
function hackRun() { clean(); const c = CFG.hack, tr = SwingTracker(); let stones = 0, end = 0; wake();
  $('#app').innerHTML = `<h1>Steine hauen</h1>${say([T.k4.hauen], 'alt')}<p class="mut">Handy mit beiden Händen wie eine Spitzhacke halten. ${c.dur} Sekunden. Handy gut festhalten, Abstand halten!</p><div class="card" id="box"><button id="go">Los</button> <button class="s" data-go="k4q">Abbrechen</button></div>`;
  const box = $('#box');
  const draw = () => { const v = tr.valid(c); stones = v.reduce((s, x) => s + (x.peak >= c.fast3 ? 3 : x.peak >= c.fast2 ? 2 : 1), 0); const left = Math.max(0, (end - performance.now()) / 1000);
    box.innerHTML = `<div class="row" style="gap:30px"><div><div class="mut">Zeit</div><div class="big">${left.toFixed(0)}</div></div><div><div class="mut">Steine</div><div class="big">${stones}</div></div></div>
    <p>Gültige Schläge: <b>${v.length}</b></p><div class="mut">Schwung</div><div class="meter"><i style="width:${Math.min(100, tr.liveArc() / 1.8)}%"></i></div>${simRow([['sw','Schlag (Test)']])}`;
    if ($('#sw')) $('#sw').onclick = () => { tr.list.push({s:1, arc:130, peak:500}, {s:-1, arc:120, peak:200}); }; };
  $('#go').onclick = async () => { if (!S.sim && !Sens.on && !(await Sens.ask())) return; countdown(box, () => { end = performance.now() + c.dur * 1000;
    const off = Sens.sub(d => tr.feed(d, c)); cleanup.push(off); draw(); every(() => { draw(); if (performance.now() >= end) { off(); finish(); } }, 250); }); };
  function finish() { clean(); S.hacked += stones; S.turnLog.push(`Spieler ${Math.floor(S.turn / 2) + 1}: ${stones} Steine gehauen`); S.turn++; keep(); vib(300); splash();
    box.innerHTML = afterTurn(stones); }
}
function carryRun() { clean(); const c = CFG.carry; let o = null, legs = 0, st = 'load', squats = 0, dropped = false, end = 0, cur = null, msg = ''; wake();
  $('#app').innerHTML = `<h1>Steine transportieren</h1>${say([T.k4.tragen], 'alt')}<p class="mut">Am Start ${c.squats} Kniebeugen machen, dann das Handy flach auf beiden Händen mindestens ${c.away} m weit tragen. Kippt oder ruckelt es zu stark, fällt der Stein. ${c.dur} Sekunden.</p><div class="card" id="box"><button id="go">Startpunkt bestimmen und los</button> <button class="s" data-go="k4q">Abbrechen</button></div>`;
  const box = $('#box');
  const draw = () => { const left = Math.max(0, (end - performance.now()) / 1000); const TX = {load:`Aufladen: Kniebeugen ${squats} / ${c.squats}`, out:dropped ? 'Stein gefallen! Zurück zum Start' : 'Tragen – weg vom Start', back:dropped ? 'Stein gefallen! Zurück zum Start' : 'Abgeliefert! Zurückrennen und neuen Stein holen'}[st];
    box.innerHTML = `<div class="row" style="gap:30px"><div><div class="mut">Zeit</div><div class="big">${left.toFixed(0)}</div></div><div><div class="mut">Steine</div><div class="big">${legs * c.perLeg}</div></div></div>
    <p class="${dropped ? 'bad' : 'ok'}" style="font-size:20px">${TX}</p><p>Entfernung zum Start: <b>${cur ? cur.d.toFixed(0) + ' m' : '–'}</b> ${Geo.fix ? '(GPS ±' + Math.round(Geo.fix.acc) + ' m)' : ''}</p><p class="mut">${msg}</p>
    ${simRow([['sq','Kniebeuge (Test)'],['aw','Weg (Test)'],['bk','Zurück (Test)'],['dr','Stein fällt (Test)']])}`;
    if (S.sim) { $('#sq').onclick = () => squat(); $('#aw').onclick = () => pos(c.away + 5); $('#bk').onclick = () => pos(2); $('#dr').onclick = () => { if (st === 'out') dropped = true; }; } };
  const squat = () => { if (st === 'load') { squats++; play([[700,.08]], 'sine'); if (squats >= c.squats) { st = 'out'; dropped = false; msg = ''; beep(); } } };
  const pos = d => { cur = {d, b:0}; step(); };
  const step = () => { if (!cur) return; if (st === 'out' && cur.d >= c.away) { if (!dropped) { legs++; splash(); } st = 'back'; }
    else if (st === 'back' && cur.d <= c.back) { st = 'load'; squats = 0; dropped = false; }
    else if (st === 'out' && dropped && cur.d <= c.back) { st = 'load'; squats = 0; dropped = false; } };
  $('#go').onclick = async () => { if (!S.sim) { if (!Sens.on && !(await Sens.ask())) return; if (!Geo.start()) return; box.innerHTML = '<p>Startpunkt wird bestimmt … still stehen (bis zu 30 s, bis das GPS genau genug ist).</p>'; o = await origin(CFG.gps.avg); if (!o) { box.innerHTML = '<p class="bad">Kein GPS-Signal. Draußen erneut versuchen.</p><button data-go="k4q">Zurück</button>'; return; } }
    countdown(box, () => { end = performance.now() + c.dur * 1000; let ph = 0, lastSq = 0;
      if (!S.sim) { cleanup.push(Geo.sub(f => { if (f.acc > CFG.gps.maxAcc) return; cur = rel(o, f); step(); }));
        cleanup.push(Sens.sub(d => { if (st === 'load') { if (ph === 0 && d.vert < -c.squatAcc) ph = 1; else if (ph === 1 && d.vert > c.squatAcc && d.t - lastSq > 700) { ph = 0; lastSq = d.t; squat(); } }
          else if (st === 'out' && !dropped && (d.tilt > c.maxTilt || d.lin > c.drop)) { dropped = true; msg = d.tilt > c.maxTilt ? 'Zu schräg gehalten!' : 'Zu starker Ruck!'; vib(400); play([[150,.4]], 'square'); } })); }
      draw(); every(() => { draw(); if (performance.now() >= end) finish(); }, 300); }); };
  function finish() { clean(); const n = legs * c.perLeg; S.legs += legs; S.turnLog.push(`Spieler ${Math.floor(S.turn / 2) + 1}: ${n} Steine transportiert`); S.turn++; keep(); vib(300); splash();
    box.innerHTML = afterTurn(n); }
}
R.k4w = () => { const c = T.k4; let sel = null, result = null; const budget = material();
  const draw = () => { const cost = wallCost(S.wall), over = cost > budget + 1e-9;
    let g = ''; for (let r = 0; r < N; r++) for (let col = 0; col < N; col++) { const k = r + ',' + col;
      if (GATES[k]) g += `<div class="cell gate">${GATES[k]}</div>`;
      else if (WALL.some(x => x.k === k)) { const v = S.wall[k] || {h:0, d:0}; g += `<div class="cell wall ${RIVER.has(k) ? 'river' : ''} ${NE.has(k) ? 'ne' : ''} ${sel === k ? 'sel' : ''}" data-k="${k}"><b>${(+v.h).toFixed(1)} m</b>${(+v.d).toFixed(2)} m</div>`; }
      else g += `<div class="cell in">${r === 3 && col === 3 ? 'Markt' : ''}</div>`; }
    const v = sel ? (S.wall[sel] || {h:0, d:0}) : null;
    $('#app').innerHTML = head(c) + say(c.plan, 'alt') + `<div class="card"><p class="mut">Mauerfeld antippen, Höhe und Dicke einstellen. Kosten pro Feld: Höhe × Dicke × 10. Links liegt der Fluss (blau), oben rechts die Seite Richtung Meißen (orange).</p>
    <div class="row" style="gap:26px"><div><div class="mut">Verbaut</div><div class="mid ${over ? 'bad' : ''}" id="cost">${Math.round(cost)}</div></div><div><div class="mut">Baumaterial</div><div class="mid">${Math.round(budget)}</div></div></div>
    <div class="grid7">${g}</div>
    ${sel ? `<div class="card"><b>Mauerfeld</b>${RIVER.has(sel) ? ' · am Fluss' : ''}
      <div class="adj"><span class="mut">Höhe</span><button class="s pm" data-pm="hh" data-dir="-1">−</button><input type="range" id="hh" min="0" max="12" step="0.1" value="${v.h}"><button class="s pm" data-pm="hh" data-dir="1">+</button><span id="hhv">${(+v.h).toFixed(1)} m</span></div>
      <div class="adj"><span class="mut">Dicke</span><button class="s pm" data-pm="dd" data-dir="-1">−</button><input type="range" id="dd" min="0" max="3" step="0.05" value="${v.d}"><button class="s pm" data-pm="dd" data-dir="1">+</button><span id="ddv">${(+v.d).toFixed(2)} m</span></div>
      <button class="s" id="all">Diese Werte für alle Mauerfelder</button></div>` : '<p class="mut">Tippt ein weißes Mauerfeld an.</p>'}
    <button id="eval" ${over ? 'disabled' : ''}>Mauer prüfen lassen</button></div><div id="res"></div>`;
    if (result != null) showResult();
    $$('.cell.wall').forEach(el => el.onclick = () => { sel = el.dataset.k; result = null; draw(); });
    if (sel) { const live = () => { const h = +$('#hh').value, d = +$('#dd').value; S.wall[sel] = {h, d}; keep(); result = null; $('#res').innerHTML = '';
        $('#hhv').textContent = h.toFixed(1) + ' m'; $('#ddv').textContent = d.toFixed(2) + ' m';
        const cell = document.querySelector(`.cell.wall[data-k="${sel}"]`); if (cell) cell.innerHTML = `<b>${h.toFixed(1)} m</b>${d.toFixed(2)} m`;
        const co = wallCost(S.wall), ov = co > budget + 1e-9; $('#cost').textContent = Math.round(co); $('#cost').classList.toggle('bad', ov); $('#eval').disabled = ov; };
      $('#hh').oninput = live; $('#dd').oninput = live;
      $$('[data-pm]').forEach(b => b.onclick = () => { const el = $('#' + b.dataset.pm), st = +el.step, v = Math.round((+el.value + (+b.dataset.dir) * st) / st) * st; el.value = Math.max(+el.min, Math.min(+el.max, v)).toFixed(2); live(); });
      $('#all').onclick = () => { for (const x of WALL) S.wall[x.k] = {...S.wall[sel]}; keep(); draw(); }; }
    $('#eval').onclick = () => { result = Math.round(wallScore(S.wall) * 100) / 100; S.score = result; keep(); showResult(); $('#res').scrollIntoView({behavior:'smooth'}); };
  };
  const showResult = () => { const p = result, t = p >= 20 ? c.gut : p >= 12 ? c.mittel : c.schwach;
    $('#res').innerHTML = say([t], 'alt') + `<p class="mut">Mauerpunkte: ${p.toFixed(2)} von 40</p><div class="row"><button class="s" id="again">Neu planen</button><button id="build">Diese Mauer bauen</button></div>`;
    $('#again').onclick = () => { result = null; $('#res').innerHTML = ''; scrollTo({top:0, behavior:'smooth'}); };
    $('#build').onclick = () => { S.points = p; keep(); award(3); next(); }; };
  draw(); };
R.k4e = () => { const c = T.k4;
  $('#app').innerHTML = head(c) + pic('aster', '', '40% 45%') + say([c.gebaut], 'alt') + `<p class="mut">Eure Mauer: ${(+(S.points ?? 0)).toFixed(2)} Mauerpunkte.</p>` + letter(3) + info(c.info) + `<button data-next>Weiter</button>`; };

// =========================================================
// Kapitel 5: Verteidigung
const thrTr = SwingTracker();
R.k5 = () => { const c = T.k5;
  $('#app').innerHTML = head(c) + pic('merian', 'dark') + erz(c.erz) + say(c.kilian, 'alt') + `<button data-next>Zur Stadtmitte</button>`; };
R.k5p = () => { const c = T.k5, ct = CFG.thr;
  $('#app').innerHTML = head(c) + `<div class="card"><h2>1. Signale lernen</h2><p>${esc(c.signale)}</p>
  ${['N','O','S','W'].map(k => `<div class="row"><button class="s" data-mel="${k}" style="min-width:230px">${MEL[k].name}</button><span class="mut">${MEL[k].desc}</span></div>`).join('')}</div>
  <div class="card"><h2>2. Steine werfen üben</h2>${say([c.werfen], 'alt')}<button class="s" id="pr">Üben starten</button><div id="prb"></div></div>
  <div class="card"><h2>3. Angriff</h2>${say([c.start], 'alt')}<p class="mut">Stellt euch in die Stadtmitte (Startpunkt), auf einen offenen Platz mit mindestens 40 m Platz in alle Richtungen. ${CFG.def.rounds} Angriffe, jede Richtung mindestens einmal.</p><button id="go">Start</button></div>`;
  $$('[data-mel]').forEach(b => b.onclick = () => play(MEL[b.dataset.mel].notes));
  $('#pr').onclick = async () => { if (!S.sim && !Sens.on && !(await Sens.ask())) return; const from = thrTr.list.length; clean();
    if (!S.sim) cleanup.push(Sens.sub(d => thrTr.feed(d, ct)));
    every(() => { const v = thrTr.valid(ct, from); $('#prb').innerHTML = `<p class="mid">${v.length} Würfe erkannt</p><div class="meter"><i style="width:${Math.min(100, thrTr.liveArc() / 1.5)}%"></i></div>${simRow([['tw','Wurf (Test)']])}`;
      if ($('#tw')) $('#tw').onclick = () => thrTr.list.push({s:1, arc:110, peak:600}, {s:-1, arc:90, peak:250}); }, 300); };
  $('#go').onclick = () => defRun();
};
function seq(n) { const b = ['N','O','S','W']; for (let tries = 0; tries < 500; tries++) { const a = [...b]; while (a.length < n) a.push(b[Math.floor(Math.random() * 4)]);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } if (a.every((x, i) => i === 0 || x !== a[i - 1])) return a; } return b; }
async function defRun() { clean(); const c = CFG.def, ct = CFG.thr; wake();
  if (!S.sim) { if (!Sens.on && !(await Sens.ask())) return; if (!Geo.start()) return; }
  const order = seq(Math.max(4, c.rounds)); let o = null, round = 0, st = '', cur = null, need = 0, from = 0, t0 = 0;
  $('#app').innerHTML = `<h1>Angriff!</h1><div class="card" id="box"></div>`;
  const box = $('#box');
  if (!S.sim) { box.innerHTML = '<p>Startpunkt in der Stadtmitte wird bestimmt … still stehen.</p>'; o = await origin(CFG.gps.avg); if (!o) { box.innerHTML = '<p class="bad">Kein GPS-Signal. Draußen erneut versuchen.</p><button data-go="k5p">Zurück</button>'; return; } }
  t0 = performance.now();
  if (!S.sim) { cleanup.push(Geo.sub(f => { if (f.acc > CFG.gps.maxAcc) return; cur = rel(o, f); step(); })); cleanup.push(Sens.sub(d => { if (st === 'throw') { const sw = thrTr.feed(d, ct); if (sw) step(); } })); }
  function startRound() { const m = MEL[order[round]]; st = 'run'; cur = null; draw(); play(m.notes); }
  function step() { const m = MEL[order[round]];
    if (st === 'run' && cur && cur.d >= c.dist && angDiff(cur.b, m.deg) <= c.dev) { st = 'throw'; need = ct.min + Math.floor(Math.random() * (ct.max - ct.min + 1)); from = thrTr.list.length; beep(); draw(); }
    else if (st === 'throw' && thrTr.valid(ct, from).length >= need) { st = 'back'; beep(); draw(); } }
  const fmt = el => `${Math.floor(el / 60)}:${String(Math.floor(el % 60)).padStart(2, '0')}`;
  function draw() { const m = MEL[order[round]];
    const hd = `<div class="row" style="gap:26px"><div><div class="mut">Angriff</div><div class="mid">${round + 1} / ${order.length}</div></div><div><div class="mut">Zeit</div><div class="mid" id="tm"></div></div></div>`;
    if (st === 'run') box.innerHTML = hd + `<img class="turm" src="${IMG.turm[0]}" alt="Der Türmer bläst ins Horn"><p style="font-size:21px"><b>${esc(T.k5.signal)}</b></p><button class="s" id="rp">Signal nochmal hören</button><p class="mut" id="dbg"></p>${simRow([['ok','Richtiges Tor erreicht (Test)']])}`;
    if (st === 'throw') box.innerHTML = hd + `<p style="font-size:24px" class="bad">${esc(T.k5.amTor)}</p><div class="big" id="cnt"></div><div class="meter"><i id="mt"></i></div>${simRow([['tw','Wurf (Test)']])}`;
    if (st === 'back') { box.innerHTML = hd + `<p style="font-size:21px" class="ok">${esc(T.k5.zurueck)}</p><p id="dbg"></p><button id="nx" disabled>Weiter</button>`;
      $('#nx').onclick = () => { round++; if (round >= order.length) finish(); else startRound(); }; }
    if ($('#rp')) $('#rp').onclick = () => play(m.notes);
    if ($('#ok')) $('#ok').onclick = () => { cur = {d:c.dist + 1, b:m.deg}; step(); cur = {d:0, b:0}; };
    if ($('#tw')) $('#tw').onclick = () => { thrTr.list.push({s:thrTr.fastDir(), arc:110, peak:600}); step(); };
    tick(); }
  function tick() { const m = MEL[order[round]]; if (!m) return; const el = (performance.now() - t0) / 1000; if ($('#tm')) $('#tm').textContent = fmt(el);
    if ($('#dbg')) $('#dbg').textContent = cur ? (st === 'back' ? `Entfernung zur Stadtmitte: ${cur.d.toFixed(0)} m` : `Entfernung von der Stadtmitte: ${cur.d.toFixed(0)} m`) : '';
    if ($('#cnt')) $('#cnt').textContent = `${thrTr.valid(ct, from).length} / ${need}`;
    if ($('#mt')) $('#mt').style.width = Math.min(100, thrTr.liveArc() / 1.5) + '%';
    if ($('#nx')) $('#nx').disabled = !(S.sim || !cur || cur.d <= c.home); }
  every(tick, 300);
  startRound();
  function finish() { clean(); const Tt = (performance.now() - t0) / 1000, p = Tt / c.target, mm = Math.max(0, Math.min(40, S.points ?? 20)) / 40;
    const dmg = .5 * p * (1 - .7 * mm); S.defPct = Math.max(5, Math.min(98, Math.floor(100 * (1 - dmg)))); S.defTime = Tt; keep(); splash(); award(4); go('k5e'); }
}
R.k5e = () => { const c = T.k5, n = S.defPct ?? 60, t = n >= 70 ? c.gut : n >= 40 ? c.mittel : c.schwach;
  $('#app').innerHTML = head(c) + pic('merian', n >= 70 ? '' : 'dark') + `<div class="card" style="text-align:center"><div class="big">${n} %</div><p>der Stadt sind erhalten</p>${S.defTime ? `<p class="mut">Gesamtzeit ${Math.floor(S.defTime / 60)}:${String(Math.floor(S.defTime % 60)).padStart(2, '0')} · Mauerpunkte ${(+(S.points ?? 20)).toFixed(2)}</p>` : ''}</div>` + say([fill(t, {n})], 'alt') + letter(4) + `<button data-next>Weiter</button>`; };

// =========================================================
// Kapitel 6: Eimerkette
R.k6 = () => { const c = T.k6;
  $('#app').innerHTML = head(c) + pic('merian', 'night') + erz(c.erz) + say(c.uebergang, 'alt') + erz(c.nacht) +
  `<div class="card" style="text-align:center"><img class="turm" src="${IMG.turm[0]}" alt="Der Türmer bläst ins Horn"><button id="fm">Türmer-Signal hören</button></div><div id="more" hidden>${say(c.kilian, 'alt')}<button data-next>Zur Eimerkette</button></div>`;
  $('#fm').onclick = () => { ac(); play(MEL.F.notes); vib([200,100,200,100,200]); $('#more').hidden = false; };
};
R.k6p = () => { const c = T.k6;
  $('#app').innerHTML = head(c) + `<div class="card"><h2>So geht die Eimerkette</h2><ol><li>Stellt euch in einer geraden Linie auf, jeweils im Abstand der ausgestreckten Armlängen voneinander (eure ausgestreckten Arme berühren sich gerade noch).</li><li>Das Handy ist der Eimer: flach halten, Bildschirm nach oben, vorsichtig weiterreichen.</li><li>Wer weitergegeben hat, rennt ans Ende und reiht sich wieder ein. Jeder ist pro Runde zweimal dran.</li><li>Die letzte Person gießt aus: Handy einmal kopfüber drehen.</li></ol>
  ${S.players === 1 ? '<p class="mut">Allein spielen: Lauft mit dem „Eimer“ eine Strecke hin und her und gießt am Ende aus.</p>' : ''}</div>
  <div class="card">${say([c.probe], 'alt')}<button class="s" id="pr">Proberunde (${CFG.bucket.practice} s)</button></div>
  <div class="card">${say([c.start], 'alt')}<button id="go">Bereit, Löschen starten</button></div>`;
  $('#pr').onclick = () => bucketRun(true); $('#go').onclick = () => bucketRun(false);
};
async function bucketRun(practice) { clean(); const c = CFG.bucket; wake(); if (!S.sim && !Sens.on && !(await Sens.ask())) return;
  const rounds = practice ? 1 : 3, res = []; let r = 0;
  $('#app').innerHTML = `<h1>${practice ? 'Proberunde' : 'Eimerkette'}</h1><div class="card" id="box"></div>`; const box = $('#box');
  function ready(prev) { box.innerHTML = (prev || '') + `<p><b>${practice ? 'Probiert aus, wie viel Wasser verloren geht. Zählt nicht.' : `Runde ${r + 1} von 3.`}</b> Ziel: ${2 * S.players * c.secPerPass} s.</p><p class="mut">Erste Person hält das Handy flach (Bildschirm oben).</p><button id="st">Start</button>`; $('#st').onclick = () => run(); }
  function run() { clean(); let water = 100, hist = [], t0 = performance.now(), lastJ = 0, flip = 0, done = false;
    const s0 = Sens.last && Math.abs(Sens.last.gz) > 5 ? Math.sign(Sens.last.gz) : 1;
    const lose = (t, x) => { if (x <= 0) return; water = Math.max(0, water - x); hist.push([t, x]); };
    if (!S.sim) cleanup.push(Sens.sub(d => { if (done) return;
      if (Math.sign(d.gz) !== s0 && Math.abs(d.gz) > c.pourG) { if (!flip) flip = d.t; else if (d.t - flip > 300) { end(d.t); return; } } else flip = 0;
      if (d.tilt > c.tilt) lose(d.t, c.tiltLoss * ((d.tilt - c.tilt) / 30) * d.dt);
      if (d.lin > c.jerk && d.t - lastJ > 300) { lose(d.t, c.jerkLoss * Math.min(3, d.lin / c.jerk)); lastJ = d.t; }
      if (d.rot > c.rot) lose(d.t, c.rotLoss * ((d.rot - c.rot) / c.rot) * d.dt); }));
    box.innerHTML = `<div class="row" style="gap:24px"><div class="tank"><div class="water" id="wa"></div></div>
      <div><div class="mut">Wasser</div><div class="big" id="wp"></div><div class="mut">Zeit</div><div class="mid" id="wt"></div></div></div>
      <p class="mut">Letzte Person: Handy kopfüber drehen zum Ausgießen.</p><button class="s" id="man">Runde von Hand beenden</button>${simRow([['sj','Ruck (Test)'],['sp','Ausgießen (Test)']])}`;
    $('#man').onclick = () => end(performance.now());
    if (S.sim) { $('#sj').onclick = () => lose(performance.now(), c.jerkLoss * 1.5); $('#sp').onclick = () => end(performance.now()); }
    const draw = () => { if (done) return; const el = (performance.now() - t0) / 1000, d = Sens.last, tl = d ? d.tilt : 0;
      $('#wa').style.height = water + '%'; $('#wa').style.transform = `rotate(${Math.min(40, tl)}deg)`; $('#wp').textContent = water.toFixed(0) + ' %'; $('#wt').textContent = el.toFixed(0) + ' s';
      if (practice && el >= c.practice) end(performance.now()); };
    function end(t) { if (done) return; done = true; for (const [ht, x] of hist) if (t - ht <= c.rollback * 1000) water += x; water = Math.min(100, water);
      const Tt = (t - t0) / 1000; clean(); splash(); res.push({w:water, T:Tt}); r++;
      const line = `<p class="ok">Wasser angekommen: ${water.toFixed(0)} % in ${Tt.toFixed(0)} s.</p>`;
      if (practice) { box.innerHTML = line + `<button data-go="k6p">Zurück</button>`; return; }
      const fb = say([water >= 60 ? T.k6.viel : T.k6.wenig], 'alt');
      if (r < rounds) ready(line + fb); else finish(); }
    draw(); every(draw, 200); }
  function finish() { const n = Math.max(1, S.players), sc = w => 100 * Math.pow(Math.max(0, w) / 100, 4 / n); res.forEach(x => x.w4 = sc(x.w));
    const W = res.reduce((s, x) => s + x.w4, 0) / res.length, Tt = res.reduce((s, x) => s + x.T, 0), Tz = 3 * 2 * S.players * c.secPerPass;
    const st = Math.max(0, Math.min(100, S.defPct ?? 60)) / 100, F = .4 + .6 * (1 - st), L = W / 100 * Math.sqrt(Math.min(1, Tz / Tt));
    const burned = Math.max(3, Math.min(95, 100 * F * (1 - .8 * L))); S.firePct = Math.round(100 - burned); keep(); award(5); go('k6e'); }
  ready(); }
R.k6e = () => { const c = T.k6, n = S.firePct ?? 50, t = n >= 75 ? c.gut : n >= 45 ? c.mittel : c.schwach;
  $('#app').innerHTML = head(c) + pic('merian', n >= 75 ? 'dark' : 'night') + `<div class="card" style="text-align:center"><div class="big">${n} %</div><p>der Stadt vor den Flammen gerettet</p></div>` + say([fill(t, {n})], 'alt') + letter(5) + info(c.info) + `<button data-next>Weiter</button>`; };

// =========================================================
// Kapitel 7: Bleichwiese
const K7 = {
  L: ['VZIMEW','SHAPNH','WMBFED','MIRHNT','DUHLAG','OEINFN'],
  rows: [2,2,2,1,1,2], cols: [0,5,0,2,3,0],
  sol: new Set(['0,1','1,1','2,1','3,1','0,4','1,4','2,4','4,3','5,3','5,1'])
};
R.k7 = () => { const c = T.k7;
  $('#app').innerHTML = head(c) + pic('aster', '', '62% 8%') + `<p class="mut" style="margin-top:-6px">Auf Asters Plan von 1789 sind noch viele Bleichen an der Chemnitz eingezeichnet.</p>` + erz(c.erz) + say(c.kilian, 'alt') + `<button data-next>Zur Bleichwiese</button>`; };
R.k7p = () => { const c = T.k7; const on = new Set(S.k7);
  const draw = () => { const rc = K7.rows.map((_, r) => [0,1,2,3,4,5].filter(col => on.has(r + ',' + col)).length), cc = K7.cols.map((_, col) => [0,1,2,3,4,5].filter(r => on.has(r + ',' + col)).length);
    const cls = (have, want) => have === want ? 'ok' : have > want ? 'over' : '';
    let g = '<div></div>' + K7.cols.map((n, i) => `<div class="n ${cls(cc[i], n)}">${n}</div>`).join('');
    for (let r = 0; r < 6; r++) { g += `<div class="n ${cls(rc[r], K7.rows[r])}">${K7.rows[r]}</div>`; for (let col = 0; col < 6; col++) { const k = r + ',' + col; g += `<div class="f ${on.has(k) ? 'on' : ''}" data-f="${k}">${K7.L[r][col]}</div>`; } }
    $('#app').innerHTML = head(c) + `<div class="task">${esc(c.aufgabe)}</div><p class="mut">Feld antippen, um dort Leinen auszulegen. Die Bahnen sind 4, 3, 2 und 1 Felder lang und liegen gerade (waagerecht oder senkrecht).</p>
    <div class="wiese">${g}</div><p class="msg" id="msg"></p><button id="chk">Bahnen dem Gesandten zeigen</button> <button class="s" id="rs">Wiese leeren</button>`;
    $$('[data-f]').forEach(el => el.onclick = () => { const k = el.dataset.f; on.has(k) ? on.delete(k) : on.add(k); S.k7 = [...on]; keep(); draw(); });
    $('#rs').onclick = () => { on.clear(); S.k7 = []; keep(); draw(); };
    $('#chk').onclick = () => { const m = $('#msg'); const ok = on.size === K7.sol.size && [...on].every(k => K7.sol.has(k));
      if (ok) { award(6); next(); return; }
      m.className = 'msg no'; vib(200);
      m.textContent = on.size !== 10 ? `Die vier Bahnen bedecken zusammen 10 Felder. Ihr habt ${on.size} belegt.` : (rc.some((x, i) => x !== K7.rows[i]) || cc.some((x, i) => x !== K7.cols[i])) ? 'Die Zahlen am Rand stimmen noch nicht überall.' : 'Die Bahnen liegen noch nicht richtig. Achtet darauf, dass sie gerade sind und sich nicht berühren, auch nicht über Eck.'; };
  }; draw(); };
R.k7e = () => { const c = T.k7;
  $('#app').innerHTML = head(c) + say([c.ende[0], c.ende[1]], 'alt') + `<figure class="pic" style="background:transparent"><img src="${IMG.privileg[0]}" alt="Das Bleichprivileg von 1357 mit drei Siegeln" style="object-fit:contain;max-height:none"><figcaption>Nachgestaltung für das Spiel</figcaption></figure>` + say([c.ende[2], c.ende[3]], 'alt') + letter(6) + info(c.info) + `<button data-next>Zum Finale</button>`; };

// =========================================================
// Finale, Epilog, Quiz, Urkunde
R.fin = () => { const c = T.finale;
  $('#app').innerHTML = `<div class="kicker">Finale</div><h1>Das Lösungswort</h1>` + say(c.kilian, 'alt') + `<div class="tafel">${[...LETTERS].map((l, i) => `<span>${i < S.got ? l : '?'}</span>`).join('')}</div>
  <div class="card"><p><b>${esc(c.aufgabe)}</b></p><form id="f" class="row"><input id="w" autocomplete="off" autocapitalize="characters" spellcheck="false" style="flex:1 1 200px;text-transform:uppercase;letter-spacing:.2em"><button type="submit">Prüfen</button></form><p class="msg" id="msg"></p></div><div id="ok"></div>`;
  $('#f').onsubmit = e => { e.preventDefault(); const v = $('#w').value.trim().toUpperCase();
    if (v === 'CIVITAS') { fanfare(); $('#msg').textContent = ''; $('#ok').innerHTML = say(c.richtig, 'alt') + `<button data-next>Weiter</button>`; $('#ok').scrollIntoView({behavior:'smooth'}); }
    else { $('#msg').className = 'msg no'; $('#msg').textContent = '„' + c.falsch + '“'; vib(200); } };
};
R.epi = () => { const c = T.epilog;
  $('#app').innerHTML = `<div class="kicker">Epilog</div><h1>Wer war Kilian?</h1><figure class="pic duo" style="background-image:linear-gradient(rgba(243,234,215,.45),rgba(243,234,215,.45)),url(assets/img/aster-1789.jpg)"><img src="assets/img/kilian-alt.webp" alt="Kilian als alter Mann mit Stab und einer Rolle Leinen"><figcaption>Kilian · Hintergrund: Aster 1789</figcaption></figure>` + say(c.kilian, 'alt') + `<button data-next>Zum Quiz</button>`; };
const quizRight = () => T.epilog.quiz.filter((q, i) => S.quiz[i] === 0).length;
function quizPerm(i) { let r = (S.quizSeed * 31 + i * 7919) % 233280; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  const a = [0, 1, 2, 3]; for (let j = a.length - 1; j > 0; j--) { const k = Math.floor(rnd() * (j + 1)); [a[j], a[k]] = [a[k], a[j]]; } return a; }
R.quiz = () => { const Q = T.epilog.quiz;
  if (!S.quiz || Object.values(S.quiz).some(v => typeof v !== 'number')) S.quiz = {};
  if (!S.quizSeed) S.quizSeed = 1 + Math.floor(Math.random() * 100000); keep();
  const draw = () => { const ans = S.quiz, n = Object.keys(ans).length;
    $('#app').innerHTML = `<div class="kicker">Epilog</div><h1>Was habt ihr erlebt?</h1><p>${Q.length} Fragen zur echten Geschichte von Chemnitz. Wählt jeweils eine Antwort, dann erklärt Kilian, was stimmt.</p><div class="quiz">${Q.map((q, i) => { const a = ans[i];
      return `<div class="q ${a == null ? '' : a === 0 ? 'right' : 'wrong'}"><div class="mut" style="font-size:13px">${esc(q.k)}</div><div class="a">${i + 1}. ${esc(q.f)}</div>${a == null ? `<div class="opts">${quizPerm(i).map(j => `<button class="s" data-q="${i}" data-v="${j}">${esc(q.o[j])}</button>`).join('')}</div>`
        : `<p class="${a === 0 ? 'ok' : 'bad'}">${a === 0 ? 'Richtig!' : 'Leider falsch. Ihr habt „' + esc(q.o[a]) + '“ gewählt.'}</p>${say([q.kilian || q.l], 'alt')}`}</div>`; }).join('')}</div>
    ${n === Q.length ? `<div class="card" style="text-align:center"><div class="mid">${quizRight()} von ${Q.length} richtig</div></div><button data-next>Weiter</button>` : ''}`;
    $$('[data-q]').forEach(b => b.onclick = () => { S.quiz[b.dataset.q] = +b.dataset.v; keep(); const y = scrollY; draw(); scrollTo(0, y); }); };
  draw(); };
R.bye = () => { $('#app').innerHTML = `<div class="kicker">Epilog</div><h1>Abschied</h1>` + pic('dilich', '', '50% 50%') + say(T.epilog.abschied, 'alt') + `<button data-next>Zur Urkunde</button>`; };
R.urk = () => { const Q = T.epilog.quiz, quiz = quizRight();
  const show = u => { $('#app').innerHTML = `<h1>Eure Urkunde</h1>` + Urkunden.html(u) + `<div class="row" style="justify-content:center;margin-top:18px"><button id="pr">Urkunde drucken</button><button class="s" id="again">Noch einmal spielen</button><a class="btn s" href="urkunden.html">Meine Urkunden</a><a class="btn s" href="index.html">Startseite</a></div>`;
    $('#pr').onclick = () => print(); $('#again').onclick = () => { if (confirm('Neues Spiel beginnen? Der jetzige Spielstand wird gelöscht, die Urkunde bleibt erhalten.')) restart(); }; };
  const u = S.urkId && Urkunden.list().find(x => x.id === S.urkId); if (u) return show(u);
  $('#app').innerHTML = `<h1>Eure Urkunde</h1><div class="card"><label for="tn"><b>Wie heißt euer Team?</b></label><form id="f" class="row" style="margin-top:8px"><input id="tn" maxlength="60" value="${esc(S.team)}" placeholder="z. B. Die Bleichmeister" style="flex:1 1 220px"><button type="submit">Urkunde ausstellen</button></form></div>`;
  $('#f').onsubmit = e => { e.preventDefault(); const team = $('#tn').value.trim(); if (!team) { toast('Bitte einen Teamnamen eingeben.'); return; }
    S.team = team; const nu = Urkunden.add({spiel:1, team, date:new Date().toISOString(), points:S.points ?? 0, defPct:S.defPct ?? 0, firePct:S.firePct ?? 0, quiz, quizN:Q.length}); S.urkId = nu.id; keep(); fanfare(); show(nu); };
};

// ---------- Menü ----------
function restart() { const keepSim = S.sim, pl = S.players; S = Object.assign({}, JSON.parse(JSON.stringify(S0)), {sim:keepSim, players:pl}); keep(); go('prolog'); }
function menu() { const m = $('#menu'), p = $('#menuPanel');
  p.innerHTML = `<h2>Menü</h2><button class="s" id="mHome">Zur Startseite</button><button class="s" id="mUrk">Meine Urkunden</button><button class="s" id="mNew">Spiel neu beginnen</button>
  <details style="margin-top:16px"><summary><b>Testmodus</b></summary>
  <label><input type="checkbox" id="mSim" ${S.sim ? 'checked' : ''}> Simulationsmodus (Knöpfe statt GPS und Bewegung, zum Testen am Schreibtisch)</label>
  <label>Spieler <input type="number" id="mPl" min="1" max="12" value="${S.players}" style="width:90px"></label>
  <p class="mut">Grenzwerte für die Sportaufgaben lassen sich in der Testversion unter „Einstellungen“ ändern. Sie gelten auch hier.</p>
  <p><b>Springen zu:</b></p>${Object.keys(STEPNAME).map(k => `<button class="s" data-jump="${k}" style="min-height:40px;padding:6px 12px">${STEPNAME[k]}</button>`).join('')}
  <p class="mut">Beim Springen werden die Buchstaben der vorigen Kapitel als gefunden gezählt.</p></details>
  <button style="margin-top:16px" id="mClose">Schließen</button>`;
  m.classList.add('on');
  $('#mClose').onclick = () => m.classList.remove('on'); m.onclick = e => { if (e.target === m) m.classList.remove('on'); };
  $('#mHome').onclick = () => location.href = 'index.html'; $('#mUrk').onclick = () => location.href = 'urkunden.html';
  $('#mNew').onclick = () => { if (confirm('Spiel wirklich neu beginnen? Der Spielstand wird gelöscht.')) { m.classList.remove('on'); restart(); } };
  $('#mSim').onchange = e => { S.sim = e.target.checked; keep(); go(S.step); };
  $('#mPl').onchange = e => { S.players = Math.max(1, +e.target.value || 1); keep(); };
  $$('[data-jump]').forEach(b => b.onclick = () => { const k = b.dataset.jump; const idx = {k1:0,k2:1,k3:2,k4:3,k4q:3,k4w:3,k5:4,k5p:4,k6:5,k6p:5,k7:6,k7p:6,fin:7,epi:7,urk:7}[k] ?? 0; S.got = Math.max(0, idx); m.classList.remove('on'); go(k); });
}
$('#menuBtn').onclick = menu;

// ---------- Start ----------
window.__test = {wallScore, k1check, K3, K7, lev, go, get S() { return S; }};
chronik();
const RESUME_BACK = {k5r:'k5p'};
if (S.step && S.step !== 'prolog' && ORDER.includes(S.step)) {
  $('#app').innerHTML = `<h1>Willkommen zurück!</h1>${say(['Da seid ihr ja wieder! Wollen wir weitermachen, wo wir aufgehört haben?'], who())}
  <div class="card"><p>Gespeicherter Spielstand: <b>${esc(STEPNAME[S.step] || STEPNAME[ORDER.slice(0, ORDER.indexOf(S.step) + 1).reverse().find(k => STEPNAME[k])] || '')}</b></p><button id="cont">Weiterspielen</button><button class="s" id="new">Neu beginnen</button></div>`;
  $('#cont').onclick = () => go(RESUME_BACK[S.step] || S.step);
  $('#new').onclick = restart;
} else go('prolog');
})();
