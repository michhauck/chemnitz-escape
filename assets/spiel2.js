// Spiel 2: Wie viel Wald ist Silber wert?
// Die Texte stehen in spiel2-texte.js, hier stehen Ablauf, Rätsel, Holzfragen und Messungen.
(() => {
const T = window.TEXT2;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const clamp = x => Math.max(0, Math.min(100, x));
const IMG = 'assets/img/s2/';

// ---------- Einstellungen ----------
const CFG = {
  hinweisNach: [60, 180, 300], loesungNach: 420,          // Sekunden seit Beginn des Rätsels
  lauf: {sekunden: 90, rufe: [30, 60, 75], ansehen: 5, radius: 40, maxAcc: 30},
  turm: {lat: 50.83418, lon: 12.92148, min: 22, max: 40, minSchritte: 25, halbeBreite: 4.5, messungen: 3}, // die Dachkante liegt über der Turmmitte, gezählt wird ab der Wand
  start: [60, 45, 50], wuchs: .24, gleich: 45,
  forst: {unter: 25, wald: 8, wohlstand: -10, brach: .4},   // Aufforsten kostet, sonst wächst der Wald langsamer nach
  warnAb: 25, sturzAb: 15
};
const NAMEN = ['Wald', 'Wohlstand', 'Ansehen'], FARBE = ['var(--wald)', 'var(--geld)', 'var(--ruf)'];
const JAHRE = [1546, 1557, 1590, 1620, 1645, 1680, 1712];

// ---------- Spielstand ----------
const leer = () => ({step:'start', team:'', got:[], open:{}, hints:{}, falsch:{}, gegeben:[], baum:[], fehler:[], wahl:[], phase:{}, werte:CFG.start.slice(), hist:[CFG.start.slice()], tief:false, lauf:null, messung:[], mess3:[], ende:null, modus:null, hilfe:{}, forst:[], warn:[0,0,0], fall:null, quiz:{}, quizSeed:0, nochmal:false, urk:false, zeiten:[]});
let S = Object.assign(leer(), load('chs2-state', {}));
let OPT = Object.assign({notizen:true, sim:false}, load('chs2-opt', {}));
const keep = () => save('chs2-state', S);
const BLAETTER = [['U','1264','Die Johanniskirche wird zum ersten Mal erwähnt'],['W','vor vielen vielen Jahren','Ein Vulkan begräbt einen Wald'],['E','1555','Agricola stirbt'],['N','1912','Vier Figuren kommen an die Jakobikirche'],['Z','1496','Der Bau des Alten Rathauses beginnt'],['L','1911','Der Brunnen im Neuen Rathaus bekommt seine Inschrift'],['R','1466','Der Rote Turm wird zum ersten Mal erwähnt']];
const leicht = id => S.modus !== 'profi' || !!(id && S.hilfe[id]);

const ORDER = ['start','prolog','team','s1','s1r','s1e','s1m','q1','w1','s2','s2a','s2b','s2e','q2','w2','x1','s3','s3r','s3y','s3e','q3','w3','s4','s4a','s4b','s4e','q4','w4','x2','s5','s5a','s5b','s5e','q5','w5','s6','s6j','s6r','s6t','s6e','q6','alarm','lauf','turm','turme','q7','w7','f1','f1e','f2','f2e','f3','f3e','f4','quiz','schluss','urk'];
const STATION = [['Start','start'],['Station 1: Johanniskirche','s1'],['Station 2: Versteinerter Wald','s2'],['Unterwegs: Saxoniabrunnen','x1'],['Station 3: Agricola-Büste','s3'],['Station 4: Jakobikirche','s4'],['Unterwegs: Toilettenordnung','x2'],['Station 5: Altes Rathaus','s5'],['Station 6: Neues Rathaus','s6'],['Station 7: Alarm und Lauf','alarm'],['Station 7: Roter Turm','turm'],['Finale','f1'],['Quiz und Schluss','quiz']];
const station = step => { let r = STATION[0]; const i = ORDER.indexOf(step); for (const s of STATION) if (ORDER.indexOf(s[1]) <= i) r = s; return r[0]; };

// ---------- Ton und Vibration ----------
let AC = null;
function ton(noten, art) { try { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; AC = AC || new C(); if (AC.state === 'suspended') AC.resume(); let t = AC.currentTime + .03;
  for (const [f, d] of noten) { if (f) { const o = AC.createOscillator(), g = AC.createGain(); o.type = art || 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.35, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + Math.max(d, .25) * 1.6); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + Math.max(d, .25) * 1.7); } t += d; } } catch (e) {} }
const vib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
const fanfare = () => { ton([[523,.14],[659,.14],[784,.14],[1046,.5]]); vib(120); };
const glocke = n => { ton(Array.from({length:n}, () => [620,.38])); vib(Array(n).fill(180).flatMap(x => [x, 120])); };
const sturm = () => { ton([[620,.2],[620,.3],[560,.18],[620,.4],[560,.2],[620,.22],[560,.35],[620,.2],[620,.5]]); vib([200,80,200,140,300,60,200]); };
function sagen(t) { try { const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; speechSynthesis.speak(u); } catch (e) {} }
let sperre = null; async function wach() { try { sperre = await navigator.wakeLock.request('screen'); } catch (e) {} }
function toast(m) { $$('.toast').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = m; document.body.append(d); setTimeout(() => d.remove(), 3600); }

// ---------- Textbausteine ----------
const md = s => esc(s).replace(/\[Teamname\]/g, esc(S.team || 'Euer Team')).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
const ps = a => a.map(p => `<p>${md(p)}</p>`).join('');
const teil = (id, wer, n = 0) => T[id].teile.filter(p => p.wer.startsWith(wer))[n];
const txt = (id, wer, n = 0) => (teil(id, wer, n)?.text || []).join('\n');
const strip = s => s.replace(/^„|“$/g, '');
const allg = name => { for (const g of T.allg.teile) for (const l of g.liste) { const m = l.match(/^\*\*(.+?):\*\* „(.*?)“(?: Buttons: (.*))?$/); if (m && m[1] === name) return m[2]; } return ''; };
const KOPF = {Carlowitz:'carlowitz', Agricola:'agricola', 'Röder':'roeder'};
const say = (wer, a) => `<div class="say"><img src="${IMG + KOPF[wer]}.svg" alt=""><div class="bub"><b class="who">${wer}</b>${ps(a)}</div></div>`;
const erz = a => `<div class="erz">${ps(a)}</div>`;
const blatt = (h, a, cls) => `<div class="blatt ${cls || ''}"><h3>${esc(h)}</h3>${ps(a)}</div>`;
const info = a => `<details class="info"><summary>Was ist daran historisch?</summary>${ps(a)}</details>`;
const bild = (src, cap, cls) => `<figure class="pic ${cls || ''}"><img src="${IMG + src}" alt="${esc(cap)}"><figcaption>${esc(cap)}</figcaption></figure>`;
const btn = (t, id) => `<button ${id ? `id="${id}"` : 'data-next'}>${esc(t)}</button>`;
const knopf = (id, n = 0) => txt(id, 'Button', n);
function zeig(p) { const w = p.wer;
  if (w.endsWith('(nur leicht)') && !leicht() || w.endsWith('(nur Profi)') && leicht()) return '';
  if (w.startsWith('Erzähler')) return erz(p.text);
  if (w.startsWith('Carlowitz')) return say('Carlowitz', p.text);
  if (KOPF[w]) return say(w, p.text);
  if (/^Agricolas (Blatt|Hinweis|Brief)/.test(w)) return blatt(w, p.text);
  if (w.startsWith('Der Zettel')) return blatt('Winter 1712', p.text, 'zettel');
  if (w.startsWith('Die Anklage')) return blatt('Die Anklage', p.text, 'zettel');
  if (w === 'Info-Karte') return info(p.text);
  if (w === 'Kleine Beobachtung') return say('Carlowitz', p.text) + foto();
  if (w === 'Wenn gelöst' && p.text.length) return say('Carlowitz', p.text);
  if (w.startsWith('Zugabe')) return `<div class="card"><b>${esc(w)}</b>${ps(p.text)}</div>`;
  if (w === 'Buchstabe') return fund(p.text[0][0]);
  return ''; }
const alle = (id, von, bis) => { let a = T[id].teile; if (von) a = a.slice(a.findIndex(p => p.wer.startsWith(von))); if (bis) { const i = a.findIndex(p => p.wer.startsWith(bis)); if (i >= 0) a = a.slice(0, i); } return a.map(zeig).join(''); };
const auf = p => `<div class="task">${ps(p.text)}${p.liste ? `<ol>${p.liste.map(l => `<li>${md(l.replace(/^\d\. /, ''))}</li>`).join('')}</ol>` : ''}</div>`;
// Im Profi-Grad steht statt der Aufgabe nur Agricolas knapper Text, Carlowitz übersetzt auf Wunsch
const profi = (id, h = '', ruf = 'Carlowitz, übersetzt bitte!') => { const p = teil(id, 'Profi'); return (p ? blatt('Agricola', p.text) + (p.liste ? `<div class="task"><ol>${p.liste.map(l => `<li>${md(l)}</li>`).join('')}</ol></div>` : '') : '') + h + `<button type="button" class="s" data-hilfe="${id}">${esc(ruf)}</button>`; };
const aufgabe = (id, h, ruf) => leicht(id) ? auf(teil(id, 'Aufgabe')) : profi(id, h, ruf);
const kopf = id => { const [a, b] = T[id].titel.split(/: (.+)/); const m = (b || '').match(/^(.*?), „(.*)“$/); return `<div class="kicker">${esc(a)}${m ? ', ' + esc(m[1]) : ''}</div><h1>${esc(m ? m[2] : b)}</h1>`; };
const ueber = id => `<h1>${esc(T[id].titel.replace(/^Rätsel(, Teil \d)?: /, '').replace(/^Teil \d: /, ''))}</h1>`;
const foto = () => { let f = null; try { f = localStorage.getItem('chs2-foto'); } catch (e) {} return f ? `<img class="meinstein" src="${f}" alt="Euer Foto vom Turm der Johanniskirche">` : ''; };
function fund(b) { const i = BLAETTER.findIndex(x => x[0] === b), neu = !S.got.includes(b); if (neu) { S.got.push(b); keep(); kopfzeile(); fanfare(); }
  return `<div class="fund ${neu ? 'neu' : ''}"><div class="L">${b}</div><div><b>${esc(allg('Neues Blatt').replace('[Zahl]', S.got.length))}</b><br>${esc(BLAETTER[i][2])}, ${esc(BLAETTER[i][1])}</div></div>`; }
function kopfzeile() { $('#blaetter').innerHTML = BLAETTER.map(([b]) => `<i class="${S.got.includes(b) ? 'da' : ''}">${b}</i>`).join(''); $('#notizBtn').hidden = !OPT.notizen; }

// ---------- Ablauf ----------
let weg = []; const jede = (f, ms) => { const id = setInterval(f, ms); weg.push(() => clearInterval(id)); };
const R = {};
function go(step) { weg.forEach(f => f()); weg = []; S.step = step; if (S.zeiten.at(-1)?.[0] !== step) S.zeiten.push([step, Date.now()]); keep(); kopfzeile(); amtsende(() => R[step]()); scrollTo(0, 0); }
function next() { let s = ORDER[ORDER.indexOf(S.step) + 1];
  if (S.nochmal && /^q\d$/.test(S.step)) { const i = +S.step[1]; if (i === 6 && S.lauf && !S.fall) S.werte[2] = clamp(S.werte[2] + S.lauf.punkte); if (i === 6 && S.lauf) pruefAmt(i); s = i < 7 && !S.fall ? 'q' + (i + 1) : 'f4'; }
  if (S.nochmal && s === 'quiz' && quizFertig()) s = 'schluss'; // beim zweiten Entscheiden nicht noch einmal fragen
  go(s); }
document.addEventListener('click', e => { if (e.target.closest('[data-next]')) next(); const h = e.target.closest('[data-hilfe]'); if (h) { S.hilfe[h.dataset.hilfe] = true; keep(); const y = scrollY; R[S.step](); scrollTo(0, y); } });
const seite = h => { $('#app').innerHTML = h; };
const simKnopf = f => { if (!OPT.sim) return; const b = document.createElement('button'); b.className = 'sim'; b.id = 'sim'; b.textContent = 'Lösen (Simulation)'; b.onclick = f; $('#app').append(b); };

// Rätselrahmen mit Fehlermeldung und gestuften Hinweisen
function raetsel({id = S.step, bildZu = {}, vor = '', eingabe, pruefen, falsch, hinweise, knopfText = 'Prüfen', danach, sim}) {
  if (!S.open[id]) { S.open[id] = Date.now(); keep(); }
  seite(`${vor}<form id="rf">${eingabe}<div class="msg" id="msg" role="status"></div>${pruefen ? `<button type="submit">${knopfText}</button>` : ''}</form><section class="hints" id="hints" aria-label="Hinweise"></section>`);
  const fertig = () => { S.falsch[id] = S.falsch[id] || 0; (danach || next)(); };
  const meld = (m, ok) => { const e = $('#msg'); if (e) { e.textContent = m; e.className = 'msg ' + (ok ? 'ok' : 'no'); } };
  $('#rf').onsubmit = e => { e.preventDefault(); if (!pruefen) return; const r = pruefen(); if (r === true) return fertig(); if (r !== null) { S.falsch[id] = (S.falsch[id] || 0) + 1; keep(); vib(200); } meld(typeof r === 'string' ? r : r === null ? 'Füllt zuerst alle Felder aus.' : falsch); };
  let sicht = ''; const H = hinweise || [];
  const zeichne = () => { const sek = (Date.now() - S.open[id]) / 1000, n = S.hints[id] || 0; let h = H.slice(0, n).map((t, i) => `<div class="hint"><b>Hinweis ${i + 1}:</b> ${md(strip(t))}${bildZu[i + 1] ? `<img src="${IMG + bildZu[i + 1]}" alt="Plan zum Hinweis">` : ''}</div>`).join('');
    const rest = t => { const r = Math.ceil(t - sek); return Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0'); };
    if (n < H.length) { const ab = CFG.hinweisNach[n]; h += sek >= ab || OPT.sim ? `<p>${esc(allg('Neuer Hinweis'))}</p><button class="s" type="button" id="hz">Hinweis ${n + 1} zeigen</button>` : `<p class="mut">${esc(allg('Noch gesperrt').replace('[Zeit]', rest(ab)))}</p>`; }
    else if (sek >= CFG.loesungNach || OPT.sim) h += `<p>${esc(allg('Alle Hinweise verbraucht'))}</p><button class="s" type="button" id="lz">Lösung zeigen</button>`;
    else h += `<p class="mut">Die Lösung könnt ihr in ${rest(CFG.loesungNach)} Minuten ansehen.</p>`;
    if (h === sicht) return; sicht = h; $('#hints').innerHTML = h;
    if ($('#hz')) $('#hz').onclick = () => { S.hints[id] = n + 1; keep(); zeichne(); };
    if ($('#lz')) $('#lz').onclick = () => { S.gegeben.push(id); keep(); toast(allg('Lösung gezeigt')); loes ? $('#hints').innerHTML = `<div class="hint"><b>Lösung:</b> ${esc(loes)}</div><button type="button" id="lw">Weiter</button>` : fertig(); if ($('#lw')) $('#lw').onclick = fertig; clearInterval(uhr); }; };
  const loes = raetsel.loesung; raetsel.loesung = '';
  const uhr = setInterval(zeichne, 1000); weg.push(() => clearInterval(uhr)); zeichne();
  simKnopf(sim || fertig);
  return {meld, fertig};
}
const hinw = (id, wort = 'Hinweis ') => T[id].teile.filter(p => p.wer.startsWith(wort) && /^Hinweis \d$/.test(p.wer)).map(p => p.text.join(' '));
const zahlen = (labels, bilder) => `<div class="felder">${labels.map((l, i) => `<label class="feld">${bilder ? `<img src="${IMG + bilder[i]}" alt="" width="78">` : ''}<span>${esc(l)}</span><input inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" data-z></label>`).join('')}</div>`;
const weiterspringen = () => $$('[data-z]').forEach((x, i, a) => x.oninput = () => { if (x.maxLength === 1 && x.value && a[i + 1]) a[i + 1].focus(); });
const lies = () => $$('[data-z]').map(i => i.value.trim());
const codeOk = soll => () => { const v = lies(); if (v.some(x => !x)) return null; return v.every((x, i) => +x === soll[i]); };

// ---------- Start und Prolog ----------
function oeffnung() { const d = new Date(), t = d.getDay(), m = d.getHours() * 60 + d.getMinutes(); if (t === 0 || t === 6) return 'Am Wochenende sind das TIETZ und das Neue Rathaus für dieses Spiel nicht zugänglich. Wollt ihr trotzdem starten?';
  if (m < 510 || m >= (t === 5 ? 960 : 1080)) return 'Um diese Zeit ist das Neue Rathaus geschlossen. Wollt ihr trotzdem starten?'; if (m > (t === 5 ? 840 : 960)) return allg('Zu spät am Tag'); return ''; }
R.start = () => { seite(`<div class="kicker">Spiel 2</div><h1>${esc(txt('start', 'Titel'))}</h1><p>${esc(txt('start', 'Untertitel'))}</p>${bild('prolog.svg', 'Carlowitz in Freiberg, Winter 1712 (Zeichnung)')}
  <div class="card"><h2>Bevor ihr loslegt</h2>${ps(teil('start', 'Hinweis').text)}</div><div id="warn"></div><button id="los">${esc(knopf('start'))}</button>`);
  $('#los').onclick = () => { const w = oeffnung(); if (!w || $('#warn').innerHTML) return next(); $('#warn').innerHTML = `<div class="card alarm" role="alert"><p>${esc(w)}</p></div>`; $('#los').textContent = 'Trotzdem starten'; $('#warn').scrollIntoView({block:'center'}); }; };
R.prolog = () => { const t = T.prolog.teile; seite(`<div class="kicker">Prolog</div><h1>Ein Brief aus Freiberg</h1>${bild('prolog.svg', 'Freiberg, Winter 1712 (Zeichnung)')}${t.slice(1, 5).map(zeig).join('')}${btn(knopf('prolog'))}`); };
R.team = () => { seite(`<h1>Euer Team</h1><form id="tf"><div class="card voll"><label for="tn"><b>${esc(strip(teil('prolog', 'Danach').text[0].replace(/ ?\(Eingabe\)/, '')))}</b></label><input id="tn" maxlength="40" autocomplete="off" value="${esc(S.team)}" style="margin:8px 0"><div class="msg no" id="tm" role="status"></div><button>Das sind wir</button></div></form>`);
  $('#tf').onsubmit = e => { e.preventDefault(); const v = $('#tn').value.trim(); if (!v) { $('#tm').textContent = 'Gebt eurem Team einen Namen.'; return; } S.team = v; keep(); seite(`<h1>Los geht es</h1>${say('Carlowitz', teil('prolog', 'Carlowitz', 2).text)}${btn(knopf('prolog', 1))}`); scrollTo(0, 0); };
  simKnopf(() => { S.team = S.team || 'Testteam'; next(); }); };

// ---------- Station 1 ----------
R.s1 = () => seite(kopf('s1') + bild('aster-johannis.webp', 'F. G. Aster, Grundriss von Chemnitz, 1789 (Staatsbibliothek zu Berlin)') + alle('s1') + btn('Zum Rätsel'));
const FENSTER = [['fenster-rund.svg','großes rundes Fenster'],['fenster-spross.svg','hohes Sprossenfenster'],['fenster-spitz.svg','Spitzbogenfenster'],['fenster-doppel.svg','bodentiefes Doppelfenster, jede Gruppe zählt als eins']];
const fenster = mitText => `<div class="reihe">${FENSTER.map(([f, t]) => `<figure><img src="${IMG + f}" alt="${mitText ? '' : esc(t)}">${mitText ? t : ''}</figure>`).join('')}</div>`;
R.s1r = () => { const brief = ueber('s1r') + zeig(teil('s1r', 'Agricolas Hinweis'));
  if (!S.modus) { const w = teil('s1r', 'Wahl').text; seite(brief + fenster(false) + zeig(teil('s1r', 'Carlowitz (Wahl)')) + `<div class="wahl"><button data-m="profi">${esc(w[0])}</button><button data-m="leicht">${esc(w[1])}</button></div><p class="mut">${esc(w[2])}</p>`);
    $$('[data-m]').forEach(b => b.onclick = () => { S.modus = b.dataset.m; keep(); R.s1r(); scrollTo(0, 0); }); simKnopf(() => { S.modus = 'leicht'; keep(); R.s1r(); }); return; }
  const l = leicht('s1r'); raetsel.loesung = txt('s1r', 'Lösung');
  raetsel({vor: brief + (l ? zeig(teil('s1r', 'Carlowitz (Übersetzung)')) + auf(teil('s1r', 'Aufgabe')) + fenster(true) : profi('s1r', fenster(false))), eingabe: zahlen(['1. Zahl','2. Zahl','3. Zahl','4. Zahl']), pruefen: codeOk([3,2,1,4]), falsch: txt('s1r', 'Falsche'), hinweise: hinw('s1r')}); };
R.s1e = () => seite(alle('s1r', 'Wenn gelöst') + btn('Weiter'));
R.s1m = () => { const fertig = () => { $('#nach').innerHTML = say('Carlowitz', teil('s1m', 'Nach dem Foto').text) + foto() + alle('s1m', 'Info') + btn('Weiter'); $('#ohne').hidden = true; };
  seite(`${ueber('s1m')}${zeig(teil('s1m', 'Carlowitz'))}<label class="btn" for="cam">${esc(knopf('s1m'))}</label><input type="file" id="cam" accept="image/*" capture="environment" style="position:absolute;opacity:0;width:1px;height:1px"><p class="mut">Das Foto bleibt auf eurem Handy.</p><div id="nach" aria-live="polite"></div><button class="s" id="ohne" data-next>Ohne Foto weiter</button>`);
  if (foto()) fertig();
  $('#cam').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const u = URL.createObjectURL(f), im = new Image(); im.src = u; await im.decode(); const k = Math.min(1, 800 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); localStorage.setItem('chs2-foto', c.toDataURL('image/jpeg', .72)); fertig(); } catch (x) { toast('Das Foto ließ sich nicht speichern. Versucht es noch einmal oder geht ohne Foto weiter.'); } }; };

// ---------- Station 2 ----------
const BAUM = {'Der Riese':['f-riese.webp','hammer'], 'Der Längste':['f-laengster.webp','flamme'], 'Die Rote':['f-rote.webp','krone'], 'Der Armstumpf':['f-armstumpf.webp','blatt']};
R.s2 = () => seite(kopf('s2') + bild('tietz.webp', 'Versteinerter Wald im Lichthof des TIETZ') + alle('s2') + btn('Zur Waldinventur'));
R.s2a = () => { const p = teil('s2a', 'Aufgabe');
  const mal = () => { const mitBild = leicht('s2a'); seite(ueber('s2a') + (mitBild ? `<div class="task">${ps(p.text)}</div>` : profi('s2a', '', 'Carlowitz, habt ihr Bilder dazu?')) + p.liste.map((l, i) => { const m = l.match(/^\*\*(.+?):\*\* „(.+?)“ \*\*Zeichen:\*\* (.+)$/), [b, z] = BAUM[m[1]]; return `<div class="baum ${mitBild ? '' : 'ohne'}">${mitBild ? `<img src="${IMG + b}" alt="Ausschnitt: ${esc(m[1])}">` : ''}<div><h3>${esc(m[1])}</h3><p>„${esc(m[2])}“</p>${S.baum.includes(i) ? `<div class="z"><img src="${IMG}z-${z}.svg" alt="">${esc(m[3])}</div>` : `<button class="s" data-b="${i}">Gefunden</button>`}</div></div>`; }).join('') + (S.baum.length === 4 ? say('Carlowitz', teil('s2a', 'Wenn alle').text) + btn('Weiter') : ''));
    $$('[data-b]').forEach(x => x.onclick = () => { const y = scrollY; S.baum.push(+x.dataset.b); keep(); ton([[784,.12],[1046,.2]]); mal(); scrollTo(0, y); }); };
  mal(); simKnopf(() => { S.baum = [0,1,2,3]; keep(); next(); }); };
R.s2b = () => { let w = []; const Z = ['hammer','flamme','krone','blatt'], N = {hammer:'Hammer', flamme:'Flamme', krone:'Krone', blatt:'Blatt'}; raetsel.loesung = txt('s2b', 'Lösung');
  const r = raetsel({bildZu: {3: 'lageplan.svg'}, vor: ueber('s2b') + aufgabe('s2b') + bild('schatten.svg', 'Agricolas Zeichnung', 'ganz'), eingabe: `<p><b>${leicht('s2b') ? 'Von links nach rechts:' : 'Die vier Zeichen:'}</b></p><div class="zeichen" id="zi"></div><p class="mut">Tippt die Zeichen der Reihe nach an.</p><div class="zeichen" id="zw"></div><button type="button" class="s" id="zl">Von vorn</button>`, pruefen: () => w.length < 4 ? null : w.join() === 'blatt,krone,flamme,hammer', falsch: txt('s2b', 'Falsche'), hinweise: hinw('s2b')});
  const mal = () => { $('#zi').innerHTML = [0,1,2,3].map(i => `<div>${w[i] ? `<img src="${IMG}z-${w[i]}.svg" alt="${N[w[i]]}">` : i + 1}</div>`).join(''); $('#zw').innerHTML = Z.map(z => `<button type="button" data-z2="${z}" aria-label="${N[z]}" ${w.includes(z) ? 'disabled' : ''}><img src="${IMG}z-${z}.svg" alt=""></button>`).join(''); $$('[data-z2]').forEach(b => b.onclick = () => { w.push(b.dataset.z2); r.meld('', true); mal(); }); };
  $('#zl').onclick = () => { w = []; mal(); }; mal(); };
R.s2e = () => seite(alle('s2b', 'Wenn gelöst') + btn('Weiter'));

// ---------- Unterwegs (freiwillig) ----------
function unterwegs(id, frage) { const p = teil(id, frage), [w1] = txt(id, 'Buttons').split(' · ');
  seite(kopf(id).replace(' (freiwillig)', '') + `<p class="mut">Freiwillige Zusatzfrage</p>` + alle(id, 'Carlowitz', frage) + `<div class="task">${ps(p.text)}</div><div class="wahl">${p.liste.map((l, i) => `<button data-o="${i}">${esc(l.replace(/ \(richtig\)$/, '').replace(/\*\*/g, ''))}</button>`).join('')}</div><div id="erg" aria-live="polite"></div><button class="s" id="ueb" data-next>Überspringen</button>`);
  $$('[data-o]').forEach(b => b.onclick = () => { const ok = p.liste[+b.dataset.o].endsWith('(richtig)'); if (!ok) { S.falsch[id] = (S.falsch[id] || 0) + 1; keep(); $('#erg').innerHTML = say('Carlowitz', teil(id, 'Falsch').text); return; }
    b.classList.add('an'); $$('[data-o]').forEach(x => x.disabled = true); $('#ueb').hidden = true; ton([[784,.12],[1046,.3]]); $('#erg').innerHTML = say('Carlowitz', teil(id, 'Richtig').text) + zeig(teil(id, 'Info')) + (teil(id, 'Belohnung') ? `<p><b>${md(txt(id, 'Belohnung'))}</b></p>` : '') + btn(w1); }); }
R.x1 = () => unterwegs('x1', 'Frage'); R.x2 = () => unterwegs('x2', 'Aufgabe');

// ---------- Station 3 ----------
R.s3 = () => seite(kopf('s3') + bild('bergwerk.webp', 'Aus Agricolas „De re metallica“, 1556') + alle('s3') + btn('Zum Geheimtext'));
R.s3r = () => { const c = txt('s3r', 'Geheimtext').split(' · '), soll = ['ER',...'RUHTNICHTIN','CHEMNITZ']; raetsel.loesung = txt('s3r', 'Lösung');
  raetsel({vor: ueber('s3r') + aufgabe('s3r'), eingabe: `<div class="blatt"><div class="geheim">${c.map((x, i) => `<label class="${soll[i].length > 1 ? 'w' : ''}">${x}<input data-z maxlength="${soll[i].length > 1 ? 12 : 1}" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>`).join('')}</div><p class="mut">${esc(txt('s3r', 'Kleingedruckt'))}</p></div>`,
    pruefen: () => { const v = lies(); return v.some(x => !x) ? null : v.every((x, i) => x.toUpperCase() === soll[i]); }, falsch: txt('s3r', 'Falsche'), hinweise: hinw('s3r')});
  weiterspringen(); };
R.s3y = () => { raetsel.loesung = '1555'; raetsel({vor: alle('s3r', 'Wenn gelöst', 'Zusatzfrage') + `<div class="task">${ps(teil('s3r', 'Zusatzfrage').text)}</div>`, eingabe: zahlen(['Jahr']), pruefen: codeOk([1555]), falsch: txt('s3r', 'Falsche', 1), hinweise: []}); };
R.s3e = () => seite(alle('s3r', 'Agricolas Blatt') + btn('Weiter'));

// ---------- Station 4 ----------
R.s4 = () => seite(kopf('s4') + bild('jakobi.svg', 'Westfassade der Jakobikirche (vereinfachte Zeichnung)') + alle('s4') + btn('Zum Rätsel'));
R.s4a = () => { raetsel.loesung = txt('s4a', 'Lösung'); raetsel({vor: ueber('s4a') + aufgabe('s4a'), eingabe: zahlen(['Satz 1','Satz 2','Satz 3','Satz 4']), pruefen: codeOk([3,4,1,2]), falsch: txt('s4a', 'Falsche'), hinweise: hinw('s4a')}); };
R.s4b = () => { raetsel.loesung = txt('s4b', 'Lösung'); raetsel({vor: zeig(teil('s4a', 'Wenn gelöst')) + ueber('s4b') + aufgabe('s4b'), eingabe: zahlen(leicht('s4b') ? ['Buch zu','Buch offen','zerbrochen'] : ['Erster','Zweiter','Dritter']), pruefen: codeOk([2,3,1]), falsch: txt('s4b', 'Falsche'), hinweise: hinw('s4b')}); };
R.s4e = () => seite(alle('s4b', 'Wenn gelöst') + btn('Weiter'));

// ---------- Station 5 ----------
const FEHLER = [ // in Reihenfolge der Satzstücke, Flächen im Bild 600 × 760: [x, y, Breite, Höhe]
  {f:[[98,354,86,138],[416,354,86,138]]}, {f:[[104,160,392,48]]}, {f:[[206,236,188,92]]}, {f:[[270,258,60,64]]}, {f:[[434,242,60,64]]}];
const TREFF = [3, 4, 0, 2, 1];
R.s5 = () => seite(kopf('s5') + alle('s5') + btn('Zur Zeichnung'));
R.s5a = () => { const L = teil('s5a', 'Bei jedem').liste.map(l => l.match(/^(?:\d\. )?\*\*(.+?):\*\* „(.+?)“ Stück: \*(.+?)\*$/)); raetsel.loesung = L.map(m => m[1]).join(', ');
  const r = raetsel({vor: ueber('s5a') + aufgabe('s5a'), eingabe: `<div class="portal"><img src="${IMG}portal-falsch.svg" alt="Zeichnung des Portals mit fünf Fehlern" width="600" height="760"><svg viewBox="0 0 600 760" id="ps" aria-hidden="true"></svg></div><div class="stuecke" id="st"></div>`, hinweise: hinw('s5a'), sim: () => { S.fehler = [0,1,2,3,4]; keep(); next(); }, danach: () => { S.fehler = [0,1,2,3,4]; next(); }});
  const mal = () => { $('#ps').innerHTML = S.fehler.flatMap(i => FEHLER[i].f).map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="none" stroke="#9c1c17" stroke-width="6"/>`).join(''); $('#st').innerHTML = L.map((m, i) => `<span class="${S.fehler.includes(i) ? '' : 'leer'}">${S.fehler.includes(i) ? esc(m[3]) : '…'}</span>`).join('');
    if (S.fehler.length === 5 && !$('#fw')) { $('#hints').hidden = true; $('#rf').insertAdjacentHTML('beforeend', '<button type="button" id="fw" data-next>Zur Frage</button>'); } };
  $('#ps').onclick = e => { const b = $('#ps').getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 600, y = (e.clientY - b.top) / b.height * 760, i = TREFF.find(k => FEHLER[k].f.some(([a, c, w, h]) => x >= a && x <= a + w && y >= c && y <= c + h));
    if (i === undefined) { S.falsch.s5a = (S.falsch.s5a || 0) + 1; keep(); r.meld(txt('s5a', 'Falsch getippt')); return; } if (S.fehler.includes(i)) return r.meld('Diesen Fehler habt ihr schon.', true);
    S.fehler.push(i); keep(); ton([[784,.12],[1046,.2]]); r.meld(L[i][2], true); mal(); }; mal(); };
R.s5b = () => { raetsel.loesung = txt('s5b', 'Lösung'); raetsel({vor: ueber('s5b') + blatt('Die ganze Frage', teil('s5b', 'Die ganze').text) + aufgabe('s5b'), eingabe: zahlen(['Platz','Glocken']), pruefen: codeOk([4,25]), falsch: txt('s5b', 'Falsche'), hinweise: hinw('s5b')}); };
R.s5e = () => seite(alle('s5b', 'Wenn gelöst') + btn('Weiter'));

// ---------- Station 6 ----------
R.s6 = () => { raetsel.loesung = '1911'; raetsel({vor: kopf('s6') + bild('brunnen.webp', 'Wandbrunnen im Foyer (Ausschnitt)', 'ganz') + alle('s6', '', 'Wenn gelöst') + auf(teil('s6', 'Aufgabe')), eingabe: zahlen(['Jahr']), pruefen: codeOk([1911]), falsch: txt('s6', 'Falsche'), hinweise: [txt('s6', 'Hinweis')]}); };
R.s6j = () => seite(zeig(teil('s6', 'Wenn gelöst')) + `<p>Nehmt die Treppe oder den Aufzug in die zweite Etage.</p>` + btn('Wir sind oben'));
R.s6r = () => { raetsel.loesung = txt('s6r', 'Lösung'); const l = leicht('s6r'), P = `<div class="reihe">${[['d-kette','Uhrkette, Hand auf rotem Stuhl'],['d-orden','drei Orden, Urkunde mit Siegel'],['d-brille','Brille in der Hand'],['d-bart','weißes Haar, zerknitterte Papiere']].map(([f, t], i) => `<figure><img src="${IMG + f}.svg" alt="${l ? '' : esc(t)}">${i + 1}.${l ? ' ' + t : ''}</figure>`).join('')}</div>`;
  raetsel({vor: ueber('s6r') + zeig(teil('s6r', 'Agricolas Hinweis')) + (l ? auf(teil('s6r', 'Aufgabe')) + P : profi('s6r', P)), eingabe: zahlen(l ? ['1. Jahre','2. Jahre','3. Jahre','4. Jahre'] : ['1.','2.','3.','4.']), pruefen: codeOk([12,26,9,22]), falsch: txt('s6r', 'Falsche'), hinweise: hinw('s6r')}); };
R.s6t = () => { const T1 = 'DE RE METALLICA', L = txt('s6r', S.modus === 'profi' ? 'Titel mit Lücken (Profi)' : 'Titel mit Lücken (leicht)'), soll = [...T1].filter((_, i) => L[i] === '_'); let k = 0; raetsel.loesung = txt('s6r', 'Lösung', 1);
  raetsel({vor: alle('s6r', 'Wenn gelöst', 'Letzte') + `<div class="task">${ps(teil('s6r', 'Letzte').text)}</div>`, eingabe: `<div class="titel">${L.split(' ').map(w => `<span>${[...w].map(c => c === '_' ? `<input data-z maxlength="1" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="${++k}. fehlender Buchstabe">` : `<b>${c}</b>`).join('')}</span>`).join('')}</div>`,
    pruefen: () => { const v = lies(); return v.some(x => !x) ? null : v.every((x, i) => x.toUpperCase() === soll[i]); }, falsch: txt('s6r', 'Falsche', 1), hinweise: T.s6r.teile.filter(p => p.wer === 'Hinweis').map(p => p.text[0])}); weiterspringen(); };
R.s6e = () => { const i = T.s6r.teile.findIndex(p => p.wer === 'Agricolas Blatt'); seite(T.s6r.teile.slice(i).map(zeig).join('') + btn('Weiter')); };

// ---------- Der Rat entscheidet ----------
const vz = n => n > 0 ? '+' + n : n < 0 ? '−' + -n : '';
const werte = d => `<div class="werte">${NAMEN.map((n, i) => `<div class="wert"><span>${n}</span><span class="bar2"><i style="width:${S.werte[i]}%;background:${FARBE[i]}"></i></span><b>${Math.round(S.werte[i])}</b><em class="${d && d[i] > 0 ? 'plus' : 'minus'}">${d ? vz(d[i]) : ''}</em></div>`).join('')}</div>`;
const plus = d => { S.werte = S.werte.map((x, i) => clamp(x + d[i])); if (S.werte[0] < CFG.forst.unter) S.tief = true; };
// Sturz (Wohlstand) oder Abwahl (Ansehen): danach entscheidet ein neuer Rat, die Rätsel gehen weiter
function pruefAmt(i) { if (S.fall) return; const w = S.werte.map(Math.round), art = w[1] <= CFG.sturzAb ? 'gestuerzt' : w[2] <= CFG.sturzAb ? 'abgewaehlt' : ''; if (!art) return;
  S.fall = {art, i, gezeigt: false}; const h = S.hist.findIndex((x, k) => k >= i || !x); S.hist[h < 0 ? S.hist.length : h] = w; keep(); }
function amtsende(f) { if (!S.fall || S.fall.gezeigt || S.step === 'urk') return f(); const id = S.fall.art;
  glocke(3); seite(`<div class="kicker">${JAHRE[Math.min(S.fall.i, 7) - 1]}</div><h1>${esc(T[id].titel)}</h1>${alle(id)}${S.nochmal ? '' : zeig(teil('ohneamt', 'Carlowitz'))}${werte()}<button id="ok">${S.nochmal ? 'Zur Bilanz' : 'Weiter ohne Amt'}</button>`);
  $('#ok').onclick = () => { S.fall.gezeigt = true; keep(); if (S.nochmal) return go('f4'); f(); scrollTo(0, 0); }; }
function neuerRat(i) { const q = T['q' + i], k = S.fall.art === 'gestuerzt' ? 1 : 2, a = q.antworten.reduce((x, y) => y.sofort[k] > x.sofort[k] ? y : x);
  seite(`<div class="kicker">Der neue Rat entscheidet</div><h1>${esc(q.titel)}</h1>${zeig(q.vorher[0])}<p><b>Der neue Rat beschließt:</b> ${esc(a.text.slice(3))}</p>${erz([a.sofortText])}${say('Carlowitz', teil('ohneamt', 'Neuer Rat').text)}${btn('Weiter')}`); }
// Warnung, wenn Wohlstand oder Ansehen gefährlich niedrig sind: beim ersten Mal ausführlich, danach kurz
const warnung = i => [1, 2].map(k => { if (Math.round(S.werte[k]) > CFG.warnAb) { S.warn[k] = 0; return ''; } S.warn[k] = S.warn[k] || i; return `<div class="card alarm">${ps(teil('unruhe', (S.warn[k] === i ? '' : 'Weiter ') + NAMEN[k]).text)}</div>`; }).join('');
function frage(i) { const q = T['q' + i], id = 'q' + i, ph = S.phase[id] || 0, titel = `<div class="kicker">Der Rat entscheidet</div><h1>${esc(q.titel)}</h1>`;
  const setz = p => { S.phase[id] = p; keep(); if (p === 2 || p === .8) frage(i); else amtsende(() => frage(i)); scrollTo(0, 0); };
  if (S.fall && S.fall.gezeigt && ph !== 2) return neuerRat(i);
  if (ph === 0) {
    if (i === 1) { if (S.nochmal) return setz(1); seite(`<h1>Ihr seid der Rat</h1>${zeig(teil('rat', 'Carlowitz'))}${werte()}<button id="ok">Zur ersten Frage</button>`); $('#ok').onclick = () => setz(1); return; }
    // Spätfolge und Nachwachsen werden genau einmal verrechnet
    const a = S.wahl[i - 2] != null ? T['q' + (i - 1)].antworten[S.wahl[i - 2]] : null, vor = S.werte.slice();
    if (a) plus(a.spaeter); S.werte[0] = clamp(S.werte[0] + CFG.wuchs * (S.forst[i - 2] === 0 ? CFG.forst.brach : 1) * S.werte[0] * (1 - S.werte[0] / 100)); plus([0, 0, 0]);
    S.spaet = {d: S.werte.map((x, k) => Math.round(x) - Math.round(vor[k]))}; S.phase[id] = .5; pruefAmt(i); keep(); return frage(i); }
  if (ph === .5) { const a = S.wahl[i - 2] != null ? T['q' + (i - 1)].antworten[S.wahl[i - 2]] : null;
    seite(`<div class="kicker">${JAHRE[i - 2]} bis ${JAHRE[i - 1]}</div><h1>Die Jahre vergehen</h1>${a ? `<p>${esc(allg('Spätfolge'))}</p>${erz([a.spaeterText])}` : ''}${S.werte[0] < 1 ? `<div class="card alarm"><p>${esc(allg('Wald bei 0'))}</p></div>` : ''}${werte(S.spaet.d)}<p class="mut">Darin steckt auch, was im Wald seitdem nachgewachsen ist.</p><button id="ok">Weiter</button>`); $('#ok').onclick = () => setz(S.tief ? .7 : 1); return; }
  if (ph === .7) { const erst = !S.forst.some(x => x != null), A = teil('forst', 'Antworten').liste;
    seite(`<div class="kicker">${JAHRE[i - 1]}</div><h1>${esc(T.forst.titel)}</h1>${erst ? zeig(teil('forst', 'Erzähler')) + zeig(teil('forst', 'Carlowitz')) : say('Carlowitz', teil('forst', 'Später').text)}${werte()}<div class="wahl"><button data-f1="1">${esc(A[0])}</button><button data-f1="0">${esc(A[1])}</button></div>`);
    $$('[data-f1]').forEach(b => b.onclick = () => { const w = +b.dataset.f1; S.forst[i - 1] = w; if (w) { plus([CFG.forst.wald, CFG.forst.wohlstand, 0]); pruefAmt(i); } setz(.8); }); return; }
  if (ph === .8) { const w = S.forst[i - 1]; seite(`<div class="kicker">${JAHRE[i - 1]}</div><h1>${esc(T.forst.titel)}</h1><p><b>Euer Beschluss:</b> ${esc(teil('forst', 'Antworten').liste[w ? 0 : 1])}</p>${erz(teil('forst', w ? 'Aufforsten' : 'Lassen').text)}${werte(w ? [CFG.forst.wald, CFG.forst.wohlstand, 0] : null)}<button id="ok">Zur neuen Frage</button>`); $('#ok').onclick = () => setz(1); return; }
  if (ph === 1) { let w = null; seite(`${titel}${warnung(i)}${q.vorher.map(zeig).join('')}${werte()}<h2>${esc(q.frage)}</h2><div class="wahl">${q.antworten.map((a, k) => `<button data-a="${k}" aria-pressed="false">${esc(a.text)}</button>`).join('')}</div><div id="best"></div>`); keep();
    $$('[data-a]').forEach(b => b.onclick = () => { w = +b.dataset.a; $$('[data-a]').forEach(x => { x.classList.toggle('an', x === b); x.setAttribute('aria-pressed', x === b); }); $('#best').innerHTML = `<div class="card"><p>${esc(allg('Vor der Wahl'))}</p><button id="ja">So beschließen wir es</button><button class="s" id="nein">Noch einmal reden</button></div>`; $('#best').scrollIntoView({block:'nearest', behavior:'smooth'});
      $('#nein').onclick = () => { $('#best').innerHTML = ''; $$('[data-a]').forEach(x => { x.classList.remove('an'); x.setAttribute('aria-pressed', false); }); };
      $('#ja').onclick = () => { S.wahl[i - 1] = w; plus(q.antworten[w].sofort); S.hist[i] = S.werte.map(Math.round); pruefAmt(i); ton([[330,.15],[262,.3]]); setz(2); }; }); return; }
  const a = q.antworten[S.wahl[i - 1]]; seite(`${titel}<p><b>Euer Beschluss:</b> ${esc(a.text.slice(3))}</p>${erz([a.sofortText])}${werte(a.sofort)}${btn('Weiter')}`); }
for (let i = 1; i <= 7; i++) R['q' + i] = () => frage(i);

// ---------- Wege zwischen den Stationen ----------
for (const w of ['w1','w2','w3','w4','w5','w7']) R[w] = () => seite(`<h1>${esc(T[w].titel)}</h1>${alle(w)}${btn(knopf(w))}`);

// ---------- Standort und Neigung ----------
const Geo = {id:null, fix:null, start(f) { if (!navigator.geolocation) return f && f('Dieses Handy liefert keinen Standort. Tippt am Ziel auf den Knopf.'); if (this.id != null) return; this.id = navigator.geolocation.watchPosition(p => { this.fix = {lat:p.coords.latitude, lon:p.coords.longitude, acc:p.coords.accuracy, t:Date.now()}; }, e => f && f(e.code === 1 ? allg('Standort nicht erlaubt') : allg('Standort zu ungenau')), {enableHighAccuracy:true, maximumAge:1000, timeout:20000}); }, stop() { if (this.id != null) navigator.geolocation.clearWatch(this.id); this.id = null; }};
const abstand = (a, b) => Math.hypot((a.lat - b.lat) * 110540, (a.lon - b.lon) * 111320 * Math.cos(b.lat * Math.PI / 180));
const Neig = {an:false, w:null, g:[0,0,0], async start() { try { if (typeof DeviceMotionEvent === 'undefined') return false; if (typeof DeviceMotionEvent.requestPermission === 'function' && await DeviceMotionEvent.requestPermission() !== 'granted') return null; } catch (e) { return null; }
  if (!this.an) { this.an = true; addEventListener('devicemotion', e => { const a = e.accelerationIncludingGravity; if (!a || a.x == null) return; const k = this.w == null ? 1 : .15; this.g = this.g.map((v, i) => v + ([a.x, a.y, a.z][i] - v) * k); const b = Math.hypot(...this.g); if (b > 1) this.w = Math.asin(Math.min(1, Math.abs(this.g[1]) / b)) * 180 / Math.PI; }); }
  for (let i = 0; i < 20 && this.w == null; i++) await new Promise(r => setTimeout(r, 100)); return this.w != null; }};

// ---------- Station 7: Alarm und Lauf ----------
R.alarm = () => { sturm(); seite(`<div class="kicker">Station 7</div><h1>${esc(T.s7.titel.match(/„(.*)“/)[1])}</h1>${S.fall ? zeig(teil('ohneamt', 'Der Zettel')) + say('Carlowitz', [txt('ohneamt', 'Alarm'), ...teil('alarm', 'Carlowitz').text.slice(1)]) : alle('alarm')}${bild('roland.webp', 'Der Roland an der Ecke des Neuen Rathauses', 'ganz hoch')}${btn(knopf('alarm'))}`); };
R.lauf = () => { const L = S.lauf;
  if (L && L.ende) return laufErgebnis(); if (L && L.t0) return laufen();
  seite(`${ueber('lauf')}${bild('roland.webp', 'Hier unter ihm geht es los', 'ganz hoch')}${zeig(teil('lauf', 'Carlowitz'))}<div class="task">${ps(teil('lauf', 'Hinweis').text)}</div><p class="msg no" id="gm" role="status"></p><button id="los">${esc(knopf('lauf'))}</button>`);
  Geo.start(m => { if ($('#gm')) $('#gm').textContent = m; });
  $('#los').onclick = () => { S.lauf = {t0: Date.now()}; keep(); glocke(1); laufen(); scrollTo(0, 0); }; };
function laufen() { wach(); let fehler = '', zweifel = false; Geo.start(m => { fehler = m; }); const M = teil('lauf', 'Während').liste.map(l => l.match(/„(.+?)“/)?.[1]), max = CFG.lauf.sekunden, getan = new Set();
  seite(`<div class="lauf"><p><b>Zum Roten Turm!</b></p><div class="zeit" id="z" role="timer"></div><p id="lm" style="min-height:3.2em;font-size:20px" aria-live="assertive"></p><button id="da">Wir sind am Turm!</button><p class="mut" id="gd"></p></div>`);
  const ankunft = per => { const s = (Date.now() - S.lauf.t0) / 1000, ok = s <= max; S.lauf = Object.assign(S.lauf, {ende: Date.now(), sek: Math.round(s), ok, per, punkte: ok ? CFG.lauf.ansehen : -CFG.lauf.ansehen}); if (!S.fall) { S.werte[2] = clamp(S.werte[2] + S.lauf.punkte); pruefAmt(6); } keep(); weg.forEach(f => f()); weg = []; Geo.stop(); try { sperre && sperre.release(); } catch (e) {} ok ? fanfare() : glocke(1); laufErgebnis(); scrollTo(0, 0); };
  const tick = () => { const s = (Date.now() - S.lauf.t0) / 1000, r = Math.ceil(max - s); $('#z').textContent = r > 0 ? Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0') : '0:00'; $('#z').classList.toggle('knapp', r <= 30);
    CFG.lauf.rufe.forEach((t, i) => { if (s >= t && s < t + 8 && !getan.has(t)) { getan.add(t); $('#lm').textContent = M[i]; glocke(i + 1); sagen(M[i]); } });
    if (r <= 10 && r > 0 && !getan.has('c' + r)) { getan.add('c' + r); ton([[620,.4]]); vib(120); }
    if (r <= 0 && !getan.has('aus')) { getan.add('aus'); $('#lm').textContent = 'Die Glocke hat geschlagen. Kommt trotzdem zum Turm!'; if (s < max + 5) glocke(3); }
    const f = Geo.fix; if (f && Date.now() - f.t < 8000) { const d = abstand(f, CFG.turm); $('#gd').textContent = `Noch etwa ${Math.round(d / 10) * 10} m Luftlinie bis zum Turm`; if (d <= CFG.lauf.radius && f.acc <= CFG.lauf.maxAcc) ankunft('GPS'); } else $('#gd').textContent = fehler || 'Standort wird gesucht …'; };
  $('#da').onclick = () => { const f = Geo.fix; if (!zweifel && f && Date.now() - f.t < 8000 && f.acc <= CFG.lauf.maxAcc && abstand(f, CFG.turm) > 90) { zweifel = true; $('#lm').textContent = 'Nach eurem Standort seid ihr noch nicht da. Steht ihr wirklich am Turm? Dann tippt noch einmal.'; return; } ankunft('Knopf'); };
  jede(tick, 250); tick(); }
function laufErgebnis() { const L = S.lauf; seite(`<h1>${L.ok ? 'Rechtzeitig!' : 'Zu spät!'}</h1><p>Eure Zeit: <b>${Math.floor(L.sek / 60)}:${String(L.sek % 60).padStart(2, '0')} Minuten</b></p>${erz(S.fall?.gezeigt && !L.ok ? teil('ohneamt', 'Zu spät').text : teil('lauf', L.ok ? 'Rechtzeitig' : 'Zu spät').text)}${S.fall?.gezeigt ? '' : werte([0, 0, L.punkte])}${btn('Zur Anklage')}`); }

// ---------- Station 7: Turm messen ----------
R.turm = () => { const N = CFG.turm.messungen; raetsel.loesung = txt('turm', 'Lösung');
  const r = raetsel({vor: `<h1>${esc(T.turm.titel.replace('Rätsel: ', ''))}</h1>` + bild('roter-turm.webp', 'Der Rote Turm') + zeig(teil('turm', 'Die Anklage')) + zeig(teil('turm', 'Carlowitz')) + aufgabe('turm'), hinweise: hinw('turm'),
    eingabe: `<div class="felder"><label class="feld"><span>Schritte ab der Wand</span><input id="sch" inputmode="numeric" maxlength="3" value="${esc(S.schritte || '')}"></label><label class="feld"><span>Größe in cm</span><input id="gr" inputmode="numeric" maxlength="3" value="${esc(S.groesse || '')}"></label></div><button type="button" id="mess">${esc(knopf('turm'))}</button><div id="mw" aria-live="polite"></div><div id="ml"></div>`});
  const liste = () => { const m = S.mess3; $('#ml').innerHTML = m.length ? `<p><b>Messung ${m.length} von ${N}:</b> ${m.map(x => x + ' m').join(', ')}</p>${m.length < N ? '<button type="button" class="s" id="mv">Letzte Messung streichen</button>' : ''}` : ''; $('#mess').textContent = m.length ? `Messung ${m.length + 1} von ${N}` : knopf('turm'); if ($('#mv')) $('#mv').onclick = () => { S.mess3.pop(); keep(); liste(); }; }; liste();
  const eing = () => { const s = parseInt($('#sch').value, 10), g = parseInt($('#gr').value, 10); if (!(s >= CFG.turm.minSchritte)) { r.meld(`Geht mindestens ${CFG.turm.minSchritte} große Schritte vom Turm weg und tragt die Zahl ein.`); return null; } if (!(g >= 80 && g <= 230)) { r.meld('Tragt ein, wie groß die Person ist, die misst.'); return null; } S.schritte = s; S.groesse = g; keep(); return [s, g]; };
  const wertung = (w, s, g) => { const h = Math.round((s + CFG.turm.halbeBreite) * Math.tan(w * Math.PI / 180) + (g - 12) / 100); S.messung.push(h); S.winkel = Math.round(w * 10) / 10; $('#mw').innerHTML = '';
    if (h < 12 || h > 70) { keep(); r.meld(`${h} Meter? Da ist etwas verrutscht. Diese Messung zählt nicht, peilt noch einmal die Dachkante an.`); return; }
    S.mess3.push(h); keep(); liste(); if (S.mess3.length < N) { r.meld(`${h} Meter bei ${String(S.winkel).replace('.', ',')}°. Und noch einmal!`, true); return; }
    const m = Math.round(S.mess3.reduce((a, b) => a + b, 0) / N); if (m >= CFG.turm.min && m <= CFG.turm.max) { S.hoehe = m; keep(); fanfare(); $('#mw').innerHTML = `<p class="winkel">${m} m</p><p>Das ist der Mittelwert eurer drei Messungen.</p><button type="button" data-next>Zum Richter</button>`; r.meld('', true); $('#mess').hidden = true; return; }
    S.falsch.turm = (S.falsch.turm || 0) + 1; S.mess3 = []; keep(); liste(); r.meld(txt('turm', m < CFG.turm.min ? 'Ergebnis zu niedrig' : 'Ergebnis zu hoch').replace('[Zahl]', m)); };
  const hand = () => { const e = eing(); $('#mw').innerHTML = `<label class="feld"><span>Winkel in Grad, falls ein anderes Handy misst</span><input id="wh" inputmode="decimal" maxlength="5"></label><button type="button" class="s" id="wo">Höhe berechnen</button>`; $('#wo').onclick = () => { const e2 = eing(), w = parseFloat($('#wh').value.replace(',', '.')); if (!e2) return; if (!(w > 0 && w < 89)) return r.meld('Tragt den Winkel als Zahl zwischen 1 und 88 ein.'); wertung(w, ...e2); if ($('#mw').innerHTML === '') { hand(); $('#wh').focus({preventScroll:true}); } }; return e; };
  $('#mess').onclick = async () => { const e = eing(); if (!e) return; r.meld('', true); const ok = await Neig.start(); if (!ok) { r.meld(allg(ok === null ? 'Sensoren nicht erlaubt' : 'Kein Neigungssensor')); return hand(); }
    $('#mess').disabled = true; const w = [], t0 = Date.now(); const id = setInterval(() => { const t = (Date.now() - t0) / 1000; if (!$('#mw')) return clearInterval(id); $('#mw').innerHTML = `<p class="winkel">${Neig.w.toFixed(1).replace('.', ',')}°</p><p>${t < 4 ? 'Peilt die Dachkante an …' : 'Jetzt still halten!'}</p>`; if (t >= 4) w.push(Neig.w); if (t >= 7) { clearInterval(id); $('#mess').disabled = false; ton([[1046,.2]]); vib(200); wertung(w.reduce((a, b) => a + b, 0) / w.length, ...e); } }, 100); weg.push(() => clearInterval(id)); }; };
R.turme = () => { const t = T.turm.teile, i = t.findIndex(p => p.wer === 'Wenn gelöst'); seite(t.slice(i + 1).map(p => p.wer.startsWith('Aufgabe') ? auf(p) + foto() : zeig(p)).join('').replace('[Höhe]', S.hoehe || 30) + btn('Weiter')); };

// ---------- Finale ----------
R.f1 = () => { raetsel.loesung = txt('f1', 'Lösung'); raetsel({vor: `<div class="kicker">${esc(T.fin.titel)}</div>` + ueber('f1') + (leicht('f1') ? erz(teil('f1', 'Erzähler').text) + auf(teil('f1', 'Aufgabe')) : zeig(teil('f1', 'Carlowitz (nur Profi)')) + profi('f1')), eingabe: zahlen(['Jahre']), pruefen: codeOk([90]), falsch: txt('f1', 'Falsche'), hinweise: hinw('f1')}); };
R.f1e = () => seite(alle('f1', 'Wenn gelöst') + btn('Zum Ginkgoblatt'));
R.f2 = () => { let w = []; raetsel.loesung = txt('f2', 'Lösung');
  const r = raetsel({vor: ueber('f2') + bild('ginkgo.webp', 'Ginkgoblatt vor dem Roten Turm, Rüdiger Phillip Bruhn, 2001', 'ganz') + alle('f2', '', 'Wenn gelöst') + aufgabe('f2'), eingabe: `${leicht('f2') ? '<p><b>Vom ältesten zum jüngsten:</b></p>' : ''}<div class="sort" id="si"></div><p class="mut">Tippt die Blätter der Reihe nach an.</p><div class="sort" id="sw"></div><button type="button" class="s" id="sl">Von vorn</button>`, pruefen: () => w.length < 7 ? null : w.map(i => BLAETTER[i][0]).join('') === 'WURZELN', falsch: txt('f2', 'Falsche'), hinweise: hinw('f2')});
  const mal = () => { $('#si').innerHTML = BLAETTER.map((_, i) => w[i] != null ? `<div>${BLAETTER[w[i]][0]}</div>` : `<div class="leer">${i + 1}</div>`).join(''); $('#sw').innerHTML = BLAETTER.map((b, i) => `<button type="button" data-s="${i}" ${w.includes(i) ? 'disabled' : ''}>${b[0]}<small>${b[2]}</small></button>`).join(''); $$('[data-s]').forEach(b => b.onclick = () => { w.push(+b.dataset.s); r.meld('', true); mal(); }); };
  $('#sl').onclick = () => { w = []; mal(); }; mal(); };
R.f2e = () => { fanfare(); seite('<h1>WURZELN</h1>' + alle('f2', 'Wenn gelöst') + btn('Zum letzten Satz')); };
R.f3 = () => { const p = teil('f3', 'Aufgabe'), F = teil('f3', 'Falsche').liste; seite(ueber('f3') + (S.fall ? say('Carlowitz', teil('ohneamt', 'Letzter Satz').text) : zeig(teil('f3', 'Carlowitz'))) + `<div class="task"><p>${md(p.text[0])}</p></div><div class="blatt">${ps(p.text.slice(1))}</div><div class="wahl">${p.liste.map((l, i) => `<button data-o="${i}">${esc(l.replace(/ \(richtig\)$/, '').replace(/\*\*/g, ''))}</button>`).join('')}</div><div id="erg" aria-live="polite"></div>`);
  $$('[data-o]').forEach(b => b.onclick = () => { if (p.liste[+b.dataset.o].endsWith('(richtig)')) return next(); const m = F.map(l => l.match(/^\*\*(.+?):\*\* „(.+)“$/)).find(x => x[1] === b.textContent); $('#erg').innerHTML = say('Carlowitz', [m[2]]); }); };
R.f3e = () => seite(alle('f3', 'Wenn gelöst') + btn('Zur Bilanz'));
function kurve() { const H = S.hist.filter(Boolean), n = H.length, X = i => 40 + i * 290 / Math.max(1, n - 1), Y = v => 200 - v * 1.8, st = ['', '7 4', '2 4'];
  const ends = H.at(-1).map((v, i) => ({i, y: Y(v)})).sort((a, b) => a.y - b.y); for (let k = 1; k < 3; k++) if (ends[k].y - ends[k - 1].y < 15) ends[k].y = ends[k - 1].y + 15; const ueberh = Math.max(0, ends[2].y - 206); ends.forEach(e => e.y -= ueberh);
  const J = ['Start', ...JAHRE, 'danach'];
  return `<svg class="kurve" viewBox="0 0 430 240" role="img" aria-label="Verlauf von Wald, Wohlstand und Ansehen. Am Ende: ${NAMEN.map((x, i) => x + ' ' + H.at(-1)[i]).join(', ')}">${[0,50,100].map(v => `<path d="M40 ${Y(v)}H330" stroke="#dccbab"/><text x="34" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="#6f604f">${v}</text>`).join('')}${H.map((_, i) => i % 2 === 0 || n < 6 ? `<text x="${X(i)}" y="222" text-anchor="middle" font-size="11" fill="#6f604f">${J[i] || ''}</text>` : '').join('')}
  ${[0,1,2].map(k => `<polyline points="${H.map((h, i) => X(i) + ',' + Y(h[k])).join(' ')}" fill="none" style="stroke:${FARBE[k]}" stroke-width="3" stroke-dasharray="${st[k]}" stroke-linejoin="round"/>`).join('')}${ends.map(e => `<text x="338" y="${e.y + 4}" font-size="13" font-weight="700" style="fill:${FARBE[e.i]}">${NAMEN[e.i]} ${H.at(-1)[e.i]}</text>`).join('')}</svg>`; }
const ENDNAME = {reich:'Die reiche Stadt ohne Wald', wald:'Der grüne Wald um eine arme Stadt', beliebt:'Die beliebte Stadt mit leeren Kassen', gleich:'Das wacklige Gleichgewicht', gestuerzt:'Der gestürzte Rat', abgewaehlt:'Der abgewählte Rat'};
R.f4 = () => { const a = S.wahl[6] != null && !(S.fall && S.fall.i < 8) ? T.q7.antworten[S.wahl[6]] : null;
  if (!S.ende) { if (a) { plus(a.spaeter); pruefAmt(8); } S.werte = S.werte.map(Math.round); if (!S.fall) S.hist[8] = S.werte.slice(); else S.fall.gezeigt = true; const w = S.werte; S.ende = S.fall ? S.fall.art : Math.min(...w) >= CFG.gleich ? 'gleich' : ['wald', 'reich', 'beliebt'][w.indexOf(Math.max(...w))]; keep(); }
  const L = id => T[id].teile[0].liste.map(l => l.match(/^\*\*(.+?):\*\* „(.+)“$/)[2]), Z = L('zusatz'), preis = S.fall || S.ende === 'gleich' ? '' : L('preis')[S.werte.indexOf(Math.min(...S.werte))];
  seite(ueber('f4') + (S.fall ? erz(teil('ohneamt', 'Bilanz').text) : zeig(teil('f4', 'Erzähler'))) + (a ? erz([a.spaeterText]) : '') + kurve() + (S.fall?.i === 8 ? erz(teil(S.fall.art, 'Erzähler').text) : '') + `<h2 style="margin-top:22px">${ENDNAME[S.ende]}</h2>` + alle('ende_' + S.ende) + (preis ? `<p><b>${md(preis)}</b></p>` : '') + (S.tief && !S.fall ? `<p>${md(Z[0])}</p>` : '') + (S.lauf && S.lauf.ende ? `<p>${md(Z[S.lauf.ok ? 1 : 2].replace('[Teamname]', (S.team || 'Euer Team').replace(/^(die|der|das) (?=.)/i, '')))}</p>` : '') + btn('Weiter')); };
// Quiz: In den Texten steht die richtige Antwort immer an erster Stelle, hier wird gemischt
const quizFertig = () => Object.keys(S.quiz).length === T.quiz.fragen.length, quizRichtig = () => Object.values(S.quiz).filter(a => a === 0).length;
function mischung(i) { let x = (S.quizSeed * 31 + i * 7919) % 233280; const a = [0,1,2,3]; for (let j = 3; j > 0; j--) { x = (x * 9301 + 49297) % 233280; const k = Math.floor(x / 233280 * (j + 1)); [a[j], a[k]] = [a[k], a[j]]; } return a; }
R.quiz = () => { const Q = T.quiz.fragen; if (!S.quizSeed) { S.quizSeed = 1 + Math.floor(Math.random() * 100000); keep(); }
  const mal = () => { seite(`<div class="kicker">Quiz</div><h1>${esc(T.quiz.titel)}</h1>${zeig(teil('quiz', 'Carlowitz'))}<p>${esc(txt('quiz', 'Einleitung'))}</p>${Q.map((q, i) => { const a = S.quiz[i];
    return `<section class="quizfrage ${a == null ? '' : a === 0 ? 'richtig' : 'falsch'}" data-frage="${i}"><div class="mut">${esc(q.ort)}</div><h3>${i + 1}. ${esc(q.frage)}</h3>${a == null ? `<div class="wahl">${mischung(i).map(k => `<button data-q="${i}" data-v="${k}">${esc(q.antworten[k])}</button>`).join('')}</div>`
      : `<p class="msg ${a === 0 ? 'ok' : 'no'}" tabindex="-1">${a === 0 ? 'Richtig' : 'Leider falsch. Richtig ist'}: ${esc(q.antworten[0])}</p>${say(q.wer, [q.text])}`}</section>`; }).join('')}
    ${quizFertig() ? `<div class="card" style="text-align:center" role="status"><p style="font-size:24px"><b>${quizRichtig()} von ${Q.length} richtig</b></p></div>${btn('Weiter')}` : `<p class="mut">${Object.keys(S.quiz).length} von ${Q.length} Fragen beantwortet</p>`}`);
    $$('[data-q]').forEach(b => b.onclick = () => { const i = +b.dataset.q; S.quiz[i] = +b.dataset.v; keep(); if (S.quiz[i] === 0) ton([[784,.12],[1046,.2]]); else vib(200); const y = scrollY; mal(); scrollTo(0, y); $(`[data-frage="${i}"] .msg`).focus({preventScroll: true}); });
    if (!quizFertig()) simKnopf(() => { Q.forEach((_, i) => { S.quiz[i] = S.quiz[i] ?? 0; }); keep(); mal(); }); };
  mal(); };
R.schluss = () => seite(`<h1>${esc(T.schluss.titel)}</h1>${alle('schluss')}${btn('Zur Urkunde')}`);
R.urk = () => { if (!S.urk) { S.urk = Urkunden.add({spiel:2, team:S.team || 'Euer Team', date:Date.now(), werte:S.werte, ende:ENDNAME[S.ende], fall:S.fall && {art:S.fall.art, jahr:JAHRE[Math.min(S.fall.i, 7) - 1]}, ...(quizFertig() ? {quiz:quizRichtig(), quizN:T.quiz.fragen.length} : {})}); S.nochmal = false; keep(); }
  seite(Urkunden.html(S.urk) + `<div class="row" style="justify-content:center;margin:18px 0"><button id="pr">Urkunde speichern</button><button class="s" id="nm">Noch einmal anders entscheiden</button><a class="btn s" href="index.html">Zur Startseite</a></div><p class="mut" style="text-align:center">„Speichern“ öffnet den Druckdialog, dort könnt ihr ein PDF anlegen. Ihr findet die Urkunde auch unter „Meine Urkunden“.</p>
  <h2>${esc(T.abspann.titel)}</h2>${T.abspann.teile.map(p => `<h3>${esc(p.wer)}</h3><ul>${p.liste.map(l => `<li>${md(l)}</li>`).join('')}</ul>`).join('')}${OPT.notizen ? '<button class="s" id="nz">Testnotizen ansehen und teilen</button>' : ''}`);
  $('#pr').onclick = () => print(); if ($('#nz')) $('#nz').onclick = notizen;
  $('#nm').onclick = () => { Object.assign(S, {werte:CFG.start.slice(), hist:[CFG.start.slice()], wahl:[], phase:{}, tief:false, forst:[], warn:[0,0,0], fall:null, ende:null, urk:false, nochmal:true}); go('q1'); }; };

// ---------- Seitenleiste: Blätter, Menü, Testnotizen ----------
let vorher = null;
function lade(h, name) { vorher = document.activeElement; $('#panel').innerHTML = h + '<button class="s" id="zu">Schließen</button>'; $('#lade').setAttribute('aria-label', name); $('#lade').hidden = false; $('#zu').onclick = zu; $('#panel').scrollTop = 0; $('#zu').focus({preventScroll:true}); }
const zu = () => { $('#lade').hidden = true; vorher && vorher.focus && vorher.focus({preventScroll:true}); };
$('#lade').onclick = e => { if (e.target.id === 'lade') zu(); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#lade').hidden) zu(); });
$('#blaetter').onclick = () => lade(`<h2>Eure Blätter</h2><p>${esc(allg('Sammlung'))}</p>${S.got.length ? `<table style="width:100%;font-size:18px">${S.got.map(b => `<tr><td style="width:44px"><b style="font-size:28px;color:#7a1f16">${b}</b></td><td>${(([, j, e]) => esc(e) + (leicht('f2') ? `<br><span class="mut">${esc(j)}</span>` : ''))(BLAETTER.find(x => x[0] === b))}</td></tr>`).join('')}</table>` : '<p class="mut">Noch habt ihr kein Blatt gefunden.</p>'}${S.phase.q1 && !S.fall ? werte() : ''}`, 'Eure Blätter');
$('#menuBtn').onclick = () => { lade(`<h2>Menü</h2><p>${esc(station(S.step))}</p>${S.modus ? `<p style="margin-bottom:4px"><b>Schwierigkeit</b></p><select id="oM" aria-label="Schwierigkeit"><option value="leicht" ${leicht() ? 'selected' : ''}>Carlowitz übersetzt (leichter)</option><option value="profi" ${leicht() ? '' : 'selected'}>Wir knobeln selbst (Rätselprofis)</option></select>` : ''}<label><input type="checkbox" id="oN" ${OPT.notizen ? 'checked' : ''}> Testnotizen anzeigen</label><label><input type="checkbox" id="oS" ${OPT.sim ? 'checked' : ''}> Simulationsmodus: Rätsel per Knopf lösen</label>
  <p style="margin-bottom:4px"><b>Zu einer Station springen</b> (zum Testen)</p><select id="sp" aria-label="Station">${STATION.map(([n, s]) => `<option value="${s}" ${n === station(S.step) ? 'selected' : ''}>${n}</option>`).join('')}</select><button id="spg">Springen</button><button class="s" id="neu">Spiel neu beginnen</button>`, 'Menü');
  if ($('#oM')) $('#oM').onchange = e => { S.modus = e.target.value; if (S.modus === 'profi') S.hilfe = {}; keep(); go(S.step); };
  $('#oN').onchange = e => { OPT.notizen = e.target.checked; save('chs2-opt', OPT); kopfzeile(); }; $('#oS').onchange = e => { OPT.sim = e.target.checked; save('chs2-opt', OPT); go(S.step); };
  $('#spg').onclick = () => { const z = $('#sp').value; if (z === 'alarm' && S.lauf) { if (S.lauf.ende && !S.fall) S.werte[2] = clamp(S.werte[2] - S.lauf.punkte); S.lauf = null; Geo.stop(); } zu(); go(z); }; $('#neu').onclick = () => { if (confirm('Spielstand löschen und neu beginnen? Eure Testnotizen bleiben erhalten.')) { zu(); neu(); } }; };
function neu() { S = leer(); try { localStorage.removeItem('chs2-foto'); } catch (e) {} go('start'); }

const FRAGEN = {
  'Start': ['Welche Öffnungszeiten stehen am Eingang des TIETZ?'],
  'Station 1: Johanniskirche': ['Ist das runde Westfenster jetzt eindeutig zu erkennen?', 'Welchen Schwierigkeitsgrad habt ihr gewählt, und hat er gepasst?'],
  'Station 2: Versteinerter Wald': ['Von wo stimmt die Reihenfolge Armstumpf, Rote, Längster, Riese? Passt der Lageplan in Hinweis 3?'],
  'Unterwegs: Saxoniabrunnen': ['Ist die Antwort auf der Tafel gut zu finden?'],
  'Station 3: Agricola-Büste': ['War das Zählen der Wörter eindeutig?', 'War die Büste mit dem Hinweis gut zu finden?'],
  'Station 4: Jakobikirche': ['War klar, welcher Apostel welches Buch hält und wem etwas zerbrochen ist?', 'Steht am Sockel des Apostels mit dem Stab Jacobus?'],
  'Unterwegs: Toilettenordnung': ['War das Fenster mit dem Aushang gut zu finden?'],
  'Station 5: Altes Rathaus': ['Habt ihr in der Zeichnung noch andere Unterschiede gefunden als die fünf Fehler?'],
  'Station 6: Neues Rathaus': ['Waren die vier Bürgermeister eindeutig?', 'Welche Buchstaben des Buchtitels kann man auf dem Agricola-Gemälde lesen?'],
  'Station 7: Alarm und Lauf': ['Hat das Handy die Ankunft am Turm von selbst erkannt?', 'Waren eineinhalb Minuten passend?'],
  'Station 7: Roter Turm': ['Welchen Mittelwert habt ihr gemessen? Mit wie vielen Schritten?', 'War klar, welcher Punkt angepeilt wird?'],
  'Quiz und Schluss': ['Waren die Quizfragen zu leicht oder zu schwer?'],
  'Finale': ['Wo liegt die Platte von Agricola? (direkt daneben speichern, dann ist der Standort dabei)', 'Wo liegt die Platte von Carlowitz?', 'War das Sortieren nach Ereignissen zu leicht oder zu schwer?']
};
const notizListe = () => load('chs2-notizen', []);
const zeitText = t => new Date(t).toLocaleTimeString('de-DE', {hour:'2-digit', minute:'2-digit'});
function bericht() { const N = notizListe(), Z = S.zeiten, je = {}; Z.forEach(([s, t], i) => { const e = Z[i + 1]?.[1] || Date.now(); je[station(s)] = (je[station(s)] || 0) + (e - t); });
  const l = ['Testnotizen Spiel 2, ' + new Date().toLocaleDateString('de-DE'), 'Schwierigkeit: ' + (S.modus === 'profi' ? 'Rätselprofis, übersetzt bei: ' + (Object.keys(S.hilfe).join(', ') || 'keinem Rätsel') : 'leichter'), '']; for (const n of N) l.push(`[${zeitText(n.t)}] ${n.station}`, (n.frage ? n.frage + '\n' : '') + n.text + (n.lat ? `\nStandort: ${n.lat.toFixed(6)}, ${n.lon.toFixed(6)} (±${Math.round(n.acc)} m)` : ''), '');
  l.push('Dauer je Station (Minuten):', ...Object.entries(je).map(([k, v]) => `${k}: ${Math.round(v / 60000)}`)); const hf = [...new Set([...Object.keys(S.hints), ...Object.keys(S.falsch)])].map(k => `${k}: ${S.hints[k] || 0} Hinweise, ${S.falsch[k] || 0} Fehlversuche${S.gegeben.includes(k) ? ', Lösung angesehen' : ''}`); if (hf.length) l.push('', 'Rätsel:', ...hf);
  if (S.lauf?.sek) l.push('', `Lauf: ${S.lauf.sek} Sekunden (Ankunft per ${S.lauf.per})`); if (S.messung.length) l.push(`Turmmessungen: ${S.messung.join(', ')} m, ${S.schritte} Schritte, letzter Winkel ${S.winkel}°`); if (Object.keys(S.quiz).length) l.push(`Quiz: ${quizRichtig()} von ${T.quiz.fragen.length} richtig, falsch: ${Object.entries(S.quiz).filter(([, a]) => a !== 0).map(([i]) => +i + 1).join(', ') || 'keine'}`); if (S.wahl.length) l.push(`Beschlüsse: ${S.wahl.map((w, i) => (i + 1) + ('ABC'[w] || '–')).join(' ')}, Werte ${S.werte.map(Math.round).join('/')}${S.forst.some(x => x != null) ? ', aufgeforstet: ' + S.forst.map((x, i) => x == null ? '' : `${i + 1} ${x ? 'ja' : 'nein'}`).filter(Boolean).join(', ') : ''}${S.fall ? `, ${ENDNAME[S.fall.art]} bei Frage ${S.fall.i}` : ''}`); return l.join('\n'); }
function notizen() { const st = station(S.step), N = notizListe(), F = FRAGEN[st] || [];
  lade(`<h2>Testnotizen</h2><p>${esc(st)}</p>${F.map((f, i) => { const alt = N.filter(n => n.frage === f).at(-1); return `<label class="offen" style="display:block"><span>${esc(f)}</span><textarea data-f="${i}">${esc(alt ? alt.text : '')}</textarea></label>`; }).join('')}<label class="offen" style="display:block"><span>Was ist euch sonst aufgefallen?</span><textarea data-f="x"></textarea></label><label><input type="checkbox" id="mitOrt" checked> Standort mitspeichern</label><button id="ns">Speichern</button><div class="msg" id="nm2" role="status"></div>
  <button class="s" id="nt">Alle Notizen teilen</button>${N.length ? `<h3>Gespeichert (${N.length})</h3>${N.slice().reverse().map(n => `<div class="notiz"><b>${zeitText(n.t)}, ${esc(n.station)}</b>${n.frage ? `<br><i>${esc(n.frage)}</i>` : ''}<br>${esc(n.text)}${n.lat ? `<br><span class="mut">Standort gespeichert (±${Math.round(n.acc)} m)</span>` : ''}</div>`).join('')}` : ''}`, 'Testnotizen');
  $('#ns').onclick = async () => { const neuN = $$('[data-f]').map(x => ({frage: x.dataset.f === 'x' ? '' : F[+x.dataset.f], text: x.value.trim()})).filter(n => n.text && !N.some(o => o.frage === n.frage && n.frage && o.text === n.text)); if (!neuN.length) { $('#nm2').textContent = 'Es gibt nichts Neues zu speichern.'; return; }
    $('#ns').disabled = true; let o = null; if ($('#mitOrt').checked && navigator.geolocation) { $('#nm2').textContent = 'Standort wird bestimmt …'; o = await new Promise(r => navigator.geolocation.getCurrentPosition(p => r({lat:p.coords.latitude, lon:p.coords.longitude, acc:p.coords.accuracy}), () => r(null), {enableHighAccuracy:true, timeout:10000, maximumAge:5000})); }
    const l = notizListe().filter(a => !a.frage || !neuN.some(n => n.frage === a.frage)); neuN.forEach(n => l.push(Object.assign(n, {t:Date.now(), station:st}, o || {}))); if (save('chs2-notizen', l)) { toast(o ? 'Gespeichert, mit Standort' : 'Gespeichert, ohne Standort'); if (!$('#lade').hidden) notizen(); } else { $('#nm2').textContent = 'Der Speicher des Handys ist voll. Bitte teilt die Notizen zuerst.'; $('#ns').disabled = false; } };
  $('#nt').onclick = async () => { const t = bericht(); try { if (navigator.share) { await navigator.share({title:'Testnotizen Spiel 2', text:t}); return; } } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(t); toast('Notizen kopiert. Ihr könnt sie jetzt in den Chat einfügen.'); } catch (e) { $('#nm2').innerHTML = `<textarea style="min-height:200px" readonly>${esc(t)}</textarea>`; } }; }
$('#notizBtn').onclick = notizen;

// ---------- Los ----------
if (!R[S.step]) S.step = 'start';
kopfzeile();
if (S.step === 'start') go('start');
else if (S.step === 'lauf' && S.lauf?.t0 && !S.lauf.ende) go('lauf');
else { seite(`<h1>${esc(S.team || 'Willkommen zurück')}</h1><p>${esc(allg('Spiel unterbrochen').replace(/Station \[Zahl\]/, '„' + station(S.step) + '“').replace('bei „', 'hier: „'))}</p><button id="wei">Weiterspielen</button><button class="s" id="nb">Neu beginnen</button>`); $('#wei').onclick = () => go(S.step); $('#nb').onclick = () => { if (confirm('Spielstand löschen und neu beginnen?')) neu(); }; }
})();
