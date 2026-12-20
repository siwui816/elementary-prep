// 用法：node tools/check.js data/g4-math.js [更多檔案…]
const fs = require('fs'), vm = require('vm');
let bad = 0;
for (const file of process.argv.slice(2)) {
  const ctx = {window: {}}; vm.createContext(ctx);
  for (const a of ['art/en-art.js','art/en-figs-g4.js','art/en-figs-g6.js']) { const pth = require('path').join(__dirname, '..', a); if (fs.existsSync(pth)) vm.runInContext(fs.readFileSync(pth, 'utf8'), ctx, {filename: pth}); }
  try { vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, {filename: file}); }
  catch (e) { console.log(`${file} 語法錯誤：${e.message}`); bad++; continue; }
  const units = ctx.window.UNITS;                   // data/units/ 的單元小考，一個檔有好幾份
  for (const set of units || [(ctx.window.SETS || [])[0]]) {   // data/sets/ 的第二份卷
  let base = null, pool = [];
  if (set) {                                          // 和同科所有其他試卷、單元小考比對有沒有重複
    const b = `g${set.grade}-${set.subject}`, path = require('path'), at = f => path.join(__dirname, '..', f);
    const c2 = {window: {}}; vm.createContext(c2);
    const run = f => { if (fs.existsSync(at(f)) && path.resolve(at(f)) !== path.resolve(file)) try { vm.runInContext(fs.readFileSync(at(f), 'utf8'), c2); } catch (e) { console.log(`（${f} 暫時讀不進來：${e.message}）`); } };
    ['art/en-art.js', 'art/en-figs-g4.js', 'art/en-figs-g6.js', `data/${b}.js`, ...[2, 3, 4, 5, 6, 7, 8, 9].map(n => `data/sets/${b}-${n}.js`), `data/units/${b}.js`].forEach(run);
    base = c2.window.BANK[b]; pool = base.questions.map((q, j) => [`第 1 份第 ${j + 1} 題`, q]);
    (c2.window.SETS || []).forEach(x => x.questions.forEach((q, j) => pool.push([`第 ${x.key} 份第 ${j + 1} 題`, q])));
    (c2.window.UNITS || []).forEach(u => u.questions.forEach((q, j) => pool.push([`單元 ${u.key} 第 ${j + 1} 題`, q])));
    (units || []).forEach(u => { if (units.indexOf(u) < units.indexOf(set)) u.questions.forEach((q, j) => pool.push([`${u.key} 第 ${j + 1} 題`, q])); });
  }
  const s = set ? {...base, ...set, id: set.subject, notes: []} : Object.values(ctx.window.BANK || {})[0];
  if (!s) { console.log(`${file} 找不到 window.BANK、window.SETS 或 window.UNITS`); bad++; continue; }
  const err = [], warn = [], L = 'ABCD';
  if (set) {
    ['grade', 'subject', 'key', 'title', 'scope', 'minutes', 'questions', ...(units ? ['no'] : [])].forEach(f => { if (set[f] == null) err.push(`缺少欄位 ${f}`); });
    const plain = x => String(x || '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/[\s，。、？！「」：；,.?!]/g, '');
    const grams = x => { const o = new Set(); for (let i = 0; i + 2 < x.length; i++) o.add(x.slice(i, i + 3)); return o; };
    const body = q => plain(q.stem) + (q.options || q.bank || []).map(plain).sort().join('');
    const topics = new Set(base.questions.map(q => q.topic)), per = {}, per0 = {};
    base.questions.forEach(q => per0[q.topic] = (per0[q.topic] || 0) + q.points);
    set.questions.forEach((q, i) => {
      per[q.topic] = (per[q.topic] || 0) + q.points;
      if (!topics.has(q.topic)) err.push(`第 ${i + 1} 題 topic「${q.topic}」第一份卷沒有`);
      const a = grams(body(q));
      pool.forEach(([nm, b]) => { const c = grams(body(b)); if (a.size < 6 || c.size < 6) { if (body(q) === body(b)) err.push(`第 ${i + 1} 題和${nm}相同`); return; } let n = 0; a.forEach(x => c.has(x) && n++); const sim = n / Math.min(a.size, c.size); if (sim > 0.6) warn.push(`第 ${i + 1} 題和${nm}有 ${Math.round(sim * 100)}% 相似，請確認不是重複`); });
    });
    const gap = units ? [] : [...topics].filter(t => Math.abs((per[t] || 0) - per0[t]) > 6); if (gap.length) warn.push('和第一份配分差超過 6 分的 topic：' + gap.map(t => `${t} ${per0[t]}→${per[t] || 0}`).join('、'));
  }
  ['grade','id','name','book','scope','lessons','minutes','notes','questions'].forEach(k => { if (s[k] == null) err.push(`缺少欄位 ${k}`); });
  const qs = s.questions || [];
  let total = 0; const cnt = {}, pos = {}, singles = [], tfs = [];
  qs.forEach((q, i) => {
    const t = q.type || 'single', n = i + 1;
    cnt[t] = (cnt[t] || 0) + 1;
    if (typeof q.points !== 'number') err.push(`第 ${n} 題沒有 points`); else total += q.points;
    if (!q.stem) err.push(`第 ${n} 題沒有 stem`);
    if (!q.topic) warn.push(`第 ${n} 題沒有 topic`);
    if (q.passage && !(s.passages || {})[q.passage]) err.push(`第 ${n} 題 passage ${q.passage} 不存在`);
    if (+s.grade === 4 && ['science', 'social'].includes(s.id) && ['fill', 'open'].includes(t)) err.push(`第 ${n} 題：四年級自然、社會不出自己寫答案的題目，要用 code（填代號）`);
    if (t !== 'open' && !q.explain) warn.push(`第 ${n} 題沒有 explain`);
    if (t === 'single') {
      if (!Array.isArray(q.options) || q.options.length !== 4) err.push(`第 ${n} 題要剛好 4 個選項`);
      else if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length)) err.push(`第 ${n} 題 answer 超出範圍`);
      else if (new Set(q.options).size !== q.options.length) err.push(`第 ${n} 題有重複選項`);
      pos[q.answer] = (pos[q.answer] || 0) + 1; singles.push([n, q.answer]);
    } else if (t === 'tf') {
      if (typeof q.answer !== 'boolean') err.push(`第 ${n} 題是非 answer 要是 true/false`);
      tfs.push(q.answer);
    } else if (t === 'fill' || t === 'calc') {
      if (!Array.isArray(q.answer) || !q.answer.length || q.answer.some(a => typeof a !== 'string' || !a)) err.push(`第 ${n} 題 answer 要是非空字串陣列`);
      if (q.blanks && q.blanks.length !== q.answer.length) err.push(`第 ${n} 題 blanks 數量不符`);
      if (q.mustHave && q.mustHave.length !== q.answer.length) err.push(`第 ${n} 題 mustHave 數量不符`);
    } else if (t === 'code') {
      const mk = q.marks ? [...q.marks] : [...'甲乙丙丁戊己庚辛'].slice(0, (q.bank || []).length);
      if (mk.length < 3) err.push(`第 ${n} 題填代號至少要有 3 個代號（bank 或 marks）`);
      if (q.bank && q.bank.length !== mk.length) err.push(`第 ${n} 題 bank 和 marks 數量不符`);
      if (q.bank && new Set(q.bank).size !== q.bank.length) err.push(`第 ${n} 題 bank 有重複選項`);
      if (!q.bank && !q.fig && !q.passage) err.push(`第 ${n} 題沒有 bank 也沒有 fig，學生看不到代號是什麼`);
      if (!q.bank && q.fig && !mk.every(c => q.fig.includes(c))) err.push(`第 ${n} 題的 fig 裡找不到全部代號 ${mk.join('')}`);
      if (!Array.isArray(q.answer) || !q.answer.length) err.push(`第 ${n} 題 answer 要是陣列`);
      else q.answer.forEach((a, j) => { if (typeof a !== 'string' || !a || ![...a].every(c => mk.includes(c))) err.push(`第 ${n} 題第 ${j + 1} 格 answer「${a}」不是有效代號`); else if (!q.multi && a.length > 1) err.push(`第 ${n} 題一格有好幾個代號，要加 multi: true`); else if (a !== mk.filter(c => a.includes(c)).join('')) err.push(`第 ${n} 題 answer「${a}」要照代號順序寫`); });
      if (q.answer && q.answer.length > 1 && !q.blanks) warn.push(`第 ${n} 題有好幾格但沒寫 blanks 標籤`);
      if (q.blanks && q.blanks.length !== q.answer.length) err.push(`第 ${n} 題 blanks 數量不符`);
    } else if (t === 'open') {
      if (!Array.isArray(q.rubric) || !q.rubric.length) err.push(`第 ${n} 題沒有 rubric`);
      if (!q.sample) err.push(`第 ${n} 題沒有 sample`);
      if ((q.step || 1) % 1 === 0 && /\d\.5 ?分/.test((q.rubric || []).join())) err.push(`第 ${n} 題評分標準有 0.5 分，step 要設 0.5`);
    } else err.push(`第 ${n} 題 type 不認得：${t}`);
  });
  if (Math.abs(total - 100) > 1e-9) err.push(`配分加總 ${total}，不是 100`);
  // 正解位置規律
  for (let k = 2; k < singles.length; k++) if (singles[k][1] === singles[k - 1][1] && singles[k][1] === singles[k - 2][1]) err.push(`選擇題第 ${singles[k - 2][0]}、${singles[k - 1][0]}、${singles[k][0]} 題連續 3 題都是 (${L[singles[k][1]]})`);
  const perm = a => a.length === 4 && new Set(a).size === 4;
  for (let off = 0; off < 4; off++) {
    let run = 0;
    for (let k = off; k + 4 <= singles.length; k += 4) { if (perm(singles.slice(k, k + 4).map(x => x[1]))) { run++; if (run >= 2) { err.push(`選擇題從第 ${singles[k - 4][0]} 題起連續兩組 4 題都是 ABCD 各一`); break; } } else run = 0; }
  }
  for (let k = 3; k < tfs.length; k++) if (tfs[k] === tfs[k - 1] && tfs[k] === tfs[k - 2] && tfs[k] === tfs[k - 3]) warn.push('是非題連續 4 題答案相同');
  if (tfs.length >= 4 && tfs.every((v, k) => k === 0 || v !== tfs[k - 1])) err.push('是非題 ○✕ 完全交替');
  /* 題目說有的東西真的要有 */
  const textOnly = x => String(x || '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '');
  let sec = null; const secs = [];
  s.questions.forEach((q, i) => {
    const n = i + 1, t = q.type || 'single', st = textOnly(q.stem);
    if (q.section) { sec = {t: q.section, sum: 0}; secs.push(sec); } if (sec) sec.sum += q.points;
    if (/[畫劃]線/.test(st) && t === 'single' && !q.options.every(o => /<u>[^<]+<\/u>/.test(o))) err.push(`第 ${n} 題說畫線，但有選項沒畫線`);
    if (/改錯字/.test(sec?.t || '') && !/<u>/.test(q.stem)) err.push(`第 ${n} 題改錯字沒有畫線`);
    if (/(^|[^加])上圖(?!片)/.test(st)) err.push(`第 ${n} 題寫「上圖」，但圖在題目下面`);
    if (/(下圖|看圖|長條圖回答|折線圖回答|picture)/.test(st) && !q.fig) err.push(`第 ${n} 題提到圖，但沒有 fig`);
    if (units && (t === 'open' || /第 ?\d+ ?題/.test(st))) err.push(`第 ${n} 題：單元小考不出問答題，題幹也不可以寫題號`);
    if (units && q.unit && q.answer.length > 1) err.push(`第 ${n} 題多格題不要放 unit`);
    if (/承上題/.test(st)) err.push(`第 ${n} 題「承上題」在錯題本會看不懂`);
    if (s.id === 'english' && t === 'fill' && /[A-Za-z] _|[a-z] <span class='blank'/.test(q.stem) && /拼字/.test(sec?.t || '') && !q.say) err.push(`第 ${n} 題拼字題沒有 say（發音）`);
  });
  const dup = JSON.stringify(s).match(/[.?!]。/g); if (dup) err.push(`有 ${dup.length} 處標點重疊「${dup[0]}」`);
  secs.forEach(x => { const m = x.t.match(/共 ?(\d+) ?分/); if (m && +m[1] !== x.sum) err.push(`「${x.t}」實際是 ${x.sum} 分`); });
  (s.notes || []).forEach((n, i) => { if (!n.fig) warn.push(`重點卡 ${i + 1}（${n.topic}）沒有 fig`); });
  const all = JSON.stringify(s).replace(/<svg[^>]*role=\\?'img\\?'.*?<\/svg>/g, ''); // art/ 插圖庫的物件固定色不算
  const hex = all.match(/(fill|stroke|color)\s*[:=]\s*['\\"]*#[0-9a-fA-F]{3,6}/g); if (hex) warn.push(`寫死色碼 ${hex.length} 處，例如 ${hex[0]}`);
  if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(all.replace(/[○✕✓]/g, ''))) warn.push('有 emoji');
  console.log(`== ${file}${units ? ' ' + set.key + ' ' + set.no + ' ' + set.title : ''}：${s.name} ${qs.length} 題，總分 ${total}，${s.minutes} 分鐘；題型 ${JSON.stringify(cnt)}；選擇正解 ${Object.keys(pos).sort().map(k => `${L[k]}=${pos[k]}`).join(' ')}；是非 ○${tfs.filter(Boolean).length}✕${tfs.filter(x => !x).length}；重點卡 ${(s.notes || []).length}`);
  warn.forEach(w => console.log('  警告：' + w));
  err.forEach(e => console.log('  錯誤：' + e));
  if (err.length) bad++;
  }
}
process.exit(bad ? 1 : 0);
