// Gemeinsame Funktionen für die erspielten Urkunden (Startseite, Spiel, Urkundenseite)
window.Urkunden = (() => {
  const KEY = 'chemnitz-urkunden';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const list = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const add = u => { const l = list(); u.id = Date.now(); l.push(u); try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) {} return u; };
  const remove = id => { try { localStorage.setItem(KEY, JSON.stringify(list().filter(u => u.id !== id))); } catch (e) {} };
  const fmtDate = d => new Date(d).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
  const pts = p => (Math.round((+p || 0) * 100) / 100).toLocaleString('de-DE', { maximumFractionDigits: 2 });

  function html(u) {
    if (u.spiel === 1) {
      return `<div class="cert">
<h2>Urkunde</h2>
<p>Hiermit wird bezeugt, dass</p>
<p class="team">${esc(u.team)}</p>
<p>in den Jahren 1136 bis 1357 dem Kilian treu zur Seite stand, das Marktrecht entzifferte, die Stadt plante,
<b>${pts(u.points)}</b> Mauerpunkte errichtete, <b>${esc(u.defPct)}&nbsp;%</b> der Stadt gegen die Wettiner hielt,
<b>${esc(u.firePct)}&nbsp;%</b> vor den Flammen rettete und Chemnitz das Bleichprivileg verschaffte.</p>
${u.quiz != null ? `<p class="mut">Im Rätsel „Wahr oder erfunden?“ richtig geraten: ${esc(u.quiz)} von 8</p>` : ''}
<p>Gegeben zu Chemnitz, am ${fmtDate(u.date)}.</p>
<p class="sig">Kilian, Bleichmeister</p>
<div class="seal">K</div>
</div>`;
    }
    if (u.spiel === 2) {
      const [w, r, a] = u.werte;
      return `<div class="cert">
<h2>Das dreizehnte Buch</h2>
<p>Das Team</p>
<p class="team">${esc(u.team)}</p>
<p>hat am ${fmtDate(u.date)} in Chemnitz alle sieben Blätter des dreizehnten Buches gefunden und den Förster Caspar Röder aus dem Roten Turm befreit.</p>
<p>${u.fall ? `Sein Rat regierte bis zum Jahr ${esc(u.fall.jahr)}, dann wurde er ${u.fall.art === 'gestuerzt' ? 'gestürzt' : 'abgewählt'}.` : `Unter seinem Rat stand es im Jahr 1712 so um die Stadt: Wald <b>${esc(w)}</b>, Wohlstand <b>${esc(r)}</b>, Ansehen <b>${esc(a)}</b>.`} ${u.fall ? 'Sein Ende' : 'Sein Chemnitz'} heißt: <b>${esc(u.ende)}</b>.</p>
${u.quiz != null ? `<p class="mut">Im Quiz zur Geschichte richtig beantwortet: ${esc(u.quiz)} von ${esc(u.quizN)}</p>
` : ''}<p class="sig">Georgius Agricola · Hans Carl von Carlowitz</p>
<div class="seal" style="font-size:20px">XIII</div>
</div>`;
    }
    return `<div class="cert"><h2>Urkunde</h2><p class="team">${esc(u.team)}</p><p>Spiel ${esc(u.spiel)}</p><p>Gegeben zu Chemnitz, am ${fmtDate(u.date)}.</p></div>`;
  }
  return { list, add, remove, html, esc, fmtDate };
})();
