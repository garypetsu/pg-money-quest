/* PG Money Quest — app shell, state, views. Progress stays in this browser only. */
const KEY = 'pgmq_v1', BOARD_KEY = 'pgmq_board_local', SEEN_KEY = 'pgmq_seen_intro', MAX = ACTS.length * 100 + 300, NA = ACTS.length;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } }
};
let S = store.get(KEY, null) || { acts: {}, cap: null, sent: [] };
const save = () => { store.set(KEY, S); paintScore(); };
const A = id => (S.acts[id] = S.acts[id] || { exp: null, ref: {}, app: null, sum: '' });
const actScore = id => { const a = S.acts[id]; if (!a) return 0; return (a.exp || 0) + Object.values(a.ref || {}).reduce((x, y) => x + y, 0) + (a.app != null ? 10 : 0); };
const totalScore = () => ACTS.reduce((t, a) => t + actScore(a.id), 0) + (S.cap ? S.cap.score : 0);
const stars = sc => sc >= 85 ? 3 : sc >= 60 ? 2 : sc > 0 ? 1 : 0;
const starHTML = n => `<span class="stars">${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span></span>`;
const domPct = d => { const xs = ACTS.filter(a => a.d === d); return xs.reduce((t, a) => t + actScore(a.id), 0) / (xs.length * 100); };
const isTouch = () => window.matchMedia && window.matchMedia('(hover: none)').matches;
function paintScore() { $('#scorepill').innerHTML = `${totalScore()} <small>/ ${MAX} · ${pct(progress().pct)} done</small>`; }
/* ---------- Progress & resume ---------- */
const STEP_NAMES = ['Discover', 'Experiment', 'Reflect', 'Apply'], STEP_MIN = [2, 6, 2, 1];
function actUnits(a) { const s = S.acts[a.id] || {}; return [!!s.seen, s.exp != null, Object.keys(s.ref || {}).length >= a.reflect.length, s.app != null]; }
function progress() {
  let done = 0, total = 0, mins = 0;
  ACTS.forEach(a => actUnits(a).forEach((u, i) => { total++; if (u) done++; else mins += STEP_MIN[i]; }));
  total += 1; if (S.cap) done++; else mins += 10;
  return { done, total, pct: done / total, mins, missions: ACTS.filter(a => actUnits(a).every(Boolean)).length };
}
const fmtMins = m => m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 ? (m % 60) + ' min' : ''}` : `${m} min`;
function lastLabel() {
  const L = S.last; if (!L || !L.hash) return null;
  const [v, id] = L.hash.slice(1).split('/');
  if (v === 'act') { const a = ACTS.find(x => x.id === id); if (!a) return null; return `${a.id} ${a.title} · ${STEP_NAMES[L.step || 0]}`; }
  if (v === 'capstone') return `The Life Run${S.capDraft && S.capDraft.length ? ` · decade ${Math.min(7, S.capDraft.length + 1)} of 7` : ''}`;
  return null;
}
function breakModal() {
  const p = progress(), m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card mbox"><div class="kicker">Taking a break</div><h2>Your progress is saved</h2>
    ${ring(p.pct)}<p>You've completed <b>${p.done} of ${p.total}</b> steps: ${p.missions}/${NA} missions${S.cap ? ' and the Life Run' : ''}. About <b>${fmtMins(p.mins)}</b> to go.</p>
    <p class="small muted">Come back any time on this device and browser. We'll take you straight back to <b>${lastLabel() || 'where you left off'}</b>. To continue on another device, use the backup code in My Progress.</p>
    <div class="row"><button class="btn" data-x>Keep playing</button><button class="btn ghost" data-p>See my progress</button></div></div>`;
  document.body.appendChild(m);
  $('[data-x]', m).onclick = () => m.remove(); $('[data-p]', m).onclick = () => { m.remove(); go('progress'); };
  m.addEventListener('click', e => { if (e.target === m) m.remove(); });
}
function ring(f, size = 120) { const r = 50, c = 2 * Math.PI * r; return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" class="ring"><circle cx="60" cy="60" r="${r}" fill="none" stroke="#efece6" stroke-width="12"/><circle cx="60" cy="60" r="${r}" fill="none" stroke="#e9b21b" stroke-width="12" stroke-linecap="round" stroke-dasharray="${c * f} ${c}" transform="rotate(-90 60 60)"/><text x="60" y="66" text-anchor="middle" font-size="24" font-weight="800" fill="#1c2230">${pct(f)}</text></svg>`; }
function toast(t) { const el = document.createElement('div'); el.className = 'toast'; el.textContent = t; document.body.appendChild(el); setTimeout(() => el.remove(), 2200); }

/* ---------- Router ---------- */
const app = $('#app');
function go(view, arg) { location.hash = arg ? `${view}/${arg}` : view; }
function route() {
  hideTip(); $$('.modal').forEach(m => m.remove());
  const [view, arg] = (location.hash.slice(1) || 'home').split('/');
  if (view === 'act' || view === 'capstone') { const keep = S.last && S.last.hash === location.hash ? S.last.step : null; S.last = { hash: location.hash, step: keep, at: Date.now() }; store.set(KEY, S); }
  $$('#nav button').forEach(b => b.classList.toggle('on', b.dataset.go === view));
  window.scrollTo(0, 0);
  ({ home: viewHome, act: () => viewAct(arg), capstone: viewCap, progress: viewProgress, blueprint: viewBlueprint, leaderboard: viewBoard, guide: viewGuide, help: viewHelp, privacy: viewPrivacy }[view] || viewHome)();
  paintScore();
}
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); go(g.dataset.go); } });
window.addEventListener('hashchange', route);
$('#resetLink').onclick = e => { e.preventDefault(); if (confirm('Clear all progress stored in this browser?')) { S = { acts: {}, cap: null, sent: [] }; save(); route(); toast('Progress cleared'); } };

/* ---------- Five Jobs of Money ---------- */
function jobMeters() {
  const j = [['Liquidity', domPct(0), C.teal], ['Protection', domPct(1), C.amber], ['Growth', domPct(2), C.indigo], ['Income', (actScore('4.1') + actScore('4.2')) / 200, C.plum], ['Legacy', actScore('4.3') / 100, C.gold]];
  return `<div class="meters">${j.map(([n, v, c]) => `<div class="meter"><div class="lab"><span>${n}</span><span>${pct(v)}</span></div><div class="bar"><i style="width:${v * 100}%;background:${c}"></i></div></div>`).join('')}</div>`;
}

/* ---------- Hover tooltip ---------- */
const tip = document.createElement('div'); tip.className = 'tip'; tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip);
let tipFor = null;
function hideTip() { tip.classList.remove('show'); tipFor = null; }
function segRows(a) {
  const segs = [['Discover', 0, 'Short explainer, a graphic and Singapore facts'], ['Experiment', 70, 'Move the controls, turn the goal chips green, lock your best'], ['Reflect', 20, `2 questions, incl. Bias Trap: ${a.reflect.find(q => q.bias).bias}`], ['Apply', 10, `One action for ${DOMAINS[a.d].artefact}`]];
  return `<div class="segs">${segs.map(([n, p, t]) => `<div class="seg"><span class="sn">${n}</span><span class="sb"><i style="width:${Math.max(4, p)}%"></i></span><span class="sp">${p ? p + ' pts' : '—'}</span><div class="st">${t}</div></div>`).join('')}</div>`;
}
function tipHTML(kind, id) {
  if (kind === 'act') {
    const a = ACTS.find(x => x.id === id), d = DOMAINS[a.d], sc = actScore(id);
    return `<div class="tk" style="color:${d.hex}">${d.name} · ${a.id}</div><div class="tt">${a.title}</div>
      <p><b>You'll do:</b> ${a.does}</p><p><b>You'll learn:</b> ${a.learn}</p>${segRows(a)}
      <div class="tf"><span>⏱ 10–15 min</span><span>${sc ? `Your score ${sc}/100 ${starHTML(stars(sc))}` : 'Not started'}</span></div>${isTouch() ? `<button class="btn" data-tipgo="act/${id}" style="width:100%;margin-top:8px">Start mission</button>` : '<div class="tiny muted" style="margin-top:6px">Click to start</div>'}`;
  }
  if (kind === 'dom') {
    const d = DOMAINS[+id];
    return `<div class="tk" style="color:${d.hex}">${d.focus} · ${d.outcome}</div><div class="tt">${d.name}</div><p>${d.what}</p><p class="small"><b>Big question:</b> ${d.q}</p>
      <p class="small"><b>Job of money:</b> ${d.job} · <b>Builds:</b> ${d.artefact}</p><div class="tf"><span>3 missions · 300 pts</span><span>${Math.round(domPct(+id) * 300)}/300</span></div>`;
  }
  if (kind === 'cap') return `<div class="tk">Capstone · 300 pts</div><div class="tt">The Life Run</div><p>Seven decisions from age 25 to 75. Each moves your Five Jobs of Money, and each decade throws a shock at one of them.</p><p class="small"><b>You'll learn:</b> strong plans keep all five jobs working. Maxing one isn't enough.</p><div class="tf"><span>⏱ 10 min</span><span>${S.cap ? `Best ${S.cap.score}/300` : 'Not played'}</span></div>${isTouch() ? '<button class="btn" data-tipgo="capstone" style="width:100%;margin-top:8px">Play</button>' : ''}`;
  if (kind === 'bp') return `<div class="tt">My Personal Financial Blueprint</div><p>Your four plans, built automatically from your experiment results and chosen actions. Printable and saved only on this device.</p>${isTouch() ? '<button class="btn" data-tipgo="blueprint" style="width:100%;margin-top:8px">Open</button>' : ''}`;
  return '';
}
function showTip(el) {
  const key = el.dataset.tip; if (tipFor === key && tip.classList.contains('show')) return;
  tipFor = key; const [kind, id] = key.split(':'); tip.innerHTML = tipHTML(kind, id); tip.classList.add('show');
  const r = el.getBoundingClientRect(), tw = Math.min(340, window.innerWidth - 24); tip.style.width = tw + 'px';
  let left = r.right + 10; if (left + tw > window.innerWidth - 12) left = r.left - tw - 10; if (left < 12) left = Math.max(12, Math.min(window.innerWidth - tw - 12, r.left));
  const th = tip.offsetHeight; let top = r.top; if (left === Math.max(12, Math.min(window.innerWidth - tw - 12, r.left)) && (left < r.right && left + tw > r.left)) top = r.bottom + 8;
  top = Math.max(12, Math.min(window.innerHeight - th - 12, top));
  tip.style.left = left + 'px'; tip.style.top = top + 'px';
}
tip.addEventListener('click', e => { const b = e.target.closest('[data-tipgo]'); if (b) { const [v, a] = b.dataset.tipgo.split('/'); hideTip(); go(v, a); } });
document.addEventListener('scroll', hideTip, { passive: true });
document.addEventListener('click', e => { if (!e.target.closest('[data-tip]') && !e.target.closest('.tip')) hideTip(); });

/* ---------- Home: quest flow map ---------- */
function nodeHTML(a) {
  const st = S.acts[a.id] || {}, sc = actScore(a.id), done = st.app != null;
  return `<button class="node ${done ? 'done' : sc ? 'started' : ''}" data-tip="act:${a.id}" data-open="act/${a.id}" style="--c:${DOMAINS[a.d].hex}"><span class="nid">${a.id}</span><span class="nt">${a.title}</span><span class="ns">${starHTML(stars(sc))}</span></button>`;
}
function viewHome() {
  const done = ACTS.filter(a => (S.acts[a.id] || {}).app != null).length, next = ACTS.find(a => (S.acts[a.id] || {}).app == null);
  const resume = lastLabel(), P = progress();
  app.innerHTML = `${resume ? `<section class="card resume"><div>${ring(P.pct, 64)}</div><div style="flex:1;min-width:200px"><div class="kicker">Welcome back</div><b>You left off at ${resume}.</b><div class="small muted">${P.done} of ${P.total} steps done · about ${fmtMins(P.mins)} to go</div></div><button class="btn" data-resume>Resume</button><button class="btn ghost" data-go="progress">My progress</button></section>` : ''}
  <section class="hero2">
    <div><div class="kicker">Discover · Experiment · Reflect · Apply</div><h1>Master your money.<br>Design your life.</h1>
      <p class="muted">${NA} missions, one Life Run, one personal blueprint. Make decisions, watch their impact, and learn what works, with Singapore numbers and no sign-up.</p>
      <div class="row" style="margin-top:14px"><button class="btn" data-open="${next ? 'act/' + next.id : 'capstone'}">${done ? 'Continue: ' + (next ? next.id + ' ' + next.title : 'Life Run') : 'Start Mission 1.1'}</button><button class="btn ghost" data-go="help">How to play</button></div>
      <p class="tiny muted" style="margin-top:10px">${done}/${NA} missions complete · total ${totalScore()}/${MAX}</p></div>
    <div class="card"><div class="kicker" style="margin-bottom:10px">Your Five Jobs of Money</div>${jobMeters()}</div>
  </section>
  <section class="card">
    <div class="row"><div><div class="kicker">Your quest map</div><h3 style="margin:.2em 0 0">Follow the path left to right, or jump in anywhere</h3></div><span class="spacer"></span><span class="tiny muted">${isTouch() ? 'Tap' : 'Hover over'} any mission to see what it covers</span></div>
    <div class="flow">${DOMAINS.map((d, di) => `<div class="col" style="--c:${d.hex}"><button class="dhead2" data-tip="dom:${di}"><span class="dn">${di + 1}. ${d.name}</span><span class="dj">${d.job}</span></button>${ACTS.filter(a => a.d === di).map(nodeHTML).join('<span class="vline"></span>')}<div class="art">→ ${d.artefact}</div></div>`).join('<div class="arrow">›</div>')}</div>
    <div class="flow2"><button class="node big" data-tip="cap:x" data-open="capstone" style="--c:${C.gold}"><span class="nid">★</span><span class="nt">Life Run: capstone</span><span class="ns">${S.cap ? S.cap.score + '/300' : '300 pts'}</span></button><div class="arrow">›</div><button class="node big" data-tip="bp:x" data-open="blueprint" style="--c:${C.ink}"><span class="nid">✎</span><span class="nt">My Blueprint</span><span class="ns">printable</span></button><div class="arrow">›</div><button class="node big" data-open="leaderboard" style="--c:${C.ink}"><span class="nid">#</span><span class="nt">Leaderboard</span><span class="ns">optional</span></button></div>
    <div class="legendrow tiny muted"><span><i class="lg done"></i>Completed</span><span><i class="lg started"></i>Started</span><span><i class="lg"></i>Not started</span><span>★★ = 60+ · ★★★ = 85+</span></div>
  </section>`;
  const rb = $('[data-resume]'); if (rb) rb.onclick = () => { location.hash = S.last.hash; };
  $$('[data-open]').forEach(b => b.onclick = e => { if (isTouch() && b.dataset.tip && tipFor !== b.dataset.tip) { e.preventDefault(); showTip(b); return; } const [v, a] = b.dataset.open.split('/'); go(v, a); });
  $$('[data-tip]').forEach(b => { b.addEventListener('mouseenter', () => !isTouch() && showTip(b)); b.addEventListener('focus', () => showTip(b)); b.addEventListener('mouseleave', () => !isTouch() && hideTip()); if (!b.dataset.open) b.addEventListener('click', () => showTip(b)); });
  if (!store.get(SEEN_KEY, false)) introModal();
}

/* ---------- First-visit intro ---------- */
function introModal() {
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card mbox"><div class="kicker">Welcome to PG Money Quest</div><h2>How to win in 60 seconds</h2>
    <ol class="howlist"><li><b>Pick a mission</b> on the map. Hover or tap to preview it. The recommended path is 1.1 → 4.3.</li><li><b>Discover:</b> read the short explainer and Singapore facts.</li><li><b>Experiment</b> (70 pts): move the controls and watch <i>What just happened</i>. Hit the goal chips, then <b>Lock in</b>. Only your best locked result counts, so retry freely.</li><li><b>Reflect</b> (20 pts): two questions. Your first answer counts.</li><li><b>Apply</b> (10 pts): choose one real action for your blueprint.</li><li>Finish with the <b>Life Run</b> (300 pts), then print your blueprint.</li></ol>
    <p class="tiny muted">No sign-up. Progress stays in this browser. General education only, not financial advice.</p>
    <div class="row"><button class="btn" data-x>Let's go</button><button class="btn ghost" data-full>Full guide</button></div></div>`;
  document.body.appendChild(m);
  const close = () => { store.set(SEEN_KEY, true); m.remove(); };
  $('[data-x]', m).onclick = close; $('[data-full]', m).onclick = () => { close(); go('help'); };
  m.addEventListener('click', e => { if (e.target === m) close(); });
}

/* ---------- Mission view ---------- */
const STEP_HINTS = [
  'Read the explainer and the Singapore facts, then start the experiment. No points here.',
  'Move the controls on the left. <b>What just happened</b> shows the effect of each decision. Turn the goal chips green, then <b>Lock in</b>. Only your best result counts.',
  'Two questions, 10 points each. Your first answer counts, and the explanation follows.',
  'Choose one action you will actually take. It goes into your blueprint, which stays on this device.'];
function viewAct(id) {
  const act = ACTS.find(a => a.id === id); if (!act) return viewHome();
  const d = DOMAINS[act.d], st = A(id);
  let step = S.last && S.last.hash === '#act/' + id && S.last.step != null ? S.last.step : st.app != null ? 3 : st.exp != null ? 2 : 0;
  const next = ACTS[ACTS.indexOf(act) + 1];
  const draw = () => {
    if (step === 0) st.seen = true;
    if (S.last && S.last.hash === '#act/' + id) S.last.step = step; save();
    const stepDone = [true, st.exp != null, Object.keys(st.ref).length === act.reflect.length, st.app != null];
    app.innerHTML = `<div style="--c:${d.hex}">
      <div class="row"><button class="btn ghost" data-go="home">← Map</button><span class="spacer"></span><span class="tag" style="background:${d.hex};color:#fff">${d.name} · ${act.id}</span><span class="tag">Mission ${actScore(id)}/100 ${starHTML(stars(actScore(id)))}</span><button class="btn ghost small" data-break>Take a break</button></div>
      <div class="kicker" style="margin-top:16px">${act.idea}</div><h2>${act.title}</h2>
      <div class="steps">${['1 Discover', '2 Experiment · 70', '3 Reflect · 20', '4 Apply · 10'].map((s, i) => `<button data-step="${i}" class="${i === step ? 'on' : ''} ${stepDone[i] && i ? 'done' : ''}">${s}</button>`).join('')}</div>
      <div class="stephint">ℹ️ ${STEP_HINTS[step]}</div><div id="stage"></div></div>`;
    $$('[data-step]').forEach(b => b.onclick = () => { step = +b.dataset.step; draw(); });
    $('[data-break]').onclick = breakModal;
    const stage = $('#stage');
    if (step === 0) {
      stage.innerHTML = `<div class="grid g2disc"><div class="card disc"><p class="small muted"><b>You'll learn:</b> ${act.learn}</p>${act.discover()}</div>
        <div><div class="card sgfacts"><div class="kicker">🇸🇬 Singapore facts</div>${act.facts.map(f => `<p>${f.t} <a href="${f.s[1]}" target="_blank" rel="noopener noreferrer" class="src">${f.s[0]} ↗</a></p>`).join('')}</div>
        <div class="mission"><b>Your mission:</b> ${act.mission}</div><button class="btn" id="nx">Start the experiment →</button></div></div>`;
      $('#nx').onclick = () => { step = 1; draw(); };
    } else if (step === 1) {
      stage.innerHTML = `<div class="grid g2disc" style="margin-bottom:14px"><div class="mission" style="margin:0"><b>Mission:</b> ${act.mission}</div><details class="card howwin" ${st.exp == null ? 'open' : ''}><summary>🏆 How to win this mission</summary><ul>${act.how.map(h => `<li>${h}</li>`).join('')}</ul></details></div><div id="simroot"></div><div class="row" style="margin-top:14px"><span class="spacer"></span><button class="btn ghost" id="nx" ${st.exp == null ? 'disabled' : ''}>Continue to Reflect →</button></div>`;
      const onLock = (score, sum) => { const prev = st.exp; if (prev == null || score >= prev) { st.exp = score; st.sum = sum; } save(); toast(prev == null || score > prev ? `Locked ${score}/70${prev != null ? ' · new best!' : ''}` : `Locked ${score}/70 · your best (${prev}) stays`); $('#nx').disabled = false; };
      if (act.custom === 'riskMatrix') riskMatrixMission($('#simroot'), () => st.exp, onLock); else mountSim($('#simroot'), act.sim, () => st.exp, onLock, { init: st.draft, onChange: v => { st.draft = v; store.set(KEY, S); } });
      $('#nx').onclick = () => { step = 2; draw(); };
    } else if (step === 2) {
      stage.innerHTML = `<div class="card">${act.reflect.map((q, qi) => { const answered = st.ref[qi] != null; return `<div class="q"><div><b>${q.bias ? `<span class="bias">BIAS TRAP · ${q.bias.toUpperCase()}</span>` : ''}Q${qi + 1}. ${q.q}</b></div><div class="opts">${q.o.map((o, oi) => `<button data-q="${qi}" data-o="${oi}" ${answered ? 'disabled' : ''} class="${answered && oi === q.a ? 'right' : ''} ${answered && st['pick' + qi] === oi && oi !== q.a ? 'wrong' : ''}">${o}</button>`).join('')}</div>${answered ? `<div class="why">${st.ref[qi] ? '✓ ' : '✗ '}${q.why}</div>` : ''}</div>`; }).join('')}
        <div class="row"><span class="spacer"></span><button class="btn" id="nx" ${Object.keys(st.ref).length < act.reflect.length ? 'disabled' : ''}>Continue to Apply →</button></div></div>`;
      $$('[data-o]').forEach(b => b.onclick = () => { const qi = +b.dataset.q, oi = +b.dataset.o; if (st.ref[qi] != null) return; st.ref[qi] = oi === act.reflect[qi].a ? 10 : 0; st['pick' + qi] = oi; save(); draw(); });
      $('#nx').onclick = () => { step = 3; draw(); };
    } else {
      const sc = actScore(id);
      stage.innerHTML = `<div class="grid g2"><div class="card apply"><h3>One action I will take</h3><p class="small muted">Goes into <b>${d.artefact}</b>.</p>${act.apply.map((a, i) => `<button data-a="${i}" class="${st.app === i ? 'on' : ''}">${st.app === i ? '✓ ' : ''}${a}</button>`).join('')}</div>
        <div class="card"><div class="kicker">Mission summary</div><div class="bigscore" style="color:${d.hex}">${sc}/100</div>${starHTML(stars(sc))}
        <div class="stats"><div class="stat"><div class="v">${st.exp ?? '—'}/70</div><div class="l">experiment</div></div><div class="stat"><div class="v">${Object.values(st.ref).reduce((a, b) => a + b, 0)}/20</div><div class="l">reflect</div></div><div class="stat"><div class="v">${st.app != null ? 10 : 0}/10</div><div class="l">apply</div></div></div>
        <p class="small"><b>Key lesson:</b> ${act.learn}</p>${st.sum ? `<p class="small"><b>Your result:</b> ${esc(st.sum)}</p>` : ''}
        <div class="row">${st.exp == null || st.exp < 70 ? `<button class="btn ghost" data-step2>Improve experiment score</button>` : ''}${next ? `<button class="btn" data-next>Next: ${next.id} ${next.title} →</button>` : `<button class="btn gold" data-go="capstone">On to the Life Run →</button>`}</div></div></div>`;
      $$('[data-a]').forEach(b => b.onclick = () => { const first = st.app == null; st.app = +b.dataset.a; save(); if (first) toast('+10 · added to your blueprint'); draw(); });
      const n = $('[data-next]'); if (n) n.onclick = () => go('act', next.id);
      const s2 = $('[data-step2]'); if (s2) s2.onclick = () => { step = 1; draw(); };
    }
  };
  draw();
}

/* ---------- Capstone ---------- */
function viewCap() {
  const ch = (S.capDraft || []).slice(); let pending = null;
  const meters = m => `<div class="meters">${JOBS.map(([k, n, c]) => `<div class="meter"><div class="lab"><span>${n}</span><span>${m[k]}</span></div><div class="bar"><i style="width:${m[k]}%;background:${c}"></i></div></div>`).join('')}</div>`;
  const draw = () => {
    const r = lifePlay(ch), round = ch.length, over = round === LIFE.length; let main;
    if (pending !== null) {
      const lg = r.log[round - 1], name = JOBS.find(j => j[0] === lg.k)[1];
      main = `<div class="kicker">Age ${LIFE[round - 1].age} · Shock</div><h3>${LIFE[round - 1].shock[0]}</h3><div class="shock ${lg.pass ? 'pass' : 'fail'}">${lg.pass ? '✓ Absorbed.' : '✗ It hurt.'} This tested <b>${name}</b>: you needed ${lg.th} and had ${lg.pass ? 'enough' : 'too little'}. ${lg.pass ? `${name} +5.` : `${name} −10, and Growth −5 as you scramble.`}</div><button class="btn" id="cont" style="margin-top:14px">${over ? 'See my result' : 'Next decade →'}</button>`;
    } else if (over) {
      const score = Math.round(300 * r.total / lifeBest()), prev = S.cap ? S.cap.score : null;
      if (prev == null || score > prev) { S.cap = { score, m: r.m }; save(); }
      main = `<div class="kicker">Life Run complete</div><div class="bigscore">${score}/300</div><p>${r.log.filter(l => l.pass).length}/7 shocks absorbed. ${prev != null && score <= prev ? `Your best (${prev}) stays.` : 'Saved as your best.'}</p><div class="lesson"><b>Lesson</b> The strongest runs don't max out one meter. They keep all five jobs of money working, because every decade tests a different one.</div><div class="row" style="margin-top:12px"><button class="btn" id="again">Run it again</button><button class="btn ghost" data-go="blueprint">My blueprint</button><button class="btn gold" data-go="leaderboard">Leaderboard</button></div>`;
    } else {
      const L = LIFE[round];
      main = `<div class="kicker">Decade ${round + 1} of 7 · Age ${L.age}</div><h3 class="lifecard">${L.t}</h3><div class="lc-opts">${L.o.map((o, i) => `<button data-c="${i}">${o[0]}</button>`).join('')}</div><p class="tiny muted" style="margin-top:12px">A shock follows each choice. You find out which meter it tests only after you choose.</p>`;
    }
    app.innerHTML = `<div class="row"><button class="btn ghost" data-go="home">← Map</button><span class="spacer"></span><span class="tag">Capstone · best ${S.cap ? S.cap.score : 0}/300</span><button class="btn ghost small" data-break>Take a break</button></div>
      <h2 style="margin-top:16px">The Life Run</h2><div class="stephint">ℹ️ Pick one option per decade. Each choice moves your five meters. A shock then tests one meter: if it's high enough you absorb it, if not it hurts. Aim to keep every meter healthy.</div>
      <div class="sim"><div class="card"><div class="kicker" style="margin-bottom:10px">Your money meters</div>${meters(r.m)}<div class="tiny muted" style="margin-top:12px">${r.log.map((l, i) => `${LIFE[i].age}: ${l.pass ? '✓' : '✗'} ${l.txt}`).join('<br>')}</div></div><div class="card">${main}</div></div>`;
    $$('[data-c]').forEach(b => b.onclick = () => { ch.push(+b.dataset.c); pending = true; S.capDraft = ch.slice(); save(); draw(); });
    const bk = $('[data-break]'); if (bk) bk.onclick = breakModal;
    const c = $('#cont'); if (c) c.onclick = () => { pending = null; draw(); };
    const a = $('#again'); if (a) a.onclick = () => { ch.length = 0; pending = null; S.capDraft = []; save(); draw(); };
  };
  draw();
}

/* ---------- Blueprint ---------- */
function viewBlueprint() {
  app.innerHTML = `<div class="row noprint"><button class="btn ghost" data-go="home">← Map</button><span class="spacer"></span><button class="btn" id="printBtn">Print / save as PDF</button></div>
  <div class="kicker" style="margin-top:16px">Built from your choices · stored only on this device</div><h2>My Personal Financial Blueprint</h2>
  <div class="stats"><div class="stat"><div class="v">${totalScore()}/${MAX}</div><div class="l">total score</div></div><div class="stat"><div class="v">${ACTS.filter(a => (S.acts[a.id] || {}).app != null).length}/${NA}</div><div class="l">missions applied</div></div><div class="stat"><div class="v">${S.cap ? S.cap.score : 0}/300</div><div class="l">Life Run</div></div></div>
  <div class="card" style="margin-bottom:16px"><div class="kicker" style="margin-bottom:8px">Five Jobs of Money</div>${jobMeters()}</div>
  <div class="grid g2">${DOMAINS.map((d, di) => `<div class="card bp domain" style="--c:${d.hex}"><h3>${d.artefact}</h3><p class="tiny muted">${d.name} · ${d.outcome} · job: ${d.job}</p>${ACTS.filter(a => a.d === di).map(a => { const s = S.acts[a.id]; return `<p class="small" style="margin:.6em 0 .2em"><b>${a.id} ${a.title}</b> ${starHTML(stars(actScore(a.id)))}</p><ul class="small">${s && s.sum ? `<li>${esc(s.sum)}</li>` : '<li class="muted">Not yet experimented</li>'}${s && s.app != null ? `<li><b>My action:</b> ${a.apply[s.app]}</li>` : ''}<li class="muted">Lesson: ${a.learn}</li></ul>`; }).join('')}</div>`).join('')}</div>
  <p class="tiny muted" style="margin-top:16px">General education only, not financial advice. Figures are illustrative. Review your own situation with a licensed financial adviser.</p>`;
  $('#printBtn').onclick = () => window.print();
}

/* ---------- Leaderboard ---------- */
async function fetchBoard() {
  try { const r = await fetch('/api/leaderboard', { headers: { accept: 'application/json' } }); if (!r.ok) throw 0; const j = await r.json(); if (!Array.isArray(j)) throw 0; return { online: true, rows: j }; }
  catch { return { online: false, rows: store.get(BOARD_KEY, []) }; }
}
async function postBoard(initials, score) {
  let r;
  try { r = await fetch('/api/leaderboard', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ initials, score }) }); } catch { r = null; }
  if (r && r.ok) { try { return { online: true, rows: await r.json() }; } catch { /* fall through */ } }
  if (r && (r.status === 400 || r.status === 429)) { let msg = 'Could not post score'; try { msg = (await r.json()).error || msg; } catch { } return { error: msg }; }
  const b = store.get(BOARD_KEY, []); b.push({ initials, score, date: new Date().toISOString().slice(0, 10) }); b.sort((x, y) => y.score - x.score); store.set(BOARD_KEY, b.slice(0, 20)); return { online: false, rows: b.slice(0, 20) };
}
async function viewBoard() {
  const sc = totalScore();
  app.innerHTML = `<h2>Leaderboard</h2><div class="grid g2"><div class="card lb"><div class="kicker" style="margin-bottom:8px">Top 20</div><div id="rows" class="muted small">Loading…</div></div>
    <div class="card"><div class="kicker">Join (optional)</div><div class="bigscore">${sc}<span class="small muted"> / ${MAX}</span></div>
    <p class="small">Type 2–3 letters to post your current score. You can post again as your score grows.</p>
    <div class="row"><input class="init" id="ini" maxlength="3" placeholder="ABC" autocomplete="off" aria-label="Initials"><button class="btn gold" id="post" ${sc ? '' : 'disabled'}>Post score</button></div>
    <div class="notice" style="margin-top:14px"><b>What gets stored:</b> only the letters you type, your score and today's date. No name, email, device ID or profile. They don't have to be your real initials. <a href="#" data-go="privacy">Privacy notice</a></div></div></div>`;
  const paint = res => { $('#rows').innerHTML = (res.online ? '' : '<p class="tiny notice">The shared leaderboard isn\'t available here, so these are scores saved on this device only.</p>') + (res.rows.length ? `<ol>${res.rows.slice(0, 20).map((r, i) => `<li><span class="rk">${i + 1}</span><span class="in">${esc(r.initials)}</span><span class="tiny muted">${esc(r.date || '')}</span><span class="sc">${r.score}</span></li>`).join('')}</ol>` : '<p class="muted">No scores yet. Be the first.</p>'); };
  paint(await fetchBoard());
  $('#ini').oninput = e => { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g, ''); };
  $('#post').onclick = async () => {
    const ini = $('#ini').value; if (!/^[A-Z]{2,3}$/.test(ini)) return toast('Use 2–3 letters');
    const sig = ini + ':' + sc; if (S.sent.includes(sig)) return toast('Already posted this score');
    $('#post').disabled = true; const res = await postBoard(ini, sc);
    if (res.error) { toast(res.error); $('#post').disabled = false; return; }
    S.sent.push(sig); save(); paint(res); toast('Posted!');
  };
}

/* ---------- My progress ---------- */
function viewProgress() {
  const P = progress(), code = (() => { try { return btoa(unescape(encodeURIComponent(JSON.stringify({ v: 1, S })))); } catch { return ''; } })();
  app.innerHTML = `<div class="kicker">Pause, check, resume</div><h2>My progress</h2>
  <div class="grid g2"><div class="card progtop">${ring(P.pct)}<div><div class="bigscore">${totalScore()}<span class="small muted"> / ${MAX}</span></div><p class="small"><b>${P.done} of ${P.total}</b> steps done · <b>${P.missions}/${NA}</b> missions complete · Life Run ${S.cap ? S.cap.score + '/300' : 'not played'}</p><p class="small">About <b>${fmtMins(P.mins)}</b> of play left.</p>${lastLabel() ? `<button class="btn" data-resume>Resume: ${lastLabel()}</button>` : `<button class="btn" data-go="home">Start on the map</button>`}</div></div>
  <div class="card"><h3>Play at your own pace</h3><ul class="small"><li>Progress saves <b>automatically after every step</b>, including where your sliders were.</li><li>Close the tab any time. When you come back, the home page offers <b>Resume</b>.</li><li>Missions can be done in any order, a few at a time. One mission takes about 10–15 minutes.</li><li>Saved progress lives only in <b>this browser on this device</b>. To move it, copy the backup code below.</li></ul></div></div>
  <div class="card" style="margin-top:16px"><h3>Mission checklist</h3><p class="tiny muted">Each mission has four steps: Discover · Experiment · Reflect · Apply. Filled coins are done.</p>
  ${DOMAINS.map((d, di) => `<div class="plist" style="--c:${d.hex}"><div class="pdom">${d.name}</div>${ACTS.filter(a => a.d === di).map(a => { const u = actUnits(a); return `<button class="prow" data-open="act/${a.id}"><span class="pid">${a.id}</span><span class="pt">${a.title}</span><span class="pc">${u.map((x, i) => `<i class="coin ${x ? 'on' : ''}" title="${STEP_NAMES[i]}"></i>`).join('')}</span><span class="ps">${actScore(a.id)}/100</span></button>`; }).join('')}</div>`).join('')}
  <div class="plist" style="--c:${C.gold}"><div class="pdom">Capstone</div><button class="prow" data-open="capstone"><span class="pid">★</span><span class="pt">The Life Run</span><span class="pc"><i class="coin ${S.cap ? 'on' : ''}"></i></span><span class="ps">${S.cap ? S.cap.score : 0}/300</span></button></div></div>
  <div class="card" style="margin-top:16px"><h3>Move to another device (optional)</h3><p class="small">Copy this code and paste it into <b>My progress</b> on the other device. It contains only your scores, choices and slider settings: no personal data.</p>
    <textarea id="bk" class="code" readonly>${code}</textarea><div class="row" style="margin-top:8px"><button class="btn ghost" id="cp">Copy code</button></div>
    <p class="small" style="margin-top:14px"><b>Restore from a code:</b></p><textarea id="rs" class="code" placeholder="Paste a backup code here"></textarea><div class="row" style="margin-top:8px"><button class="btn" id="rsb">Restore progress</button></div></div>`;
  const rb = $('[data-resume]'); if (rb) rb.onclick = () => { location.hash = S.last.hash; };
  $$('[data-open]').forEach(b => b.onclick = () => { const [v, a] = b.dataset.open.split('/'); go(v, a); });
  $('#cp').onclick = async () => { try { await navigator.clipboard.writeText(code); toast('Code copied'); } catch { $('#bk').select(); toast('Select and copy the code'); } };
  $('#rsb').onclick = () => {
    try { const o = JSON.parse(decodeURIComponent(escape(atob($('#rs').value.trim())))); if (!o || !o.S || typeof o.S.acts !== 'object') throw 0; if (!confirm('Replace the progress on this device with the code\'s progress?')) return; S = { acts: {}, cap: null, sent: [], ...o.S }; save(); toast('Progress restored'); viewProgress(); }
    catch { toast('That code doesn\'t look right'); }
  };
}

/* ---------- How to play ---------- */
function viewHelp() {
  app.innerHTML = `<div class="kicker">Player guide</div><h2>How to play and win</h2>
  <div class="grid g2">
    <div class="card"><h3>The goal</h3><p class="small">Score up to <b>${MAX.toLocaleString('en-SG')} points</b>: ${NA} missions × 100 and the Life Run × 300. Along the way you build <b>My Personal Financial Blueprint</b>: four plans you can print.</p>
      <h3>The path</h3><p class="small">Missions follow the four domains, left to right on the map: <b>Cash Flow → Life Stages → Net Worth → Retirement</b>, then the <b>Life Run</b>. You can start anywhere, but the order builds on itself.</p>${ill.connect()}</div>
    <div class="card"><h3>Every mission, 4 steps</h3><table class="t">
      <tr><td><b>1 Discover</b></td><td>A short explainer, one graphic and Singapore facts with official sources.</td><td>0</td></tr>
      <tr><td><b>2 Experiment</b></td><td>Move the controls. <i>What just happened</i> shows the impact of each decision; the <i>Lesson</i> line explains why. Turn the goal chips green, then <b>Lock in</b>.</td><td>70</td></tr>
      <tr><td><b>3 Reflect</b></td><td>Two questions, one of them a <b>Bias Trap</b>. Your first answer counts.</td><td>20</td></tr>
      <tr><td><b>4 Apply</b></td><td>Choose one real action. It goes into your blueprint.</td><td>10</td></tr></table>
      <p class="small"><b>Stars:</b> ★ any score · ★★ 60+ · ★★★ 85+</p></div>
    <div class="card"><h3>Tips to win</h3><ul class="small">
      <li><b>Experiment freely.</b> Only your best locked result counts, so there's no penalty for trying.</li>
      <li><b>Change one thing at a time</b> and read <i>What just happened</i>. Green ▲▼ means better, red means worse.</li>
      <li><b>Read the goal chips.</b> ✓ is met, ◐ is partly met, ✗ is missed. Open "How this mission is scored" for detail.</li>
      <li><b>Open "How to win this mission"</b> for three hints.</li>
      <li><b>Balance beats extremes.</b> Most missions penalise all-or-nothing choices.</li>
      <li><b>Life Run:</b> each decade tests a different money job, so keep all five meters healthy.</li></ul></div>
    <div class="card"><h3>Getting around</h3><ul class="small">
      <li><b>Map:</b> hover over or tap a mission to see what it covers and how its points split.</li>
      <li><b>My Blueprint:</b> your results and actions, ready to print or save as PDF.</li>
      <li><b>Leaderboard:</b> optional. Post 2–3 letters and your score.</li>
      <li><b>Curriculum:</b> for facilitators. Design notes and Singapore sources.</li>
      <li>Progress saves automatically in this browser. Reset it from the footer.</li></ul>
      <div class="notice small">General financial education only, not financial advice. All figures are simplified and illustrative.</div></div>
  </div>`;
}

/* ---------- Curriculum (facilitator) ---------- */
function viewGuide() {
  const facts = ACTS.flatMap(a => a.facts.map(f => [a.id, f]));
  app.innerHTML = `<div class="kicker">For facilitators and designers</div><h2>Curriculum: from blueprint to game</h2>
  <div class="card" style="margin-bottom:16px"><h3>Design principles</h3><table class="t">
  <tr><td><b>Decision → impact → lesson</b></td><td>Every experiment has 2–5 controls, one chart, a live "What just happened" readout and a one-line lesson tied to the learning goal.</td></tr>
  <tr><td><b>Five Jobs of Money as the scoreboard</b></td><td>Liquidity, Protection, Growth, Income and Legacy meters show what money is <i>for</i>.</td></tr>
  <tr><td><b>Score decision quality</b></td><td>Transparent goal chips, with several routes to full marks. Only the best locked result counts.</td></tr>
  <tr><td><b>Stress-testing throughout</b></td><td>Storms, crashes, illness, longevity and incapacity: resilience is tested, not told.</td></tr>
  <tr><td><b>Behavioural finance built in</b></td><td>A named Bias Trap in every Reflect step.</td></tr>
  <tr><td><b>Singapore-validated</b></td><td>Rules and figures from MAS, CPF Board, HDB, MOH, MOM, SPF, SingStat, LTA, MoneySense, Singapore Courts and LIA (checked December 2026).</td></tr>
  <tr><td><b>Compliance by design</b></td><td>Illustrative numbers, no products or providers, no personal data, and an opt-in initials-only leaderboard.</td></tr></table></div>
  <div class="card" style="margin-bottom:16px"><h3>Curriculum matrix</h3><table class="t"><tr><th>Domain</th><th>Mission</th><th>Learning goal</th><th>Bias trap</th></tr>
  ${ACTS.map(a => `<tr><td style="color:${DOMAINS[a.d].hex};font-weight:700">${DOMAINS[a.d].name}</td><td><b>${a.id} ${a.title}</b><br><span class="tiny muted">${a.does}</span></td><td class="small">${a.learn}</td><td class="small">${a.reflect.find(q => q.bias).bias}</td></tr>`).join('')}
  <tr><td><b>Capstone</b></td><td><b>The Life Run</b><br><span class="tiny muted">7 decades, 7 decisions, 7 shocks</span></td><td class="small">Keep all five jobs of money working.</td><td class="small">All</td></tr></table></div>
  <div class="card" style="margin-bottom:16px"><h3>Singapore reference facts and sources</h3><table class="t"><tr><th>Mission</th><th>Fact</th><th>Source</th></tr>${facts.map(([id, f]) => `<tr><td>${id}</td><td class="small">${f.t}</td><td class="small"><a href="${f.s[1]}" target="_blank" rel="noopener noreferrer">${f.s[0]} ↗</a></td></tr>`).join('')}</table>
  <p class="tiny muted">Figures change. Re-check the sources before each cohort, especially COE prices, CPF retirement sums and payouts, and inflation forecasts.</p></div>
  <div class="grid g2"><div class="card"><h3>Delivery formats</h3><table class="t"><tr><td><b>Self-paced</b></td><td>2–4 hours, in any order</td></tr><tr><td><b>2-hour workshop</b></td><td>1.2, 2.3, 3.2, 4.2 + Life Run; debrief on the leaderboard</td></tr><tr><td><b>4 × 1-hour series</b></td><td>One domain per session</td></tr><tr><td><b>Debrief prompts</b></td><td>Which shock broke your plan? Which bias caught you? What one action did you commit to?</td></tr></table></div>
  <div class="card"><h3>Alignment</h3><p class="small">OECD/INFE domains and MoneySense themes (understanding money, planning ahead, selecting suitable products, rights and responsibilities). <b>Indicative only:</b> formal competency mapping and validation remain future work, and no accreditation or endorsement is implied.</p></div></div>`;
}

function viewPrivacy() {
  app.innerHTML = `<h2>Privacy &amp; data notice</h2><div class="card small">
  <p><b>No profile, no sign-up.</b> We do not ask for or collect your name, email, phone number, NRIC, age, income or any other personal data.</p>
  <p><b>Your progress stays on your device.</b> Scores, results and chosen actions are saved in your browser's local storage, on this device only. They are never sent to us. Use "Reset my progress" in the footer, or clear your browser data, to delete them.</p>
  <p><b>Leaderboard (optional).</b> If you post, we store only the 2–3 letters you type, your score and the date. They don't have to be your real initials. No IP addresses or device identifiers are stored with entries.</p>
  <p><b>No tracking.</b> The app uses no cookies, analytics or advertising scripts.</p>
  <p><b>Not financial advice.</b> This is a general financial education game. It does not consider your objectives, financial situation or needs, and it makes no product recommendations. All numbers are illustrative. Links to official websites are for reference.</p></div>`;
}

route();
