/* Shared helpers, tiny SVG charts and the decision → impact → lesson engine */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => (n < 0 ? '−' : '') + '$' + Math.abs(Math.round(n)).toLocaleString('en-SG');
const kfmt = n => { const a = Math.abs(n); const s = a >= 1e6 ? (a / 1e6).toFixed(2) + 'M' : a >= 1e3 ? (a / 1e3).toFixed(a >= 1e5 ? 0 : 1) + 'k' : Math.round(a) + ''; return (n < 0 ? '−' : '') + '$' + s; };
const pct = n => Math.round(n * 100) + '%';

/* ---------- Charts ---------- */
function niceTicks(lo, hi, n = 4) {
  const span = hi - lo || 1, step0 = span / n, mag = Math.pow(10, Math.floor(Math.log10(step0)));
  const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= step0) || step0;
  const out = []; for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(v);
  return out;
}
function lineChart({ series, xLabels, w = 560, h = 230, ref, yFmt = kfmt, yMin, zero = true, marker }) {
  const P = { l: 56, r: 14, t: 14, b: 28 };
  const all = series.flatMap(s => s.pts).filter(Number.isFinite).concat(ref ? [ref.v] : []);
  let lo = yMin !== undefined ? yMin : Math.min(zero ? 0 : Infinity, ...all), hi = Math.max(...all);
  if (hi - lo < 1e-9) hi = lo + 1;
  const ticks = niceTicks(lo, hi); lo = Math.min(lo, ticks[0]); hi = Math.max(hi, ticks[ticks.length - 1]);
  const n = series[0].pts.length;
  const X = i => P.l + i * (w - P.l - P.r) / Math.max(1, n - 1);
  const Y = v => P.t + (hi - v) * (h - P.t - P.b) / (hi - lo);
  let g = '';
  ticks.forEach(t => { g += `<line x1="${P.l}" x2="${w - P.r}" y1="${Y(t)}" y2="${Y(t)}" stroke="${t === 0 ? '#9aa1ad' : '#ebe6dc'}" stroke-width="${t === 0 ? 1.4 : 1}"/><text x="${P.l - 6}" y="${Y(t) + 4}" text-anchor="end" font-size="11" fill="#6b7280">${yFmt(t)}</text>`; });
  const every = Math.ceil(n / 8);
  xLabels.forEach((l, i) => { if (i % every === 0 || (i === n - 1 && i % every > every / 2)) g += `<text x="${X(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#6b7280">${l}</text>`; });
  if (marker) { const i = xLabels.indexOf(marker.at); if (i >= 0) g += `<line x1="${X(i)}" x2="${X(i)}" y1="${P.t}" y2="${h - P.b}" stroke="#9aa1ad" stroke-dasharray="3 3"/><text x="${X(i) + 4}" y="${P.t + 10}" font-size="11" fill="#5d6575">${esc(marker.label)}</text>`; }
  if (ref) g += `<line x1="${P.l}" x2="${w - P.r}" y1="${Y(ref.v)}" y2="${Y(ref.v)}" stroke="${ref.c || '#e9b21b'}" stroke-dasharray="6 4" stroke-width="2"/><text x="${w - P.r}" y="${Y(ref.v) - 6}" text-anchor="end" font-size="11" font-weight="700" fill="${ref.c || '#b8870b'}">${esc(ref.label || '')}</text>`;
  series.forEach(s => {
    const d = s.pts.map((v, i) => Number.isFinite(v) ? `${i && Number.isFinite(s.pts[i - 1]) ? 'L' : 'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}` : '').join('');
    g += `<path d="${d}" fill="none" stroke="${s.c}" stroke-width="${s.wd || 2.8}" stroke-linejoin="round" stroke-linecap="round" ${s.dash ? `stroke-dasharray="${s.dash}"` : ''}/>`;
  });
  const leg = series.filter(s => s.name).map(s => `<span><i style="background:${s.c}"></i>${esc(s.name)}</span>`).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img">${g}</svg>${leg ? `<div class="legend">${leg}</div>` : ''}`;
}
function stackBars({ bars, w = 560, h = 220, line, lineColor = '#1c2230', lineName, yFmt = kfmt, keys }) {
  const P = { l: 52, r: 10, t: 12, b: 26 };
  const tops = bars.map(b => b.segs.reduce((a, s) => a + Math.max(0, s.v), 0));
  let hi = Math.max(1, ...tops, ...(line || [0]));
  const ticks = niceTicks(0, hi); hi = Math.max(hi, ticks[ticks.length - 1]);
  const n = bars.length, bw = (w - P.l - P.r) / n;
  const Y = v => P.t + (hi - v) * (h - P.t - P.b) / hi;
  let g = '';
  ticks.forEach(t => { g += `<line x1="${P.l}" x2="${w - P.r}" y1="${Y(t)}" y2="${Y(t)}" stroke="#ebe6dc"/><text x="${P.l - 6}" y="${Y(t) + 4}" text-anchor="end" font-size="11" fill="#6b7280">${yFmt(t)}</text>`; });
  const every = Math.ceil(n / 12);
  bars.forEach((b, i) => {
    let acc = 0; const x = P.l + i * bw + bw * 0.12, ww = bw * 0.76;
    if (b.flag) g += `<rect x="${(P.l + i * bw).toFixed(1)}" y="${P.t}" width="${bw.toFixed(1)}" height="${h - P.t - P.b}" fill="#d64545" opacity=".12"/>`;
    b.segs.forEach(s => { if (s.v <= 0) return; const y1 = Y(acc + s.v), y0 = Y(acc); g += `<rect x="${x.toFixed(1)}" y="${y1.toFixed(1)}" width="${ww.toFixed(1)}" height="${Math.max(0, y0 - y1).toFixed(1)}" fill="${s.c}" rx="${Math.min(3, ww / 4)}"/>`; acc += s.v; });
    if (i % every === 0 || (i === n - 1 && i % every > every / 2)) g += `<text x="${(P.l + i * bw + bw / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#6b7280">${b.label}</text>`;
  });
  if (line) { const d = line.map((v, i) => `${i ? 'L' : 'M'}${(P.l + i * bw + bw / 2).toFixed(1)},${Y(v).toFixed(1)}`).join(''); g += `<path d="${d}" fill="none" stroke="${lineColor}" stroke-width="2.4" stroke-dasharray="5 4"/>`; }
  const leg = (keys || []).map(k => `<span><i style="background:${k.c}"></i>${esc(k.n)}</span>`).join('') + (lineName ? `<span><i style="background:${lineColor}"></i>${esc(lineName)}</span>` : '');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img">${g}</svg>${leg ? `<div class="legend">${leg}</div>` : ''}`;
}
function splitBar(parts, h = 34, showAmt = true) {
  const tot = parts.reduce((a, p) => a + Math.max(0, p.v), 0) || 1; let x = 0, g = '';
  parts.forEach(p => { if (p.v <= 0) return; const w = 600 * p.v / tot; g += `<rect x="${x}" y="0" width="${w}" height="${h}" fill="${p.c}"/>${w > 60 ? `<text x="${x + w / 2}" y="${h / 2 + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${pct(p.v / tot)}</text>` : ''}`; x += w; });
  return `<svg class="chart" viewBox="0 0 600 ${h}" style="border-radius:10px;overflow:hidden">${g}</svg><div class="legend">${parts.map(p => `<span><i style="background:${p.c}"></i>${esc(p.n)}${showAmt ? ' ' + money(p.v) : ''}</span>`).join('')}</div>`;
}
function progressBar(frac, c, label, right) {
  return `<div class="meter"><div class="lab"><span>${label}</span><span>${right ?? pct(clamp(frac, 0, 1))}</span></div><div class="bar"><i style="width:${clamp(frac, 0, 1) * 100}%;background:${c}"></i></div></div>`;
}

/* ---------- Goals / scoring ---------- */
function crit(short, label, pts, max) { return { short, label, pts: Math.round(clamp(pts, 0, max)), max }; }
const critSum = list => list.reduce((a, c) => a + c.pts, 0);
const critState = c => c.pts >= c.max ? 'ok' : c.pts > 0 ? 'part' : 'no';
function goalChips(list) { return list.map(c => { const s = critState(c); return `<span class="goal ${s}"><b>${s === 'ok' ? '✓' : s === 'part' ? '◐' : '✗'}</b> ${c.short} <em>${c.pts}/${c.max}</em></span>`; }).join(''); }
function critTable(list) { return `<div class="crit">${list.map(c => `<div class="${critState(c)}"><span class="ic">${critState(c) === 'ok' ? '✓' : critState(c) === 'part' ? '◐' : '✗'}</span><span>${c.label}</span><span class="pts">${c.pts}/${c.max}</span></div>`).join('')}</div>`; }

/* ---------- Decision → impact → lesson engine ----------
 cfg.controls: [{k,type:'range'|'select'|'toggle'|'head',label,min,max,step,val,fmt,options:[[v,label]],hint}]
 cfg.render(v) -> {kpis:[{label,v,fmt,good:'up'|'down'|null}], chart, lesson, goals:[crit], ok, msg, summary}
*/
function mountSim(root, cfg, best, onLock, opts = {}) {
  const v = {}; cfg.controls.forEach(c => { if (c.type !== 'head') v[c.k] = opts.init && opts.init[c.k] !== undefined ? opts.init[c.k] : c.val; });
  const disp = (c, val) => c.type === 'toggle' ? (val ? 'on' : 'off') : c.type === 'select' ? (c.options.find(o => String(o[0]) === String(val)) || ['', val])[1] : c.fmt ? c.fmt(val) : val;
  const ctrlHTML = c => {
    if (c.type === 'head') return `<div class="kicker sub">${c.label}</div>`;
    if (c.type === 'select') return `<div class="ctrl"><label>${c.label}</label><select data-k="${c.k}">${c.options.map(([val, l]) => `<option value="${val}" ${String(val) === String(v[c.k]) ? 'selected' : ''}>${l}</option>`).join('')}</select>${c.hint ? `<div class="hint">${c.hint}</div>` : ''}</div>`;
    if (c.type === 'toggle') return `<label class="tog"><input type="checkbox" data-k="${c.k}" ${v[c.k] ? 'checked' : ''}><span>${c.label}${c.hint ? `<span class="hint"> ${c.hint}</span>` : ''}</span></label>`;
    return `<div class="ctrl"><label>${c.label}<b data-o="${c.k}"></b></label><input type="range" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${v[c.k]}" aria-label="${esc(c.label)}">${c.hint ? `<div class="hint">${c.hint}</div>` : ''}</div>`;
  };
  root.innerHTML = `<div class="sim"><div class="card ctrls"><div class="kicker">Your decisions</div>${cfg.controls.map(ctrlHTML).join('')}</div>
    <div class="card out"><div class="kpis" data-kpi></div><div data-chart></div>
      <div class="impact" data-impact><b>What just happened</b><span>Move any control on the left. The effect of your decision appears here.</span></div>
      <div class="lesson" data-lesson></div>
      <div class="goals" data-goals></div>
      <details class="how"><summary>How this mission is scored</summary><div data-crit></div></details>
      <div class="lockbar"><div><div class="tiny muted">Experiment score</div><div class="bigscore" data-sc>0</div></div><div class="spacer"></div><div class="tiny muted" data-best></div><button class="btn" data-lock>Lock in this result</button></div>
    </div></div>`;
  let last, prevK = null, prevScore = null; const shown = {};
  const read = () => $$('[data-k]', root).forEach(el => { const c = cfg.controls.find(x => x.k === el.dataset.k); v[c.k] = c.type === 'toggle' ? el.checked : c.type === 'select' ? (el.value !== '' && !isNaN(+el.value) ? +el.value : el.value) : +el.value; });
  const update = e => {
    read();
    const c0 = e && e.target && e.target.dataset && e.target.dataset.k ? cfg.controls.find(x => x.k === e.target.dataset.k) : null;
    const before = c0 ? shown[c0.k] : null;
    cfg.controls.forEach(c => { if (c.type === 'head') return; shown[c.k] = disp(c, v[c.k]); const o = $(`[data-o="${c.k}"]`, root); if (o) o.textContent = shown[c.k]; if (c.type === 'range') { const el = $(`[data-k="${c.k}"]`, root); el.style.setProperty('--fill', (100 * (v[c.k] - c.min) / (c.max - c.min)) + '%'); } });
    last = cfg.render({ ...v }); if (opts.onChange && e) opts.onChange({ ...v });
    if (last.ok === false) {
      $('[data-kpi]', root).innerHTML = ''; $('[data-chart]', root).innerHTML = `<div class="notice">${last.msg || 'Adjust your settings.'}</div>`;
      $('[data-lesson]', root).innerHTML = ''; $('[data-goals]', root).innerHTML = ''; $('[data-crit]', root).innerHTML = '';
      $('[data-sc]', root).textContent = '—'; $('[data-lock]', root).disabled = true; return;
    }
    $('[data-kpi]', root).innerHTML = last.kpis.map(k => `<div class="kpi"><div class="v">${k.fmt ? k.fmt(k.v) : k.v}</div><div class="l">${k.label}</div></div>`).join('');
    $('[data-chart]', root).innerHTML = last.chart + (last.msg ? `<div class="notice" style="margin-top:8px">${last.msg}</div>` : '');
    if (c0 && prevK && before !== shown[c0.k]) {
      const moves = last.kpis.map((k, i) => { const p = prevK[i]; if (!p || Math.abs(k.v - p.v) < 1e-6) return ''; const up = k.v > p.v; const good = k.good ? (k.good === 'up') === up : null; return `<span class="mv ${good === null ? '' : good ? 'good' : 'bad'}">${up ? '▲' : '▼'} ${k.label}: ${k.fmt ? k.fmt(p.v) : p.v} → ${k.fmt ? k.fmt(k.v) : k.v}</span>`; }).filter(Boolean);
      const scNow = critSum(last.goals); if (prevScore != null && scNow !== prevScore) moves.push(`<span class="mv ${scNow > prevScore ? 'good' : 'bad'}">${scNow > prevScore ? '▲' : '▼'} Score: ${prevScore} → ${scNow}</span>`);
      $('[data-impact]', root).innerHTML = `<b>What just happened</b><span>You changed <b>${esc(c0.label.replace(/<[^>]+>/g, ''))}</b> from ${esc(before)} to ${esc(shown[c0.k])}.</span>${moves.length ? `<div class="mvs">${moves.join('')}</div>` : '<span class="muted"> No change to your outcomes. Try a bigger move.</span>'}`;
    }
    prevK = last.kpis.map(k => ({ v: k.v })); prevScore = critSum(last.goals);
    $('[data-lesson]', root).innerHTML = last.lesson ? `<b>Lesson</b> ${last.lesson}` : '';
    $('[data-goals]', root).innerHTML = goalChips(last.goals);
    $('[data-crit]', root).innerHTML = critTable(last.goals);
    const sc = critSum(last.goals);
    $('[data-sc]', root).textContent = `${sc}/70`;
    $('[data-lock]', root).disabled = false;
    $('[data-best]', root).textContent = best() != null ? `Best locked: ${best()}/70` : 'Only your best locked result counts.';
  };
  root.addEventListener('input', update);
  root.addEventListener('change', update);
  $('[data-lock]', root).onclick = () => { if (last && last.ok !== false) { onLock(critSum(last.goals), last.summary); update(); } };
  update();
}
