{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY = 'afeka-py-course-v2';
let S = {ex:{}, code:{}, quiz:{}, codeT:{}};
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
S.codeT = S.codeT || {};
const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const save = saveLocal;

/* ---------------- backup: progress lives in this browser (localStorage); a file moves it between computers ---------------- */
const sent = {};
function mergeBackup(main, codes){
  let [changedLocal, needMain] = mergeMock(main && main.mock);
  const ce = (main && main.ex) || {}, cq = (main && main.quiz) || {};
  for (const id of new Set([...Object.keys(ce), ...Object.keys(S.ex)])) {
    const a = S.ex[id] || {pass:false, hints:0, sol:false}, b = ce[id] || {pass:false, hints:0, sol:false};
    const w = (a.r || 0) === (b.r || 0) ? null : (a.r || 0) > (b.r || 0) ? a : b;
    const m = {pass: !!a.pass || !!b.pass, hints: w ? +w.hints || 0 : Math.max(+a.hints || 0, +b.hints || 0), sol: w ? !!w.sol : !!a.sol || !!b.sol, saw: w ? !!w.saw : !!a.saw || !!b.saw, redo: w ? !!w.redo : !!a.redo && !!b.redo, r: Math.max(a.r || 0, b.r || 0), at: Math.max(a.at || 0, b.at || 0)};
    if (['saw', 'redo', 'r', 'at'].some(k => (m[k] || 0) != (b[k] || 0))) needMain = true;
    if (['saw', 'redo', 'r'].some(k => (m[k] || 0) != (a[k] || 0))) changedLocal = true;
    if (!S.ex[id] || m.pass !== a.pass || m.hints !== a.hints || m.sol !== a.sol) changedLocal = true;
    if (!ce[id] || m.pass !== !!b.pass || m.hints !== (+b.hints || 0) || m.sol !== !!b.sol) needMain = true;
    S.ex[id] = Object.assign(S.ex[id] || {}, m); }
  for (const id of Object.keys(cq)) if (!S.quiz[id] && cq[id] && typeof cq[id].score === 'number') { S.quiz[id] = {score: cq[id].score, total: cq[id].total}; changedLocal = true; }
  for (const id of Object.keys(S.quiz)) if (!cq[id] || cq[id].score !== S.quiz[id].score) needMain = true;
  for (const k of Object.keys(codes)) { const c = codes[k];
    if (S.code[k] == null || c.t > (S.codeT[k] || 0)) { if (S.code[k] !== c.v) changedLocal = true; S.code[k] = c.v; S.codeT[k] = c.t; } }
  for (const k of Object.keys(S.code)) sent[k] = codes[k] && codes[k].v === S.code[k] ? S.code[k] : undefined;
  return {changedLocal, needMain};
}
function exportBackup(){
  const url = URL.createObjectURL(new Blob([JSON.stringify({app: KEY, saved: new Date().toISOString(), ex: S.ex, quiz: S.quiz, mock: S.mock, code: S.code, codeT: S.codeT}, null, 1)], {type: 'application/json'}));
  const a = document.createElement('a'); a.href = url; a.download = 'python-prep-backup-' + new Date().toISOString().slice(0, 10) + '.json';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 5000);
  $('#bkMsg').textContent = 'הגיבוי ירד לתיקיית ההורדות';
}
async function importBackup(file){
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  try {
    const d = JSON.parse(await file.text());
    if (!isObj(d) || d.app !== KEY || !isObj(d.ex) || !isObj(d.code)) throw new Error('not a backup');
    const codes = {}; for (const k of Object.keys(d.code)) codes[k] = {v: String(d.code[k]), t: +(d.codeT || {})[k] || 0};
    mergeBackup({ex: d.ex, quiz: isObj(d.quiz) ? d.quiz : {}, mock: isObj(d.mock) ? d.mock : {}}, codes);
    saveLocal(); route(); $('#bkMsg').textContent = 'הגיבוי נטען';
  } catch (e) { $('#bkMsg').textContent = 'הקובץ הזה הוא לא גיבוי של הדף'; }
}
$('#bkOut').onclick = exportBackup;
$('#bkIn').onclick = () => $('#bkFile').click();
$('#bkFile').onchange = e => { if (e.target.files[0]) importBackup(e.target.files[0]); e.target.value = ''; };
const exState = id => (S.ex[id] = S.ex[id] || {pass:false, hints:0, sol:false});

const UNITS = DATA.units;
const unitById = Object.fromEntries(UNITS.map(u => [u.id, u]));
const EX = UNITS.flatMap(u => u.exercises.map(e => (e.unit = u.id, e)));
const exById = Object.fromEntries(EX.map(e => [e.id, e]));
const secOf = k => DATA.plan.find(p => p.k === k);
const unitsOf = k => UNITS.filter(u => u.week === k);
const exHash = id => 'e' + id.replaceAll('.', '-');
let ticker = null;

/* ---------------- progress: counts the required exercises only ---------------- */
const passed = e => !!(S.ex[e.id] && S.ex[e.id].pass);
function secItems(k){ const c = EX.filter(e => e.core && unitById[e.unit].week === k); return {tot: c.length, done: c.filter(passed).length}; }
function unitDone(u){ const c = u.exercises.filter(e => e.core); return [c.filter(passed).length, c.length]; }
/* the recommended path: every question type comes back a chapter or two after it was learned */
const QN = {1: ['רקורסיה', 20], 2: ['מחרוזות', 15], 3: ['רשימות ומטריצות', 35], 4: ['מבני נתונים', 30]};
const qLabel = e => `שאלה ${e.q} · ${QN[e.q][0]} · ${QN[e.q][1]} נק'`;
const PATH = [['17 עד 23.12', ['1','2a','2b','3']], ['24.12 עד 6.1', ['4','m2']], ['7 עד 13.1', ['5']], ['14 עד 20.1', ['6','m3']], ['21 עד 27.1', ['m4','m1','8.1']], ['מ-28.1', ['8.2','8.3','8.4','real']]];
const stageEx = k => k[0] === 'm' ? EX.filter(e => e.unit === '7.1' && e.q === +k[1]) : k.includes('.') ? unitById[k].exercises : EX.filter(e => e.core && unitById[e.unit].week === k);
const stageHash = k => k[0] === 'm' ? exHash((stageEx(k).find(e => !passed(e)) || stageEx(k)[0]).id) : k.includes('.') ? 'u' + k.replace('.', '-') : k === 'real' ? 'w8' : 'w' + k;
const stageName = k => k[0] === 'm' ? `חזרה ברמת מבחן: ${QN[k[1]][0]}` : k.includes('.') ? unitById[k].title : k === 'real' ? 'המבחנים האמיתיים' : `פרק ${secOf(k).n} · ${secOf(k).short}`;
const stageCount = k => { const c = stageEx(k); return {tot: c.length, done: c.filter(passed).length}; };
const exName = e => e.unit === '7.1' ? `משימה ${e.id.split('.')[2]} · ${e.title}` : e.points ? unitById[e.unit].title : `${e.label || e.id} · ${e.title}`;
function nextCore(){ for (const [, ks] of PATH) for (const k of ks) { if (k === 'real') continue; const e = stageEx(k).find(e => !passed(e)); if (e) return {e, h: e.points ? stageHash(k) : exHash(e.id)}; } return null; }
/* exercises that were solved with help come back, three days later, to be solved alone */
const DAY = 864e5;
function reviewList(){ return EX.filter(e => { const st = S.ex[e.id]; return st && st.pass && !e.points && (st.redo || ((st.at ? st.saw : st.hints > 0 || st.sol) && Date.now() - (st.at || 0) > 3 * DAY)); }); }
function startRedo(id){ const e = exById[id], st = exState(id); if (st.redo) { go(exHash(id)); return; } Object.assign(st, {redo: true, hints: 0, sol: false, saw: false, r: Date.now()}); S.code[id] = e.starter || ''; S.codeT[id] = Date.now(); save(); go(exHash(id)); }
function refreshProgress(){
  const c = EX.filter(e => e.core), done = c.filter(passed).length, pct = Math.round(done / c.length * 100);
  $('#progTxt').textContent = `${done} מתוך ${c.length} תרגילי חובה`; $('#progBar').style.width = pct + '%';
  const n = nextCore();
  $('#progWeek').innerHTML = n ? `הבא בתור: <a href="#${n.h}">${exName(n.e)}</a>` : 'כל תרגילי החובה הושלמו';
  document.querySelectorAll('.side button[data-u]').forEach(b => { const [d, t] = unitDone(unitById[b.dataset.u]); b.querySelector('.ck').textContent = !t ? 'רשות' : d === t ? '✓' : `${d}/${t}`; });
  document.querySelectorAll('.side button[data-e]').forEach(b => { b.querySelector('.ck').textContent = passed(exById[b.dataset.e]) ? '✓' : ''; });
}

/* ---------------- tabs & routing ---------------- */
const TABS = [['plan','תוכנית']].concat(DATA.plan.map(p => ['w' + p.k, p.n + ' ' + p.short])).concat([['sheet','דף נוסחאות'],['analysis','ניתוח'],['basics','יסודות']]);
function renderTabs(cur){
  $('#tabs').innerHTML = TABS.map(([k, l]) => `<button class="tab" data-k="${k}" aria-current="${cur === k}">${l}</button>`).join('');
  const a = $('#tabs [aria-current=true]'); if (a) { const t = $('#tabs'), r = a.getBoundingClientRect(), q = t.getBoundingClientRect(); if (r.left < q.left || r.right > q.right) t.scrollLeft += r.left + r.width / 2 - q.left - q.width / 2; }
}
function route(){
  clearInterval(ticker);
  const h = location.hash.slice(1) || 'plan';
  let tab = h === 'cheat' ? 'sheet' : h, unit = null, ex = null;   // old bookmarks
  let m = h.match(/^e(\d+)-(\d+)-(\d+)$/);
  if (m && exById[m.slice(1).join('.')]) { ex = exById[m.slice(1).join('.')]; unit = ex.unit; }
  m = h.match(/^u(\d+)-(\d+)$/);
  if (m && unitById[m[1] + '.' + m[2]]) unit = m[1] + '.' + m[2];
  if (unit) tab = 'w' + unitById[unit].week;
  if (tab === 'w2') tab = 'w2a';
  const mb = h.match(/^b0-(\d+)$/);
  if (mb) { renderTabs('basics'); viewBasics('0.' + mb[1]); refreshProgress(); return; }
  if (tab[0] === 'w' && !secOf(tab.slice(1))) tab = 'plan';
  renderTabs(tab);
  if (tab === 'basics') viewBasics(null); else if (tab === 'analysis') viewAnalysis(); else if (tab === 'sheet') viewSheet();
  else if (tab === 'w7') viewMixed(ex); else if (tab === 'w8') viewMocks(unit, ex);
  else if (tab[0] === 'w') viewWeek(tab.slice(1), unit, ex);
  else viewPlan();
  refreshProgress();
  if (ex && tab !== 'w8' && (tab !== 'w7' || innerWidth <= 900)) { const el = document.getElementById('ex-' + ex.id.replaceAll('.', '-')); if (el) { const d = el.closest('details.extra'); if (d) d.open = true; setTimeout(() => el.scrollIntoView(), 30); } }
}
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };
$('#tabs').addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) { go(b.dataset.k); window.scrollTo(0, 0); } });
window.addEventListener('hashchange', () => { route(); });

/* ---------------- views ---------------- */
function viewPlan(){
  const n = nextCore();
  const rows = PATH.map(([when, ks]) => `<tr class="wk-row"><td style="white-space:nowrap"><b>${when}</b></td><td>${ks.map(k => { if (k === 'real') return `<div class="stg"><a href="#w8">${stageName(k)}</a></div>`; const r = stageCount(k); return `<div class="stg"><a href="#${stageHash(k)}">${stageName(k)}</a><span class="pill">${r.done === r.tot ? '✓ ' : ''}${r.done}/${r.tot}</span></div>`; }).join('')}</td></tr>`).join('');
  const rev = reviewList();
  const QS = [['1','רקורסיה',20,['6','m1']],['2','מחרוזות',15,['2b','m2']],['3','רשימות ומטריצות',35,['3','4','m3']],['4','מבני נתונים',30,['5','m4']]];
  const ready = QS.map(q => { const r = q[3].map(stageCount).reduce((a, b) => ({tot: a.tot + b.tot, done: a.done + b.done})); const pc = Math.round(r.done / r.tot * 100);
    return `<div class="box"><div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline"><h3 style="font-size:17px">שאלה ${q[0]} · ${q[1]}</h3><span class="pill">${q[2]} נק'</span></div>
      <div class="pbar" style="margin:10px 0 6px"><span class="tr"><i style="width:${pc}%"></i></span><span class="t">${r.done}/${r.tot}</span></div>
      <div style="font-size:15px">${q[3].map(k => `<a href="#${stageHash(k)}">${k[0] === 'm' ? 'חזרה ברמת מבחן' : secOf(k).n + ' ' + secOf(k).short}</a>`).join(' · ')}</div></div>`; }).join('');
  $('#view').innerHTML = `
  <h2 class="pg">התוכנית</h2>
  <p class="lead">המבחן הוא ארבע שאלות קבועות, והדף בנוי סביבן: לומדים כל שאלה בנפרד, חוזרים אליה ברמת מבחן שבוע או שבועיים אחר כך, ובסוף פותרים מבחנים שלמים.</p>
  ${n ? `<div class="box nextb"><div><b>הבא בתור</b><br>${exName(n.e)}</div><button class="btn pri" id="goNext">להמשיך</button></div>` : ''}
  ${rev.length ? `<div class="sec"><h3>לפתור שוב, הפעם לבד (${rev.length})</h3><p class="note" style="margin-top:-4px">את אלה פתרת בעזרת רמז או פתרון. "פתור שוב" מנקה את הקוד, והתרגיל יורד מהרשימה כשהוא עובר בלי עזרה.</p>${rev.slice(0, 6).map(e => `<div class="stg"><span>${exName(e)}</span><button class="btn" data-redo="${e.id}">${S.ex[e.id].redo ? 'להמשיך' : 'פתור שוב'}</button></div>`).join('')}${rev.length > 6 ? `<p class="note">ועוד ${rev.length - 6}. הם יופיעו כאן כשתסיים את אלה.</p>` : ''}</div>` : ''}
  <div class="sec"><h3>כמה אתה מוכן לכל שאלה</h3><div class="grid2" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr))">${ready}</div></div>
  <div class="sec"><h3>מה עושים ומתי</h3><p class="note" style="margin-top:-4px">כל סוג שאלה חוזר ברמת מבחן אחרי שכבר עברת לנושא אחר, כי ככה זוכרים אותו. המספרים סופרים רק תרגילי חובה. התאריכים הם הצעה לפי מבחן בתחילת פברואר, בערך 4–5 שעות בשבוע.</p>
  <div class="scroll"><table class="sched"><thead><tr><th>מתי</th><th>מה עושים, לפי הסדר</th></tr></thead><tbody>${rows}</tbody></table></div></div>
  <div class="grid2">
    <div class="box"><h3 style="font-size:18px;margin-bottom:6px">איך עובדים</h3>
      <ol class="steps"><li>קרא את ההסבר ואת "שלבי פתרון".</li><li>פתור את תרגילי החובה לפי הסדר, עם דף הנוסחאות לידך. תקוע? "רמז" פותח רמז אחד בכל לחיצה.</li><li>נתקעת פעמיים באותו נושא? פתח "תרגול נוסף" באותה יחידה. אם לא, תמשיך הלאה.</li></ol></div>
    <div class="box"><h3 style="font-size:18px;margin-bottom:6px">מה הבדיקה דורשת</h3>
      <ul class="rules"><li>תשובה נכונה בכל המקרים, כולל ריק, שוויון ו"לא נמצא".</li><li>עמידה בכללי השאלה: סעיף ב' קורא לסעיף א', רקורסיה בלי לולאות, פונקציות מובנות במחרוזות.</li><li>פתרון שעובד אבל שובר כלל לא מסומן כעבר, כי במבחן הוא מאבד נקודות.</li></ul></div>
  </div>
  <div class="sec"><h3>כללי המבחן</h3><ul class="rules">${DATA.rules.map(r => `<li>${r}</li>`).join('')}</ul>
  <p><a href="#analysis">לניתוח המלא של המבחנים ←</a></p></div>`;
  if (n) $('#goNext').onclick = () => { go(n.h); };
  $('#view').querySelectorAll('[data-redo]').forEach(b => b.onclick = () => startRedo(b.dataset.redo));
}

function viewAnalysis(){
  const bars = DATA.patterns.map(p => `<div class="box"><div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline"><h3 style="font-size:17px">${p[0]}</h3><span class="pill">${p[3]}</span></div>
     <div class="pbar" style="margin:8px 0"><span class="tr"><i style="width:${p[1] / 6 * 100}%"></i></span><span class="t">${p[1]}/6</span></div>
     <div style="font-size:15px;color:var(--mut)">${p[2]}</div></div>`).join('');
  const rows = DATA.exams.map(r => `<tr><td style="white-space:nowrap">${r[0]} ${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><b>${r[4]}</b><br><span style="color:var(--mut)">${r[5]}</span></td><td>${r[6]}</td><td style="color:var(--mut)">${r[7]}</td></tr>`).join('');
  const topicPts = {}; DATA.exams.filter(r => r[0] !== '2024').forEach(r => topicPts[r[2]] = r[4]);
  $('#view').innerHTML = `
  <h2 class="pg">ניתוח המבחנים הקודמים</h2>
  <p class="lead">6 שאלונים (2024–2026, שאלון X ושאלון Y בכל שנה), 24 שאלות. כל שאלה מופתה לנושא ולסוג. התיאורים כאן הם סיכום קצר לצורך המיפוי. את השאלונים עצמם פותרים ב<a href="#w8">פרק המבחנים</a>.</p>
  <div class="sec"><h3>מבנה המבחן וכללי הניקוד</h3><ul class="rules">${DATA.rules.map(r => `<li>${r}</li>`).join('')}</ul></div>
  <div class="sec"><h3>מה השתנה במבחנים האחרונים (2026 סמסטר ג')</h3><p>שני שאלונים חדשים, X ו-Y, שעוד לא נספרים במיפוי שלמטה. הנושאים והניקוד אותם הדברים, ושני דברים שונים:</p><ul class="rules">
    <li><b>הסדר:</b> שאלה 3 היא מבני נתונים (13 + 17), ושאלה 4 היא שאלת ה-35.</li>
    <li><b>שאלת ה-35 מפורקת לחמש פונקציות קצרות</b> (5 + 5 + 5 + 10 + 10), וכל אחת משתמשת בקודמות. מי שנתקע באמצע עדיין אוסף נקודות מהסעיפים הקלים. מבחני הדמה ג' ו-ד' בנויים ככה.</li></ul></div>
  <div class="sec"><h3>התבניות שחוזרות הכי הרבה</h3><div class="grid2">${bars}</div></div>
  <div class="sec"><h3>מה זה אומר על ההכנה</h3><ul class="rules">
    <li><b>ארבעה נושאים שווים את כל המבחן:</b> רקורסיה (20) + מחרוזות (15) + מטריצות ורשימות (35) + מבני נתונים (30). יסודות, תנאים ולולאות לא נשאלים לבד, אבל הם בתוך כל שאלה. לכן היסודות הם דף ריענון, והזמן הולך לפי הניקוד.</li>
    <li><b>פירוק ספרות עם // ו-% הוא חומר מבחן אמיתי:</b> שאלת הרקורסיה ב-2026 בשני השאלונים בנויה עליו. הוא נשאר בדף היסודות (0.2), חוזר בלולאות (פרק 1) וברקורסיה (פרק 6).</li>
    <li><b>שאלה 4 (30 נק') צפויה מאוד:</b> שני מאגרים של מילונים מקושרים במזהה. בפרק 5 מתרגלים את 4–5 הפעולות שחוזרות (חיפוש מזהה לפי שם, המרה לשמות, ספירה, ממוצע, הוספה עם True/False).</li>
    <li><b>"סעיף ב' קורא לסעיף א'"</b> מופיע בכל מבחן, ובלי זה הסעיף מקבל 0. נתרגל את זה מהרגע שנלמד פונקציות.</li>
    <li><b>מגבלות על הפתרון</b> (בלי לולאה, בלי מחרוזת, בלי slicing, בלי רשימת עזר) חוזרות. בתרגילים כאן יופיעו אותן מגבלות.</li></ul></div>
  <div class="sec"><h3>מיפוי כל השאלות</h3><div class="scroll"><table class="stack"><thead><tr><th>שאלון</th><th>שאלה</th><th>נק'</th><th>נושא · סוג</th><th>מה נדרש</th><th>מגבלות ודגשים</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
}

function viewBasics(target){
  const B = DATA.basics;
  $('#view').innerHTML = `<div class="wk">
    <aside class="side"><h4>יסודות · ריענון</h4>${B.map(x => `<button data-b="${x.id}"><span class="n">${x.id}</span><span>${x.title}</span></button>`).join('')}</aside>
    <article><h2 class="pg">יסודות</h2>
    <p class="lead">ריענון קצר של מה שכל שאר החומר נשען עליו. בלי תרגילים: את אלה תתרגל ממילא בתוך הלולאות, הפונקציות והרקורסיה. פירוק ספרות (0.2) שווה קריאה גם אם הכול נראה מוכר, כי הוא חוזר בשאלת הרקורסיה.</p>
    ${B.map(x => `<section class="part" id="b-${x.id.replace('.', '-')}" style="scroll-margin-top:64px">
      <div class="u-head"><span class="u-num" style="font-size:32px">${x.id}</span><h2 style="font-size:24px">${x.title}</h2></div>
      <div class="one"><b class="lbl">במשפט אחד</b>${x.one}</div>${x.body}
      <div class="part warn" style="margin:14px 0 0"><div class="bodyx"><b>טעות נפוצה:</b> ${x.mistake}</div></div></section>`).join('')}
    <div class="box" style="margin-top:24px">הבא בתור: <a href="#w1">פרק 1 · לולאות</a></div></article></div>`;
  document.querySelector('.side').addEventListener('click', e => { const b = e.target.closest('button[data-b]'); if (b) document.getElementById('b-' + b.dataset.b.replace('.', '-')).scrollIntoView({behavior: 'smooth'}); });
  if (target) { const el = document.getElementById('b-' + target.replace('.', '-')); if (el) setTimeout(() => el.scrollIntoView(), 30); } else window.scrollTo(0, 0);
}

const LV = ['', 'קל', 'בינוני', 'קשה'];
const bindAll = list => list.forEach(bindEx);
function viewWeek(w, unitId, ex){
  const us = unitsOf(w), p = secOf(w);
  const nx = us.find(u => { const [d, t] = unitDone(u); return d < t; });
  const u = unitById[unitId] || nx || us[0];
  $('#view').innerHTML = `<div class="wk">
    <aside class="side"><h4>${p.n} ${p.short} · ${p.q}</h4>${us.map(x => `<button data-u="${x.id}" aria-current="${x.id === u.id}"><span class="n">${x.id}</span><span>${x.title.split(':')[0]}</span><span class="ck"></span></button>`).join('')}</aside>
    <article id="unit"></article></div>`;
  $('.side').addEventListener('click', e => { const b = e.target.closest('button[data-u]'); if (b) { go('u' + b.dataset.u.replace('.', '-')); window.scrollTo(0, 0); } });
  renderUnit(u);
}

function renderUnit(u){
  const part = (cls, title, html) => `<section class="part ${cls}"><h3>${title}</h3><div class="bodyx">${html}</div></section>`;
  const warm = u.exercises.filter(e => e.warm), core = u.exercises.filter(e => e.core && !e.warm), extra = u.exercises.filter(e => !e.core);
  $('#unit').innerHTML = `
    <div class="u-head"><span class="u-num">${u.id}</span><h2>${u.title}</h2></div>
    ${core.length ? '' : '<div class="box" style="margin-top:14px"><b>יחידת רשות.</b> קרא את ההסבר אם הנושא לא יושב טוב. את הרעיון הזה תתרגל ממילא בפרקים הבאים.</div>'}
    <div class="one"><b class="lbl">במשפט אחד</b>${u.one}</div>
    ${part('', 'הגדרה', u.definition)}
    ${part('', 'המחשה', u.visual)}
    ${part('', 'שלבי פתרון', `<ol class="steps">${u.steps.map(s => `<li>${s}</li>`).join('')}</ol>`)}
    ${part('', 'דוגמה', u.example)}
    ${part('warn', 'טעות נפוצה', u.mistake)}
    ${part('pat', 'תבניות מבחן', u.patterns)}
    ${warm.length ? `<section class="part"><h3>חימום: מדרגה אחרי מדרגה (${warm.length})</h3><p class="note">תרגילים של שורה עד ארבע שורות, עם דף הנוסחאות לידך. 1 עד 3 חיתוך, 4 בדיקת תווים, 5 עד 8 <code>find</code>, 9 ניקוי. כשהם יושבים, עוברים לתרגילי החובה.</p>${warm.map(exHTML).join('')}</section>` : ''}
    ${core.length ? `<section class="part"><h3>תרגילי חובה (${core.length})</h3>${core.map(exHTML).join('')}</section>` : ''}
    ${extra.length ? `<section class="part"><details class="extra"><summary>תרגול נוסף (${extra.length}): רק אם נתקעת</summary>${extra.map(exHTML).join('')}</details></section>` : ''}
    <section class="part" id="quiz"><h3>מבחן קצר (רשות)</h3><div id="qz"></div></section>`;
  bindAll(u.exercises);
  const d = $('#unit details.extra'); if (d) d.addEventListener('toggle', () => d.querySelectorAll('textarea.ed').forEach(t => t.fit && t.fit()));
  renderQuiz(u);
}

/* mixed practice: exam-level tasks, the topic is not named */
function viewMixed(ex){
  const u = unitById['7.1']; const cur = ex || u.exercises.find(e => !passed(e)) || u.exercises[0]; const i = u.exercises.indexOf(cur);
  $('#view').innerHTML = `<div class="wk">
    <aside class="side"><h4>7 רמת מבחן</h4>${u.exercises.map((e, j) => `<button data-e="${e.id}" aria-current="${e === cur}"><span class="n">${j + 1}</span><span>${e.title}<small class="qs">שאלה ${e.q}</small></span><span class="ck"></span></button>`).join('')}</aside>
    <article><h2 class="pg">תרגול ברמת מבחן</h2>
    <p class="lead">18 משימות ברמת מבחן, והשתיים האחרונות בנויות כמו קובץ ה-VPL של המבחן. כמו במבחן, כתוב איזו שאלה זו ומה הנושא, אבל לא איזו תבנית מתאימה. לפני שכותבים קוד, תחליט לבד על התבנית. הרמז הראשון מגלה אותה.</p>
    ${exHTML(cur)}
    <div class="btns">${i > 0 ? `<button class="btn" data-go="${u.exercises[i - 1].id}">המשימה הקודמת</button>` : ''}${i < u.exercises.length - 1 ? `<button class="btn" data-go="${u.exercises[i + 1].id}">המשימה הבאה</button>` : ''}</div></article></div>`;
  $('.wk').addEventListener('click', e => { const b = e.target.closest('button[data-e],button[data-go]'); if (b) { go(exHash(b.dataset.e || b.dataset.go)); window.scrollTo(0, 0); } });
  bindEx(cur);
}

/* mock exams: a VPL-style file per question, no answers until the exam is handed in, then a score by the exam's own grading rules */
S.mock = S.mock || {};
const PAST = [['2026 סמסטר ג\'','X','2026c'],['2026 סמסטר ג\'','Y','2026c'],['2026','X'],['2026','Y'],['2025','X'],['2025','Y'],['2024','X'],['2024','Y']];
const FULL_MIN = 180, CH = {1: ['w6', 'פרק 6 · רקורסיה'], 2: ['w2b', 'פרק 2ב · מחרוזות'], 3: ['w4', 'פרקים 3 ו-4 · רשימות ומטריצות'], 4: ['w5', 'פרק 5 · מילונים']};
const clock = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(x => String(x).padStart(2, '0')).join(':'); };
const mSave = m => { m.t = Math.max(Date.now(), (m.t || 0) + 1); save(); };
const mQs = (u, m) => u.exercises.filter(e => !m.only || m.only === e.id);
const mOn = m => !!m && !!m.start && !m.end;
const qNum = e => e.id.split('.')[2];
const pt = x => Math.round(x * 10) / 10;
let grading = '', mockQ = {};
function mergeMock(theirs){   /* newest attempt wins, per exam */
  let l = false, r = false; if (!theirs || typeof theirs !== 'object') theirs = {};
  for (const id of new Set([...Object.keys(theirs), ...Object.keys(S.mock)])) { const a = (S.mock[id] || {}).t || 0, b = (theirs[id] || {}).t || 0; if (b > a) { S.mock[id] = theirs[id]; l = true; } else if (a > b) r = true; }
  return [l, r];
}
function viewMocks(id, ex){
  if (id) return viewMock(unitById[id], ex);
  const us = unitsOf('8');
  const cell = e => { const u = unitById[e.unit], m = S.mock[u.id] || {}, r = S.quiz['q' + e.id], live = mOn(m) && mQs(u, m).includes(e);
    return `<td><a href="#${exHash(e.id)}">${u.title.replace('מבחן דמה ', '')} · ${e.title}</a><br><span class="pill ${r ? '' : 'off'}">${live ? 'באמצע' : r ? `${r.score}/${r.total}` : 'לא נפתר'}</span></td>`; };
  $('#view').innerHTML = `<h2 class="pg">מבחני דמה</h2>
  <p class="lead">קובץ כמו ב-VPL, שעון, ובלי תשובות עד ההגשה. אחרי ההגשה מקבלים ציון לפי כללי הבדיקה של המבחן, עם פירוט על מה ירדו נקודות.</p>
  <div class="sec"><h3>מבחן מלא</h3><div class="grid2">${us.map(u => { const m = S.mock[u.id] || {}, r = S.quiz[u.id];
    return `<div class="box"><h3 style="font-size:18px">${u.title}</h3><p style="margin:6px 0">${u.exercises.map(e => e.points).join(' + ')} נקודות. ${u.exercises.some(e => e.pts && e.pts.length > 2) ? 'במבנה של המבחן האחרון (2026 סמסטר ג\'): שאלה 4 בנויה מחמש פונקציות קצרות.' : 'במבנה של 2025 ו-2026 סמסטר א\'.'}</p>${r ? `<p style="margin:6px 0">הציון האחרון במבחן מלא: <b>${r.score}</b></p>` : ''}<button class="btn ${mOn(m) || !r ? 'pri' : ''}" data-m="${u.id}">${mOn(m) ? 'להמשיך' : 'לפתוח'}</button></div>`; }).join('')}</div></div>
  <div class="sec"><h3>שאלה אחת, בתנאי מבחן</h3><p class="note" style="margin-top:-4px">למי שעוד לא סיים את כל החומר: בוחרים נושא שכבר נלמד ופותרים רק אותו, עם שעון יחסי לניקוד. כדאי להשאיר לפחות שני מבחנים שלמים שלא נגעת בהם לסוף ההכנה.</p>
  <div class="scroll"><table><tbody>${[2, 3, 4, 1].map(q => `<tr><th>${QN[q][0]}<br><span style="font-weight:400">${QN[q][1]} נק'</span></th>${us.map(u => cell(u.exercises.find(e => e.q === q))).join('')}</tr>`).join('')}</tbody></table></div></div>
  <div class="sec"><h3>איך הציון מחושב</h3><ul class="rules">
    <li><b>בדיקות נסתרות:</b> כל סעיף נבדק לבד, גם על הבדיקות שב-<code>main</code> וגם על כמה נוספות שלא רואים מראש. הנקודות שלו ניתנות לפי כמה מהן עברו.</li>
    <li><b>כללי השאלה:</b> רקורסיה עם לולאה או בלי קריאה עצמית מקבלת 0, וגם סעיף שחייב לקרוא לסעיף קודם ולא קורא. פתרון רקורסיבי עם חיתוך, או מחרוזות בלי הפונקציות המובנות, מקבל חצי.</li>
    <li><b>קוד שלא רץ:</b> לכל היותר 75% מנקודות השאלה.</li>
    <li><b>קוד מחוץ לפונקציה:</b> 5 נקודות פחות מהציון הסופי.</li>
    <li><b>קריאות ויעילות:</b> במבחן בודק אנושי מוריד גם על אלה, ולא פורסם כמה. כאן מקבלים הערות, בלי הורדה. מצד שני, בודק אנושי יכול לתת נקודות על דרך נכונה גם כשהתוצאה שגויה, וכאן זה לא קורה.</li></ul></div>
  <div class="sec"><h3>איך עובדים בזמן המבחן</h3><ol class="steps">
    <li><b>קרא את כל ארבע השאלות</b> והתחל מזו שאתה הכי בטוח בה. אין חובה לפתור לפי הסדר.</li>
    <li><b>חלק את הזמן לפי הנקודות:</b> השאלה של 35 נק' שווה בערך שליש מהזמן, ושאלת המחרוזות (15 נק') בערך שביעית.</li>
    <li><b>לפני הקוד, שלוש תשובות:</b> מה מחזירים כשריק, כשלא נמצא ובשוויון. אחר כך בדוק מה חסר ב-<code>main</code> והוסף.</li>
    <li><b>נתקעת בסעיף א'?</b> עבור לסעיף ב' וקרא לסעיף א' כאילו הוא עובד. הנקודות של ב' נפרדות.</li>
    <li><b>עדיף פתרון חלקי שרץ</b> על פתרון שלם עם שגיאה. הרץ כל כמה דקות.</li></ol></div>
  <div class="sec"><h3>המבחנים האמיתיים</h3><p>השאלונים והפתרונות נמצאים <a href="https://www.kerenkalif.co.il/exams/10116" target="_blank" rel="noopener">באתר של קרן כליף</a>. פתור כל מבחן ב-PyCharm עם שעון, ורק אחר כך פתח את הפתרון. התחל מהישנים ושמור את החדשים לסוף, כי הם הכי קרובים למבחן שלך. רשום כאן את הציון.</p>
  <table style="max-width:460px"><thead><tr><th>שאלון</th><th>הציון שלך (0–100)</th></tr></thead><tbody>${PAST.map(([y, v, k]) => { const r = S.quiz['px' + (k || y) + v]; return `<tr><td>${y} ${v}</td><td><input class="pxs" type="number" min="0" max="100" inputmode="numeric" data-k="px${k || y}${v}" aria-label="ציון ${y} ${v}" value="${r ? r.score : ''}"></td></tr>`; }).join('')}</tbody></table></div>`;
  $('#view').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { go('u' + b.dataset.m.replace('.', '-')); window.scrollTo(0, 0); });
  $('#view').querySelectorAll('.pxs').forEach(i => i.onchange = () => { if (i.value === '') { delete S.quiz[i.dataset.k]; } else { const v = Math.max(0, Math.min(100, Math.round(+i.value || 0))); i.value = v; S.quiz[i.dataset.k] = {score: v, total: 100}; } save(); });
}
function viewMock(u, ex){
  const m = S.mock[u.id] = S.mock[u.id] || {};
  const head = `<p><a href="#w8">→ לכל מבחני הדמה</a></p><h2 class="pg">${u.title}</h2>`;
  if (grading === u.id) { $('#view').innerHTML = head + '<div class="box" role="status"><b>בודק את המבחן…</b> מריץ את הבדיקות הנסתרות על כל שאלה.</div>'; return; }
  if (mOn(m)) return viewMockOn(u, m, head, ex);
  if (m.end && m.rep && (!ex || m.rep[ex.id]) && mockQ.fresh !== u.id) return viewMockDone(u, m, head, ex);
  mockQ.fresh = ''; viewMockStart(u, m, head, ex);
}
function viewMockStart(u, m, head, ex){
  const qmin = e => Math.round(e.points * FULL_MIN / 100 / 5) * 5; let only = ex ? ex.id : '';
  $('#view').innerHTML = head + `<p class="lead">עד ההגשה אפשר רק לכתוב ולהריץ, כמו במבחן. הבדיקות, הרמזים והפתרונות נפתחים אחריה.</p>
    <div class="box"><h3 style="font-size:18px">מה פותרים</h3><div class="mpick" role="group" aria-label="מה פותרים"><button class="btn" data-o="">כל המבחן · 100 נק'</button>${u.exercises.map(e => `<button class="btn" data-o="${e.id}">שאלה ${qNum(e)} · ${QN[e.q][0]} · ${e.points} נק'</button>`).join('')}</div>
      <h3 style="font-size:18px;margin-top:16px"><label for="mDur">כמה זמן</label></h3><select id="mDur" class="msel"></select>
      <p class="note">משך המבחן לא כתוב בשאלונים, אז בחר לפי מה שהמרצה אמר. בסוף הזמן המבחן מוגש לבד.</p>
      <ul class="rules"><li>רק דף הנוסחאות לידך.</li><li>בכל קובץ יש <code>check</code> ו-<code>main</code> עם הדוגמאות ורוב מקרי הקצה. בדיקות נוספות משלך כותבים רק בתוך <code>main</code>.</li><li>"הרץ" מראה רק את מה ש-<code>main</code> מדפיסה: OK או FAIL.</li><li>הקוד נשמר תוך כדי. השעון ממשיך גם אם סוגרים את הדף.</li></ul>
      <button class="btn pri" id="mStart">להתחיל</button>${m.end && m.rep ? ' <button class="btn" id="mLast">לדוח של הניסיון האחרון</button>' : ''}</div>${histHTML(m)}`;
  const paint = () => { $('#view').querySelectorAll('[data-o]').forEach(b => b.setAttribute('aria-pressed', b.dataset.o === only));
    const e = exById[only], full = e ? qmin(e) : FULL_MIN;
    $('#mDur').innerHTML = (e ? [full, Math.round(full * .8 / 5) * 5, Math.round(full * 1.5 / 5) * 5] : [180, 150, 120, 210]).map(x => `<option value="${x}">${x >= 60 && !(x % 30) ? (x / 60) + ' שעות' : x + ' דקות'}</option>`).join('') + '<option value="0">בלי הגבלה, רק למדוד</option>'; armed = false; $('#mStart').textContent = 'להתחיל'; };
  let armed = false; $('.mpick').onclick = ev => { const b = ev.target.closest('[data-o]'); if (b) { only = b.dataset.o; paint(); } }; paint();
  if ($('#mLast')) $('#mLast').onclick = () => { go('u' + u.id.replace('.', '-')); };
  $('#mStart').onclick = ev => { const qs = u.exercises.filter(e => !only || e.id === only);
    const old = qs.some(e => { const c = (S.code[e.id] || '').trim(); return c && c !== e.starter.trim() && c !== e.vpl.trim() && c !== e.vpl.replace(e.main, () => e.mainOld).trim(); });
    if (old && !armed) { armed = true; ev.target.textContent = 'הקוד הקודם בשאלות האלה יימחק. להתחיל?'; return; }
    qs.forEach(e => { S.code[e.id] = e.vpl; S.codeT[e.id] = Date.now(); delete S.code[e.id + '#calls']; Object.assign(exState(e.id), {sol: false, hints: 0}); });
    S.mock[u.id] = {start: Date.now(), dur: +$('#mDur').value, only, hist: m.hist || []}; mSave(S.mock[u.id]); mockQ[u.id] = qs[0].id; go('u' + u.id.replace('.', '-')); window.scrollTo(0, 0); };
}
const histHTML = m => (m.hist || []).length ? `<div class="sec"><h3>ניסיונות קודמים</h3><table style="max-width:560px"><thead><tr><th>מתי</th><th>מה</th><th>ציון</th><th>זמן</th></tr></thead><tbody>${m.hist.slice().reverse().map(h => `<tr><td>${new Date(h.at).toLocaleDateString('he-IL')}</td><td>${h.only ? 'שאלה ' + h.only.split('.')[2] : 'כל המבחן'}</td><td><b>${h.score}</b> מתוך ${h.total}</td><td dir="ltr" style="text-align:right">${clock(h.ms)}</td></tr>`).join('')}</tbody></table></div>` : '';
function viewMockOn(u, m, head, ex){
  const qs = mQs(u, m), end = m.dur ? m.start + m.dur * 6e4 : 0;
  if (end && Date.now() >= end) { submitMock(u, m); return; }
  /* an exam that was opened with the short main gets the full one, if its main was not edited */
  qs.forEach(e => { const c = S.code[e.id]; if (c && c.includes(e.mainOld) && !c.includes(e.main)) { S.code[e.id] = c.replace(e.mainOld, () => e.main); S.codeT[e.id] = Date.now(); save(); } });
  if (ex && qs.includes(ex)) mockQ[u.id] = ex.id;
  if (!qs.some(e => e.id === mockQ[u.id])) mockQ[u.id] = qs[0].id;
  $('#view').innerHTML = head + `<div class="mbar"><span>${m.dur ? 'נשאר' : 'עבר'}: <b id="mClock" dir="ltr"></b></span>${qs.length > 1 ? `<span class="mnav">${qs.map(e => `<button class="btn" data-q="${e.id}">שאלה ${qNum(e)} · ${e.points}</button>`).join('')}</span>` : ''}<button class="btn pri" id="mEnd">הגשה</button></div>
    <div class="mocking">${qs.map(examHTML).join('')}</div>`;
  bindAll(qs);
  const show = id => { mockQ[u.id] = id; qs.forEach(e => { const el = document.getElementById('ex-' + e.id.replaceAll('.', '-')); el.hidden = e.id !== id; if (e.id === id) { const t = el.querySelector('textarea.ed'); if (t.fit) t.fit(); } });
    $('#view').querySelectorAll('[data-q]').forEach(b => b.setAttribute('aria-pressed', b.dataset.q === id)); };
  show(mockQ[u.id]);
  if ($('.mnav')) $('.mnav').onclick = ev => { const b = ev.target.closest('[data-q]'); if (b) show(b.dataset.q); };
  const tick = () => { const c = $('#mClock'); if (!c) return; const now = Date.now(); c.textContent = clock(end ? end - now : now - m.start); c.classList.toggle('late', !!end && end - now < 6e5); if (end && now >= end) { clearInterval(ticker); submitMock(u, m); } };
  tick(); ticker = setInterval(tick, 1000);
  let armed = false; $('#mEnd').onclick = ev => { if (!armed) { armed = true; const left = qs.filter(e => (S.code[e.id] || '').trim() === e.vpl.trim()).length; ev.target.textContent = left ? `${left === 1 ? 'שאלה אחת ריקה' : left + ' שאלות ריקות'}. להגיש בכל זאת?` : 'להגיש? לחץ שוב'; return; } submitMock(u, m); };
}
function examHTML(e){
  return `<div class="ex" id="ex-${e.id.replaceAll('.', '-')}"><div class="ex-h"><span class="ex-id">שאלה ${qNum(e)}</span><h4>${e.title}</h4><span class="pill">${QN[e.q][0]} · ${e.points} נק'</span></div>
    <div class="ex-b"><div>${e.statement}</div><div class="io-l">דוגמאות:</div><pre>${esc(e.io)}</pre>
      <div class="lab"><span dir="ltr">q${qNum(e)}.py</span><span>Ctrl+Enter להרצה</span></div>
      <textarea class="ed" data-r="code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="קוד">${esc(S.code[e.id] != null ? S.code[e.id] : e.vpl)}</textarea>
      <textarea data-r="stdin" hidden></textarea>
      <div class="btns"><button class="btn pri" data-a="run">▶ הרץ</button></div><div class="helpb" data-r="sol"></div><div class="out" data-r="out"></div></div></div>`;
}
/* ---- grading ---- */
async function submitMock(u, m){
  if (grading) return; grading = u.id; clearInterval(ticker);
  const now = Date.now(), stop = m.dur ? Math.min(now, m.start + m.dur * 6e4) : now; const at = location.hash; viewMock(u);
  try {
    const rep = {}; for (const e of mQs(u, m)) rep[e.id] = await gradeEx(e, S.code[e.id] || '', false);
    m.rep = rep; m.end = stop; const t = mockTotal(u, m);
    m.hist = (m.hist || []).concat({at: stop, only: m.only || '', score: t.score, total: t.total, ms: stop - m.start}).slice(-10);
    keepScores(u, m); mSave(m);
  } finally { grading = ''; }
  if (location.hash === at) { route(); window.scrollTo(0, 0); }
}
function mockTotal(u, m){
  const qs = mQs(u, m), raw = qs.reduce((a, e) => a + m.rep[e.id].score, 0), top = !m.only && qs.some(e => m.rep[e.id].top);
  return {score: Math.max(0, Math.round(raw) - (top ? 5 : 0)), total: qs.reduce((a, e) => a + e.points, 0), top};
}
function keepScores(u, m){
  mQs(u, m).forEach(e => { const r = m.rep[e.id]; S.quiz['q' + e.id] = {score: Math.round(r.score), total: e.points};
    if (r.score >= e.points) { const st = exState(e.id); st.pass = true; st.redo = false; st.r = Math.max(Date.now(), (st.r || 0) + 1); st.at = Date.now(); } });
  if (!m.only) { const t = mockTotal(u, m); S.quiz[u.id] = {score: t.score, total: 100}; }
}
const fnsOf = e => [...e.starter.matchAll(/^def (\w+)/gm)].map(x => x[1]);
const partOf = (e, t) => { const s = (t.x || '') + t.c; let k = 0; fnsOf(e).forEach((g, j) => { if (new RegExp('\\b' + g + '\\(').test(s)) k = j; }); return k; };
/* lines that run outside any function. def, import and the closing "if __name__" block are fine */
function topLevel(code){
  const out = []; let open = 0, skip = false;
  for (const l of cleanPy(code).split('\n')) { const was = open; for (const ch of l) { if ('([{'.includes(ch)) open++; else if (')]}'.includes(ch)) open = Math.max(0, open - 1); }
    if (was || !l.trim()) continue;
    if (/^\s/.test(l)) continue;
    skip = /^(def|class|import|from|@)\b|^@|^if\s+__name__\s*==|^main\s*\(\s*\)\s*$|^""\s*$|^pass\s*$/.test(l);
    if (!skip) out.push(l.trim()); }
  return out;
}
/* the student's file without the call to main, so an endless loop in main cannot fail the hidden tests */
const noMain = code => code.replace(/\r/g, '').replace(/^if\s+__name__\s*==[^\n]*\n?(?:(?:[ \t]+[^\n]*)?(?:\n|$))*/gm, '').replace(/^main\s*\(\s*\)[ \t]*(#[^\n]*)?$/gm, '');
function styleNotes(code, e){
  const body = {}, out = []; let name = null;
  for (const l of cleanPy(code).split('\n')) { const d = l.match(/^def\s+(\w+)/); if (d) { name = d[1]; body[name] = [l.slice(l.indexOf(')') + 1)]; } else if (/^\S/.test(l)) name = null; else if (name && l.trim()) body[name].push(l); }
  const mine = Object.keys(body).filter(f => f !== 'main' && f !== 'check'), roots = fnsOf(e), txt = f => body[f].join('\n');
  const c = x => `<code>${esc(x)}</code>`;
  for (const f of mine) {
    if (/\bprint\s*\(/.test(txt(f))) out.push(`יש <code>print</code> בתוך ${c(f)}. הדפסות נשארות ב-<code>main</code>.`);
    if (body[f].length > 26) out.push(`${c(f)} ארוכה (${body[f].length - 1} שורות). כדאי להוציא חלק לפונקציית עזר.`);
    if (!roots.includes(f) && !mine.some(g => new RegExp('(?<![\\w.])' + f + '\\s*\\(').test(txt(g)))) out.push(`פונקציית העזר ${c(f)} לא נקראת מתוך הפתרון.`);
    if (/[!=]=\s*(True|False)\b/.test(txt(f))) out.push(`ב-${c(f)} יש השוואה ל-True או False. מספיק <code>if x:</code> או <code>if not x:</code>.`); }
  if (roots.length && !new RegExp('\\bcheck\\s*\\(').test((body.main || []).join('\n'))) out.push('ב-<code>main</code> אין אף בדיקה.');
  return out;
}
async function runTests(e, code, all){
  const rs = [], slow = {};
  for (const t of e.tests) { const k = partOf(e, t); if (all && slow[k] > 1) { rs.push({t, r: {out: '', all: '', err: '', timeout: true}, ok: false}); continue; }
    const r = await pyCall(code, (t.pre ? t.pre + '\n' : '') + 'print(repr(' + t.c + '))');
    if (r.timeout) slow[k] = (slow[k] || 0) + 1;
    rs.push({t, r, ok: !r.err && !r.timeout && (e.exact ? sameExact(t.out, r.out) : same(t.out, r.out))}); }
  return rs;
}
async function gradeEx(e, code, fixed){
  const empty = !code.trim() || code.trim() === e.vpl.trim();
  const full = await py(code, []), syn = /^(Syntax|Indentation|Tab|Token|Parse)\w*Error/.test(full.err || '');
  const pts = e.pts || [e.points], issues = empty || syn ? [] : ruleIssues(code, e), top = empty ? [] : topLevel(code);
  const rs = empty || syn ? [] : await runTests(e, noMain(code), true), names = fnsOf(e);
  const parts = names.map((f, i) => { const all = e.tests.filter(t => partOf(e, t) === i).length, ok = rs.filter(x => x.ok && partOf(e, x.t) === i).length;
    let v = pts[i] * ok / all; const zero = issues.some(q => q.zero && (!q.f || q.f === f)), half = issues.some(q => q.half); if (zero) v = 0; else if (half) v /= 2;
    return {f, max: pts[i], ok, all, v: pt(v), zero, half}; });
  const crash = !empty && !syn && (!!full.err || !!full.timeout); let score = parts.reduce((a, p) => a + p.v, 0); const max = e.points * .75, cap = (crash || fixed) && score > max; if (cap) score = max;
  return {score: pt(score), parts, empty, syn, crash, cap, fixed: !!fixed, err: syn || crash ? (full.timeout ? 'לולאה אינסופית' : String(full.err).trim().slice(0, 300)) : '', line: full.line || 0,
    top: top.length ? top[0].slice(0, 80) : '', issues: issues.map(q => q.t), notes: empty || syn ? [] : styleNotes(code, e),
    fails: rs.map((x, i) => ({i, ok: x.ok, got: x.r.timeout ? 'לולאה אינסופית' : x.r.err ? String(x.r.err).trim().slice(0, 200) : (x.r.out || '').trim().slice(0, 300)})).filter(x => !x.ok), code};
}
function viewMockDone(u, m, head, ex){
  const qs = mQs(u, m), t = mockTotal(u, m), let_ = ['א','ב','ג','ד','ה','ו'];
  const why = (e, r) => r.empty ? 'לא נפתרה' : r.syn ? 'הקוד לא רץ' : [r.cap ? 'קוד שלא רץ עד הסוף: עד 75%' : '', r.issues.length ? 'שבירת כלל' : '', r.fails.length ? (r.fails.length === 1 ? 'בדיקה אחת נכשלה' : `${r.fails.length} בדיקות נכשלו`) : ''].filter(Boolean).join(' · ') || 'מלא';
  const weak = [...new Set(qs.filter(e => m.rep[e.id].score < e.points * .7).map(e => e.q))];
  const rows = qs.map(e => { const r = m.rep[e.id]; return `<tr class="wk-row"><td><b>שאלה ${qNum(e)}</b><br>${QN[e.q][0]}</td><td>${r.parts.length > 1 ? r.parts.map((p, i) => `<div>${let_[i]}' <code>${p.f}</code></div>`).join('') : `<code>${r.parts[0].f}</code>`}</td><td style="white-space:nowrap">${r.parts.map(p => `<div>${r.empty || r.syn ? '–' : `${p.ok}/${p.all}`}</div>`).join('')}</td><td style="white-space:nowrap">${r.parts.map(p => `<div>${p.v}/${p.max}</div>`).join('')}</td><td><b>${r.score}/${e.points}</b><br>${why(e, r)}</td></tr>`; }).join('');
  const rep = e => { const r = m.rep[e.id], c = [];
    if (r.empty) c.push('<div class="hint"><b>השאלה הוגשה ריקה</b>במבחן כדאי לכתוב לפחות את מקרי הקצה: הם שווים נקודות.</div>');
    if (r.syn || r.crash) c.push(`<div class="err"><b>${r.syn ? 'הקובץ לא רץ' : 'ההרצה נעצרה באמצע'}${r.line ? ' (שורה ' + r.line + ')' : ''}</b><pre>${esc(r.err)}</pre>${r.syn ? 'במבחן בודק אנושי היה קורא את הקוד ונותן עד 75%. כאן אי אפשר לבדוק קוד שלא רץ, אז תקן בעורך למטה <b>רק את השגיאה</b> ולחץ על הכפתור. הציון אחרי התיקון מוגבל ל-75%.<br><button class="btn pri" data-fix="' + e.id + '">בדיקה אחרי תיקון</button><span data-fixmsg="' + e.id + '" role="status"></span>' : 'קוד שלא רץ עד הסוף מקבל עד 75% מהשאלה.'}</div>`);
    if (r.fixed) c.push('<div class="note">הציון הוא אחרי תיקון של שגיאת הרצה, ולכן מוגבל ל-75%.</div>');
    if (r.issues.length) c.push(r.issues.map(q => `<div class="case rulec"><div><b>כלל:</b> ${q}</div></div>`).join(''));
    if (r.top) c.push(`<div class="hint"><b>קוד מחוץ לפונקציה</b><code>${esc(r.top)}</code> במבחן זה מוריד 5 נקודות מהציון הסופי${m.only ? '. בניסיון של שאלה אחת זה לא ירד' : ''}.</div>`);
    if (r.fails.length) c.push(`<div class="res"><div class="res-h f">הבדיקות שנכשלו (${r.fails.length} מתוך ${e.tests.length})</div>${r.fails.map(x => { const t = e.tests[x.i]; return `<div class="case"><div><div class="k">קריאה</div><pre>${esc(t.c)}</pre></div><div><div class="k">צפוי</div><pre>${esc(t.out)}</pre></div><div><div class="k">מה שחזר אצלך</div><pre>${esc(x.got) || '(אין)'}</pre></div></div>`; }).join('')}</div>`);
    if (r.notes.length) c.push(`<div class="hint"><b>קריאות ויעילות (לא ירדו נקודות כאן, במבחן אולי כן)</b><ul style="margin:4px 0">${r.notes.map(n => `<li>${n}</li>`).join('')}</ul></div>`);
    if (!c.length) c.push('<div class="res"><div class="res-h p">ניקוד מלא: כל הבדיקות עברו והכללים נשמרו</div></div>');
    if (!r.empty) c.push(`<details class="kbd"><summary>הקוד שהגשת</summary><pre>${esc(r.code)}</pre></details>`);
    return `<section class="sec"><h3>שאלה ${qNum(e)} · ${e.title} · ${r.score}/${e.points}</h3>${c.join('')}${exHTML(e)}</section>`; };
  $('#view').innerHTML = head + `<div class="qscore" style="margin:14px 0"><span>${m.only ? 'שאלה ' + qNum(qs[0]) : 'ציון'}: <b>${t.score}</b> מתוך ${t.total}${m.only ? ` (${Math.round(t.score / t.total * 100)}%)` : ''}</span><span>זמן: <span dir="ltr">${clock(m.end - m.start)}</span></span><button class="btn" id="mAgain">ניסיון חדש</button></div>
    <div class="scroll"><table class="mrep"><thead><tr><th>שאלה</th><th>פונקציה</th><th>בדיקות</th><th>נקודות</th><th>סך הכול</th></tr></thead><tbody>${rows}${t.top ? '<tr><td colspan="4">קוד מחוץ לפונקציה</td><td><b dir="ltr">−5</b></td></tr>' : ''}</tbody></table></div>
    ${weak.length ? `<div class="box" style="margin-top:16px"><b>מה לחזק:</b> ${weak.map(q => `<a href="#${CH[q][0]}">${CH[q][1]}</a>`).join(' · ')}</div>` : ''}
    <p class="note">ציון משוער לפי בדיקות אוטומטיות וכללי המבחן. בודק אנושי עשוי לתת קצת יותר על דרך נכונה, או להוריד על קריאות ויעילות. תיקונים למטה לא משנים את הציון.</p>${qs.map(rep).join('')}${histHTML(m)}`;
  bindAll(qs);
  $('#mAgain').onclick = () => { mockQ.fresh = u.id; route(); window.scrollTo(0, 0); };
  $('#view').querySelectorAll('[data-fix]').forEach(b => b.onclick = async () => { const e = exById[b.dataset.fix], msg = $(`[data-fixmsg="${e.id}"]`); b.disabled = true; msg.textContent = ' בודק…';
    const r = await gradeEx(e, S.code[e.id] || '', true); b.disabled = false;
    if (r.syn || r.empty) { msg.textContent = ' הקוד עדיין לא רץ' + (r.line ? ' (שורה ' + r.line + ')' : '') + ': ' + r.err; return; }
    m.rep[e.id] = r; const t = mockTotal(u, m), h = m.hist && m.hist[m.hist.length - 1]; if (h) h.score = t.score; keepScores(u, m); mSave(m); route(); });
}

/* ---------------- exam rules: things the tests cannot see ---------------- */
function cleanPy(c){ return c.replace(/\r/g, '').replace(/'''[\s\S]*?'''|"""[\s\S]*?"""/g, '""').replace(/(['"])(?:\\.|(?!\1)[^\\\n])*\1|#[^\n]*/g, x => x[0] === '#' ? '' : '""'); }
function ruleIssues(code, e){
  const R = e.rules; if (!R) return [];
  const body = {}; let name = null;
  for (const l of cleanPy(code).split('\n')) { const d = l.match(/^def\s+(\w+)/);
    if (d) { name = d[1]; body[name] = l.slice(l.indexOf(')') + 1).replace(/^[^:]*:/, '') + '\n'; } else if (/^\S/.test(l)) name = null; else if (name) body[name] += l + '\n'; }
  const calls = (f, g) => new RegExp('(?<![\\w.])' + g + '\\s*\\(').test(body[f] || '');
  const reach = from => { const seen = new Set(), q = [...from]; while (q.length) { const f = q.pop(); for (const g of Object.keys(body)) if (!seen.has(g) && calls(f, g)) { seen.add(g); q.push(g); } } return seen; };
  const roots = [...e.starter.matchAll(/^def (\w+)/gm)].map(x => x[1]).filter(f => f in body);
  const used = new Set([...roots, ...reach(roots)]); const all = [...used].map(f => body[f]).join('\n'); const out = [];
  if (!roots.length) return [];
  if (R.calls) for (const [b, a] of R.calls) if (b in body && !reach([b]).has(a)) out.push({f: b, zero: true, t: `<code>${b}</code> לא קוראת ל-<code>${a}</code>. במבחן סעיף ב' כזה מקבל 0.`});
  if (R.noloop && /\b(for|while)\b/.test(all)) out.push({zero: true, t: R.rec ? 'יש לולאה בפתרון. בשאלת רקורסיה זה 0 נקודות.' : 'יש לולאה בפתרון, והשאלה ביקשה לפתור בלי לולאה. חפש חיתוך ומתודות מוכנות שעושים את אותה בדיקה.'});
  if (R.rec && ![...used].some(f => reach([f]).has(f))) out.push({zero: true, t: 'אף פונקציה לא קוראת לעצמה, כלומר הפתרון לא רקורסיבי.'});
  if (R.nostr && /(?<![\w.])(str|repr)\s*\(|\bf""/.test(all)) out.push({zero: true, t: 'המספר הפך למחרוזת. בשאלה הזו מותר רק <code>//</code> ו-<code>%</code>.'});
  if (R.noslice && /\[[^\[\]{}]*:[^\[\]{}]*\]/.test(all)) out.push({half: true, t: 'יש חיתוך (slicing). הוא מעתיק את השאר בכל קריאה, והפתרון כבר לא O(n). העבר אינדקס.'});
  if (R.ban) for (const b of R.ban) if (!(b in body) && new RegExp('\\b' + b + '\\s*\\(').test(all)) out.push({half: true, t: `השתמשת ב-<code>${b}</code>, והשאלה אוסרת את זה.`});
  if (R.use && !R.use.some(b => new RegExp('\\b' + b + '\\s*\\(').test(all))) out.push({half: true, t: `הפתרון לא משתמש בפונקציות המובנות (כאן מתאימה <code>${R.use[0]}</code>). במבחן פתרון ידני מקבל ניקוד חלקי.`});
  return out;
}

/* ---------------- exercises ---------------- */
const callsText = e => e.tests.map((t, i) => { const p = e.tests[i - 1]; const pre = t.x == null ? t.pre : (!p || p.x ? t.pre : t.x); return (pre ? pre + '\n' : '') + 'print(' + t.c + ')'; }).join('\n');
const testPre = t => t.x != null ? t.x : t.pre;
function exHTML(e){
  const st = exState(e.id);
  const code = S.code[e.id] != null ? S.code[e.id] : (e.starter || '');
  return `<div class="ex" id="ex-${e.id.replaceAll('.', '-')}">
    <div class="ex-h"><span class="ex-id">${e.points ? 'שאלה ' + e.id.split('.')[2] : e.id[0] === '7' ? 'משימה ' + e.id.split('.')[2] : e.label || e.id}</span><h4>${e.title}</h4>${e.q ? `<span class="pill">${e.points ? QN[e.q][0] + ' · ' + e.points + " נק'" : qLabel(e)}</span>` : ''}<span class="lvl">${'●'.repeat(e.level)}${'○'.repeat(3 - e.level)} ${LV[e.level]}</span>${e.exam ? '<span class="exam-b">רמת מבחן</span>' : ''}
      <span class="ok-b ${st.pass && !st.redo ? '' : 'no'}" data-r="badge">${st.redo ? 'לפתור שוב' : st.pass ? '✓ עבר' : 'לא נבדק'}</span></div>
    <div class="ex-b">
      <div>${e.statement}</div>
      <div class="io-l">${e.fn ? 'דוגמאות קריאה:' : 'דוגמת הרצה (קלט ופלט):'}</div><pre>${esc(e.io)}</pre>${e.fn ? '<div class="note">כתבו את הפונקציה בחתימה הזו בדיוק. "בדיקה" קוראת לה ישירות ובודקת את מה שהיא מחזירה (return), לא את מה שהיא מדפיסה. main לא חובה, ו"הרץ" מריץ את הקוד כמו שהוא.</div>' : ''}${e.rules ? '<div class="note">הבדיקה כאן אוכפת גם את הכללים שבניסוח, לא רק את התוצאה.</div>' : ''}
      <div class="ed-wrap">
        <div><div class="lab"><span>הקוד שלך</span><span>Ctrl+Enter להרצה</span></div>
          <textarea class="ed" data-r="code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="קוד">${esc(code)}</textarea>
          <details class="kbd"><summary>קיצורי מקלדת (כמו ב-PyCharm)</summary><table><tbody>
            <tr><td><code>( [ { " '</code></td><td>נסגרים לבד. הקלדת הסוגר כשהוא כבר שם רק מדלגת עליו</td></tr>
            <tr><td>select + <code>(</code> / <code>"</code></td><td>עוטף את הטקסט המסומן בסוגריים או במרכאות</td></tr>
            <tr><td>Enter</td><td>שומר הזחה, מוסיף 4 אחרי <code>:</code>, ומחזיר אחורה אחרי return / break / continue / pass</td></tr>
            <tr><td>Enter inside <code>()</code></td><td>פותח שורה מוזחת באמצע, והסוגר יורד שורה</td></tr>
            <tr><td>Backspace</td><td>מוחק זוג ריק <code>()</code> או <code>""</code> יחד, ובהזחה מוחק 4 רווחים</td></tr>
            <tr><td>↑ ↓ · Enter / Tab</td><td>השלמה אוטומטית: בזמן הקלדה נפתחת רשימה של המשתנים והפונקציות מהקוד שלך, מילים שמורות ופונקציות מובנות, ואחרי נקודה מתודות כמו <code>split</code>. בוחרים בחיצים ומאשרים ב-Enter או Tab</td></tr>
            <tr><td>Ctrl+Space</td><td>פותח את רשימת ההשלמה בכוונה</td></tr>
            <tr><td>Esc</td><td>סוגר את רשימת ההשלמה</td></tr>
            <tr><td>Tab / Shift+Tab</td><td>הזחה קדימה / אחורה (גם לכמה שורות מסומנות)</td></tr>
            <tr><td>Ctrl+/</td><td>הערה <code>#</code> על השורה או השורות המסומנות, ולחיצה נוספת מבטלת</td></tr>
            <tr><td>Ctrl+D</td><td>שכפול שורה (או הטקסט המסומן)</td></tr>
            <tr><td>Ctrl+Y</td><td>מחיקת שורה</td></tr>
            <tr><td>Shift+Alt+↑ / ↓</td><td>הזזת שורה למעלה / למטה</td></tr>
            <tr><td>Shift+Enter</td><td>שורה חדשה מתחת, מכל מקום בשורה</td></tr>
            <tr><td>Home</td><td>קופץ לתחילת הקוד בשורה (לחיצה שנייה: לתחילת השורה)</td></tr>
            <tr><td>Ctrl+Z</td><td>ביטול, גם של כל הקיצורים האלה</td></tr>
          </tbody></table></details></div>
        <div><div class="lab"><span>${e.fn ? 'קריאות להרצה (קוד שרץ אחרי הקוד שלך)' : 'קלט להרצה (שורה לכל input)'}</span></div>
          <textarea class="stdin" data-r="stdin" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="${e.fn ? 'קריאות' : 'קלט'}">${esc(e.fn ? (S.code[e.id + '#calls'] != null ? S.code[e.id + '#calls'] : callsText(e)) : (e.tests[0].in || []).join('\n'))}</textarea>
          <div class="btns"><button class="btn" data-a="run">▶ הרץ</button><button class="btn pri" data-a="test">בדיקה כמו VPL</button></div></div>
      </div>
      <div class="btns helpb"><button class="btn pk" data-a="hint">רמז (<span data-r="hc">${st.hints}</span>/${e.hints.length})</button><button class="btn" data-a="sol">${st.sol ? 'הסתר פתרון' : 'פתרון מלא'}</button></div>
      <div class="helpb" data-r="hints">${e.hints.slice(0, st.hints).map((h, i) => `<div class="hint"><b>רמז ${i + 1}</b>${h}</div>`).join('')}</div>
      <div class="helpb" data-r="sol"></div>
      <div class="out" data-r="out"></div>
    </div></div>`;
}

let edCopy = null;
function edHeight(ta){
  const w = ta.offsetWidth; if (!w) return 0;
  if (!edCopy) { edCopy = document.createElement('textarea'); edCopy.className = 'ed'; edCopy.tabIndex = -1; edCopy.setAttribute('aria-hidden', 'true'); edCopy.style.cssText = 'position:fixed;top:0;left:-9999px;visibility:hidden;height:0;min-height:0;overflow:hidden;resize:none'; document.body.appendChild(edCopy); }
  edCopy.style.width = w + 'px'; edCopy.value = ta.value; return Math.max(220, edCopy.scrollHeight + 4);
}
function bindEx(e){
  const root = document.getElementById('ex-' + e.id.replaceAll('.', '-'));
  const R = n => root.querySelector(`[data-r="${n}"]`);
  const ta = R('code'); const st = exState(e.id);
  const fit = () => { const h = edHeight(ta); if (h && ta.style.height !== h + 'px') ta.style.height = h + 'px'; };
  fit(); ta.fit = fit;
  ta.addEventListener('input', () => { S.code[e.id] = ta.value; S.codeT[e.id] = Date.now(); save(); fit(); });
  if (e.fn) R('stdin').addEventListener('input', () => { S.code[e.id + '#calls'] = R('stdin').value; S.codeT[e.id + '#calls'] = Date.now(); save(); });
  setupEditor(ta, () => ta.value);
  if (e.fn) setupEditor(R('stdin'), () => ta.value + '\n' + R('stdin').value);
  function setupEditor(ta, srcText){
  /* PyCharm-like editing: auto-closing brackets and quotes, smart Enter/Backspace/Home, line shortcuts.
     Edits go through execCommand so Ctrl+Z undoes them. */
  const PAIRS = {'(': ')', '[': ']', '{': '}', '"': '"', "'": "'"};
  const CLOSERS = ')]}';
  const lineStart = p => p <= 0 ? 0 : ta.value.lastIndexOf('\n', p - 1) + 1;
  const lineEnd = p => { const i = ta.value.indexOf('\n', p); return i < 0 ? ta.value.length : i; };
  function put(a, b, t, s1, s2){
    const want = ta.value.slice(0, a) + t + ta.value.slice(b);
    ta.setSelectionRange(a, b);
    let ok = false; putBusy = true; try { ok = t ? document.execCommand('insertText', false, t) : (a === b || document.execCommand('delete')); } catch (x) {} putBusy = false;
    if (!ok || ta.value !== want) { ta.value = want; ta.dispatchEvent(new Event('input')); }
    const p = s1 != null ? s1 : a + t.length; ta.setSelectionRange(p, s2 != null ? s2 : p);
  }
  function block(){ const a = ta.selectionStart, b = ta.selectionEnd; const s = lineStart(a); const e = lineEnd(b > a && ta.value[b - 1] === '\n' ? b - 1 : b); return [s, e, a, b]; }
  const codeOnly = l => l.replace(/(['"])(?:\\.|(?!\1).)*\1/g, '""').replace(/#.*$/, '').replace(/\s+$/, '');
  function nextIndent(line){ let ind = line.match(/^ */)[0];
    if (/:$/.test(codeOnly(line))) ind += '    ';
    else if (/^\s*(return|break|continue|pass|raise)\b/.test(line)) ind = ind.slice(4);
    return ind; }
  /* autocomplete like PyCharm: names from this code (variables, parameters, functions), keywords, built-ins, methods after a dot */
  let putBusy = false, acBusy = false;
  const ac = {open: false, items: [], i: 0, word: ''};
  let acBox = document.getElementById('acBox');
  if (!acBox) { acBox = document.createElement('div'); acBox.id = 'acBox'; acBox.className = 'acbox'; acBox.setAttribute('role', 'listbox'); document.body.appendChild(acBox); }
  const AC_KW = ['and','as','break','continue','def','del','elif','else','except','False','finally','for','from','global','if','import','in','is','lambda','None','not','or','pass','raise','return','True','try','while','with'];
  const AC_KW_NOSP = ['True','False','None','break','continue','pass','else','try','finally'];
  const AC_BI = ['abs','all','any','bool','chr','dict','enumerate','float','input','int','isinstance','len','list','max','min','ord','print','range','reversed','round','set','sorted','str','sum','tuple','type','zip'];
  const AC_MT = ['append','capitalize','clear','copy','count','endswith','extend','find','format','get','index','insert','isalpha','isdigit','islower','isspace','isupper','items','join','keys','lower','lstrip','pop','remove','replace','reverse','rfind','rstrip','sort','split','startswith','strip','title','upper','values','add','update'];
  const AC_NOARG = ['capitalize','clear','copy','isalpha','isdigit','islower','isspace','isupper','items','keys','lower','reverse','sort','title','upper','values'];
  const AC_LBL = {fn: 'פונקציה שלך', var: 'משתנה', kw: 'מילה שמורה', bi: 'מובנית', m: 'מתודה'};
  function acCodeCtx(before){
    const t = before.replace(/(['"])(?:\\.|(?!\1).)*\1/g, '0');
    if (t.includes('#')) return false;
    const q = t.search(/['"]/); if (q < 0) return true;
    const rest = t.slice(q + 1);
    return /[fF]$/.test(t.slice(0, q)) && (rest.split('{').length - rest.split('}').length) > 0;
  }
  /* only names the code really defines: functions (def), parameters, assignments, for targets, imports, 'as' names */
  function acNames(){
    const lines = srcText().split('\n').map(codeOnly), clean = lines.join('\n');
    const fns = new Map(), vars = new Set();
    const addV = s => s.split(',').forEach(x => { x = x.replace(/[()\[\]*]/g, '').split('=')[0].split(':')[0].trim(); if (/^[A-Za-z_]\w*$/.test(x) && !AC_KW.includes(x)) vars.add(x); });
    for (const m of clean.matchAll(/\bdef\s+([A-Za-z_]\w*)\s*\(([^)]*)\)/g)) { fns.set(m[1], m[2].replace(/\s+/g, ' ').trim()); addV(m[2]); }
    for (const l of lines) {
      let m;
      if ((m = l.match(/^\s*([A-Za-z_][\w\s,()\[\]]*?)\s*(?:\+|-|\*\*?|\/\/?|%)?=(?!=)/))) addV(m[1]);
      for (const f of l.matchAll(/\bfor\s+([\w\s,()]+?)\s+in\b/g)) addV(f[1]);
      for (const f of l.matchAll(/\bas\s+([A-Za-z_]\w*)/g)) addV(f[1]);
      if ((m = l.match(/^\s*import\s+(.+)/))) addV(m[1].replace(/\bas\b.*/, ''));
      if ((m = l.match(/^\s*from\s+\S+\s+import\s+(.+)/))) addV(m[1]);
    }
    for (const n of fns.keys()) vars.delete(n);
    return {fns, vars};
  }
  function caretXY(pos){
    const cs = getComputedStyle(ta), m = document.createElement('div');
    ['boxSizing','width','paddingTop','paddingRight','paddingBottom','paddingLeft','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','tabSize'].forEach(p => m.style[p] = cs[p]);
    Object.assign(m.style, {position: 'absolute', visibility: 'hidden', whiteSpace: 'pre-wrap', overflowWrap: 'break-word', top: '0', left: '-9999px', direction: 'ltr', textAlign: 'left'});
    m.textContent = ta.value.slice(0, pos); const sp = document.createElement('span'); sp.textContent = '.'; m.appendChild(sp);
    document.body.appendChild(m); const r = ta.getBoundingClientRect();
    const x = r.left + sp.offsetLeft - ta.scrollLeft, y = r.top + sp.offsetTop - ta.scrollTop, lh = parseFloat(cs.lineHeight) || 22;
    m.remove(); return {x, y, lh};
  }
  function acClose(){ ac.open = false; acBox.classList.remove('on'); }
  function acDraw(){
    acBox.innerHTML = ac.items.map((it, i) => `<div class="aci${i === ac.i ? ' on' : ''}" role="option" data-i="${i}"><span class="n"><b>${esc(it.name.slice(0, ac.word.length))}</b>${esc(it.name.slice(ac.word.length))}${it.kind === 'fn' ? '(' + esc(it.sig) + ')' : it.kind === 'var' || it.kind === 'kw' ? '' : '()'}</span><small>${AC_LBL[it.kind]}</small></div>`).join('');
    acBox.onmousedown = ev => { const d = ev.target.closest('.aci'); if (!d) return; ev.preventDefault(); ac.i = +d.dataset.i; acAccept(); };
  }
  function acUpdate(force){
    const a = ta.selectionStart;
    if (a !== ta.selectionEnd) return acClose();
    const before = ta.value.slice(lineStart(a), a);
    if (!acCodeCtx(before) || /\bdef\s+\w*$/.test(before)) return acClose();
    const w = (before.match(/[A-Za-z_]\w*$/) || [''])[0], pre = before.slice(0, before.length - w.length);
    if (/\w$/.test(pre) || (!w && !force)) return acClose();
    const dot = /\.$/.test(pre) && !/\d\.$/.test(pre), lw = w.toLowerCase(), items = [];
    const add = (name, kind, noarg, sig) => { if (name !== w && name.toLowerCase().startsWith(lw) && !items.some(x => x.name === name)) items.push({name, kind, noarg, sig}); };
    if (dot) AC_MT.forEach(n => add(n, 'm', AC_NOARG.includes(n)));
    else { const {fns, vars} = acNames(); fns.forEach((ps, n) => add(n, 'fn', ps === '', ps)); vars.forEach(n => add(n, 'var')); AC_KW.forEach(n => add(n, 'kw')); AC_BI.forEach(n => add(n, 'bi', false)); }
    items.sort((x, y) => y.name.startsWith(w) - x.name.startsWith(w));
    if (!items.length) return acClose();
    /* (see below) */
    /* the word typed is itself a full name: show it first, so Enter on it just goes to a new line; arrows pick another */
    let self = null;
    if (w) { if (dot) { if (AC_MT.includes(w)) self = {name: w, kind: 'm', noarg: AC_NOARG.includes(w)}; }
      else { const {fns, vars} = acNames();
        if (fns.has(w)) self = {name: w, kind: 'fn', noarg: fns.get(w) === '', sig: fns.get(w)};
        else if (vars.has(w)) self = {name: w, kind: 'var'}; else if (AC_KW.includes(w)) self = {name: w, kind: 'kw'}; else if (AC_BI.includes(w)) self = {name: w, kind: 'bi', noarg: false}; } }
    if (self) { self.self = true; items.unshift(self); }
    ac.items = items.slice(0, 8); ac.i = 0; ac.word = w; ac.open = true; acDraw();
    const p = caretXY(a - w.length); acBox.classList.add('on');
    acBox.style.left = Math.max(4, Math.min(p.x - 8, innerWidth - acBox.offsetWidth - 4)) + 'px';
    acBox.style.top = (p.y + p.lh + acBox.offsetHeight > innerHeight - 4 ? p.y - acBox.offsetHeight - 2 : p.y + p.lh + 2) + 'px';
  }
  function acAccept(){
    const it = ac.items[ac.i], a = ta.selectionStart, s = a - ac.word.length; acClose(); if (!it) return;
    let t = it.name, caret = s + t.length;
    if (it.kind !== 'var' && it.kind !== 'kw' && ta.value[a] !== '(') { t += '()'; caret += it.noarg ? 2 : 1; }
    else if (it.kind === 'kw' && !AC_KW_NOSP.includes(it.name) && ta.value[a] !== ' ') { t += ' '; caret += 1; }
    acBusy = true; put(s, a, t, caret); acBusy = false;
  }
  ta.addEventListener('input', ev => { if (acBusy) return; if (ev.inputType === 'insertText' || (ac.open && ev.inputType === 'deleteContentBackward')) acUpdate(false); else acClose(); });
  ta.addEventListener('keydown', ev => {
    if (ev.isComposing) return;
    const k = ev.key, mod = ev.ctrlKey || ev.metaKey;
    if (mod && !ev.altKey && (ev.code === 'Space' || k === ' ')) { ev.preventDefault(); ev.stopImmediatePropagation(); acUpdate(true); return; }
    if (!ac.open) return;
    if (k === 'ArrowDown' || k === 'ArrowUp') { ev.preventDefault(); ev.stopImmediatePropagation(); ac.i = (ac.i + (k === 'ArrowDown' ? 1 : ac.items.length - 1)) % ac.items.length; acDraw(); return; }
    { const cur = ac.items[ac.i]; if (k === 'Enter' && cur && cur.self && (cur.kind === 'var' || cur.kind === 'kw')) { acClose(); return; } }
    if ((k === 'Enter' || k === 'Tab') && !mod && !ev.shiftKey && !ev.altKey) { ev.preventDefault(); ev.stopImmediatePropagation(); acAccept(); return; }
    if (k === 'Escape') { ev.preventDefault(); ev.stopImmediatePropagation(); acClose(); return; }
    if (mod || ['ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown', 'Enter', 'Tab'].includes(k)) acClose();
  });
  ta.addEventListener('blur', acClose); ta.addEventListener('mousedown', acClose); ta.addEventListener('scroll', acClose);
  window.addEventListener('scroll', () => { if (ac.open) acClose(); }, {passive: true});
  /* brackets and quotes: one function, used from keydown and, as a backup, from beforeinput (some keyboard layouts, AltGr and virtual keyboards report the key differently) */
  function typeChar(k){
    const v = ta.value, a = ta.selectionStart, b = ta.selectionEnd;
    if (PAIRS[k]) {
      const q = k === '"' || k === "'";
      if (a !== b) { put(a, b, k + v.slice(a, b) + PAIRS[k], a + 1, b + 1); return true; }
      if (q && v[a] === k) { ta.setSelectionRange(a + 1, a + 1); return true; }
      const nx = v[a] || '', pv = v[a - 1] || '', pv2 = v[a - 2] || '';
      const nextOk = nx === '' || /[\s)\]},:;'"]/.test(nx);
      const prevOk = !q || !/[\w"'\\]/.test(pv) || (/[fFrRbB]/.test(pv) && !/\w/.test(pv2));
      if (nextOk && prevOk) { put(a, b, k + PAIRS[k], a + 1); return true; }
      return false; }
    if (CLOSERS.includes(k) && a === b && v[a] === k) { ta.setSelectionRange(a + 1, a + 1); return true; }
    return false;
  }
  ta.addEventListener('beforeinput', ev => { if (putBusy || acBusy || ev.inputType !== 'insertText' || !ev.data || ev.data.length !== 1) return; if (typeChar(ev.data)) ev.preventDefault(); });
  ta.addEventListener('keydown', ev => {
    if (ev.isComposing) return;
    const v = ta.value, a = ta.selectionStart, b = ta.selectionEnd, k = ev.key, mod = ev.ctrlKey || ev.metaKey;
    if (k === 'Enter' && mod) { ev.preventDefault(); doRun(); return; }
    if (k === 'Tab') { ev.preventDefault(); shiftLines(ev.shiftKey); return; }
    if (mod && !ev.altKey && ev.code === 'Slash') { ev.preventDefault(); toggleComment(); return; }
    if (mod && !ev.shiftKey && !ev.altKey && ev.code === 'KeyD') { ev.preventDefault(); duplicate(); return; }
    if (mod && !ev.shiftKey && !ev.altKey && ev.code === 'KeyY') { ev.preventDefault(); deleteLines(); return; }
    if (ev.altKey && ev.shiftKey && (k === 'ArrowUp' || k === 'ArrowDown')) { ev.preventDefault(); moveLines(k === 'ArrowUp' ? -1 : 1); return; }
    if (k === 'Enter' && !ev.altKey) { ev.preventDefault();
      if (ev.shiftKey) { const e = lineEnd(b); put(e, e, '\n' + nextIndent(v.slice(lineStart(e), e))); return; }
      const before = v.slice(lineStart(a), a), ind = before.match(/^ */)[0];
      if (a === b && '([{'.includes(v[a - 1] || 'x') && v[a] === PAIRS[v[a - 1]]) { put(a, b, '\n' + ind + '    \n' + ind, a + 1 + ind.length + 4); return; }
      put(a, b, '\n' + nextIndent(before)); return; }
    if (k === 'Backspace' && !mod && !ev.altKey && a === b && a > 0) {
      if (PAIRS[v[a - 1]] && v[a] === PAIRS[v[a - 1]]) { ev.preventDefault(); put(a - 1, a + 1, '', a - 1); return; }
      const before = v.slice(lineStart(a), a);
      if (/^ +$/.test(before)) { const n = before.length % 4 || 4; ev.preventDefault(); put(a - n, a, '', a - n); }
      return; }
    if (k === 'Home' && !mod && !ev.shiftKey && !ev.altKey) { const s = lineStart(a), f = s + v.slice(s, lineEnd(s)).match(/^ */)[0].length; ev.preventDefault(); const p = a === f ? s : f; ta.setSelectionRange(p, p); return; }
    if (mod || ev.altKey || k.length !== 1) return;
    if (typeChar(k)) ev.preventDefault();
  });
  function toggleComment(){
    const [s, e, a, b] = block(); const L = ta.value.slice(s, e).split('\n');
    const used = L.filter(l => l.trim()); if (!used.length) return;
    const un = used.every(l => /^\s*#/.test(l));
    const m = Math.min(...used.map(l => l.match(/^ */)[0].length));
    const out = L.map(l => !l.trim() ? l : un ? l.replace(/^(\s*)# ?/, '$1') : l.slice(0, m) + '# ' + l.slice(m)).join('\n');
    if (a === b) put(s, e, out, Math.max(s, a + out.length - (e - s))); else put(s, e, out, s, s + out.length);
  }
  function duplicate(){
    const a = ta.selectionStart, b = ta.selectionEnd;
    if (a !== b) { const t = ta.value.slice(a, b); put(b, b, t, b, b + t.length); return; }
    const s = lineStart(a), e = lineEnd(a), line = ta.value.slice(s, e);
    put(e, e, '\n' + line, a + line.length + 1);
  }
  function deleteLines(){
    const [s, e] = block(); const v = ta.value;
    if (e < v.length) put(s, e + 1, '', s); else put(s > 0 ? s - 1 : s, e, '', s > 0 ? lineStart(s - 1) : 0);
  }
  function moveLines(dir){
    const [s, e, a, b] = block(); const v = ta.value, blk = v.slice(s, e);
    if (dir < 0) { if (s === 0) return; const ps = lineStart(s - 1), prev = v.slice(ps, s - 1), d = prev.length + 1; put(ps, e, blk + '\n' + prev, a - d, b - d); }
    else { if (e >= v.length) return; const ne = lineEnd(e + 1), nxt = v.slice(e + 1, ne), d = nxt.length + 1; put(s, ne, nxt + '\n' + blk, a + d, b + d); }
  }
  /* Tab indents, Shift+Tab un-indents: the current line, or every selected line */
  function shiftLines(back){
    const [s, e, a, b] = block(); const v = ta.value;
    if (!back && a === b) { put(a, b, ' '.repeat(4 - (a - s) % 4)); return; }
    let first = 0;
    const out = v.slice(s, e).split('\n').map((l, i) => { let d; if (back) { d = -Math.min(4, l.match(/^ */)[0].length); l = l.slice(-d); } else { d = 4; l = '    ' + l; } if (i === 0) first = d; return l; }).join('\n');
    if (a === b) put(s, e, out, Math.max(s, a + first)); else put(s, e, out, s, s + out.length);
  }
  }
  let solArmed = false;
  if (st.sol) showSol(true);
  function showSol(on){ R('sol').innerHTML = on ? `<div class="sol"><b>פתרון מלא</b><pre>${esc(e.solution)}</pre><button class="btn" data-a="copy">העתק לעורך</button></div>` : ''; }
  root.addEventListener('click', async ev => {
    const b = ev.target.closest('button[data-a]'); if (!b) return;
    const a = b.dataset.a;
    if (a === 'run') doRun();
    else if (a === 'test') doTest();
    else if (a === 'hint') {
      if (st.hints < e.hints.length) { st.hints++; save(); R('hc').textContent = st.hints;
        R('hints').insertAdjacentHTML('beforeend', `<div class="hint"><b>רמז ${st.hints}</b>${e.hints[st.hints - 1]}</div>`); }
      else { b.textContent = 'נפתחו כל הרמזים'; }
    }
    else if (a === 'sol') {
      if (st.sol) { st.sol = false; save(); showSol(false); b.textContent = 'פתרון מלא'; return; }
      const left = e.hints.length - st.hints;
      if (!solArmed && left > 0) { solArmed = true; b.textContent = `בטוח? יש עוד ${left} רמזים. לחץ שוב`; return; }
      st.sol = true; if (!st.pass || st.redo) st.saw = true; save(); showSol(true); b.textContent = 'הסתר פתרון';
    }
    else if (a === 'copy') { ta.value = e.solution; ta.dispatchEvent(new Event('input')); ta.focus(); }
  });
  async function doRun(){
    const out = R('out');
    out.innerHTML = '<div class="note">' + waitMsg('מריץ…') + '</div>';
    let r;
    if (e.fn) r = await py(ta.value.replace(/\s+$/, '') + '\n\n' + R('stdin').value, []);
    else { const inputs = R('stdin').value.replace(/\r/g, '').split('\n'); while (inputs.length && inputs[inputs.length - 1] === '') inputs.pop(); r = await py(ta.value, inputs); }
    const empty = !r.err && !r.timeout && !(r.all || '').trim() && !root.closest('.mocking');
    const why = !empty ? '' : e.fn ? '<div class="hint"><b>אין פלט</b>פונקציה רצה רק כשקוראים לה, ומשהו מופיע על המסך רק עם print. כתוב בתיבה "קריאות להרצה" שורה כמו <code>print(' + esc(e.tests[0].c) + ')</code>.</div>' : /^def\s/m.test(ta.value) && !/^[A-Za-z_]\w*\s*\(/m.test(ta.value.replace(/^(def|if|for|while|elif|else|return|print)\b.*$/gm, '')) ? '<div class="hint"><b>אין פלט</b>הקוד רק מגדיר פונקציות ולא קורא להן. הוסף בסוף שורה בלי הזחה, למשל <code>main()</code>.</div>' : '';
    out.innerHTML = `<div class="lab"><span>פלט</span></div><pre>${esc(r.all || '') || '<span style="opacity:.6">(אין פלט)</span>'}</pre>${errHTML(r)}${why}`;
  }
  async function doTest(){
    const out = R('out');
    if (!ta.value.trim()) { out.innerHTML = '<div class="err">העורך ריק. כתוב קוד ואז בדוק.</div>'; return; }
    out.innerHTML = '<div class="note">' + waitMsg('בודק…') + '</div>';
    const rs = [];
    for (const t of e.tests) { const r = t.c != null ? await pyCall(ta.value, (t.pre ? t.pre + '\n' : '') + (t.eq ? 'r__ = (' + t.c + ')\nprint(repr(r__))\nprint("@@EQ@@", r__ == (' + t.out + '))' : 'print(repr(' + t.c + '))')) : await py(ta.value, t.in); let eqOk = null; if (t.eq) { const k = (r.out || '').indexOf('@@EQ@@'); if (k >= 0) { eqOk = /True/.test(r.out.slice(k)); r.out = r.all = r.out.slice(0, k); } else eqOk = false; } const strict = t.eq ? !r.err && eqOk : !r.err && (e.exact ? sameExact(t.out, r.out) : same(t.out, r.out)); const soft = !strict && !r.err && !r.timeout && t.c == null && !e.exact && nearSame(t.out, r.out || ''); rs.push({t, r, ok: strict || soft, soft}); if (r.timeout) break; }
    const issues = ruleIssues(ta.value, e); const testsOk = rs.length === e.tests.length && rs.every(x => x.ok); const all = testsOk && !issues.length;
    if (all && (!st.pass || st.redo)) { st.saw = !!(st.saw || st.hints > 0 || st.sol); st.pass = true; st.redo = false; st.r = Math.max(Date.now(), (st.r || 0) + 1); st.at = Date.now(); save(); }
    const bd = R('badge'); bd.textContent = st.pass && !st.redo ? '✓ עבר' : 'לא עבר'; bd.classList.toggle('no', !st.pass || !!st.redo);
    refreshProgress();
    const n = rs.filter(x => x.ok).length;
    const lint = printInLoop(ta.value); const softN = rs.filter(x => x.soft).length;
    out.innerHTML = `<div class="res"><div class="res-h ${all ? 'p' : 'f'}">${all ? `כל ${e.tests.length} הבדיקות עברו${softN ? ' (עם הערה על הנוסח)' : ''}` : testsOk ? 'התוצאות נכונות, אבל הפתרון שובר כלל של השאלה' : rs.some(x => x.r.timeout) ? 'לולאה אינסופית: הבדיקה נעצרה' : `${n} מתוך ${e.tests.length} בדיקות עברו`}</div>
      ${issues.map(q => `<div class="case rulec"><div><b>כלל:</b> ${q.t}</div></div>`).join('')}
      ${rs.map((x, i) => `<div class="case"><div><span class="mk ${x.soft ? 'w' : x.ok ? 'p' : 'f'}">${x.soft ? '≈' : x.ok ? '✓' : '✗'} בדיקה ${i + 1}${x.soft ? ' (עבר, נוסח שונה)' : ''}</span><div class="k">${x.t.c != null ? 'קריאה' : 'קלט'}</div><pre>${esc(x.t.c != null ? (testPre(x.t) ? testPre(x.t) + '\n' : '') + x.t.c : x.t.in.join('\n'))}</pre></div>
        <div><div class="k">${x.t.c != null ? 'ערך מוחזר צפוי' : 'פלט צפוי'}</div><pre>${esc(x.t.out)}</pre></div>
        <div><div class="k">${x.t.c != null ? 'מה שהפונקציה שלך החזירה' : 'הפלט שלך'}</div><pre>${esc(x.r.out || '') || '(אין)'}</pre>${errHTML(x.r)}</div></div>`).join('')}</div>
      ${e.exact ? '<div class="note">בדיקה מדויקת: משווים שורה-שורה כולל רווחים בתחילת שורה. רווחים בסוף שורה לא נספרים.</div>' : ''}
      ${softN ? `<div class="hint"><b>הערה: הנוסח של ההדפסה לא זהה לצפוי</b>הערכים נכונים, אז הבדיקה נחשבה כעוברת. ההבדל הוא באות, ברווח או בסימן פיסוק (למשל פסיק או נקודתיים). ב-VPL במבחן ההשוואה קפדנית יותר ועלולה להיכשל על זה, אז כדאי להעתיק את הנוסח מהשאלה בדיוק. ${softDiffHTML(rs.find(x => x.soft))}</div>` : ''}
      ${lint ? `<div class="hint"><b>שים לב: print בתוך לולאה (שורה ${lint})</b>הכלל בקורס: בונים את התוצאה בתוך הלולאה, ומדפיסים פעם אחת אחריה.</div>` : ''}
      ${rs.some(x => x.t.c != null && (x.r.out || '').trim().endsWith('None') && x.t.out !== 'None') ? '<div class="hint"><b>הפונקציה החזירה None</b>כנראה print במקום return, או return שלא מגיעים אליו (למשל בתוך if שלא התקיים).</div>' : ''}`;
  }
}

/* course rule: no print inside a loop. returns the line number of the first offender, or 0 */
function printInLoop(code){
  const stack = []; const lines = code.split('\n');
  for (let k = 0; k < lines.length; k++) {
    const L = lines[k]; if (!L.trim() || L.trim().startsWith('#')) continue;
    const ind = L.match(/^ */)[0].length;
    while (stack.length && ind <= stack[stack.length - 1]) stack.pop();
    if (/^\s*print\s*\(/.test(L) && stack.length) return k + 1;
    if (/^\s*(for|while)\b.*:\s*(#.*)?$/.test(L)) stack.push(ind);
  }
  return 0;
}
/* output comparison, VPL-like: tokens, case-insensitive, numbers by value */
const TOK = /-?\d+(?:\.\d+)?|[A-Za-z_]+|[^\sA-Za-z\d]/g;
const isNum = t => /^-?\d+(?:\.\d+)?$/.test(t);
function sameExact(exp, got){
  const norm = s => { const L = s.replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')); while (L.length && L[L.length - 1] === '') L.pop(); while (L.length && L[0] === '') L.shift(); return L.join('\n'); };
  return norm(exp) === norm(got); }
function same(exp, got){ const a = exp.toLowerCase().match(TOK) || [], b = got.toLowerCase().match(TOK) || [];
  if (a.length !== b.length) return false;
  return a.every((x, i) => isNum(x) && isNum(b[i]) ? Math.abs(+x - +b[i]) <= 0.01 : x === b[i]); }

/* lenient check for print tests: same values (numbers, True/False/None) in the same order,
   and the remaining wording differs by only a few characters (a letter, comma, colon, space) */
const VALS = /-?\d+(?:\.\d+)?|\b(?:true|false|none)\b/g;
function lev(a, b){ if (Math.abs(a.length - b.length) > 6) return 99; let prev = Array.from({length: b.length + 1}, (_, j) => j);
  for (let i = 1; i <= a.length; i++) { const cur = [i]; for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[b.length]; }
function nearSame(exp, got){
  const E = exp.toLowerCase(), G = got.toLowerCase();
  const ve = E.match(VALS) || [], vg = G.match(VALS) || [];
  if (ve.length !== vg.length || !ve.every((x, i) => isNum(x) && isNum(vg[i]) ? Math.abs(+x - +vg[i]) <= 0.01 : x === vg[i])) return false;
  const strip = s => s.replace(VALS, ' ');
  const letters = s => strip(s).replace(/[^\p{L}]/gu, ''), marks = s => strip(s).replace(/[\p{L}\d\s]/gu, '');
  const le = letters(E), lg = letters(G);
  if (lev(le, lg) > (le.length >= 4 ? 1 : 0)) return false;   /* at most one letter off */
  return lev(marks(E), marks(G)) <= Math.max(3, ve.length);   /* commas, colons, = etc. */
}
function softDiffHTML(x){ if (!x) return '';
  const e = x.t.out.split('\n'), g = (x.r.out || '').replace(/\s+$/, '').split('\n');
  for (let i = 0; i < Math.max(e.length, g.length); i++) if ((e[i] || '').trim() !== (g[i] || '').trim())
    return `<br>שורה ${i + 1}: צפוי <code>${esc(e[i] || '')}</code>, אצלך <code>${esc(g[i] || '')}</code>`;
  return ''; }

const ERRH = [
 [/IndentationError|TabError/, 'בעיית הזחה: בלוק אחרי נקודתיים צריך להיות מוזח ב-4 רווחים, ושורות באותו בלוק באותה הזחה.'],
 [/SyntaxError/, 'שגיאת תחביר: חסרות נקודתיים אחרי if/else? סוגריים או גרשיים לא נסגרו? <code>=</code> במקום <code>==</code>?'],
 [/NameError/, 'שם שלא הוגדר: שגיאת כתיב בשם משתנה, או שימוש במשתנה לפני שנתת לו ערך. שים לב: True/False באות גדולה.'],
 [/can only concatenate str|unsupported operand type.*str|must be str, not|not supported between instances of 'str'/, 'ערבוב של טקסט ומספר: שכחת <code>int()</code> או <code>float()</code> על הקלט, או ניסית לחבר מספר למחרוזת עם <code>+</code> (השתמש בפסיק או f-string).'],
 [/invalid literal for int/, '<code>int()</code> קיבל טקסט שאינו מספר שלם (למשל "2.5" או "yes"). בדוק את סדר הקלטים, ואם יכול להיות שבר, השתמש ב-<code>float()</code>.'],
 [/could not convert string to float/, '<code>float()</code> קיבל טקסט שאינו מספר. בדוק את סדר הקלטים.'],
 [/ZeroDivisionError/, 'חלוקה באפס. בדוק את המקרה שבו המחלק יוצא 0.'],
 [/EOFError/, 'התוכנית ביקשה יותר קלטים ממה שניתנו. בבדיקה: קלטת יותר פעמים מהנדרש, או בסדר אחר.'],
 [/TypeError/, 'פעולה על טיפוס לא מתאים. בדוק את הטיפוסים של המשתנים בשורה הזו.'],
];
function errHTML(r){
  if (r.timeout) return `<div class="err"><b>לולאה אינסופית: הקוד רץ יותר מ-3 שניות ונעצר.</b> בדוק שבכל סיבוב משהו מקרב את התנאי של ה-while לשקר (קלט חדש בסוף הסיבוב, <code>n //= 10</code>, <code>i += 1</code>), ושהשורה הזו מוזחת <b>בתוך</b> הלולאה.</div>`;
  if (!r.err) return '';
  const h = ERRH.find(([re]) => re.test(r.err));
  return `<div class="err"><b>שגיאה${r.line ? ' בשורה ' + r.line : ''}:</b><pre>${esc(r.err.trim())}</pre>${h ? h[1] : ''}</div>`;
}

/* ---------------- quiz ---------------- */
function renderQuiz(u){
  const box = $('#qz'); const ans = new Array(u.quiz.length).fill(null);
  const best = S.quiz[u.id];
  box.innerHTML = (best ? `<div class="qscore">ציון אחרון: <b>${best.score}/${best.total}</b><button class="btn" id="qr">נסה שוב</button></div>` : '') +
    u.quiz.map((q, i) => `<div class="qz" data-i="${i}"><div class="qt">${i + 1}. ${q.q}</div>${q.code ? `<pre>${esc(q.code)}</pre>` : ''}
      <div class="opts">${q.options.map((o, j) => `<button class="opt" dir="auto" data-j="${j}">${esc(o)}</button>`).join('')}</div><div class="qx"></div></div>`).join('') +
    `<div id="qend"></div>`;
  box.onclick = ev => {
    if (ev.target.id === 'qr') { delete S.quiz[u.id]; save(); renderQuiz(u); refreshProgress(); return; }
    const b = ev.target.closest('.opt'); if (!b) return;
    const card = b.closest('.qz'); const i = +card.dataset.i; if (ans[i] !== null) return;
    const q = u.quiz[i]; const j = +b.dataset.j; ans[i] = j;
    card.querySelectorAll('.opt').forEach(o => { const k = +o.dataset.j; if (k === q.answer) o.classList.add('right'); else if (k === j) o.classList.add('wrong'); o.disabled = true; });
    card.querySelector('.qx').innerHTML = `<b>${j === q.answer ? 'נכון.' : 'לא בדיוק.'}</b> ${q.explain}`;
    if (ans.every(a => a !== null)) {
      const score = ans.filter((a, k) => a === u.quiz[k].answer).length;
      S.quiz[u.id] = {score, total: u.quiz.length}; save(); refreshProgress();
      $('#qend').innerHTML = `<div class="qscore">סיימת: <b>${score}/${u.quiz.length}</b>${score === u.quiz.length ? ' מצוין.' : ' שווה לעבור שוב על ההסברים של מה שפספסת.'}<button class="btn" id="qr">נסה שוב</button></div>`;
    }
  };
}

/* ---------------- formula sheet ---------------- */
function viewSheet(){
  const names = ['1 רקורסיה', '2 מחרוזות', '3 רשימות ומטריצות', '4 מילונים'];
  $('#view').innerHTML = `<h2 class="pg">דף נוסחאות למבחן</h2>
  <p class="lead">צד לכל שאלה במבחן. ${DATA.sheet.version}. <a href="formula-sheet.html" target="_blank" rel="noopener">פתיחה בחלון נפרד</a></p>
  <div class="btns" id="fsNav" style="margin-bottom:16px">${names.map((n, i) => `<button class="btn" data-p="p${i + 1}">${n}</button>`).join('')}</div>
  <div id="fsHost"></div>`;
  const root = $('#fsHost').attachShadow({mode: 'open'});   // own styles, so the sheet and the site don't mix
  root.innerHTML = `<style>${DATA.sheet.css}.pg{scroll-margin-top:64px}</style>${DATA.sheet.html}`;
  $('#fsNav').onclick = e => { const b = e.target.closest('[data-p]'); if (b) root.getElementById(b.dataset.p).scrollIntoView(); };
}

/* ---------------- search ---------------- */
const dlg = $('#dlg'), qi = $('#q');
function openSearch(){ dlg.classList.add('on'); qi.value = ''; listTerms(''); setTimeout(() => qi.focus(), 30); }
function closeSearch(){ dlg.classList.remove('on'); $('#fab').focus(); }
function listTerms(s){
  const k = s.trim().toLowerCase();
  const hits = DATA.glossary.filter(g => !k || (g[0] + ' ' + g[1] + ' ' + g[2]).toLowerCase().includes(k));
  $('#ql').innerHTML = hits.length ? hits.map((g, i) => `<button class="term" data-i="${DATA.glossary.indexOf(g)}"><b>${g[0]}</b><span class="al">${esc(g[1])}</span><div class="d">${g[2]}</div>
    <div class="go">${g[3] === 'exam' ? 'ניתוח מבחנים' : g[3][0] === '0' ? 'יסודות ' + g[3] : 'יחידה ' + g[3]} ←</div></button>`).join('') : '<p style="padding:12px">לא נמצא. נסה מילה אחרת, או סימן כמו % או //.</p>';
}
$('#fab').onclick = openSearch;
qi.addEventListener('input', () => listTerms(qi.value));
dlg.addEventListener('click', e => { if (e.target === dlg) closeSearch(); const t = e.target.closest('.term'); if (t) { const g = DATA.glossary[+t.dataset.i]; closeSearch(); go(g[3] === 'exam' ? 'analysis' : g[3][0] === '0' ? 'b' + g[3].replace('.', '-') : 'u' + g[3].replace('.', '-')); window.scrollTo(0, 0); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && dlg.classList.contains('on')) closeSearch(); });

/* ---------------- python runner (Pyodide in a worker) ---------------- */
const WORKER_SRC = `
importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
const HARNESS = ${JSON.stringify(DATA.harness)};
let pyo = null;
const ready = loadPyodide().then(p => { pyo = p; postMessage({ready: true}); }).catch(err => { postMessage({fail: String((err && err.message) || err)}); return new Promise(() => {}); });
onmessage = async e => {
  await ready;
  const {id, code, inputs} = e.data;
  try {
    pyo.globals.set('__code', code); pyo.globals.set('__inputs', pyo.toPy(inputs));
    const res = pyo.runPython(HARNESS);
    postMessage(Object.assign({id}, JSON.parse(res)));
  } catch (err) { postMessage({id, out: '', all: '', err: String(err)}); }
};`;
let W = null, wReady = false, seq = 0; const pending = new Map();
let mode = 'worker', wFailed = false, readyWait = [], mainPy = null, loadTimer = null, failWhy = '';
function chip(ok, txt){ const c = $('#pyChip'); c.classList.toggle('ok', ok); c.querySelector('span').textContent = txt; c.title = failWhy; }
function settle(){ readyWait.forEach(f => f()); readyWait = []; }
const T0 = Date.now();
function waitMsg(m){ if (skwState === 'ready' || wReady || skReady || (wFailed && skFailed)) return m; return m + ' (פייתון עוד נטען: ' + Math.round((Date.now() - T0) / 1000) + ' שניות מפתיחת הדף, ' + 'ברקע' + ')'; }
function startWorker(){
  wReady = false; chip(false, 'טוען פייתון…');
  clearTimeout(loadTimer);
  loadTimer = setTimeout(() => { if (!wReady) workerFailed('worker did not load in 30s'); }, 30000);
  try { W = new Worker(URL.createObjectURL(new Blob([WORKER_SRC], {type: 'text/javascript'}))); }
  catch (e) { workerFailed(String(e)); return; }
  W.onmessage = e => { const d = e.data;
    if (d.ready) { clearTimeout(loadTimer); wReady = true; chip(true, 'פייתון מוכן'); settle(); return; }
    if (d.fail) { workerFailed(d.fail); return; }
    const p = pending.get(d.id); if (p) { clearTimeout(p.t); pending.delete(d.id); p.res(d); } };
  W.onerror = ev => { if (ev && ev.preventDefault) ev.preventDefault(); if (!wReady) workerFailed((ev && ev.message) || 'worker error'); };
}
/* backup engine: Skulpt (Python in plain JavaScript), loaded alongside Pyodide; whichever is ready first runs the code */
let skReady = false, skFailed = false;
function loadScript(src){ return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('blocked: ' + src)); document.head.appendChild(s); }); }
function startSkulpt(){
  loadScript('vendor/skulpt/skulpt.min.js')
    .then(() => loadScript('vendor/skulpt/skulpt-stdlib.js'))
    .then(() => { skReady = true; chip(true, 'פייתון מוכן'); settle(); })
    .catch(e => { skFailed = true; failWhy += ' | ' + e.message; startWorker(); if (!wReady && wFailed) chip(false, 'פייתון לא נטען'); settle(); });
}
function workerFailed(why){
  if (wReady || wFailed) return;
  clearTimeout(loadTimer); try { if (W) W.terminate(); } catch (e) {}
  wFailed = true; failWhy = why + failWhy;
  if (!skReady) chip(false, skFailed ? 'פייתון לא נטען' : 'טוען פייתון…');
  settle();
}
async function runSk(code, inputs){
  let out = '', all = ''; const feed = inputs.slice();
  const L = code.split('\n'); const f0 = L.findIndex(l => l.trim() && !l.trim().startsWith('#'));
  if (f0 >= 0 && /^\s/.test(L[f0])) return {out, all, err: 'IndentationError: unexpected indent', line: f0 + 1};
  { let prev = null, open = 0;
    for (let k = 0; k < L.length; k++) { const t = L[k].replace(/#.*$/, '').replace(/\s+$/, ''); if (!t.trim()) continue;
      const ind = t.match(/^ */)[0].length;
      if (prev && !open && ind > prev.ind && !/:$/.test(prev.t) && !/[\\,(\[{]$/.test(prev.t)) return {out, all, err: 'IndentationError: unexpected indent', line: k + 1};
      for (const ch of t.replace(/(['"]).*?\1/g, '')) { if ('([{'.includes(ch)) open++; else if (')]}'.includes(ch)) open = Math.max(0, open - 1); }
      prev = {t, ind}; } }
  Sk.configure({
    output: t => { out += t; all += t; },
    read: f => { if (!Sk.builtinFiles || !Sk.builtinFiles.files[f]) throw 'File not found: ' + f; return Sk.builtinFiles.files[f]; },
    inputfun: p => { all += (p || ''); if (!feed.length) throw new Sk.builtin.EOFError('EOF when reading a line (no more input)'); const v = feed.shift(); all += v + '\n'; return v; },
    inputfunTakesPrompt: true, execLimit: 3000, yieldLimit: 100, killableWhile: true, killableFor: true, __future__: Sk.python3
  });
  try { await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('main', false, code, true)); return {out, all, err: '', line: 0}; }
  catch (e) {
    const s = String(e && e.toString ? e.toString() : e);
    if (/TimeLimitError|TimeoutError|time limit/i.test(s)) return {out, all, err: '', timeout: true};
    let line = 0; try { const tb = e.traceback; if (tb && tb.length) line = tb[tb.length - 1].lineno || 0; } catch (x) {}
    if (!line) { const m = s.match(/on line (\d+)/); if (m) line = +m[1]; }
    return {out, all, err: s.replace(/ on line \d+\s*$/, ''), line};
  }
}
/* function-call tests: run the user's file (its own output and errors are ignored), then call the function and print repr of the result */
async function pyCall(code, stmt){
  const lines = code.replace(/\t/g, '    ').split('\n');
  const src = 'try:\n' + lines.map(l => '    ' + l).join('\n') + '\n    pass\nexcept:\n    pass\nprint("@@CALL@@")\n' + stmt + '\n';
  const r = await py(src, []);
  const n = lines.length, i = (r.out || '').indexOf('@@CALL@@\n');
  const out = i >= 0 ? r.out.slice(i + 9) : '';
  return Object.assign({}, r, {out, all: out, line: r.line > 1 && r.line <= n + 1 ? r.line - 1 : 0});
}
function whenReady(){ return wReady || skReady || (wFailed && skFailed) ? Promise.resolve() : new Promise(r => readyWait.push(r)); }
async function py(code, inputs){
  if (skwState === 'loading' && !skReady) await skwWait();
  if (skwState === 'ready') { const bad = indentCheck(code); return bad || skwRun(code, inputs); }
  await whenReady();
  if (!wReady && skReady) return runSk(code, inputs);
  if (!wReady) return {out: '', all: '', err: 'Python (Pyodide) could not load: ' + failWhy + '. Reload the page; if it keeps failing, check that the vendor folder is next to index.html.'};
  return new Promise(res => { const id = ++seq;
    const t = setTimeout(() => { pending.delete(id); W.terminate(); startWorker(); res({out: '', all: '', err: '', timeout: true}); }, 5000);
    pending.set(id, {res, t}); W.postMessage({id, code, inputs}); });
}

/* main engine: Skulpt inside its own worker. Student code never runs on the page's thread, so an endless loop cannot freeze the page;
   Skulpt stops it after 5 s, and the worker is killed after 6 s as a backup. Pyodide (heavy) loads only if this engine fails. */
const SKW_SRC = base => `self.window = self;
importScripts(${JSON.stringify(base + 'skulpt.min.js')}, ${JSON.stringify(base + 'skulpt-stdlib.js')});
async function run(code, inputs){
  let out = '', all = ''; const feed = inputs.slice();
  Sk.configure({
    output: t => { out += t; all += t; },
    read: f => { if (!Sk.builtinFiles || !Sk.builtinFiles.files[f]) throw 'File not found: ' + f; return Sk.builtinFiles.files[f]; },
    inputfun: p => { all += (p || ''); if (!feed.length) throw new Sk.builtin.EOFError('EOF when reading a line (no more input)'); const v = feed.shift(); all += v + '\\n'; return v; },
    inputfunTakesPrompt: true, execLimit: 5000, yieldLimit: null, __future__: Sk.python3
  });
  try { await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('main', false, code, true)); return {out, all, err: '', line: 0}; }
  catch (e) {
    const s = String(e && e.toString ? e.toString() : e);
    if (/TimeLimitError|time limit/i.test(s)) return {out, all, err: '', timeout: true};
    let line = 0; try { const tb = e.traceback; if (tb && tb.length) line = tb[tb.length - 1].lineno || 0; } catch (x) {}
    if (!line) { const m = s.match(/on line (\\d+)/); if (m) line = +m[1]; }
    return {out, all, err: s.replace(/ on line \\d+\\s*$/, ''), line};
  }
}
postMessage({ready: true});
onmessage = async e => { const d = e.data; postMessage(Object.assign({id: d.id}, await run(d.code, d.inputs))); };`;
let SKW = null, skwState = 'off', skwWaiters = [], skwSeq = 0, skwFallen = false; const skwPend = new Map();
function skwSettle(){ skwWaiters.forEach(f => f()); skwWaiters = []; }
function startSkw(){
  skwState = 'loading'; chip(false, 'טוען פייתון…');
  const base = new URL('vendor/skulpt/', location.href).href;
  const t = setTimeout(() => { if (skwState === 'loading') skwFail('skulpt worker did not load in 8s'); }, 8000);
  try { SKW = new Worker(URL.createObjectURL(new Blob([SKW_SRC(base)], {type: 'text/javascript'}))); }
  catch (e) { clearTimeout(t); skwFail(String(e)); return; }
  SKW.onmessage = e => { const d = e.data;
    if (d.ready) { clearTimeout(t); skwState = 'ready'; chip(true, 'פייתון מוכן'); skwSettle(); return; }
    const p = skwPend.get(d.id); if (p) { clearTimeout(p.t); skwPend.delete(d.id); p.res(d); } };
  SKW.onerror = ev => { if (ev && ev.preventDefault) ev.preventDefault(); if (skwState === 'loading') { clearTimeout(t); skwFail((ev && ev.message) || 'skulpt worker error'); } };
}
function skwFail(why){
  try { if (SKW) SKW.terminate(); } catch (e) {}
  skwState = 'failed'; failWhy += why + ' | '; skwSettle();
  if (!skwFallen) { skwFallen = true; startWorker(); if (skReady) chip(true, 'פייתון מוכן (גיבוי)'); }
}
function skwWait(){ return skwState === 'loading' ? new Promise(r => skwWaiters.push(r)).then(() => skwState === 'ready') : Promise.resolve(skwState === 'ready'); }
function skwRun(code, inputs){
  return new Promise(res => { const id = ++skwSeq;
    const t = setTimeout(() => { skwPend.delete(id); try { SKW.terminate(); } catch (e) {} startSkw(); res({out: '', all: '', err: '', timeout: true}); }, 6500);
    skwPend.set(id, {res, t}); SKW.postMessage({id, code, inputs}); });
}
/* Skulpt reports a stray indent poorly, so catch the common cases first */
function indentCheck(code){
  const L = code.split('\n'); const f0 = L.findIndex(l => l.trim() && !l.trim().startsWith('#'));
  if (f0 >= 0 && /^\s/.test(L[f0])) return {out: '', all: '', err: 'IndentationError: unexpected indent', line: f0 + 1};
  let prev = null, open = 0;
  for (let k = 0; k < L.length; k++) { const t = L[k].replace(/#.*$/, '').replace(/\s+$/, ''); if (!t.trim()) continue;
    const ind = t.match(/^ */)[0].length;
    if (prev && !open && ind > prev.ind && !/:$/.test(prev.t) && !/[\\,(\[{]$/.test(prev.t)) return {out: '', all: '', err: 'IndentationError: unexpected indent', line: k + 1};
    for (const ch of t.replace(/(['"]).*?\1/g, '')) { if ('([{'.includes(ch)) open++; else if (')]}'.includes(ch)) open = Math.max(0, open - 1); }
    prev = {t, ind}; }
  return null;
}
/* a blocked worker can fail silently: catch the policy report and fall back at once */
document.addEventListener('securitypolicyviolation', e => { if (skwState === 'loading' && /blob|worker|jsdelivr/i.test((e.blockedURI || '') + ' ' + (e.violatedDirective || ''))) skwFail('CSP: ' + e.violatedDirective + ' ' + e.blockedURI); });
/* only the light engine loads at start. It runs on the page but pauses every 0.1 s, so the page keeps answering, and stops any loop after 5 s.
   No worker and no Pyodide unless Skulpt itself cannot load. */
startSkulpt();
route();
}
