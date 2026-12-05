/* Curriculum content: 4 domains, 12 missions, Life Run.
   Figures are illustrative; Singapore reference facts are cited per mission (checked Dec 2026). */
const DOMAINS = [
  { id: 'cf', name: 'Cash Flow', focus: 'Income & Expenses', outcome: 'Financial Stability', job: 'Liquidity', hex: '#0e9f8e', tag: 'Make every dollar count', q: 'How can I make the money I earn support the life I want?', artefact: 'My Cash Flow Plan', what: 'Balance earning, spending and saving, and build a buffer for shocks.' },
  { id: 'ls', name: 'Life Stages', focus: 'Risks & Responsibilities', outcome: 'Financial Resilience', job: 'Protection', hex: '#e0702a', tag: "Be prepared for life's changes", q: 'How can I prepare financially for the responsibilities and uncertainties of life?', artefact: 'My Life Journey & Protection Plan', what: 'Time your big milestones and protect against the risks that would hurt most.' },
  { id: 'nw', name: 'Net Worth', focus: 'Assets & Liabilities', outcome: 'Financial Strength', job: 'Growth', hex: '#4f5bd5', tag: 'Build wealth with purpose', q: 'Am I accumulating wealth or merely accumulating possessions and commitments?', artefact: 'My Wealth Accumulation Plan', what: 'See what really builds wealth: assets, investing and smart use of debt.' },
  { id: 'rt', name: 'Retirement', focus: 'Income & Legacy', outcome: 'Financial Freedom', job: 'Income & Legacy', hex: '#8a3fa0', tag: 'Live freely. Leave meaningfully.', q: 'How can I sustain the life I desire when working becomes a choice?', artefact: 'My Retirement & Legacy Plan', what: 'Design retirement, make the money last, and decide what you leave behind.' }
];
const C = { teal: '#0e9f8e', amber: '#e0702a', indigo: '#4f5bd5', plum: '#8a3fa0', gold: '#e9b21b', ink: '#1c2230', grey: '#b9b3a7', red: '#d64545', green: '#1f9d55', sky: '#5aa9e6', sand: '#d9cdb8' };
const TAKE = 4000; // illustrative monthly take-home pay used across missions

/* Official sources (checked Dec 2026) */
const SRC = {
  ms: ['MoneySense, Your Financial Basics', 'https://www.moneysense.gov.sg/planning-your-finances-well/'],
  msCard: ['MoneySense, Understanding credit cards', 'https://www.moneysense.gov.sg/understanding-credit-cards/'],
  msLpa: ['MoneySense, Lasting Power of Attorney', 'https://www.moneysense.gov.sg/legacy-planning/lpa/'],
  spf: ['SPF, Annual Scam and Cybercrime Brief 2025', 'https://www.police.gov.sg/Media-Hub/Police-Life/2026/02/Scams-and-Cybercrime-Fell-by-Almost-a-Quarter-in-2025'],
  momRe: ['MOM, Re-entry into employment', 'https://stats.mom.gov.sg/Pages/Re-entry-Into-Employment-Summary-Table.aspx'],
  masCar: ['MAS, Motor vehicle loans', 'https://www.mas.gov.sg/regulation/explainers/motor-vehicle-loans'],
  coe: ['LTA COE results (data.gov.sg)', 'https://data.gov.sg/datasets/d_69b3380ad7e51aff3a7dcc84eba52b8a/view'],
  hdb: ['HDB, Credit to finance a flat purchase', 'https://www.hdb.gov.sg/residential/buying-a-flat/working-out-your-flat-budget/credit-to-finance-a-flat-purchase'],
  masHome: ['MAS, New housing loans', 'https://www.mas.gov.sg/regulation/explainers/new-housing-loans'],
  csl: ['CareShield Life, Long-term care', 'https://www.careshieldlife.gov.sg/long-term-care.html'],
  lia: ['LIA, Protection Gap Study 2022', 'https://www.lia.org.sg/tools-and-resources/insurance-calculator-intro'],
  cpfInt: ['CPF Board, Interest rates', 'https://www.cpf.gov.sg/interestrate'],
  cpfLife: ['CPF Board, Retirement sums and payouts', 'https://www.cpf.gov.sg/member/infohub/educational-resources/how-the-cpf-retirement-sum-affects-your-payouts'],
  cpfAge: ['CPF Board, Retirement age 2026', 'https://www.cpf.gov.sg/member/infohub/educational-resources/does-raising-the-singapore-retirement-age-affect-the-cpf-payout-eligibility-age'],
  dbsCpf: ['DBS, CPF changes in 2026 (CPF estimator)', 'https://www.dbs.com.sg/personal/articles/nav/retirement/cpf-changes-in-2026'],
  le: ['SingStat, Complete Life Tables 2024–2025', 'https://www.singstat.gov.sg/news/complete-life-tables-for-singapore-resident-population-2024-2025'],
  masInf: ['MAS, Macroeconomic Review Oct 2026', 'https://www.mas.gov.sg/publications/macroeconomic-review/2026/volume-xxv-issue-4-oct-2026'],
  isa: ['Singapore Courts, Intestate distribution', 'https://www.judiciary.gov.sg/family/apply-for-letters-of-administration'],
  cpfNom: ['CPF Board, CPF nomination', 'https://www.cpf.gov.sg/nomination'],
  hdbRpi: ['HDB, Resale Price Index & 4Q2025 release', 'https://www.hdb.gov.sg/about-us/news-and-publications/press-releases/Upcoming-flat-supply-4Q2025-rpi'],
  grants: ['MND / MyNiceHome, Housing grants', 'https://www.mynicehome.gov.sg/?p=1237'],
  singles: ['MyNiceHome, HDB guide for singles', 'https://www.mynicehome.gov.sg/get-started/hdb-buying-guide-singles/'],
  ssd: ['MAS, Seller\'s Stamp Duty changes (Jul 2025)', 'https://www.mas.gov.sg/news/media-releases/2025/extension-of-the-holding-period-of-sellers-stamp-duty-and-higher-ssd-rates'],
  land: ['MOF, Land sales and Past Reserves', 'https://www.mof.gov.sg/news-resources/newsroom/government-land-sales-revenues-and-investment-receipts-recognised-as-revenue/'],
  lease: ['MND, 99-year leases and VERS', 'https://www.mnd.gov.sg/newsroom/speeches/view/oral-answer-by-ministry-of-national-development-on-voluntary-early-redevelopment-scheme-(vers)']
};
const fact = (t, s) => ({ t, s: SRC[s] });

/* ---------- Illustrations ---------- */
const ill = {
  connect: () => `<svg viewBox="0 0 520 250" class="chart" style="max-width:640px;margin:0 auto" role="img" aria-label="How the four domains connect">
    <defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#1c2230"/></marker></defs>
    <text x="260" y="24" text-anchor="middle" font-weight="800" fill="${C.amber}" font-size="15">Life Stages: the protective shield</text>
    <path d="M30 84 Q260 20 490 84" fill="none" stroke="${C.amber}" stroke-width="10" stroke-linecap="round"/>
    <rect x="10" y="95" width="140" height="70" rx="14" fill="${C.teal}"/><text x="80" y="125" text-anchor="middle" fill="#fff" font-weight="800" font-size="16">Cash Flow</text><text x="80" y="146" text-anchor="middle" fill="#fff" font-size="12">income − expenses</text>
    <rect x="190" y="95" width="140" height="70" rx="14" fill="${C.indigo}"/><text x="260" y="125" text-anchor="middle" fill="#fff" font-weight="800" font-size="16">Net Worth</text><text x="260" y="146" text-anchor="middle" fill="#fff" font-size="12">assets − liabilities</text>
    <rect x="370" y="95" width="140" height="70" rx="14" fill="${C.plum}"/><text x="440" y="125" text-anchor="middle" fill="#fff" font-weight="800" font-size="16">Retirement</text><text x="440" y="146" text-anchor="middle" fill="#fff" font-size="12">wealth → income</text>
    <path d="M152 130H186" stroke="#1c2230" stroke-width="2.5" marker-end="url(#ar)"/><text x="169" y="120" text-anchor="middle" font-size="11" fill="#5d6575">surplus</text>
    <path d="M332 130H366" stroke="#1c2230" stroke-width="2.5" marker-end="url(#ar)"/><text x="349" y="120" text-anchor="middle" font-size="11" fill="#5d6575">capital</text>
    <text x="80" y="190" text-anchor="middle" font-size="12" fill="#5d6575">measured over time</text><text x="260" y="190" text-anchor="middle" font-size="12" fill="#5d6575">a snapshot in time</text><text x="440" y="190" text-anchor="middle" font-size="12" fill="#5d6575">freedom + legacy</text>
    <text x="260" y="232" text-anchor="middle" font-size="13" font-weight="700" fill="#1c2230">Five Jobs of Money: Liquidity · Protection · Growth · Income · Legacy</text></svg>`,
  split: () => `<svg viewBox="0 0 520 90" class="chart"><rect x="0" y="10" width="120" height="44" rx="8" fill="${C.teal}"/><text x="60" y="37" text-anchor="middle" fill="#fff" font-weight="800">1 Save</text>
    <rect x="128" y="10" width="210" height="44" rx="8" fill="${C.indigo}"/><text x="233" y="37" text-anchor="middle" fill="#fff" font-weight="800">2 Needs</text>
    <rect x="346" y="10" width="174" height="44" rx="8" fill="${C.gold}"/><text x="433" y="37" text-anchor="middle" fill="#1c2230" font-weight="800">3 Wants, guilt-free</text>
    <text x="0" y="80" font-size="12" fill="#5d6575">Save first, spend later: the order turns your goal into a fixed cost.</text></svg>`,
  buffer: () => `<svg viewBox="0 0 520 130" class="chart">${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${20 + i * 46}" y="${110 - 14 * (i + 1)}" width="36" height="${14 * (i + 1)}" rx="5" fill="${i < 3 ? C.teal : '#7fd0c5'}"/><text x="${38 + i * 46}" y="126" text-anchor="middle" font-size="11" fill="#5d6575">${i + 1}m</text>`).join('')}
    ${['medical bill', 'job loss', 'repairs'].map((t, i) => `<path d="M330 ${30 + i * 35} l30 0 l-10 -8 m10 8 l-10 8" stroke="${C.red}" stroke-width="3" fill="none"/><text x="372" y="${35 + i * 35}" font-size="13" font-weight="700" fill="${C.red}">${t}</text>`).join('')}</svg>`,
  engines: () => `<svg viewBox="0 0 520 130" class="chart">${[['Time', C.teal, 'job, freelance'], ['Capital', C.indigo, 'rental, investments'], ['Skills & risk', C.amber, 'side business']].map((t, i) => `<circle cx="${85 + i * 175}" cy="60" r="40" fill="${t[1]}"/><text x="${85 + i * 175}" y="65" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">${t[0]}</text><text x="${85 + i * 175}" y="122" text-anchor="middle" font-size="12" fill="#5d6575">${t[2]}</text>`).join('')}</svg>`,
  timeline: () => `<svg viewBox="0 0 520 140" class="chart"><line x1="20" y1="120" x2="510" y2="120" stroke="#1c2230" stroke-width="2"/>${[25, 35, 45, 55, 65].map((a, i) => `<text x="${20 + i * 120}" y="136" font-size="11" text-anchor="middle" fill="#5d6575">${a}</text>`).join('')}
    <rect x="80" y="20" width="300" height="16" rx="8" fill="${C.indigo}"/><text x="86" y="33" font-size="11" fill="#fff" font-weight="700">Home loan</text>
    <rect x="130" y="44" width="260" height="16" rx="8" fill="${C.amber}"/><text x="136" y="57" font-size="11" fill="#fff" font-weight="700">Children</text>
    <rect x="300" y="68" width="120" height="16" rx="8" fill="${C.plum}"/><text x="306" y="81" font-size="11" fill="#fff" font-weight="700">Caring for parents</text>
    <rect x="20" y="92" width="460" height="16" rx="8" fill="${C.teal}"/><text x="26" y="105" font-size="11" fill="#fff" font-weight="700">Own retirement saving</text>
    <rect x="300" y="14" width="80" height="98" rx="8" fill="${C.red}" opacity=".13"/><text x="340" y="12" text-anchor="middle" font-size="11" font-weight="800" fill="${C.red}">squeeze</text></svg>`,
  matrix: () => `<svg viewBox="0 0 520 190" class="chart">
    <rect x="70" y="10" width="215" height="80" rx="10" fill="#fde6d4"/><text x="177" y="44" text-anchor="middle" font-weight="800" fill="${C.amber}">REDUCE + TRANSFER</text><text x="177" y="64" text-anchor="middle" font-size="12">more likely &amp; severe</text>
    <rect x="295" y="10" width="215" height="80" rx="10" fill="#e3e5fb"/><text x="402" y="44" text-anchor="middle" font-weight="800" fill="${C.indigo}">TRANSFER (insure)</text><text x="402" y="64" text-anchor="middle" font-size="12">less likely &amp; severe</text>
    <rect x="70" y="98" width="215" height="80" rx="10" fill="#d8f1ed"/><text x="177" y="132" text-anchor="middle" font-weight="800" fill="${C.teal}">RETAIN (buffer)</text><text x="177" y="152" text-anchor="middle" font-size="12">more likely &amp; smaller</text>
    <rect x="295" y="98" width="215" height="80" rx="10" fill="#efece6"/><text x="402" y="132" text-anchor="middle" font-weight="800" fill="#5d6575">ACCEPT / AVOID</text><text x="402" y="152" text-anchor="middle" font-size="12">less likely &amp; smaller</text>
    <text x="35" y="55" text-anchor="middle" font-size="11" fill="#5d6575" transform="rotate(-90 35 55)">SEVERE</text><text x="35" y="140" text-anchor="middle" font-size="11" fill="#5d6575" transform="rotate(-90 35 140)">SMALLER</text></svg>`,
  net: () => `<svg viewBox="0 0 520 180" class="chart">${[['Personal insurance: big, rare risks', C.indigo, 120], ['Employer benefits: often end when you leave', C.sky, 210], ['National schemes: MediShield Life, CareShield Life, CPF', C.amber, 300], ['Savings & emergency fund: small, frequent shocks', C.teal, 390]].map((r, i) => `<rect x="${260 - r[2] / 2 - 40}" y="${10 + i * 40}" width="${r[2] + 80}" height="34" rx="8" fill="${r[1]}"/><text x="260" y="${32 + i * 40}" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">${r[0]}</text>`).join('')}</svg>`,
  scale: () => `<svg viewBox="0 0 520 150" class="chart"><path d="M260 30 L260 140 M200 140 H320" stroke="#1c2230" stroke-width="4"/><path d="M110 50 L410 40" stroke="#1c2230" stroke-width="4"/>
    <rect x="50" y="56" width="120" height="60" rx="10" fill="${C.indigo}"/><text x="110" y="82" text-anchor="middle" fill="#fff" font-weight="800">ASSETS</text><text x="110" y="102" text-anchor="middle" fill="#fff" font-size="11">what you own</text>
    <rect x="360" y="46" width="110" height="40" rx="10" fill="${C.red}"/><text x="415" y="71" text-anchor="middle" fill="#fff" font-weight="800">DEBTS</text></svg>`,
  compound: () => { const pts = Array.from({ length: 31 }, (_, i) => 100 * Math.pow(1.07, i)); const lin = Array.from({ length: 31 }, (_, i) => 100 + 7 * i); return lineChart({ series: [{ name: '7% compounded', c: C.indigo, pts }, { name: '7% without reinvesting', c: C.grey, pts: lin, dash: '6 4' }], xLabels: pts.map((_, i) => 'Y' + i), h: 180, yFmt: v => '$' + Math.round(v) }); },
  ladder: () => `<svg viewBox="0 0 520 160" class="chart">${[['Credit card balance', 26.9, C.red], ['Expected investment return (not guaranteed)', 6, C.indigo], ['Car loan 2.78% flat ≈ effective', 5.2, C.amber], ['CPF Special/Retirement Account floor', 4, C.teal], ['HDB concessionary loan', 2.6, C.sky]].map((r, i) => `<rect x="0" y="${8 + i * 30}" width="${r[1] * 11 + 8}" height="22" rx="5" fill="${r[2]}"/><text x="${r[1] * 11 + 16}" y="${24 + i * 30}" font-size="12" font-weight="700">${r[1]}% · ${r[0]}</text>`).join('')}</svg>`,
  lifestyle: () => `<svg viewBox="0 0 520 110" class="chart"><rect x="0" y="10" width="160" height="56" rx="10" fill="${C.plum}"/><text x="80" y="36" text-anchor="middle" fill="#fff" font-weight="800">Monthly lifestyle</text><text x="80" y="54" text-anchor="middle" fill="#fff" font-size="11">today's dollars</text>
    <text x="175" y="44" font-size="22" font-weight="800">−</text><rect x="195" y="10" width="150" height="56" rx="10" fill="${C.teal}"/><text x="270" y="36" text-anchor="middle" fill="#fff" font-weight="800">CPF LIFE payout</text><text x="270" y="54" text-anchor="middle" fill="#fff" font-size="11">for life</text>
    <text x="358" y="44" font-size="22" font-weight="800">=</text><rect x="380" y="10" width="140" height="56" rx="10" fill="${C.gold}"/><text x="450" y="36" text-anchor="middle" font-weight="800">Gap your</text><text x="450" y="54" text-anchor="middle" font-size="11">savings must fill</text>
    <text x="0" y="96" font-size="12" fill="#5d6575">Retire before payouts start, and your savings cover the whole bill until then.</text></svg>`,
  buckets: () => `<svg viewBox="0 0 520 150" class="chart">${[['Lifelong income', 'essentials, for life', C.teal], ['Income assets', 'steady, lower risk', C.sky], ['Growth assets', 'later years, inflation', C.indigo]].map((b, i) => `<path d="M${30 + i * 170} 20 h130 l-14 100 h-102z" fill="${b[2]}"/><text x="${95 + i * 170}" y="68" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">${b[0]}</text><text x="${95 + i * 170}" y="140" text-anchor="middle" font-size="12" fill="#5d6575">${b[1]}</text>`).join('')}</svg>`,
  legacy: () => `<svg viewBox="0 0 520 180" class="chart">${[['Home, bank, investments', 'WILL', C.plum], ['CPF savings', 'CPF NOMINATION', C.teal], ['Insurance policies', 'POLICY NOMINATION', C.indigo], ['Gifts to minors', 'TRUST (via will)', C.amber]].map((r, i) => `<rect x="0" y="${10 + i * 38}" width="190" height="30" rx="8" fill="#efece6"/><text x="10" y="${30 + i * 38}" font-size="12" font-weight="700">${r[0]}</text><path d="M196 ${25 + i * 38} h40" stroke="#1c2230" stroke-width="2"/><rect x="240" y="${10 + i * 38}" width="160" height="30" rx="8" fill="${r[2]}"/><text x="320" y="${30 + i * 38}" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">${r[1]}</text>`).join('')}
    <rect x="410" y="10" width="110" height="144" rx="10" fill="${C.gold}"/><text x="465" y="72" text-anchor="middle" font-weight="800" font-size="13">LPA</text><text x="465" y="90" text-anchor="middle" font-size="11">if you lose</text><text x="465" y="104" text-anchor="middle" font-size="11">mental capacity</text><text x="465" y="118" text-anchor="middle" font-size="11">while alive</text></svg>`
};

function annuityPay(P, rAnnual, years) { const r = rAnnual / 12, n = years * 12; return r === 0 ? P / n : P * r / (1 - Math.pow(1 + r, -n)); }

/* ---------- 1.2 storms ---------- */
const STORMS = {
  Mild: { c: C.teal, f: m => ({ out: m === 3 ? 1200 : m === 8 ? 800 : 0 }) },
  Typical: { c: C.amber, f: m => ({ out: m === 2 ? 2500 : m === 6 ? 3000 : m === 9 ? 2000 : 0, cut: m >= 5 && m <= 7 ? 1600 : 0 }) },
  Severe: { c: C.red, f: m => ({ out: m === 11 ? 3000 : 0, cut: m >= 4 && m <= 9 ? 4000 : 0 }) }
};

/* ---------- 3.1 balance sheet ---------- */
const BS_MOVES = { car: 'Car', home: 'HDB flat', inv: 'Investing', hol: 'Holiday loan', course: 'Course' };
function bsSim(ch) {
  let cash = 80000, inv = 10000, oa = 80000, carV = 0, carL = 0, homeV = 0, homeL = 0, pl = 0;
  if (ch.car) { cash -= 60000; carV = 150000; carL = 90000; }
  if (ch.home) { oa -= 80000; cash -= 57500 + 15000; homeV = 550000; homeL = 412500; }
  if (ch.inv) { cash -= 20000; inv += 20000; }
  if (ch.hol) pl = 10000;
  if (ch.course) cash -= 15000;
  let minCash = cash; const homePay = annuityPay(412500, 0.026, 25), plPay = annuityPay(10000, 0.07, 3);
  for (let m = 1; m <= 60; m++) {
    let s = 1500, oaIn = 1000;
    if (ch.car) { s -= 1280 + 600; carL = Math.max(0, carL - 90000 / 84); carV -= 150000 / 120; }
    if (ch.home) { const fromOA = Math.min(oaIn, homePay); s += 1500 - (homePay - fromOA); oaIn -= fromOA; homeL = homeL * (1 + 0.026 / 12) - homePay; homeV *= Math.pow(1.02, 1 / 12); }
    if (ch.inv) { s -= 500; inv += 500; }
    if (ch.hol && m <= 36) { s -= plPay; pl = pl * (1 + 0.07 / 12) - plPay; }
    if (ch.course && m > 12) s += 500;
    inv *= 1 + 0.05 / 12; oa = oa * (1 + 0.025 / 12) + oaIn; cash = cash * (1 + 0.01 / 12) + s;
    minCash = Math.min(minCash, cash);
  }
  pl = Math.max(0, pl);
  const assets = cash + inv + oa + carV + homeV, liab = carL + homeL + pl;
  return { cash, inv, oa, carV, homeV, carL, homeL, pl, assets, liab, nw: assets - liab, liquid: cash + inv, minCash };
}
let BS_RANGE = null;
function bsRange() {
  if (BS_RANGE) return BS_RANGE;
  const keys = Object.keys(BS_MOVES); let best = -Infinity, worst = Infinity;
  for (let m = 0; m < 32; m++) { const ch = {}; let n = 0; keys.forEach((k, i) => { ch[k] = !!(m >> i & 1); n += ch[k]; }); if (n > 3) continue; const r = bsSim(ch); if (r.minCash < 0) continue; best = Math.max(best, r.nw); worst = Math.min(worst, r.nw); }
  return BS_RANGE = { best, worst };
}

/* ---------- 3.3 debt ---------- */
const DEBT_OPTS = [['card', 'Credit card (26.9%)'], ['car', 'Car loan (≈5.2%)'], ['home', 'HDB loan (2.6%)'], ['inv', 'Invest (6% expected)'], ['cpf', 'CPF top-up (4% floor, locked)']];
function debtSim(p1, p2, buffer) {
  const b = { card: 8000, car: 30000, home: 300000, inv: 0, cpf: 0, cash: 0 }; const rate = { card: 0.269, car: 0.052, home: 0.026, inv: 0.06, cpf: 0.04, cash: 0.01 };
  let cardInt = 0, cardClearedAt = null;
  for (let m = 1; m <= 36; m++) {
    Object.keys(b).forEach(k => { const i = b[k] * rate[k] / 12; if (k === 'card') cardInt += i; b[k] += i; });
    let amt = 1200 - buffer; b.cash += buffer;
    [p1, p2].forEach(p => { if (amt <= 0) return; if (['card', 'car', 'home'].includes(p)) { const pay = Math.min(b[p], amt); b[p] -= pay; amt -= pay; } else { b[p] += amt; amt = 0; } });
    b.cash += amt;
    if (b.card < 0.5 && cardClearedAt === null) cardClearedAt = m;
  }
  return { nw: b.inv + b.cpf + b.cash - b.card - b.car - b.home, ...b, cardInt, cardClearedAt };
}
let DEBT_RANGE = null;
function debtRange() { if (DEBT_RANGE) return DEBT_RANGE; let best = -Infinity, worst = Infinity; DEBT_OPTS.forEach(([a]) => DEBT_OPTS.forEach(([b]) => [200, 400].forEach(f => { const n = debtSim(a, b, f).nw; best = Math.max(best, n); worst = Math.min(worst, n); }))); return DEBT_RANGE = { best, worst }; }


/* ---------- 3.4 property paths ---------- */
function bsd(p) { const t = [[180000, .01], [180000, .02], [640000, .03], [500000, .04], [1500000, .05], [Infinity, .06]]; let left = p, d = 0; for (const [a, r] of t) { const x = Math.min(left, a); d += x * r; left -= x; if (left <= 0) break; } return d; }
const PROP_PATHS = [['bto', 'BTO now (keys in 4 yrs, stay with parents meanwhile)'], ['resale', 'Resale HDB now (+$80k CPF Housing Grant)'], ['upgrade', 'BTO, then upgrade to a condo after the 5-yr MOP'], ['rent', 'Rent and invest the difference'], ['wait', 'Stay with parents 5 yrs, invest, then buy resale']];
const PROP_SHORT = { bto: 'BTO now', resale: 'Resale now', upgrade: 'BTO → condo', rent: 'Rent & invest', wait: 'Parents 5 yrs → resale' };
const PROP_COL = { bto: C.indigo, resale: C.plum, upgrade: C.amber, rent: C.teal, wait: C.sky };
function propSim(path, g, r, N, R0) {
  const G0 = 12000, S0 = 4500, C0 = 2700, months = N * 12, gm = Math.pow(1 + g, 1 / 12);
  let cash = 60000, oa = 120000, V = 0, L = 0, rate = 0, pay = 0, ownCost = 0, deposit = 0, mode = path === 'rent' ? 'rent' : 'parents', minCash = Infinity, note = '', upgraded = false, keysAt = null, housePct = 0;
  const nw = [];
  const take = amt => { const fromOA = Math.min(oa, amt); oa -= fromOA; cash -= amt - fromOA; };
  const buyHDB = (price, grant, G) => { oa += grant; take(0.25 * price + bsd(price)); cash -= 50000; L = 0.75 * price; rate = 0.026; pay = annuityPay(L, rate, 25); V = price; ownCost = 150; mode = 'own'; housePct = pay / G; };
  if (path === 'resale') buyHDB(620000, 80000, G0);
  if (path === 'bto' || path === 'upgrade') { take(0.25 * 420000 + bsd(420000)); deposit = 0.25 * 420000; keysAt = 48; housePct = annuityPay(315000, 0.026, 25) / G0; }
  if (path === 'rent') housePct = R0 / G0;
  if (path === 'wait') housePct = annuityPay(0.75 * 620000 * Math.pow(1 + g, 5), 0.026, 25) / (G0 * Math.pow(1.02, 5));
  nw.push(cash + oa + deposit);
  for (let m = 1; m <= months; m++) {
    const yr = (m - 1) / 12 | 0, S = S0 * Math.pow(1.02, yr), Cc = C0 * Math.pow(1.02, yr), G = G0 * Math.pow(1.02, yr), infl = Math.pow(1.02, yr);
    if (keysAt === m) { cash -= 40000; V = 600000 * Math.pow(1 + g, 4); L = 315000; rate = 0.026; pay = annuityPay(L, rate, 25); ownCost = 150; mode = 'own'; deposit = 0; }
    if (path === 'wait' && m === 61) buyHDB(620000 * Math.pow(1 + g, 5), 80000, G);
    if (path === 'upgrade' && m === 109) {
      const Pc = 1600000 * Math.pow(1 + g, 9), proceeds = V * 0.98 - L, need = 0.25 * Pc + bsd(Pc) + 60000, tdsr = annuityPay(0.75 * Pc, 0.04, 25) <= 0.55 * G;
      if (!tdsr) note = 'tdsr'; else if (proceeds + cash + oa - need < 20000) note = 'cash';
      else { cash += proceeds; V = 0; L = 0; cash -= 0.05 * Pc + 60000; take(0.20 * Pc + bsd(Pc)); L = 0.75 * Pc; rate = 0.028; pay = annuityPay(L, rate, 25); V = Pc; ownCost = 600; upgraded = true; }
    }
    let cashOut = 0, oaIn = Cc;
    if (mode === 'rent') cashOut = R0 * infl;
    else if (mode === 'parents') cashOut = 800;
    else { const fromOA = Math.min(Cc, pay); oaIn = Cc - fromOA; cashOut = pay - fromOA + ownCost * infl; L = Math.max(0, L * (1 + rate / 12) - pay); if (L === 0) pay = 0; }
    cash += S - cashOut; oa += oaIn;
    V *= gm; cash *= 1 + (cash > 0 ? r : 0.07) / 12; oa *= 1 + 0.025 / 12;
    minCash = Math.min(minCash, cash);
    if (m % 12 === 0) nw.push(cash + oa + V - L - 0.02 * V + deposit);
  }
  const end = nw[nw.length - 1], prop = Math.max(0, V - L);
  return { nw, end, minCash, housePct, note, upgraded, propShare: end > 0 ? prop / end : 0, V, L };
}
function propBreakeven(path, r, N, R0) {
  const cmp = path === 'rent' ? 'resale' : path, f = g => propSim(cmp, g, r, N, R0).end - propSim('rent', g, r, N, R0).end;
  let lo = -0.10, hi = 0.15; if (f(lo) > 0) return -Infinity; if (f(hi) < 0) return Infinity;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return hi;
}
const PROP_SEEN = { paths: new Set(), low: false, high: false };

/* ---------- 4.1 retirement ---------- */
function retireSim(v) {
  const life = { basic: 2000, comf: 3200, prem: 5000 }[v.life], travel = +v.travel, payout = v.cpf === 70 ? 2280 : 1780, spend = life + travel;
  const yrs = v.age - 45; let bal = 150000 * Math.pow(1.025, yrs) + 12000 * (Math.pow(1.025, yrs) - 1) / 0.025; const start = bal;
  const pts = [], ages = []; let lastAge = 95;
  for (let a = v.age; a <= 95; a++) { pts.push(bal); ages.push(a); const need = spend * 12 - (a >= v.cpf ? payout * 12 : 0); bal = bal * 1.015 - need; if (bal < 0 && lastAge === 95) lastAge = a; }
  return { spend, payout, start, pts, ages, lastAge };
}

/* ---------- 4.2 decumulation ---------- */
const PORT = 700000;
function decumSim(v, { infl = 0.02, crash = false, bill = false, to = 90 } = {}) {
  const P = PORT, annInc = P * v.ann / 100 * 0.06, rest = P * (1 - v.ann / 100);
  let b = [rest * v.gro / 100, rest * (1 - v.gro / 100)]; const r = [0.06, 0.035]; const pts = []; let fail = null;
  for (let a = 65, y = 0; a <= to; a++, y++) {
    const tot = b[0] + b[1]; pts.push(Math.max(0, tot));
    const need = v.spend * 12 * Math.pow(1 + infl, y) - 1780 * 12 - annInc + (bill && a === 75 ? 60000 : 0);
    if (need > 0) { if (tot < need) { if (fail === null) fail = a; b = [0, 0]; } else b = b.map(x => x - need * x / tot); }
    b = b.map((x, i) => x * (1 + (crash && y === 0 ? [-0.3, -0.05][i] : r[i])));
  }
  return { pts, fail, annInc };
}

/* ---------- The 12 missions ---------- */
const ACTS = [
/* ===== 1.1 ===== */
{ id: '1.1', d: 0, title: 'My Lifestyle Challenge', idea: 'Earn, Spend and Save with Purpose',
  does: 'Pick a goal, then balance wants, savings and side income to reach it on time.',
  learn: 'Your savings rate sets the timeline for every goal.',
  focus: 'Income types; fixed, variable and discretionary expenses; needs versus wants; saving with purpose.',
  mission: `On a take-home pay of ${money(TAKE)} a month, reach your goal by the deadline. Don't give up all fun or work all weekend to get there.`,
  how: ['Set the goal and deadline first, then adjust wants.', 'Keep at least $400 of fun money. Plans with no fun rarely last.', 'Side income helps, but more than 10 hours a week costs points.'],
  discover: () => `${ill.split()}<ul><li><b>Needs</b> are what you must pay. <b>Wants</b> are what you choose. Both belong in a plan.</li><li><b>Savings rate</b> is what you save divided by what you earn. It decides how fast any goal arrives.</li><li><b>Save first, spend later:</b> move savings out on payday, before you can spend it.</li></ul>`,
  facts: [fact('MoneySense suggests a "save first, spend later" habit and investing at least 10% of take-home pay towards your goals.', 'ms'), fact('Car loans are capped at 60% of the price when the car\'s OMV is above $20,000, for up to 7 years.', 'masCar'), fact('Category A COE closed at $130,100 on 18 November 2026, so a car needs a large cash down payment.', 'coe')],
  sim: { controls: [
    { k: 'goal', type: 'select', label: 'Your goal', val: 'wed', options: [['hol', 'Holiday · $6,000'], ['wed', 'Wedding · $30,000'], ['car', 'Car down payment · $80,000']] },
    { k: 'tf', type: 'range', label: 'Deadline', min: 6, max: 48, step: 6, val: 24, fmt: v => v + ' months' },
    { k: 'want', type: 'range', label: 'Wants each month', min: 0, max: 1800, step: 50, val: 1200, fmt: v => money(v), hint: 'Needs are fixed at $2,000 a month.' },
    { k: 'side', type: 'range', label: 'Side income each month', min: 0, max: 1200, step: 100, val: 0, fmt: v => money(v), hint: 'About 1 hour a week per $100.' } ],
    render(v) {
      const goal = { hol: 6000, wed: 30000, car: 80000 }[v.goal], gName = { hol: 'holiday', wed: 'wedding', car: 'car down payment' }[v.goal];
      const inc = TAKE + v.side, save = inc - 2000 - v.want, months = save > 0 ? Math.ceil(goal / save) : 999, rate = save / inc, hrs = v.side / 100;
      const goals = [crit('On time', `Reach the ${gName} within ${v.tf} months (you: ${months === 999 ? 'never' : months + ' months'})`, months <= v.tf ? 30 : save > 0 ? 18 * v.tf / months : 0, 30),
        crit('Save ≥10%', `Save at least 10% of take-home pay (you: ${pct(Math.max(0, rate))})`, 10 * rate / 0.1, 10),
        crit('Fun kept', `Keep at least $400 a month for wants (you: ${money(v.want)})`, 15 * v.want / 400, 15),
        crit('Hustle ≤10h', `Side work of 10 hours a week or less (you: ${hrs}h)`, hrs <= 10 ? 15 : hrs <= 12 ? 7 : 0, 15)];
      const m2 = save + 100 > 0 ? Math.ceil(goal / (save + 100)) : 999;
      const lesson = save <= 0 ? 'You are spending everything you earn, so no goal can arrive. Saving first is what makes a goal possible.'
        : months <= v.tf && v.want >= 400 ? `On time <i>and</i> livable: ${money(save)} a month lands your ${gName} in ${months} months with fun money kept. Plans like this are the ones that last.`
        : `Every $100 a month you move from wants to savings brings the ${gName} about <b>${Math.max(0, months - m2)} month(s)</b> closer. To land it in ${v.tf} months you need to save ${money(goal / v.tf)} a month.`;
      return { kpis: [{ label: 'Saved each month', v: save, fmt: money, good: 'up' }, { label: 'Months to goal', v: months, fmt: x => x >= 999 ? 'never' : x, good: 'down' }, { label: 'Savings rate', v: rate, fmt: x => pct(Math.max(0, x)), good: 'up' }],
        chart: splitBar([{ n: 'Needs', v: 2000, c: C.indigo }, { n: 'Wants', v: v.want, c: C.gold }, { n: 'Saved', v: Math.max(0, save), c: C.teal }]) + progressBar(months < 999 ? v.tf / months : 0, C.teal, 'Deadline vs time needed', months <= v.tf ? 'on time ✓' : 'late'),
        lesson, goals, msg: v.goal === 'car' ? 'In Singapore, a large cash down payment is the price of a car. See the Singapore facts in Discover.' : '',
        summary: `${gName}: saving ${money(save)}/mo (${pct(Math.max(0, rate))}), ready in ${months >= 999 ? 'never' : months + ' months'} with ${money(v.want)} for wants.` };
    } },
  reflect: [
    { q: 'Your take-home pay rises by $800 a month. What protects your goal best?', o: ['Upgrade your lifestyle to match', 'Auto-transfer most of the raise to savings on payday', 'Save whatever is left at month-end', 'Spend this raise, save the next one'], a: 1, why: 'Save first, spend later. Moving the raise before you can spend it stops your lifestyle from quietly growing to match it.' },
    { bias: 'Mental accounting', q: 'You label a $2,000 bonus "fun money" while carrying a credit card balance at 26.9%. What is going on?', o: ['Smart: bonuses are for treats', 'Mental accounting: money is interchangeable, and paying off the card "earns" 26.9% a year', 'Nothing: different accounts, different rules', 'It only matters above $5,000'], a: 1, why: 'A dollar is a dollar wherever you file it. The label feels real, but it doesn\'t change the maths.' } ],
  apply: ['Set up an automatic transfer to savings on payday', 'Track 30 days of spending as needs, wants and savings', 'Name one goal with a price tag and a deadline', 'Cancel one subscription I no longer use'] },

/* ===== 1.2 ===== */
{ id: '1.2', d: 0, title: 'The Cash Flow Stress Test', idea: 'Build Financial Breathing Space',
  does: 'Choose your emergency buffer, then survive three 12-month storms.',
  learn: 'A buffer turns a shock into an inconvenience instead of debt.',
  focus: 'Disposable income, surplus and deficit, emergency funds, liquidity and irregular expenses.',
  mission: 'You have $25,000. Choose how many months of expenses to keep as cash. Then survive a mild, a typical and a severe year without falling into debt, and without hoarding cash.',
  how: ['Watch the red line: it is the severe storm, a 6-month job loss.', 'Turning on "cut wants" lets a smaller buffer do the job.', 'Keeping more than 6 months of expenses as cash costs points.'],
  discover: () => `${ill.buffer()}<ul><li><b>Breathing space</b> is cash you can reach in days, without loss.</li><li>Expenses you can predict, like annual premiums, belong in <b>sinking funds</b>, not your emergency fund.</li><li>Too little buffer means expensive debt. Too much means money that loses to inflation.</li></ul>`,
  facts: [fact('MoneySense recommends an emergency fund of at least 3 to 6 months of expenses.', 'ms'), fact('In 2025, only 57.3% of retrenched residents were back at work within 6 months.', 'momRe'), fact('Scam losses in Singapore were $913.1 million in 2025. Government official impersonation was among the top five scam types by amount lost.', 'spf')],
  sim: { controls: [
    { k: 'm', type: 'range', label: 'Emergency buffer', min: 0, max: 7, step: 1, val: 2, fmt: v => `${v} months (${money(v * 3200)})`, hint: 'Expenses $3,200 a month. Take-home $4,000. The rest stays invested.' },
    { k: 'cut', type: 'toggle', label: 'Cut wants by $500 in any month a shock hits', val: false } ],
    render(v) {
      const buf = v.m * 3200, res = {};
      Object.entries(STORMS).forEach(([n, s]) => { let cash = buf, min = buf; const pts = [buf]; for (let m = 1; m <= 12; m++) { const e = s.f(m); const hit = e.out || e.cut; cash += 4000 - (e.cut || 0) - 3200 - (e.out || 0) + (hit && v.cut ? 500 : 0); pts.push(cash); min = Math.min(min, cash); } res[n] = { pts, min }; });
      const ok = Object.values(res).filter(r => r.min >= 0).length, extra = Math.max(0, v.m - 6);
      const goals = [crit('Mild', 'Survive the mild year without debt', res.Mild.min >= 0 ? 10 : 0, 10), crit('Typical', 'Survive the typical year without debt', res.Typical.min >= 0 ? 15 : 0, 15), crit('Severe', 'Survive a 6-month job loss without debt', res.Severe.min >= 0 ? 25 : 0, 25), crit('No idle cash', 'Keep no more than 6 months of expenses as cash', 20 - 7 * extra, 20)];
      const lesson = res.Severe.min < 0 ? `The severe year leaves you <b>${money(-res.Severe.min)}</b> short, money that would go on a card at about 27%. In 2025, 4 in 10 retrenched residents were still job-hunting after 6 months.`
        : extra ? 'Safe, but cash beyond 6 months earns very little. That money could be working harder.'
        : `All three storms absorbed${v.cut ? ', helped by cutting wants when trouble hit' : ''}, and ${money(25000 - buf)} stays invested. That is the 3–6 month rule doing its job.`;
      return { kpis: [{ label: 'Storms survived', v: ok, fmt: x => x + '/3', good: 'up' }, { label: 'Lowest cash in severe year', v: res.Severe.min, fmt: money, good: 'up' }, { label: 'Kept invested', v: 25000 - buf, fmt: money, good: 'up' }],
        chart: lineChart({ series: Object.entries(res).map(([n, r]) => ({ name: n, c: STORMS[n].c, pts: r.pts })), xLabels: ['Now', ...Array.from({ length: 12 }, (_, i) => 'M' + (i + 1))], ref: { v: 0, label: 'below = debt', c: C.red } }),
        lesson, goals, summary: `Emergency buffer ${v.m} months (${money(buf)})${v.cut ? ' + cut-wants reflex' : ''}; survived ${ok}/3 storms.` };
    } },
  reflect: [
    { q: 'Which of these belongs in a sinking fund, not the emergency fund?', o: ['Sudden retrenchment', 'Your annual insurance premium', 'An urgent hospital bill', 'A burst pipe at home'], a: 1, why: 'Anything predictable, even if it comes once a year, is a planned cost. The emergency fund is for the unexpected.' },
    { bias: 'Urgency trap', q: 'A caller says they are a government official, your account is under investigation, and you must move your savings to a "safe account" now. Best move?', o: ['Transfer quickly: speed matters', 'Share the OTP to verify yourself', 'Hang up, then check through official channels or call the ScamShield Helpline at 1799', 'Move half, to be safe'], a: 2, why: 'Scammers manufacture urgency. Government officers will never ask you to transfer money over the phone. Your buffer only protects you if it is still there.' } ],
  apply: ['Work out my essential monthly expenses × 3 and × 6', 'Keep my emergency fund in a separate account', 'Set up sinking funds for three yearly expenses', 'Turn on transaction alerts and my bank\'s money-lock feature'] },

/* ===== 1.3 ===== */
{ id: '1.3', d: 0, title: 'My Income Portfolio', idea: 'Expand Your Income Potential',
  does: 'Mix a job, side business, rental and investments into a sustainable income.',
  learn: 'Income that depends on one source is fragile; diversify, within your time.',
  focus: 'Human capital, career development, entrepreneurship, supplementary income and income sustainability.',
  mission: 'Build $5,500 a month or more. Make sure no single source is more than 75% of your income, and stay within 55 hours a week and $60,000 of capital.',
  how: ['A full-time job alone is too concentrated. Add a second source.', 'Rental and investments need capital, not time.', 'Check "If your biggest source stopped". That number is your real safety.'],
  discover: () => `${ill.engines()}<ul><li>Early in life, your biggest asset is <b>human capital</b>: the value of your future earnings.</li><li>Every income stream runs on <b>time</b>, <b>capital</b>, or <b>skills and risk</b>.</li><li>The real test is what happens if your largest source stops tomorrow.</li></ul>`,
  facts: [fact('Job scams were among the top five scam types by amount lost in 2025. Be wary of "side income" offers that ask you to pay first.', 'spf'), fact('Re-employment after job loss takes time: 57.3% of retrenched residents were working again within 6 months in 2025.', 'momRe')],
  sim: (() => {
    const S = { job: { n: 'Job', l: ['None', 'Part-time', 'Full-time', 'Full-time + overtime'], h: [0, 22, 44, 52], k: [0, 0, 0, 0], i: [0, 2000, 4000, 4600], c: C.indigo }, side: { n: 'Side business', l: ['None', 'Small', 'Medium', 'Large'], h: [0, 5, 10, 20], k: [0, 2000, 10000, 30000], i: [0, 500, 1100, 2400], c: C.amber }, rent: { n: 'Rental', l: ['None', 'Rent out a room', 'Co-own a rental unit'], h: [0, 2, 4], k: [0, 0, 60000], i: [0, 800, 1500], c: C.plum }, inv: { n: 'Investments', l: ['None', '$20k', '$40k', '$60k'], h: [0, 0, 1, 1], k: [0, 20000, 40000, 60000], i: [0, 67, 133, 200], c: C.teal } };
    const ctl = (k, max, val) => ({ k, type: 'range', label: S[k].n, min: 0, max, step: 1, val, fmt: x => `${S[k].l[x]} · ${money(S[k].i[x])}` });
    return { controls: [ctl('job', 3, 2), ctl('side', 3, 0), ctl('rent', 2, 0), ctl('inv', 3, 0)],
      render(v) {
        let h = 0, k = 0, inc = 0; const parts = Object.entries(S).map(([key, s]) => { h += s.h[v[key]]; k += s.k[v[key]]; inc += s.i[v[key]]; return { n: s.n, v: s.i[v[key]], c: s.c }; });
        if (h > 65 || k > 60000) return { ok: false, msg: `Over the limit: ${h} hours a week (max 65) and ${money(k)} of capital (max $60,000). Scale a stream down.` };
        const big = parts.reduce((a, p) => p.v > a.v ? p : a, parts[0]), share = inc ? big.v / inc : 1, rest = inc - big.v;
        const goals = [crit('≥ $5,500', `Earn $5,500 a month or more (you: ${money(inc)})`, 25 * inc / 5500, 25), crit('Diversified', `Biggest source no more than 75% of income (you: ${pct(share)})`, share <= 0.75 ? 25 : 25 * (1 - share) / 0.25, 25), crit('Sane hours', `55 hours a week or less (you: ${h}h)`, h <= 55 ? 20 : 20 * (65 - h) / 10, 20)];
        return { kpis: [{ label: 'Monthly income', v: inc, fmt: money, good: 'up' }, { label: `If your ${big.n.toLowerCase()} stopped`, v: rest, fmt: money, good: 'up' }, { label: 'Hours a week', v: h, fmt: x => x + 'h', good: 'down' }],
          chart: splitBar(parts) + progressBar(k / 60000, C.indigo, 'Capital used', money(k) + ' of $60,000'),
          lesson: `If your ${big.n.toLowerCase()} stopped tomorrow, you'd still have <b>${money(rest)}</b> a month, enough to cover ${pct(rest / 3200)} of a $3,200 monthly budget. ${share > 0.75 ? 'Adding a second engine is the fix.' : 'That is what diversified income buys you.'}`,
          goals, summary: `${money(inc)}/mo from ${parts.filter(p => p.v).length} source(s); biggest ${pct(share)}; ${h} hrs/week.` };
      } };
  })(),
  reflect: [
    { q: 'Which income stream is usually the most genuinely passive?', o: ['Freelancing', 'A rental property, with tenants, repairs and vacancies', 'A diversified dividend portfolio', 'Running an online shop'], a: 2, why: 'Passive income is a spectrum. A diversified portfolio needs the least time, but it needs capital first.' },
    { bias: 'Overconfidence', q: 'You\'re sure your side business "can\'t fail" because you\'re great at the craft. Which bias is this?', o: ['Loss aversion', 'Overconfidence', 'Anchoring', 'Herding'], a: 1, why: 'Being good at a craft is not the same as running a business. Test small, and cap your hours and capital.' } ],
  apply: ['List three skills people already pay me for', 'Invest in one course that raises my earning power', 'Test a side income for 90 days with a cap on hours', 'Work out what happens if my main income stops'] },

/* ===== 2.1 ===== */
{ id: '2.1', d: 1, title: 'My Financial Life Journey', idea: 'Financial Responsibilities Evolve Throughout Life',
  does: 'Place life milestones on a timeline and avoid years when costs pile up.',
  learn: 'Timing matters as much as cost. Overlaps create the squeeze.',
  focus: 'Career, marriage, parenthood, housing, caregiving and retirement milestones and commitments.',
  mission: 'Choose at least three milestones. Time them so commitments stay below 70% of household income in every year. Red bars are "squeeze years".',
  how: ['Red bars show the years when costs pile up.', 'Children and caring for parents overlapping is the classic sandwich squeeze.', 'Moving one milestone by a few years often clears several red bars.'],
  discover: () => `${ill.timeline()}<ul><li>Commitments <b>stack</b>: a home loan, children, ageing parents and your own retirement saving.</li><li>The <b>sandwich years</b> are when you care for children and parents at once.</li><li>The same milestones in a different order can turn a crisis into a stretch.</li></ul>`,
  facts: [fact('HDB loans lend up to 75% of a flat\'s price at 2.6% a year. Monthly instalments for HDB flats must stay within 30% of income.', 'hdb'), fact('All your monthly debt repayments together are capped at 55% of gross income.', 'masHome')],
  sim: { controls: [
    { k: 'home', type: 'select', label: 'Buy a home', val: 30, options: [[0, 'No purchase'], [28, 'At 28'], [30, 'At 30'], [34, 'At 34'], [38, 'At 38']] },
    { k: 'kids', type: 'select', label: 'Children', val: '32-2', options: [['0', 'None'], ['30-1', 'One, at 30'], ['32-2', 'Two, at 32 and 35'], ['36-1', 'One, at 36'], ['36-2', 'Two, at 36 and 39']] },
    { k: 'care', type: 'select', label: 'Support ageing parents (8 years)', val: 52, options: [[0, 'Not needed'], [48, 'From age 48'], [52, 'From age 52'], [56, 'From age 56']] },
    { k: 'brk', type: 'select', label: 'Career break / study year', val: 0, options: [[0, 'None'], [35, 'At 35'], [45, 'At 45']] } ],
    render(v) {
      const ages = Array.from({ length: 46 }, (_, i) => 25 + i), income = a => a < 65 ? Math.min(110, 60 + (a - 25) * 2.5) : 0;
      const [ka, kn] = String(v.kids) === '0' ? [0, 0] : String(v.kids).split('-').map(Number);
      const n = (v.home ? 1 : 0) + (kn ? 1 : 0) + (v.care ? 1 : 0) + (v.brk ? 1 : 0);
      let sq = 0, worst = { a: 25, r: 0, by: '' };
      const bars = ages.map(a => {
        const seg = { 'Own retirement saving': a < 65 ? 10 : 0, 'Home loan': v.home && a >= v.home && a < v.home + 25 ? 24 : 0, Children: 0, Parents: v.care && a >= v.care && a < v.care + 8 ? 18 : 0, 'Career break': v.brk && a === v.brk ? 40 : 0 };
        for (let c = 0; c < kn; c++) { const s = ka + c * 3; if (a >= s && a < s + 22) seg.Children += 15; }
        const tot = Object.values(seg).reduce((x, y) => x + y, 0), r = income(a) ? tot / income(a) : 0, flag = a < 65 && r > 0.7; if (flag) sq++;
        if (a < 65 && r > worst.r) worst = { a, r, by: Object.entries(seg).filter(([k]) => k !== 'Own retirement saving').sort((x, y) => y[1] - x[1])[0][0] };
        return { label: a, flag, segs: [[C.teal, seg['Own retirement saving']], [C.indigo, seg['Home loan']], [C.amber, seg.Children], [C.plum, seg.Parents], [C.gold, seg['Career break']]].map(([c, x]) => ({ c, v: x * 1000 })) };
      });
      if (n < 3) return { ok: false, msg: 'Choose at least three milestones to see your journey.' };
      const goals = [crit('3+ milestones', `At least three milestones placed (you: ${n})`, 10, 10), crit('No squeeze', `Years with commitments above 70% of income: ${sq}`, 60 - 8 * sq, 60)];
      return { kpis: [{ label: 'Squeeze years', v: sq, good: 'down' }, { label: 'Tightest year', v: worst.r, fmt: pct, good: 'down' }, { label: 'At age', v: worst.a }],
        chart: stackBars({ bars, h: 210, line: ages.map(a => income(a) * 700), lineName: '70% of household income', keys: [{ n: 'Retirement saving', c: C.teal }, { n: 'Home loan', c: C.indigo }, { n: 'Children', c: C.amber }, { n: 'Parents', c: C.plum }, { n: 'Career break', c: C.gold }] }),
        lesson: sq ? `Your tightest year is <b>age ${worst.a}</b>: commitments take ${pct(worst.r)} of income, driven mostly by <b>${worst.by.toLowerCase()}</b>. Shifting that milestone a few years spreads the load.` : 'No year goes above 70% of income. Same milestones, better timing. That is the whole lesson.',
        goals, summary: `${n} milestones; ${sq} squeeze year(s); tightest at age ${worst.a} (${pct(worst.r)} of income).` };
    } },
  reflect: [
    { q: 'Why does the order of milestones matter as much as their cost?', o: ['It doesn\'t: only lifetime totals matter', 'Overlapping commitments can exceed income in some years even when the lifetime total is affordable', 'Earlier is always better', 'Later is always cheaper'], a: 1, why: 'You live your cash flow year by year. A plan that is affordable on average can still break in one bad decade.' },
    { bias: 'Present bias', q: '"I\'ll start retirement saving once the kids are grown." What is the main risk?', o: ['None: it\'s efficient', 'You lose decades of compounding and hit the sandwich years with nothing set aside', 'Higher taxes', 'Your children will mind'], a: 1, why: 'Present bias makes today\'s needs feel bigger than tomorrow\'s. Small amounts started early often beat big amounts started late.' } ],
  apply: ['Draw my own milestone timeline to age 70', 'Find my squeeze decade and start a fund for it now', 'Talk with family about caregiving expectations', 'Check that my home budget leaves room for other milestones'] },

/* ===== 2.2 (custom) ===== */
{ id: '2.2', d: 1, title: 'What If Life Changes Tomorrow?', idea: "Understand the Financial Impact of Life's Risks",
  does: 'Sort eight life events by likelihood and financial impact.',
  learn: 'Protect against impact, not fear: the worst risks stop income for years.',
  focus: 'Premature death, disability, critical illness, hospitalisation, unemployment and caregiving; likelihood versus financial impact.',
  mission: 'Eight life events, one at a time. Put each in the right box: how likely it is over a working life, and how much it would cost you.',
  how: ['Ask two questions about each event: "How often does this happen to people?" and "Could it stop my income for years?"', 'Events that stop income for a long time are the severe ones.', 'You get feedback after every card. Shuffle and retry to improve.'],
  discover: () => `${ill.matrix()}<ul><li><b>Risk = likelihood × impact.</b> Fear follows how vivid a risk feels, not how big it is.</li><li>The events that ruin finances usually <b>stop income for years</b>.</li><li>Each box has its own strategy: retain, reduce, transfer, or accept.</li></ul>`,
  facts: [fact('1 in 2 healthy Singaporeans aged 65 could become severely disabled in their lifetime. About 3 in 10 of them could stay that way for 10 years or more.', 'csl'), fact('LIA\'s 2022 study found a 74% critical-illness protection gap and a 21% mortality protection gap among economically active residents.', 'lia')],
  custom: 'riskMatrix',
  reflect: [
    { q: 'Which risk do people most often under-prepare for because it feels unlikely?', o: ['A phone screen repair', 'A long-term disability that ends their income', 'Car servicing', 'A cancelled holiday'], a: 1, why: 'Disability is less likely than everyday mishaps, but it can remove decades of income. High impact, low attention.' },
    { bias: 'Availability bias', q: 'After a friend\'s car crash, you buy every car add-on but still have no income protection. Which bias?', o: ['Availability bias', 'Sunk cost', 'Endowment effect', 'Anchoring'], a: 0, why: 'Vivid, recent events feel more likely than they are. Protect against impact, not headlines.' } ],
  apply: ['List my three most severe risks and who depends on my income', 'Check what my employer benefits cover, and until when', 'Estimate how long my household could manage without my income', 'Check my cover under MediShield Life and CareShield Life'] },

/* ===== 2.3 ===== */
{ id: '2.3', d: 1, title: 'Build Your Protection Portfolio', idea: 'Construct a Personal Financial Safety Net',
  does: 'Split a $400 monthly budget across protection, then face five life events.',
  learn: 'Retain small risks with savings; transfer big ones. Compare with official benchmarks.',
  focus: 'Risk avoidance, reduction, retention and transfer; savings, national schemes, employer benefits and insurance.',
  mission: `Income ${money(TAKE * 12)} a year. With $400 a month, build a safety net that catches at least 85% of the damage across five life events.`,
  how: ['The MoneySense benchmark is death/TPD cover of 9× annual income and critical illness cover of 4×.', 'The job-loss event is covered only by your emergency fund. Insurance does not help there.', 'Look for the weakest event in the bars and fix that first.'],
  discover: () => `${ill.net()}<ul><li><b>Retain</b> small, frequent risks with savings. <b>Transfer</b> large, rare ones to insurance.</li><li>Build on national schemes and employer benefits, but know where they stop.</li><li>Cover types here are generic and costs are illustrative. This is not a product recommendation.</li></ul>`,
  facts: [fact('Rule of thumb: death and total permanent disability (TPD) cover of 9× annual income, and critical illness cover of 4×. Spend no more than 15% of take-home pay on insurance.', 'ms'), fact('Economically active residents had a 74% critical illness protection gap in 2022.', 'lia')],
  sim: (() => {
    const inc = TAKE * 12;
    return { controls: [
      { k: 'life', type: 'range', label: 'Death & TPD cover', min: 0, max: 9, step: 1, val: 3, fmt: v => `${v}× income · ${money(v * 8)}/mo` },
      { k: 'ci', type: 'range', label: 'Critical illness cover', min: 0, max: 4, step: 1, val: 1, fmt: v => `${v}× income · ${money(v * 22)}/mo` },
      { k: 'hosp', type: 'select', label: 'Hospital cover', val: 0, options: [[0, 'MediShield Life only · $0'], [1, '+ Integrated Shield Plan · $45/mo']] },
      { k: 'ef', type: 'select', label: 'Emergency fund top-up', val: 200, options: [[0, 'None'], [100, '$100 a month'], [200, '$200 a month'], [300, '$300 a month']] } ],
      render(v) {
        const cost = v.life * 8 + v.ci * 22 + v.hosp * 45 + v.ef;
        if (cost > 400) return { ok: false, msg: `Over budget: ${money(cost)} a month against $400. Trim a layer.` };
        const sav = 6000 + v.ef * 12, hs = v.hosp ? 0.95 : 0.6;
        const ev = [{ n: 'Hospital stay', loss: 20000, cov: 20000 * hs + sav }, { n: 'Job loss, 6 months', loss: 19200, cov: sav }, { n: 'Critical illness', loss: 156000, cov: 60000 * hs + v.ci * inc + sav }, { n: 'Disability (TPD)', loss: 480000, cov: v.life * inc + sav }, { n: 'Death of earner', loss: 432000, cov: v.life * inc + sav }].map(e => ({ ...e, f: Math.min(1, e.cov / e.loss) }));
        const avg = ev.reduce((a, e) => a + e.f, 0) / ev.length, weak = ev.reduce((a, e) => e.f < a.f ? e : a, ev[0]);
        const goals = [crit('In budget', `Stay within $400 a month (you: ${money(cost)})`, 10, 10), crit('Net catches ≥85%', `Average share of damage caught (you: ${pct(avg)})`, 60 * avg / 0.85, 60)];
        return { kpis: [{ label: 'Damage caught', v: avg, fmt: pct, good: 'up' }, { label: `Weakest: ${weak.n.toLowerCase()}`, v: weak.f, fmt: pct, good: 'up' }, { label: 'Monthly cost', v: cost, fmt: money }],
          chart: stackBars({ bars: ev.map(e => ({ label: e.n.split(',')[0], segs: [{ v: e.f * 100, c: C.green }, { v: 100 - e.f * 100, c: '#f0b4b4' }] })), h: 200, yFmt: x => x + '%', keys: [{ n: 'Caught by your net', c: C.green }, { n: 'Falls on you', c: '#f0b4b4' }] }),
          lesson: `Against MoneySense benchmarks: death/TPD <b>${v.life}×</b> income (aim 9×), critical illness <b>${v.ci}×</b> (aim 4×). Your weakest spot is <b>${weak.n.toLowerCase()}</b>${weak.n.startsWith('Job') ? ', which only savings can cover' : ''}.`,
          goals, summary: `Death/TPD ${v.life}×, CI ${v.ci}×, ${v.hosp ? 'Integrated Shield' : 'MediShield Life only'}, EF +${money(v.ef)}/mo → catches ${pct(avg)} of damage.` };
      } };
  })(),
  reflect: [
    { q: 'Your employer\'s group cover is generous. Why not rely on it alone?', o: ['It\'s never real', 'It usually ends when you leave or retire, and may be too small for your dependants', 'It\'s taxed at 50%', 'Employers can\'t provide insurance'], a: 1, why: 'Group cover is a great base layer, but it belongs to the job, not to you.' },
    { bias: 'Insurance-as-investment', q: '"I\'ve paid premiums for years and never claimed. What a waste." What is the thinking error?', o: ['Treating protection as an investment that must "pay back"', 'Diversification', 'Compounding', 'Liquidity preference'], a: 0, why: 'Protection buys certainty, not returns. Never needing to claim is the good outcome.' } ],
  apply: ['Review my cover: what\'s covered, by whom, and until when', 'Compare my cover with the 9× and 4× benchmarks', 'Book a needs analysis with a licensed financial adviser', 'Top up my emergency fund before adding small covers'] },

/* ===== 3.1 ===== */
{ id: '3.1', d: 2, title: 'My Personal Balance Sheet', idea: 'Understand What You Really Own',
  does: 'Make up to three big moves and watch your net worth five years later.',
  learn: 'Some "assets" shrink your wealth; liquidity matters as much as net worth.',
  focus: 'Assets, liabilities, net worth, liquidity, appreciation, depreciation and income-generating assets.',
  mission: 'Start: $80,000 cash, $10,000 invested, $80,000 in CPF OA, and $1,500 a month left after rent. Make up to three moves. Grow net worth over 5 years without running out of cash, and keep $20,000 liquid.',
  how: ['After each choice, read "What each move did". It shows the net-worth effect of every move.', 'A car and a flat together usually run you out of cash.', 'Monthly CPF OA contributions can help pay an HDB loan.'],
  discover: () => `${ill.scale()}<ul><li><b>Net worth</b> is a snapshot. <b>Cash flow</b> is a movie. Healthy finances need both.</li><li>Check every asset: is it <b>liquid</b>, does it <b>grow</b>, does it <b>pay you</b>?</li><li>A car loses value every year while its loan and running costs drain your cash.</li></ul>`,
  facts: [fact('Car loans: up to 60% of the price (OMV above $20,000), for at most 7 years. The rest is cash.', 'masCar'), fact('HDB loans: up to 75% of the price at 2.6% a year. CPF OA savings can pay the down payment and instalments.', 'hdb'), fact('CPF Ordinary Account interest is 2.5% a year.', 'cpfInt')],
  sim: { controls: [
    { k: 'car', type: 'toggle', label: '🚗 Buy a $150k car', hint: '($60k down, 7-year loan, ≈$1,900/mo with running costs)', val: false },
    { k: 'home', type: 'toggle', label: '🏠 Buy a $550k HDB resale flat', hint: '(CPF OA + $72.5k cash, HDB loan 2.6%)', val: false },
    { k: 'inv', type: 'toggle', label: '📈 Invest $20k now + $500 a month', val: false },
    { k: 'hol', type: 'toggle', label: '✈️ $10k holiday on a personal loan', val: false },
    { k: 'course', type: 'toggle', label: '🎓 $15k course → +$500 a month from year 2', val: false } ],
    render(v) {
      const picked = Object.keys(BS_MOVES).filter(k => v[k]);
      if (picked.length > 3) return { ok: false, msg: 'Pick at most three moves.' };
      const r = bsSim(v), R = bsRange(), cashOK = r.minCash >= 0, liqOK = r.liquid >= 20000;
      const eff = picked.map(k => { const w = { ...v, [k]: false }; return [BS_MOVES[k], r.nw - bsSim(w).nw]; });
      const goals = [crit('Cash never runs out', cashOK ? 'Cash never ran out' : `Cash ran dry (lowest ${money(r.minCash)})`, cashOK ? 10 : 0, 10), crit('$20k liquid', `Liquid assets of $20,000 or more (you: ${money(r.liquid)})`, liqOK ? 10 : 0, 10), crit('Net worth', `5-year net worth compared with the best possible (${money(r.nw)})`, cashOK ? 50 * (r.nw - R.worst) / (R.best - R.worst) : 0, 50)];
      const bars = [{ label: 'What you own', segs: [{ v: r.cash, c: C.teal }, { v: r.inv, c: C.indigo }, { v: r.oa, c: C.sky }, { v: r.homeV, c: C.plum }, { v: r.carV, c: C.gold }] }, { label: 'What you owe', segs: [{ v: r.homeL, c: '#c06a6a' }, { v: r.carL, c: C.red }, { v: r.pl, c: '#f0b4b4' }] }, { label: 'Net worth', segs: [{ v: Math.max(0, r.nw), c: C.ink }] }];
      return { kpis: [{ label: 'Net worth, year 5', v: r.nw, fmt: money, good: 'up' }, { label: 'Liquid (cash + investments)', v: r.liquid, fmt: money, good: 'up' }, { label: 'Lowest cash point', v: r.minCash, fmt: money, good: 'up' }],
        chart: stackBars({ bars, h: 220, keys: [{ n: 'Cash', c: C.teal }, { n: 'Investments', c: C.indigo }, { n: 'CPF OA', c: C.sky }, { n: 'Home', c: C.plum }, { n: 'Car', c: C.gold }, { n: 'Debts', c: C.red }] }),
        lesson: picked.length ? `What each move did to your 5-year net worth: ${eff.map(([n, d]) => `<b>${n}</b> ${d >= 0 ? '+' : ''}${money(d)}`).join(' · ')}.${v.home ? ' The flat\'s loan shows as a big liability, yet net worth still rose: the flat\'s value grows on the whole price while you only put in 25%, and CPF pays most instalments. Mission 3.4 explores property in depth.' : ''}${!cashOK ? ' Your cash went below zero, so this plan would really mean expensive borrowing.' : ''}` : 'Choose a move to see exactly what it does to your net worth.',
        goals, summary: `Moves: ${picked.map(k => BS_MOVES[k]).join(', ') || 'none'} → 5-yr net worth ${money(r.nw)}, liquid ${money(r.liquid)}.` };
    } },
  reflect: [
    { q: 'You buy a $150k car: $60k cash plus a $90k loan. Over the next five years, your net worth…', o: ['Rises by $150k', 'Falls: the car loses value steadily while you pay interest and running costs', 'Is unaffected', 'Doubles'], a: 1, why: 'Your cash becomes a car worth less every year, and its loan and running costs drain your cash flow. In Singapore a car\'s value falls steadily over its 10-year COE.' },
    { bias: 'Paper-wealth effect', q: 'Your flat\'s value rises, you feel richer and spend more. What is the trap?', o: ['Gains you can\'t spend without selling your home don\'t pay bills', 'Compounding', 'Diversification', 'Dollar-cost averaging'], a: 0, why: 'Net worth locked in your home is not spending money.' } ],
  apply: ['Write my personal balance sheet today', 'Check each asset: liquid? income-producing? growing?', 'Work out my liquid net worth, excluding home and CPF', 'Test the 5-year effect of my next big purchase'] },

/* ===== 3.2 ===== */
{ id: '3.2', d: 2, title: 'The Wealth Accumulation Race', idea: 'Make Money Work for You',
  does: 'Choose a mix for $100,000 and see it through normal markets, a crash and fees.',
  learn: 'Your time horizon sets your risk; fees quietly compound against you.',
  focus: 'Compounding, inflation, time value of money, risk and reward, diversification, fees and asset classes.',
  mission: 'Invest $100,000 for one goal. Goal A: a home down payment in 5 years, which must survive a crash. Goal B: retirement in 25 years, growing to $250,000 in today\'s money with a worst year you could live through.',
  how: ['Try Goal A and Goal B. The right mix flips completely.', 'Watch "Lost to fees". It is the cheapest money you will ever save.', 'For Goal B, a worst year over −25% is when most people panic and sell.'],
  discover: () => `${ill.compound()}<ul><li><b>Compounding</b> earns returns on your returns. The Rule of 72: years to double ≈ 72 ÷ return.</li><li><b>Real return</b> = return − inflation. Cash can lose value in real terms.</li><li>Money you need soon cannot wait for a crash to recover. Money for 25 years can.</li></ul>`,
  facts: [fact('MAS forecasts Singapore\'s CPI-All Items inflation at around 2.0% for 2026.', 'masInf'), fact('CPF Special, MediSave and Retirement Accounts pay at least 4% a year, a risk-free benchmark to compare against.', 'cpfInt')],
  sim: { controls: [
    { k: 'goal', type: 'select', label: 'Goal', val: 'B', options: [['A', 'A: home down payment in 5 years'], ['B', 'B: retirement in 25 years']] },
    { k: 'eq', type: 'range', label: 'Equities (rest in bonds)', min: 0, max: 100, step: 10, val: 100, fmt: v => `${v}% / ${100 - v}%`, hint: 'Illustrative: equities 7.5% a year, −35% in a crash. Bonds 3.5%, −5%.' },
    { k: 'fee', type: 'range', label: 'Annual fees', min: 0.2, max: 2, step: 0.1, val: 1.5, fmt: v => v.toFixed(1) + '%' } ],
    render(v) {
      const H = v.goal === 'A' ? 5 : 25, w = v.eq / 100, inf = y => Math.pow(1.02, y);
      const path = (crashYr, fee) => { const out = [100000]; let e = 100000 * w, b = 100000 * (1 - w); for (let y = 1; y <= H; y++) { e *= 1 + (y === crashYr ? -0.35 : 0.075) - fee / 100; b *= 1 + (y === crashYr ? -0.05 : 0.035) - fee / 100; out.push(e + b); } return out; };
      const typ = path(0, v.fee), crash = path(v.goal === 'A' ? H : 1, v.fee), drag = (path(0, 0.2)[H] - typ[H]) / inf(H), worst = w * 0.35 + (1 - w) * 0.05;
      let goals, lesson;
      if (v.goal === 'A') {
        goals = [crit('Crash-proof', `A crash in year 5 still leaves $100k (you: ${money(crash[H])})`, crash[H] >= 100000 ? 40 : 40 * (crash[H] - 80000) / 20000, 40), crit('Grows', `Normal market reaches $105k (you: ${money(typ[H])})`, typ[H] >= 105000 ? 20 : 20 * (typ[H] - 100000) / 5000, 20), crit('Low fees', `Fees of 0.6% or less (you: ${v.fee.toFixed(1)}%)`, v.fee <= 0.6 ? 10 : 0, 10)];
        lesson = crash[H] < 100000 ? `A crash just before you need the money would leave <b>${money(crash[H])}</b>. Money needed within 5 years can't wait for a recovery, so dial equities down.` : `Even if a crash lands in year 5, your down payment survives with <b>${money(crash[H])}</b>. That is matching risk to your time horizon.`;
      } else {
        const real = typ[H] / inf(H);
        goals = [crit('Grows to $250k', `$250k or more in today's dollars (you: ${money(real)})`, 40 * (real - 100000) / 150000, 40), crit('Livable worst year', `Worst single-year fall of 25% or less (you: −${pct(worst)})`, worst <= 0.25 ? 20 : 20 * (0.35 - worst) / 0.1, 20), crit('Low fees', `Fees of 0.6% or less (you: ${v.fee.toFixed(1)}%)`, v.fee <= 0.6 ? 10 : 0, 10)];
        lesson = `Over 25 years, fees of ${v.fee.toFixed(1)}% instead of 0.2% cost you <b>${money(drag)}</b> in today's dollars. ${worst > 0.25 ? 'And a −35% year is when many investors panic and sell at the bottom.' : 'Your mix also keeps the worst year bearable.'}`;
      }
      return { kpis: [{ label: "Final value, today's $", v: typ[H] / inf(H), fmt: money, good: 'up' }, { label: 'Worst-year fall', v: worst, fmt: x => '−' + pct(x), good: 'down' }, { label: 'Lost to fees vs 0.2%', v: drag, fmt: money, good: 'down' }],
        chart: lineChart({ series: [{ name: 'Normal market', c: C.indigo, pts: typ }, { name: v.goal === 'A' ? 'Crash in year 5' : 'Crash in year 1', c: C.red, pts: crash }], xLabels: typ.map((_, y) => 'Y' + y), ref: v.goal === 'A' ? { v: 100000, label: 'must keep $100k' } : { v: 250000 * inf(H), label: "$250k in today's $" }, yMin: 0 }),
        lesson, goals, summary: `Goal ${v.goal}: ${v.eq}% equities, fees ${v.fee.toFixed(1)}% → ${money(typ[H] / inf(H))} in today's $.` };
    } },
  reflect: [
    { q: 'At 6% a year, money roughly doubles in about…', o: ['6 years', '12 years', '18 years', '24 years'], a: 1, why: 'Rule of 72: 72 ÷ 6 = 12 years.' },
    { bias: 'Recency bias', q: 'Markets rose 30% last year, so you move your whole 5-year house fund into equities. What\'s wrong?', o: ['Nothing: momentum continues', 'Recency bias: last year says little about next year, and your horizon should set your risk', 'Over-diversification', 'Loss aversion'], a: 1, why: 'Recent returns feel predictive, but they aren\'t. Match your risk to when you need the money.' } ],
  apply: ['Split my money by when I need it: under 3, 3–10 and over 10 years', 'Check the total yearly fees on everything I hold', 'Set up a monthly regular investment', 'Write my rule for what I will do in a crash'] },

/* ===== 3.3 ===== */
{ id: '3.3', d: 2, title: 'Borrow, Repay or Invest?', idea: 'Manage Debt and Optimise Wealth',
  does: 'Decide where a $1,200 monthly surplus goes first, and see 3 years of results.',
  learn: 'Repaying high-interest debt is a guaranteed return few investments can beat.',
  focus: 'Borrowing costs, leverage, secured and unsecured debt, debt servicing and opportunity costs.',
  mission: 'You owe $8,000 on a credit card (26.9%), $30,000 on a car loan (2.78% flat ≈ 5.2%) and $300,000 on an HDB loan (2.6%). You have $1,200 a month spare for 3 years. Choose where it goes.',
  how: ['Compare the rates. The highest one is costing you the most.', 'Your second choice gets whatever is left over, and everything once your first choice is cleared.', 'Keeping a small cash buffer avoids putting the next shock back on the card.'],
  discover: () => `${ill.ladder()}<ul><li>Repaying a debt earns its interest rate, <b>guaranteed</b>. Investing earns an <b>expected</b> return that isn't guaranteed.</li><li><b>Flat rates mislead.</b> A 3% flat loan over 5 years costs about 5.6% a year in effective terms.</li><li><b>Avalanche method:</b> extra payments go to the highest-rate debt first.</li></ul>`,
  facts: [fact('Credit cards charge high interest, around 25% to 29% a year, on unpaid balances.', 'msCard'), fact('The HDB concessionary loan rate is 2.6%, pegged at 0.1 percentage point above the CPF OA rate.', 'hdb'), fact('The 4% floor on CPF Special, MediSave and Retirement Accounts is extended to the end of 2027.', 'cpfInt')],
  sim: { controls: [
    { k: 'p1', type: 'select', label: 'First priority', val: 'inv', options: DEBT_OPTS },
    { k: 'p2', type: 'select', label: 'Then', val: 'card', options: DEBT_OPTS },
    { k: 'buf', type: 'select', label: 'Keep aside as cash each month', val: 0, options: [[0, '$0'], [200, '$200'], [400, '$400']] } ],
    render(v) {
      const r = debtSim(v.p1, v.p2, v.buf), R = debtRange(), base = debtSim('cpf', 'cpf', 1200);
      const lab = Object.fromEntries(DEBT_OPTS);
      const goals = [crit('Card cleared', r.card < 1 ? `Credit card cleared in month ${r.cardClearedAt}` : `Credit card still owes ${money(r.card)}`, r.card < 1 ? 20 : 0, 20), crit('Net worth', 'Net worth after 3 years compared with the best strategy', 40 * (r.nw - R.worst) / (R.best - R.worst), 40), crit('Buffer', `Keep $200 a month or more as cash (you: ${money(v.buf)})`, v.buf >= 200 ? 10 : 0, 10)];
      const lesson = r.card >= 1 ? `The card cost you <b>${money(r.cardInt)}</b> in interest over 3 years. Every $1,000 left on it costs about $269 a year, so repaying it is a guaranteed 26.9% return.` : `Card cleared by month ${r.cardClearedAt}, with only ${money(r.cardInt)} of interest paid. After that your money went to <b>${lab[v.p2 === 'card' ? v.p1 : v.p2].split(' (')[0].toLowerCase()}</b>.${v.p1 === 'cpf' || v.p2 === 'cpf' ? ' CPF top-ups earn a guaranteed 4% but stay locked until retirement age.' : ''}`;
      return { kpis: [{ label: 'Net-worth gain, 3 yrs', v: r.nw + 338000, fmt: money, good: 'up' }, { label: 'Card interest paid', v: r.cardInt, fmt: money, good: 'down' }, { label: 'Cash buffer built', v: r.cash, fmt: money, good: 'up' }],
        chart: stackBars({ bars: [{ label: 'Card', segs: [{ v: r.card, c: C.red }] }, { label: 'Car loan', segs: [{ v: r.car, c: C.amber }] }, { label: 'Invested', segs: [{ v: r.inv, c: C.indigo }] }, { label: 'CPF top-up', segs: [{ v: r.cpf, c: C.teal }] }, { label: 'Cash', segs: [{ v: r.cash, c: C.sky }] }], h: 190 }),
        lesson, goals, summary: `First ${lab[v.p1].split(' (')[0]}, then ${lab[v.p2].split(' (')[0]}, buffer ${money(v.buf)}/mo; card ${r.card < 1 ? 'cleared' : 'not cleared'}.` };
    } },
  reflect: [
    { q: 'Card debt costs 26.9%; investing might earn 6%. Paying down the card is like earning…', o: ['6%', '26.9%, guaranteed', '0%', '20%, but risky'], a: 1, why: 'Every dollar repaid stops 26.9% interest, with certainty. Few investments can match that.' },
    { bias: 'Anchoring', q: 'A loan is advertised at "3% flat" over 5 years. The effective yearly rate is closer to…', o: ['3%', 'About 5.6%', '1.5%', '15%'], a: 1, why: 'Flat interest is charged on the original amount for the whole term, so the real rate is almost double. Always ask for the effective interest rate (EIR).' } ],
  apply: ['List my debts from highest to lowest interest rate', 'Ask for the EIR before I borrow', 'Point extra payments at my highest-rate debt', 'Keep a small cash buffer while I repay'] },

/* ===== 3.4 ===== */
{ id: '3.4', d: 2, title: 'Buy, Rent, Wait or Upgrade?', idea: 'Property as a Wealth Engine, and its Limits',
  does: 'Compare five housing paths over 5–30 years under different price and return scenarios.',
  learn: 'HDB ownership often wins in Singapore through subsidy, grants, CPF and leverage, not because prices always rise. Know when it doesn\'t.',
  focus: 'Leverage, subsidies and grants, CPF for housing, rent versus buy, upgrading, transaction costs, lease decay, concentration risk.',
  mission: 'A couple aged 30, earning $12,000 a month gross, with $60,000 cash and $120,000 in CPF OA. Compare at least three housing paths. Test a price fall and a boom. Keep the plan affordable, with a $20,000 cash buffer at all times.',
  how: ['Change one thing at a time and watch the lines move. The chart shows all five paths, and yours is the thick one.', 'Set price growth to 0% or below, then to 4% or above. You need both to score.', 'Renovation drains cash. The paths with a waiting period keep your buffer healthier.'],
  discover: () => `<ul><li><b>Leverage:</b> a 25% down payment controls 100% of the flat. A 3% price rise is a 12% gain on your own money, and a 3% fall is a 12% loss.</li><li><b>Subsidy and grants:</b> BTO flats are priced well below market, and resale first-timers can receive up to $230,000 in grants.</li><li><b>CPF:</b> OA savings can pay housing instalments but not rent, so renters' OA mostly sits earning 2.5%.</li><li><b>The limits:</b> prices can fall for years, flats are 99-year leases, selling costs money, and one flat can become most of your wealth.</li></ul>`,
  facts: [fact('The HDB Resale Price Index (1Q2009 = 100) stood at about 202 in 3Q2026: prices roughly doubled in 17 years. Growth slowed from 9.7% in 2024 to 2.9% in 2025, and 2026 saw three quarterly dips.', 'hdbRpi'), fact('Prices also fell for about six years after peaking in 2013, so property does not always rise.', 'hdbRpi'), fact('BTO flats are priced at a significant discount to market. Resale first-timer families can receive up to $230,000 in grants: up to $120,000 EHG (income ≤ $9,000), $80,000 CPF Housing Grant and $30,000 Proximity Grant.', 'grants'), fact('Singles aged 35+ can buy a 2-room Flexi BTO or a resale flat, with up to $60,000 EHG for a new flat or up to $115,000 in grants for resale.', 'singles'), fact('Flipping is taxed. Private homes bought from 4 Jul 2025 pay Seller\'s Stamp Duty of 16% down to 4% if sold within 4 years, and citizens pay 20% Additional Buyer\'s Stamp Duty on a second home.', 'ssd'), fact('Land sales proceeds go to Past Reserves and are not available for Budget spending. The Government uses stamp duties to keep the property market stable and sustainable.', 'land'), fact('HDB flats are 99-year leases. After 99 years the land returns to the State.', 'lease')],
  sim: { controls: [
    { k: 'path', type: 'select', label: 'Housing path', val: 'resale', options: PROP_PATHS },
    { k: 'g', type: 'range', label: 'Property price growth a year', min: -3, max: 6, step: 0.5, val: 3, fmt: v => (v > 0 ? '+' : '') + v.toFixed(1) + '%', hint: 'Inflation is assumed at 2%, so anything above 2% is a real gain.' },
    { k: 'r', type: 'range', label: 'Return on invested cash', min: 2, max: 8, step: 0.5, val: 5, fmt: v => v.toFixed(1) + '%' },
    { k: 'rent', type: 'select', label: 'Rent, if renting', val: 3300, options: [[1500, '$1,500 · a room'], [2700, '$2,700 · 3-room flat'], [3300, '$3,300 · 4-room flat'], [4300, '$4,300 · central 4-room']] },
    { k: 'N', type: 'select', label: 'Look ahead', val: 20, options: [[5, '5 years'], [10, '10 years'], [20, '20 years'], [30, '30 years']] } ],
    render(v) {
      const g = v.g / 100, r = v.r / 100, N = +v.N, all = Object.fromEntries(PROP_PATHS.map(([p]) => [p, propSim(p, g, r, N, v.rent)])), me = all[v.path];
      PROP_SEEN.paths.add(v.path); if (v.g <= 0) PROP_SEEN.low = true; if (v.g >= 4) PROP_SEEN.high = true;
      const vsRent = v.path === 'rent' ? me.end - all.resale.end : me.end - all.rent.end, be = propBreakeven(v.path, r, N, v.rent);
      const beTxt = be === -Infinity ? 'even if prices fell 10% every year' : be === Infinity ? 'only if prices rose over 15% a year' : `if prices grow faster than <b>${(be * 100).toFixed(1)}%</b> a year`;
      const goals = [crit('3+ paths compared', `Paths compared: ${PROP_SEEN.paths.size} of 5`, 20 * Math.min(1, PROP_SEEN.paths.size / 3), 20), crit('Fall & boom tested', `Tested a price fall (≤0%) ${PROP_SEEN.low ? '✓' : '✗'} and a boom (≥4%) ${PROP_SEEN.high ? '✓' : '✗'}`, (PROP_SEEN.low ? 10 : 0) + (PROP_SEEN.high ? 10 : 0), 20), crit('Affordable', `Monthly housing cost within 30% of gross income (you: ${pct(me.housePct)})`, me.housePct <= 0.3 ? 15 : 0, 15), crit('$20k buffer', `Cash never below $20,000 (lowest: ${money(me.minCash)})`, me.minCash >= 20000 ? 15 : 0, 15)];
      const ownCostM = { bto: annuityPay(315000, 0.026, 25), resale: annuityPay(465000, 0.026, 25), upgrade: annuityPay(315000, 0.026, 25), wait: annuityPay(0.75 * 620000 * Math.pow(1 + g, 5), 0.026, 25) }[v.path] + 150;
      const owner = v.path !== 'rent', price = { bto: 420000, resale: 620000, upgrade: 420000, wait: 620000 * Math.pow(1 + g, 5) }[v.path] || 0, eq = price * 0.25;
      let lesson = owner ? `A ${money(eq)} down payment controls a ${money(price)} flat: <b>${(price / eq).toFixed(0)}× leverage</b>. At ${v.g.toFixed(1)}% a year, the first year's price change of ${money(price * g)} is a <b>${pct(g * 4)}</b> ${g < 0 ? 'loss' : 'return'} on your own money. Here, buying beats renting a $${v.rent.toLocaleString()} flat ${beTxt}.${be === -Infinity ? ` Why? Owning costs about <b>${money(ownCostM)}</b> a month in loan and fees, mostly paid from CPF, against <b>${money(v.rent)}</b> rent in cash. Much of the "property gain" is avoided rent and forced saving, not price growth.` : ''}`
        : `Renting comes out <b>${vsRent >= 0 ? 'ahead of' : 'behind'}</b> buying resale by ${money(Math.abs(vsRent))} over ${N} years. CPF OA can't pay rent, so it earns 2.5% while an owner's OA pays the loan and frees cash to invest. Buying beats this rent ${beTxt}.`;
      if (v.path === 'upgrade') lesson += me.upgraded ? ' The condo upgrade happened in year 9. Compare it with staying in the BTO: the move costs stamp duty, agent fees and renovation, and needs a much bigger loan.' : me.note === 'tdsr' ? ' <b>The upgrade was blocked:</b> by year 9 the condo\'s loan breaks the 55% debt-servicing limit. Rising prices also lift the next rung of the ladder.' : me.note === 'cash' ? ' <b>The upgrade was blocked:</b> not enough cash and CPF for the down payment and stamp duty.' : '';
      if (me.propShare > 0.6) lesson += ` Note: <b>${pct(me.propShare)}</b> of your wealth is in one flat. That is concentration risk.`;
      return { kpis: [{ label: `Net worth after ${N} yrs`, v: me.end, fmt: money, good: 'up' }, { label: v.path === 'rent' ? 'vs buying resale' : 'vs renting & investing', v: vsRent, fmt: x => (x >= 0 ? '+' : '') + money(x), good: 'up' }, { label: 'Wealth in property', v: me.propShare, fmt: pct, good: 'down' }],
        chart: lineChart({ series: PROP_PATHS.map(([p]) => ({ name: PROP_SHORT[p], c: PROP_COL[p], pts: all[p].nw, wd: p === v.path ? 4.5 : 1.6, dash: p === v.path ? '' : '5 4' })), xLabels: all.rent.nw.map((_, i) => 'Y' + i), yMin: 0 }),
        lesson, goals, summary: `${PROP_PATHS.find(p => p[0] === v.path)[1].split(' (')[0]} at ${v.g}% price growth, ${v.r}% returns, ${N} yrs → ${money(me.end)} (${vsRent >= 0 ? '+' : ''}${money(vsRent)} vs ${v.path === 'rent' ? 'buying' : 'renting'}).` };
    } },
  reflect: [
    { q: 'Why do many Singaporeans\' home gains look bigger than their investment gains?', o: ['Property always rises', 'Leverage, subsidised BTO prices, grants and CPF-funded instalments all magnify the gain on their own cash', 'Property has no costs', 'Investments are rigged'], a: 1, why: 'Leverage, subsidy, grants and CPF do the heavy lifting, not just price growth. The same leverage magnifies losses when prices fall, as they did for years after 2013.' },
    { bias: 'Survivorship bias', q: '"Everyone I know made money flipping flats." What is this thinking missing?', o: ['Nothing: flipping always works', 'Survivorship bias: you hear the winners, not those who sold in a downturn, paid stamp duties and fees, or were blocked by loan limits', 'Herding is good', 'Anchoring is helpful'], a: 1, why: 'Stories come from winners. Seller\'s Stamp Duty, agent fees, renovation and loan limits quietly decide many outcomes.' } ],
  apply: ['Work out my break-even: the price growth needed for buying to beat renting', 'Check my grant eligibility on the HDB Flat Portal', 'List all-in costs of any move: stamp duties, fees, renovation', 'Decide how long I plan to stay, before deciding to buy or rent'] },

/* ===== 4.1 ===== */
{ id: '4.1', d: 3, title: 'Design My Retirement', idea: 'Design Your Desired Retirement Lifestyle',
  does: 'Choose when to retire, how to live and when CPF LIFE starts. Make it last to 90.',
  learn: 'Retirement age and lifestyle are the two big levers; payouts fill only part of the gap.',
  focus: 'Retirement expenditure, lifestyle aspirations, longevity, inflation, healthcare and retirement age.',
  mission: 'You\'re 45, with $150,000 saved outside CPF, adding $1,000 a month. Design a retirement that lasts to at least age 90 and is as enjoyable as you can afford.',
  how: ['"Money lasts to age" is the number to watch.', 'Retiring before CPF LIFE starts means your savings carry the whole bill for those years.', 'Every extra working year adds saving time and removes a year of drawing down.'],
  discover: () => `${ill.lifestyle()}<ul><li>Price retirement in <b>today's dollars</b> first.</li><li>Plan to at least <b>90</b>. Averages mean half of people live longer.</li><li>Healthcare costs rise with age, so leave room for them.</li></ul>`,
  facts: [fact('Setting aside the Full Retirement Sum ($220,400 in 2026) gives an estimated CPF LIFE payout of about $1,780 a month from age 65.', 'cpfLife'), fact('Starting CPF LIFE at 70 instead of 65 raises the FRS payout to about $2,190–$2,370 a month.', 'dbsCpf'), fact('Singapore\'s retirement age is 64 and the re-employment age 69, from 1 July 2026.', 'cpfAge'), fact('At 65, Singapore residents can expect to live about 21 more years on average.', 'le')],
  sim: { controls: [
    { k: 'age', type: 'range', label: 'Retire at', min: 58, max: 70, step: 1, val: 60, fmt: v => 'age ' + v },
    { k: 'life', type: 'select', label: 'Lifestyle (incl. healthcare)', val: 'comf', options: [['basic', 'Basic · $2,000/mo ★'], ['comf', 'Comfortable · $3,200/mo ★★'], ['prem', 'Premium · $5,000/mo ★★★']] },
    { k: 'travel', type: 'select', label: 'Travel', val: 800, options: [[0, 'None'], [300, 'Regional trips · $300/mo ★'], [800, 'Long-haul yearly · $800/mo ★★']] },
    { k: 'cpf', type: 'select', label: 'Start CPF LIFE at', val: 65, options: [[65, '65 · about $1,780/mo'], [70, '70 · about $2,280/mo']] } ],
    render(v) {
      const r = retireSim(v), joy = { basic: 1, comf: 2, prem: 3 }[v.life] + (v.travel === 300 ? 1 : v.travel === 800 ? 2 : 0);
      const nxt = v.age < 70 ? retireSim({ ...v, age: v.age + 1 }).lastAge : null;
      const goals = [crit('Lasts to 90', `Savings last to age 90 (you: ${r.lastAge >= 95 ? '95+' : r.lastAge})`, r.lastAge >= 90 ? 40 : 40 * (r.lastAge - v.age) / (90 - v.age), 40), crit('Enjoyable', `Lifestyle and travel stars: ${joy}★ (full marks at 4★)`, 30 * joy / 4, 30)];
      const lesson = r.lastAge >= 90 ? `Your plan lasts to ${r.lastAge >= 95 ? '95+' : r.lastAge}. ${joy < 4 ? 'You have room to afford a little more joy.' : 'Funded and enjoyable: a strong balance.'}` : `Money runs out at <b>${r.lastAge}</b>. ${nxt ? `Working one more year (to ${v.age + 1}) would stretch it to <b>${nxt >= 95 ? '95+' : nxt}</b>.` : ''} ${v.cpf === 70 && v.age < 70 ? 'Starting CPF LIFE at 70 raises the payout, but you fund 65–70 yourself.' : ''}`;
      return { kpis: [{ label: 'Money lasts to age', v: r.lastAge, fmt: x => x >= 95 ? '95+' : x, good: 'up' }, { label: 'Savings at retirement', v: r.start, fmt: money, good: 'up' }, { label: 'Monthly lifestyle', v: r.spend, fmt: money }],
        chart: lineChart({ series: [{ name: "Savings outside CPF (today's $)", c: C.plum, pts: r.pts.map(x => Math.max(0, x)) }], xLabels: r.ages, ref: { v: 0, label: '' }, marker: { at: 90, label: 'age 90' } }),
        lesson, goals, summary: `Retire at ${v.age}, ${money(r.spend)}/mo (${joy}★), CPF LIFE from ${v.cpf}: savings last to ${r.lastAge >= 95 ? '95+' : r.lastAge}.` };
    } },
  reflect: [
    { q: 'For most people, the biggest lever to make a retirement plan work is…', o: ['Finding a hot stock', 'A slightly later retirement age combined with a few lifestyle trade-offs', 'Ignoring inflation', 'Spending more early'], a: 1, why: 'Each extra working year adds a year of saving and removes a year of drawing down: a double effect.' },
    { bias: 'Average-life trap', q: 'At 65, residents can expect about 21 more years on average. You plan to age 86 exactly. The problem?', o: ['None', 'An average means roughly half of people live longer than the plan', 'It\'s too conservative', 'It\'s not allowed'], a: 1, why: 'Plan for living long (90–95). CPF LIFE pays for as long as you live; your own savings don\'t.' } ],
  apply: ['Price my ideal retirement month in today\'s dollars', 'Check my estimate with CPF\'s Retirement Payout Planner', 'Pick a target retirement age and a back-up age', 'Rank my retirement wishes: must-have and nice-to-have'] },

/* ===== 4.2 ===== */
{ id: '4.2', d: 3, title: 'Will My Money Outlive Me?', idea: 'Convert Accumulated Wealth into Sustainable Income',
  does: 'Turn $700,000 plus CPF LIFE into income, then pass five stress tests.',
  learn: 'Guaranteed lifelong income protects essentials; markets and inflation test the rest.',
  focus: 'Pensions, annuities, dividends, rental income, interest, withdrawals and longevity risk.',
  mission: 'At 65 you have $700,000 plus CPF LIFE of $1,780 a month. Fund at least $3,800 a month, then pass five tests: base case, high inflation, an early crash, a $60k bill, and living to 100.',
  how: ['Start at $3,800 a month and see which tests fail.', 'Extra lifelong income protects against long life and early crashes.', 'Too much in growth assets exposes you to an early crash. Too little loses to inflation.'],
  discover: () => `${ill.buckets()}<ul><li><b>Longevity risk:</b> running out of money before you run out of life.</li><li><b>Sequence risk:</b> a crash early in retirement hurts most, because you sell low to live.</li><li>Use lifelong income for essentials, income assets for steady spending and growth assets for later.</li></ul>`,
  facts: [fact('CPF LIFE pays monthly for life. Setting aside the Full Retirement Sum gives about $1,780 a month from 65 (2026 estimate).', 'cpfLife'), fact('Life expectancy at birth reached 83.9 years in 2025.', 'le'), fact('MAS expects CPI-All Items inflation of about 2.0% in 2026, with upside risks.', 'masInf')],
  sim: { controls: [
    { k: 'spend', type: 'range', label: 'Monthly spending', min: 3000, max: 6000, step: 100, val: 5000, fmt: v => money(v), hint: 'Target: at least $3,800.' },
    { k: 'ann', type: 'range', label: 'Buy extra lifelong income', min: 0, max: 40, step: 10, val: 0, fmt: v => `${v}% of savings → +${money(PORT * v / 100 * 0.06 / 12)}/mo`, hint: 'Illustrative: pays 6% of the amount a year, for life.' },
    { k: 'gro', type: 'range', label: 'Growth assets (rest in income assets)', min: 0, max: 100, step: 10, val: 80, fmt: v => v + '%' } ],
    render(v) {
      const T = [['Base case to 90', decumSim(v), C.plum], ['Inflation 4%', decumSim(v, { infl: 0.04 }), C.amber], ['Crash at 65', decumSim(v, { crash: true }), C.red], ['$60k bill at 75', decumSim(v, { bill: true }), C.sky], ['Live to 100', decumSim(v, { to: 100 }), C.teal]];
      const passed = T.filter(t => !t[1].fail).length, guar = 1780 + T[0][1].annInc / 12, wr = (v.spend * 12 - guar * 12) / (PORT * (1 - v.ann / 100));
      const goals = [crit('≥ $3,800 a month', `Lifestyle of $3,800 a month or more (you: ${money(v.spend)})`, 10 * (v.spend - 2800) / 1000, 10), ...T.map(([n, t]) => crit(n, t.fail ? `${n}: money runs out at ${t.fail}` : `${n}: survived`, t.fail ? 0 : 12, 12))];
      const firstFail = T.find(t => t[1].fail);
      const ages = Array.from({ length: 36 }, (_, i) => 65 + i);
      return { kpis: [{ label: 'Tests passed', v: passed, fmt: x => x + '/5', good: 'up' }, { label: 'Guaranteed for life', v: guar, fmt: money, good: 'up' }, { label: 'Year-1 withdrawal rate', v: wr, fmt: x => (Math.max(0, x) * 100).toFixed(1) + '%', good: 'down' }],
        chart: lineChart({ series: T.map(([n, t, c]) => ({ name: n, c, pts: ages.map((_, i) => t.pts[i] !== undefined ? t.pts[i] : NaN) })), xLabels: ages, ref: { v: 0, label: '' } }),
        lesson: `Guaranteed lifelong income covers <b>${pct(Math.min(1, guar / v.spend))}</b> of your spending; the rest depends on markets. ${firstFail ? `Weak spot: <b>${firstFail[0].toLowerCase()}</b>, where money runs out at ${firstFail[1].fail}.` : 'Your plan survives every test.'}`,
        goals, summary: `${money(v.spend)}/mo, ${v.ann}% to extra lifelong income, ${v.gro}% growth: passed ${passed}/5 tests.` };
    } },
  reflect: [
    { q: 'Why is a crash in the first years of retirement worse than one later?', o: ['It isn\'t', 'You sell assets at low prices to fund spending, locking in losses before they can recover', 'Taxes rise', 'CPF LIFE stops'], a: 1, why: 'That is sequence-of-returns risk. A cash or income bucket lets you avoid selling growth assets in a slump.' },
    { bias: 'Loss framing', q: 'Lifelong payouts feel like "losing" money if you die early, so you avoid them. What is happening?', o: ['Loss aversion and framing: they insure against living long, not a bet on dying early', 'Overconfidence', 'Herding', 'Anchoring'], a: 0, why: 'The real risk isn\'t dying early. It is living long with nothing left. Lifelong income insures against that.' } ],
  apply: ['Cover essential spending with lifelong income first', 'Set a withdrawal rate and review it every year', 'Keep 1–2 years of spending in cash or income assets', 'Stress-test my plan to age 95'] },

/* ===== 4.3 ===== */
{ id: '4.3', d: 3, title: 'My Legacy Blueprint', idea: 'Decide What You Want to Leave Behind',
  does: 'Choose your wishes and arrangements, then test five legacy scenarios.',
  learn: 'Different assets pass through different doors; a will alone does not cover CPF.',
  focus: 'Wills, nominations, trusts, inheritance, charitable giving and arrangements for incapacity.',
  mission: 'Your estate: $1M in home and bank, $150k in CPF and a $250k life policy. Pick your wishes, then put in place the arrangements that make them happen. Five scenarios test you.',
  how: ['A will does not cover CPF. Only a CPF nomination does.', 'Gifts to minors need a trust, which you set up through your will.', 'Losing mental capacity is a separate risk. Only an LPA covers it.'],
  discover: () => `${ill.legacy()}<ul><li>A <b>will</b> covers your estate. <b>CPF</b> and nominated <b>policies</b> pass outside it.</li><li>Without a will, intestacy law decides who gets what.</li><li>An <b>LPA</b> lets someone you trust act for you if you lose mental capacity. Without one, family must apply to court. Different rules apply to Muslims.</li></ul>`,
  facts: [fact('With no will, a non-Muslim\'s estate is split under the Intestate Succession Act. With a spouse and children: 50% to the spouse, 50% shared among the children.', 'isa'), fact('Without a CPF nomination, CPF savings go to the Public Trustee\'s Office for distribution under intestacy laws, and a fee applies.', 'cpfNom'), fact('Without an LPA, family must apply to court to be a deputy, which takes longer and costs more.', 'msLpa')],
  sim: { controls: [
    { k: 'wish', type: 'select', label: 'Your wishes', val: 'gc', options: [['law', 'Spouse 50% · Children 50%'], ['sp', 'Everything to my spouse'], ['gc', 'Spouse 40% · Children 40% · Grandchildren\'s education 20%'], ['ch', 'Spouse 45% · Children 45% · Charity 10%']] },
    { k: 'head', type: 'head', label: 'Arrangements in place' },
    { k: 'will', type: 'toggle', label: 'Will', val: false }, { k: 'cpf', type: 'toggle', label: 'CPF nomination', val: false }, { k: 'pol', type: 'toggle', label: 'Insurance policy nomination', val: false }, { k: 'trust', type: 'toggle', label: 'Trust for minors', hint: '(set up in your will)', val: false }, { k: 'lpa', type: 'toggle', label: 'Lasting Power of Attorney (LPA)', val: false } ],
    render(v) {
      const W = { law: { sp: 50, ch: 50, gc: 0, cy: 0 }, sp: { sp: 100, ch: 0, gc: 0, cy: 0 }, gc: { sp: 40, ch: 40, gc: 20, cy: 0 }, ch: { sp: 45, ch: 45, gc: 0, cy: 10 } }[v.wish], law = { sp: 50, ch: 50, gc: 0, cy: 0 }, isLaw = v.wish === 'law';
      const dist = (amt, follow) => Object.fromEntries(Object.keys(W).map(k => [k, amt * (follow ? W : law)[k] / 100]));
      const parts = [dist(1000000, v.will || isLaw), dist(150000, v.cpf || isLaw), dist(250000, v.pol || v.will || isLaw)];
      const actual = Object.fromEntries(Object.keys(W).map(k => [k, parts.reduce((a, p) => a + p[k], 0)]));
      const match = Object.keys(W).reduce((a, k) => a + Math.min(actual[k], 1400000 * W[k] / 100), 0) / 1400000;
      const S = [['Estate settles as you wish', v.will, v.will ? 'Your will names who gets what and who handles it.' : isLaw ? 'Your wishes match intestacy law, but without a will your family must apply to court for Letters of Administration, which is slower.' : 'No will, so intestacy law splits your home and bank assets.'], ['CPF reaches family directly', v.cpf, v.cpf ? 'Your CPF nomination pays your nominees directly.' : 'A will can\'t direct CPF. Without a nomination, it goes through the Public Trustee under intestacy law, and a fee applies.'], ['Policy payout follows your wishes', v.pol || v.will || isLaw, v.pol ? 'The nomination pays out directly.' : v.will ? 'It falls into your estate, and your will directs it, but more slowly.' : 'No nomination or will, so intestacy law applies.'], ['Grandchildren\'s money protected', W.gc === 0 || (v.trust && v.will), W.gc === 0 ? 'No gifts to minors.' : v.trust && v.will ? 'A trust in your will holds it until they come of age.' : 'Minors can\'t manage money. A trust, set up in your will, is needed.'], ['You lose capacity at 78', v.lpa, v.lpa ? 'Your chosen attorney can act straight away.' : 'Family must apply to court for deputyship: slower and costlier.']];
      const goals = S.map(s => crit(s[0], `${s[0]}: <span class="muted">${s[2]}</span>`, s[1] ? 14 : 0, 14));
      const lab = { sp: 'Spouse', ch: 'Children', gc: 'Grandchildren', cy: 'Charity' }, col = { sp: C.plum, ch: C.indigo, gc: C.amber, cy: C.teal };
      const firstFail = S.find(s => !s[1]);
      return { kpis: [{ label: 'Estate following your wishes', v: match, fmt: pct, good: 'up' }, { label: 'Scenarios passed', v: S.filter(s => s[1]).length, fmt: x => x + '/5', good: 'up' }],
        chart: `<div class="kicker sub">Your wishes</div>${splitBar(Object.keys(W).map(k => ({ n: lab[k], v: 1400000 * W[k] / 100, c: col[k] })), 26, false)}<div class="kicker sub" style="margin-top:8px">What would actually happen</div>${splitBar(Object.keys(actual).map(k => ({ n: lab[k], v: actual[k], c: col[k] })), 26, false)}`,
        lesson: firstFail ? `<b>${firstFail[0]}?</b> Not yet. ${firstFail[2]}` : 'Every asset goes through the right door, and someone you chose can act if you can\'t. That is a complete legacy plan.',
        goals, summary: `Wishes: ${({ law: 'spouse/children equally', sp: 'all to spouse', gc: 'incl. grandchildren\'s education', ch: 'incl. charity' })[v.wish]}; arrangements: ${['will', 'cpf', 'pol', 'trust', 'lpa'].filter(k => v[k]).map(k => ({ will: 'will', cpf: 'CPF nomination', pol: 'policy nomination', trust: 'trust', lpa: 'LPA' })[k]).join(', ') || 'none'}.` };
    } },
  reflect: [
    { q: 'You wrote a will leaving everything to your spouse. Your CPF savings will…', o: ['Follow your will', 'Follow your CPF nomination, or intestacy law through the Public Trustee if you have none', 'Go to the government', 'Be frozen permanently'], a: 1, why: 'CPF savings are not covered by a will. Only a CPF nomination directs them.' },
    { bias: 'Status quo bias', q: '"I\'m too young for a will and an LPA." What is the flaw?', o: ['None: these are for retirees', 'Status quo bias: illness, accidents and death don\'t wait for retirement, and the cost of not deciding falls on family', 'They expire after 5 years', 'They cost too much to matter'], a: 1, why: 'Doing nothing is also a decision, made for you by default rules.' } ],
  apply: ['Make or update my CPF nomination', 'Draft a will with a qualified professional', 'Make a Lasting Power of Attorney', 'Have a "where things are" conversation with my family'] }
];

/* ---------- 2.2 risk sort (custom mission) ---------- */
const RISKS = [
  { n: 'A short hospital stay', q: 'LS', why: 'Fairly common. Bills are usually manageable with MediShield Life, MediSave and savings.' },
  { n: 'Losing your job for a few months', q: 'LS', why: 'Many people face a job gap at some point. In 2025, 57.3% of retrenched residents were working again within 6 months. A buffer handles it.' },
  { n: 'A critical illness (cancer, heart attack, stroke)', q: 'LV', why: 'A real lifetime chance, with costly treatment and lost income. LIA found a 74% critical-illness protection gap.' },
  { n: 'Needing long-term care in old age', q: 'LV', why: 'MOH estimates 1 in 2 healthy Singaporeans aged 65 could become severely disabled; about 3 in 10 for 10+ years.' },
  { n: 'Permanent disability before 65', q: 'RV', why: 'Less likely, but it can end earned income for decades.' },
  { n: 'Death of the main earner before 65', q: 'RV', why: 'Uncommon, but devastating for dependants.' },
  { n: 'Losing your phone', q: 'RS', why: 'Small and occasional: accept it, or avoid it with care.' },
  { n: 'A flight cancelled on holiday', q: 'RS', why: 'A small cost, often accepted or covered cheaply.' } ];
const QUADS = { LV: ['More likely · Severe', 'Reduce + transfer', '#fde6d4'], RV: ['Less likely · Severe', 'Transfer (insure)', '#e3e5fb'], LS: ['More likely · Smaller', 'Retain (buffer)', '#d8f1ed'], RS: ['Less likely · Smaller', 'Accept / avoid', '#efece6'] };

function riskMatrixMission(root, best, onLock) {
  let order = RISKS.map((_, i) => i).sort(() => Math.random() - 0.5), ans = {}, pos = 0, showWhy = false;
  const draw = () => {
    const done = pos >= RISKS.length, right = RISKS.filter((r, i) => ans[i] === r.q).length, score = Math.round(70 * right / RISKS.length);
    let main;
    if (!done) {
      const i = order[pos], r = RISKS[i];
      main = `<div class="kicker">Event ${pos + 1} of ${RISKS.length} · ${right} correct so far</div>${progressBar(pos / RISKS.length, C.amber, '', '')}
        <h3 class="lifecard" style="margin-top:12px">${r.n}</h3><p class="small muted">Over a working life, how likely is it, and how big is the money impact?</p>
        <div class="quadpick">${['LV', 'RV', 'LS', 'RS'].map(k => `<button data-q="${k}" style="background:${QUADS[k][2]}" class="${showWhy ? (k === r.q ? 'right' : ans[i] === k ? 'wrong' : 'dim') : ''}" ${showWhy ? 'disabled' : ''}><b>${QUADS[k][0]}</b><span>${QUADS[k][1]}</span></button>`).join('')}</div>
        ${showWhy ? `<div class="impact" style="margin-top:12px"><b>${ans[i] === r.q ? '✓ Correct' : '✗ Not quite: ' + QUADS[r.q][0]}</b><span>${r.why}</span></div><button class="btn" data-next style="margin-top:12px">${pos + 1 < RISKS.length ? 'Next event →' : 'See my results'}</button>` : ''}`;
    } else {
      main = `<div class="kicker">Your risk map</div><div class="matrix">${['LV', 'RV', 'LS', 'RS'].map(k => `<div class="quad" style="background:${QUADS[k][2]}"><h4>${QUADS[k][0]}</h4><div class="tiny muted" style="margin-bottom:4px">→ ${QUADS[k][1]}</div>${RISKS.filter(r => r.q === k).map(r => { const i = RISKS.indexOf(r); return `<span class="chip" style="background:#fff">${ans[i] === k ? '✓' : '✗'} ${r.n}</span>`; }).join('')}</div>`).join('')}</div>
        <div class="lesson"><b>Lesson</b> The events that wreck finances are the severe ones that <b>stop income for years</b>: critical illness, disability and long-term care. Budget for the small ones; insure the big ones.</div>
        <div class="goals">${goalChips([crit('Sorted correctly', '', score, 70)])}</div>
        <div class="lockbar"><div><div class="tiny muted">Experiment score</div><div class="bigscore">${score}/70</div></div><div class="spacer"></div><div class="tiny muted">${best() != null ? `Best locked: ${best()}/70` : ''}</div><button class="btn ghost" data-reset>Shuffle &amp; retry</button><button class="btn" data-lock>Lock in this result</button></div>`;
    }
    root.innerHTML = `<div class="card" style="max-width:760px">${main}</div>`;
    $$('[data-q]', root).forEach(b => b.onclick = () => { ans[order[pos]] = b.dataset.q; showWhy = true; draw(); });
    const nx = $('[data-next]', root); if (nx) nx.onclick = () => { pos++; showWhy = false; draw(); };
    const lk = $('[data-lock]', root); if (lk) lk.onclick = () => { onLock(score, `Sorted ${right}/8 life risks correctly by likelihood and impact.`); draw(); };
    const rs = $('[data-reset]', root); if (rs) rs.onclick = () => { ans = {}; pos = 0; showWhy = false; order = order.sort(() => Math.random() - 0.5); draw(); };
  };
  draw();
}

/* ---------- Capstone: The Life Run ---------- */
const JOBS = [['L', 'Liquidity', C.teal], ['P', 'Protection', C.amber], ['G', 'Growth', C.indigo], ['I', 'Income', C.plum], ['Y', 'Legacy', C.gold]];
const LIFE = [
  { age: 25, t: 'Your first full-time pay', o: [['Upgrade your lifestyle: new phone, frequent dining, taxis everywhere', { L: -5, G: -5 }], ['Build a 3-month buffer, then start a small monthly investment', { L: 15, G: 5 }], ['Invest every spare dollar aggressively, with no buffer', { G: 15, L: -10 }]], shock: ['Your laptop dies and a dental bill arrives in the same month', 'L', 30] },
  { age: 30, t: 'Marriage and your first flat', o: [['Stretch for the biggest loan you can get', { G: 5, L: -15, P: -5 }], ['A modest flat that keeps your buffer intact', { L: 5, G: 10 }], ['Rent for now and invest the difference', { G: 10, L: 5 }]], shock: ['Interest rates jump and your loan instalment rises sharply', 'L', 35] },
  { age: 35, t: 'Your first child arrives', o: [['Put death, TPD and critical illness cover in place', { P: 25, L: -5 }], ['Rely on your employer\'s group cover', { P: 5 }], ['Skip protection and invest more instead', { G: 10, P: -5 }]], shock: ['The main earner is hospitalised and off work for four months', 'P', 40] },
  { age: 45, t: 'Career crossroads', o: [['Upskill for a mid-career switch', { I: 20, L: -10 }], ['Start a capped side business', { I: 10, G: 5, L: -5 }], ['Stay put and save harder', { G: 10 }]], shock: ['Your industry restructures and your role disappears', 'I', 35] },
  { age: 55, t: 'The sandwich years: parents need care, the kids start university', o: [['Dip into retirement savings to cover it', { G: -15, Y: -5 }], ['Use a pre-planned caregiving fund and share costs with siblings', { L: -5, P: 10, Y: 5 }], ['Take a personal loan', { L: -10, G: -5 }]], shock: ['Markets fall 30%', 'G', 40] },
  { age: 65, t: 'Turning wealth into income', o: [['Withdraw a lump sum and spend freely', { I: -10, Y: -5 }], ['Layer CPF LIFE, an income portfolio and a cash bucket', { I: 25 }], ['Stay fully invested and withdraw 6% a year', { G: 5, I: 5 }]], shock: ['You live to 95', 'I', 50] },
  { age: 75, t: 'What you leave behind', o: [['Will, CPF nomination and LPA all in place', { Y: 30 }], ['"The kids will sort it out"', { Y: -10 }], ['Give everything away now', { Y: 5, I: -15 }]], shock: ['A stroke leaves you unable to make decisions', 'Y', 40] } ];
function lifePlay(choices) {
  const m = { L: 30, P: 30, G: 30, I: 30, Y: 30 }; const log = [];
  choices.forEach((c, r) => {
    Object.entries(LIFE[r].o[c][1]).forEach(([k, d]) => m[k] = clamp(m[k] + d, 0, 100));
    const [txt, k, th] = LIFE[r].shock, pass = m[k] >= th;
    if (pass) m[k] = clamp(m[k] + 5, 0, 100); else { m[k] = clamp(m[k] - 10, 0, 100); m.G = clamp(m.G - 5, 0, 100); }
    log.push({ txt, k, th, pass });
  });
  return { m, log, total: Object.values(m).reduce((a, b) => a + b, 0) };
}
let LIFE_BEST = null;
function lifeBest() { if (LIFE_BEST) return LIFE_BEST; let best = 0; for (let i = 0; i < Math.pow(3, LIFE.length); i++) { const ch = []; let x = i; for (let r = 0; r < LIFE.length; r++) { ch.push(x % 3); x = Math.floor(x / 3); } best = Math.max(best, lifePlay(ch).total); } return LIFE_BEST = best; }
