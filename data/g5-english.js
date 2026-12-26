(function () {
  /* 五年級英語（康軒 Wonder World 5）期末考模擬卷（第一份）
     插圖用 window.ART 在這裡組：
     WEEK  Amy 每天的第一節課：星期一 PE、星期二 music、星期三 science、星期四 art（今天）、星期五 English
     CAL   2026 年 12 月月曆，圈起來的 17 日在「四」那一欄（星期四）
     LILY  Lily（女生）最喜歡 science
     KIDS  Amy art、Ben music、Mia PE、Tom math
     CNY   甲 firecrackers、乙 lucky money、丙 tangerines、丁 spring couplet、戊 rice cake
     VENN  Jenny（a girl、fifth grade）和 Ken（a boy、third grade），中間是「?」 */
  const A = window.ART, {svg, g, text, tag, bubble, kid, O} = A;
  const card = (x, y, w, h, st = 'var(--il-tagline)') => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='12' fill='var(--il-card)' stroke='${st}' stroke-width='1.5'/>`;
  const mark = (x, y, t) => `<circle cx='${x}' cy='${y}' r='13' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.6'/>` + text(x, y + 5, t, {fs: 15, fw: 700});
  const arrow = (x1, y, x2, c = 'var(--mute)') => `<line x1='${x1}' y1='${y}' x2='${x2 - 6}' y2='${y}' stroke='${c}' stroke-width='2.5'/><polygon points='${x2 - 8},${y - 6} ${x2},${y} ${x2 - 8},${y + 6}' fill='${c}'/>`;
  const red = t => `<tspan fill='var(--red)'>${t}</tspan>`;

  /* ---------- 科目小圖示，(cx, cy) 是中心，大約 44×40 ---------- */
  const ICON = {
    art: (cx, cy) => `<g><path d='M${cx - 20} ${cy} C${cx - 20} ${cy - 16} ${cx - 6} ${cy - 18} ${cx + 4} ${cy - 17} C${cx + 18} ${cy - 16} ${cx + 22} ${cy - 6} ${cx + 20} ${cy + 4} C${cx + 18} ${cy + 12} ${cx + 8} ${cy + 9} ${cx + 4} ${cy + 13} C${cx} ${cy + 19} ${cx - 20} ${cy + 16} ${cx - 20} ${cy}Z' fill='#f2d2a2' stroke='${O}' stroke-width='1.8'/>`
      + `<circle cx='${cx + 8}' cy='${cy + 3}' r='4' fill='#fffdf6' stroke='${O}' stroke-width='1.4'/>`
      + `<circle cx='${cx - 11}' cy='${cy - 5}' r='4' fill='#e84a5f'/><circle cx='${cx - 1}' cy='${cy - 10}' r='4' fill='#ffc62b'/><circle cx='${cx + 10}' cy='${cy - 8}' r='4' fill='#3f7de0'/><circle cx='${cx - 10}' cy='${cy + 7}' r='4' fill='#3fbf73'/></g>`,
    music: (cx, cy) => `<g fill='#7a5cd6' stroke='${O}' stroke-width='1.4'><ellipse cx='${cx - 10}' cy='${cy + 11}' rx='7' ry='5' transform='rotate(-20 ${cx - 10} ${cy + 11})'/><ellipse cx='${cx + 11}' cy='${cy + 7}' rx='7' ry='5' transform='rotate(-20 ${cx + 11} ${cy + 7})'/>`
      + `<rect x='${cx - 5}' y='${cy - 14}' width='3' height='25'/><rect x='${cx + 16}' y='${cy - 18}' width='3' height='25'/><polygon points='${cx - 5},${cy - 14} ${cx + 19},${cy - 18} ${cx + 19},${cy - 11} ${cx - 5},${cy - 7}'/></g>`,
    PE: (cx, cy) => A.ball(cx, cy, 15) + `<path d='M${cx - 27} ${cy - 6} h7 M${cx - 28} ${cy + 2} h7 M${cx - 26} ${cy + 10} h6' stroke='var(--mute)' stroke-width='2.2'/>`,
    science: (cx, cy) => `<g><path d='M${cx - 6} ${cy - 18} h12 v10 l12 22 q2 6 -4 6 h-28 q-6 0 -4 -6 l12 -22z' fill='#eef6ff' stroke='${O}' stroke-width='1.8'/>`
      + `<path d='M${cx - 11.5} ${cy + 2} h23 l5.5 10 q1.4 4.6 -3 4.6 h-28 q-4.4 0 -3 -4.6z' fill='#6cc58a'/>`
      + `<path d='M${cx - 6} ${cy - 18} h12 v10 l12 22 q2 6 -4 6 h-28 q-6 0 -4 -6 l12 -22z' fill='none' stroke='${O}' stroke-width='1.8'/>`
      + `<rect x='${cx - 8}' y='${cy - 21}' width='16' height='4' rx='2' fill='#c7ccd6' stroke='${O}' stroke-width='1.4'/>`
      + `<circle cx='${cx - 3}' cy='${cy + 9}' r='2.5' fill='#fff'/><circle cx='${cx + 4}' cy='${cy + 5}' r='1.8' fill='#fff'/><circle cx='${cx + 8}' cy='${cy - 24}' r='2.5' fill='#6cc58a' stroke='${O}' stroke-width='1'/></g>`,
    math: (cx, cy) => `<g><rect x='${cx - 18}' y='${cy - 17}' width='36' height='34' rx='6' fill='#4f8fe8' stroke='${O}' stroke-width='1.8'/>`
      + `<line x1='${cx}' y1='${cy - 14}' x2='${cx}' y2='${cy + 14}' stroke='#fff' stroke-width='1' opacity='.6'/><line x1='${cx - 15}' y1='${cy}' x2='${cx + 15}' y2='${cy}' stroke='#fff' stroke-width='1' opacity='.6'/>`
      + `<g stroke='#fff' stroke-width='2.2'><path d='M${cx - 9} ${cy - 13} v8 M${cx - 13} ${cy - 9} h8'/><path d='M${cx + 5} ${cy - 9} h8'/><path d='M${cx - 12} ${cy + 5} l6 6 M${cx - 6} ${cy + 5} l-6 6'/><path d='M${cx + 5} ${cy + 8} h8'/></g>`
      + `<circle cx='${cx + 9}' cy='${cy + 4.5}' r='1.3' fill='#fff'/><circle cx='${cx + 9}' cy='${cy + 11.5}' r='1.3' fill='#fff'/></g>`,
    English: (cx, cy) => `<g><rect x='${cx - 15}' y='${cy - 16}' width='34' height='34' rx='3' fill='#fff8ec' stroke='${O}' stroke-width='1.4'/><rect x='${cx - 18}' y='${cy - 18}' width='34' height='34' rx='3' fill='#e2574c' stroke='${O}' stroke-width='1.8'/>`
      + `<rect x='${cx - 16}' y='${cy - 8}' width='30' height='15' rx='2' fill='#fff'/><text x='${cx - 1}' y='${cy + 4.5}' text-anchor='middle' font-size='13' font-weight='700' fill='${O}'>ABC</text></g>`,
    Chinese: (cx, cy) => `<g><rect x='${cx - 15}' y='${cy - 16}' width='34' height='34' rx='3' fill='#fff8ec' stroke='${O}' stroke-width='1.4'/><rect x='${cx - 18}' y='${cy - 18}' width='34' height='34' rx='3' fill='#2e9b5a' stroke='${O}' stroke-width='1.8'/>`
      + `<rect x='${cx - 10}' y='${cy - 10}' width='20' height='19' rx='2' fill='#fff'/><text x='${cx}' y='${cy + 4.5}' text-anchor='middle' font-size='14' font-weight='700' fill='${O}'>國</text></g>`,
    social: (cx, cy) => `<g><path d='M${cx - 17} ${cy + 2} A17 17 0 0 0 ${cx + 17} ${cy + 2}' fill='none' stroke='#8a94a6' stroke-width='3'/><rect x='${cx - 2}' y='${cy + 17}' width='4' height='3' fill='#8a94a6'/><rect x='${cx - 10}' y='${cy + 19}' width='20' height='4' rx='2' fill='#8a94a6' stroke='${O}' stroke-width='1.2'/>`
      + `<circle cx='${cx}' cy='${cy}' r='14' fill='#6cb6f0' stroke='${O}' stroke-width='1.8'/>`
      + `<path d='M${cx - 9} ${cy - 8} q5 -3 8 1 q-1 5 -5 6 q-4 2 -5 -2z M${cx + 3} ${cy + 1} q6 -2 8 3 q-2 6 -7 6 q-3 -4 -1 -9z' fill='#6cc58a' stroke='${O}' stroke-width='1'/></g>`
  };

  /* ---------- 過年的東西，(cx, cy) 是中心，大約 60×80 ---------- */
  const NEWYEAR = {
    firecrackers: (cx, cy) => {
      let t = `<line x1='${cx}' y1='${cy - 40}' x2='${cx}' y2='${cy + 30}' stroke='${O}' stroke-width='2'/><circle cx='${cx}' cy='${cy - 40}' r='4' fill='#ffc83d' stroke='${O}' stroke-width='1.4'/>`;
      for (let k = 0; k < 6; k++) {
        const y = cy - 32 + k * 11;
        t += `<rect x='${cx - 17}' y='${y}' width='15' height='8' rx='2' fill='#e2343b' stroke='${O}' stroke-width='1.2'/><rect x='${cx - 17}' y='${y}' width='3' height='8' fill='#ffc83d'/>`
          + `<rect x='${cx + 2}' y='${y}' width='15' height='8' rx='2' fill='#e2343b' stroke='${O}' stroke-width='1.2'/><rect x='${cx + 14}' y='${y}' width='3' height='8' fill='#ffc83d'/>`;
      }
      return t + `<path d='M${cx} ${cy + 30} l-7 9 M${cx} ${cy + 30} l7 9 M${cx} ${cy + 30} v11' stroke='#f2a900' stroke-width='2.4'/>`;
    },
    luckyMoney: (cx, cy) => `<g><rect x='${cx - 19}' y='${cy - 29}' width='38' height='56' rx='3' fill='#e2343b' stroke='${O}' stroke-width='1.8'/>`
      + `<path d='M${cx - 19} ${cy - 22} L${cx} ${cy - 8} L${cx + 19} ${cy - 22}' fill='none' stroke='#b8001f' stroke-width='1.6'/>`
      + `<circle cx='${cx}' cy='${cy + 6}' r='11' fill='#ffc83d' stroke='${O}' stroke-width='1.4'/><text x='${cx}' y='${cy + 11}' text-anchor='middle' font-size='13' font-weight='700' fill='#b8001f'>福</text></g>`,
    tangerines: (cx, cy) => {
      const one = (x, y) => `<circle cx='${x}' cy='${y}' r='13' fill='#ff9a2e' stroke='${O}' stroke-width='1.6'/><circle cx='${x - 4}' cy='${y - 4}' r='3' fill='#fff' opacity='.45'/>`;
      return `<ellipse cx='${cx}' cy='${cy + 24}' rx='28' ry='6' fill='#fffdf6' stroke='${O}' stroke-width='1.4'/>` + one(cx - 12, cy + 12) + one(cx + 12, cy + 12) + one(cx, cy - 7)
        + `<path d='M${cx} ${cy - 20} q9 -9 15 -3 q-7 7 -15 3z' fill='#4caf50' stroke='${O}' stroke-width='1.2'/>`;
    },
    couplet: (cx, cy) => {
      let t = `<rect x='${cx - 11}' y='${cy - 28}' width='22' height='64' fill='#a86d3c' stroke='${O}' stroke-width='1.6'/>`
        + `<rect x='${cx - 25}' y='${cy - 36}' width='12' height='72' fill='#e2343b' stroke='${O}' stroke-width='1.4'/><rect x='${cx + 13}' y='${cy - 36}' width='12' height='72' fill='#e2343b' stroke='${O}' stroke-width='1.4'/>`
        + `<rect x='${cx - 13}' y='${cy - 42}' width='26' height='10' fill='#e2343b' stroke='${O}' stroke-width='1.4'/>`;
      for (let k = 0; k < 5; k++) t += `<rect x='${cx - 22}' y='${cy - 31 + k * 13}' width='6' height='6' rx='1' fill='#ffc83d'/><rect x='${cx + 16}' y='${cy - 31 + k * 13}' width='6' height='6' rx='1' fill='#ffc83d'/>`;
      return t + `<rect x='${cx - 8}' y='${cy - 18}' width='16' height='16' fill='#e2343b' stroke='${O}' stroke-width='1.2' transform='rotate(45 ${cx} ${cy - 10})'/>`
        + `<text x='${cx}' y='${cy - 5.5}' text-anchor='middle' font-size='13' font-weight='700' fill='#ffc83d'>春</text>`;
    },
    riceCake: (cx, cy) => `<g><ellipse cx='${cx}' cy='${cy + 22}' rx='28' ry='7' fill='#fffdf6' stroke='${O}' stroke-width='1.4'/>`
      + `<path d='M${cx - 22} ${cy - 2} v16 a22 8 0 0 0 44 0 v-16z' fill='#a8642a' stroke='${O}' stroke-width='1.6'/>`
      + `<ellipse cx='${cx}' cy='${cy - 2}' rx='22' ry='8' fill='#c9803a' stroke='${O}' stroke-width='1.6'/>`
      + `<ellipse cx='${cx}' cy='${cy - 3}' rx='5' ry='3.5' fill='#c0392b' stroke='${O}' stroke-width='1'/></g>`,
    lion: (cx, cy) => {
      let t = '';
      for (let k = 0; k < 12; k++) { const a = k * 30 * Math.PI / 180; t += `<circle cx='${(cx + 25 * Math.cos(a)).toFixed(1)}' cy='${(cy + 25 * Math.sin(a)).toFixed(1)}' r='8' fill='#e2343b' stroke='${O}' stroke-width='1.2'/>`; }
      return t + `<circle cx='${cx}' cy='${cy}' r='24' fill='#ffb020' stroke='${O}' stroke-width='1.8'/>`
        + `<circle cx='${cx - 9}' cy='${cy - 6}' r='7' fill='#fff' stroke='${O}' stroke-width='1.4'/><circle cx='${cx + 9}' cy='${cy - 6}' r='7' fill='#fff' stroke='${O}' stroke-width='1.4'/><circle cx='${cx - 8}' cy='${cy - 5}' r='3' fill='${O}'/><circle cx='${cx + 8}' cy='${cy - 5}' r='3' fill='${O}'/>`
        + `<path d='M${cx - 12} ${cy + 8} q12 12 24 0z' fill='#d94a5c' stroke='${O}' stroke-width='1.4'/><path d='M${cx - 4} ${cy - 22} l4 -8 l4 8z' fill='#ffc83d' stroke='${O}' stroke-width='1.2'/>`;
    }
  };

  /* ---------- 題目圖 ---------- */
  const DAYS5 = [['星期一', 'PE', '體育'], ['星期二', 'music', '音樂'], ['星期三', 'science', '自然'], ['星期四', 'art', '美勞'], ['星期五', 'English', '英語']];
  let week = text(8, 24, 'Amy 每天的第一節課', {a: 'start', fs: 15, fw: 700});
  DAYS5.forEach(([d, k, zh], i) => {
    const x = 6 + i * 66, cx = x + 31, today = i === 3;
    week += card(x, 54, 62, 116, today ? 'var(--yellow)' : 'var(--il-tagline)') + (today ? `<rect x='${x + 1.5}' y='55.5' width='59' height='29' rx='10' fill='var(--yellowsoft)'/>` : '')
      + text(cx, 75, d, {fs: 14, fw: 700}) + `<line x1='${x + 6}' y1='85' x2='${x + 56}' y2='85' stroke='var(--il-tagline)' stroke-width='1.5'/>`
      + ICON[k](cx, 118) + text(cx, 160, zh, {fs: 14});
  });
  week += tag(235, 38, '今天', {bg: 'var(--yellowsoft)', st: 'var(--yellow)'});
  const WEEK = svg(340, 178, week, 'Amy weekly first class');

  let cal = card(4, 4, 292, 138) + text(150, 28, '2026 年 12 月', {fs: 15, fw: 700});
  '日一二三四五六'.split('').forEach((d, i) => { cal += text(30 + 40 * i, 54, d, {fs: 14, fw: 700, c: i === 0 || i === 6 ? 'var(--red)' : 'var(--ink)'}); });
  cal += `<line x1='12' y1='62' x2='288' y2='62' stroke='var(--il-tagline)' stroke-width='1.5'/>`;
  [6, 13, 20].forEach((start, r) => { for (let i = 0; i < 7; i++) cal += text(30 + 40 * i, 84 + r * 24, start + i, {fs: 14, c: i === 0 || i === 6 ? 'var(--red)' : 'var(--ink)'}); });
  cal += `<circle cx='190' cy='103' r='13' fill='none' stroke='var(--red)' stroke-width='2.5'/>`;
  const CAL = svg(300, 146, cal, 'calendar');

  const LILY = svg(260, 124, kid(56, 62, 'a', 26) + tag(56, 108, 'Lily')
    + bubble(110, 14, 136, 84, '', {tail: 'left'})
    + ICON.science(160, 52) + text(160, 88, '自然', {fs: 14, fw: 700})
    + `<path d='M218 46 c-6 -8 -16 -2 -10 6 l10 10 l10 -10 c6 -8 -4 -14 -10 -6z' fill='#e84a5f' stroke='${O}' stroke-width='1.4'/>`, 'Lily likes science');

  const KIDS4 = [['Amy', 'a', 'art', '美勞'], ['Ben', 'b', 'music', '音樂'], ['Mia', 'a', 'PE', '體育'], ['Tom', 'b', 'math', '數學']];
  let kids = '';
  KIDS4.forEach(([nm, k, s, zh], i) => {
    const x = 4 + i * 84, cx = x + 40;
    kids += card(x, 4, 80, 152) + kid(cx, 36, k, 19) + tag(cx, 74, nm, {fs: 13})
      + `<path d='M${cx} ${88} c-3 -4 -8 -1 -5 3 l5 5 l5 -5 c3 -4 -2 -7 -5 -3z' fill='#e84a5f' stroke='${O}' stroke-width='1'/>`
      + ICON[s](cx, 116) + text(cx, 148, zh, {fs: 13, c: 'var(--mute)'});
  });
  const KIDS = svg(340, 160, kids, 'four kids and favorite subjects');

  const CNYITEMS = [NEWYEAR.firecrackers, NEWYEAR.luckyMoney, NEWYEAR.tangerines, NEWYEAR.couplet, NEWYEAR.riceCake];
  let cny = '';
  CNYITEMS.forEach((f, i) => { const x = 4 + i * 67, cx = x + 31.5; cny += card(x, 4, 63, 148) + f(cx, 62) + mark(cx, 128, '甲乙丙丁戊'[i]); });
  const CNY = svg(340, 156, cny, 'Chinese New Year things');

  const venn = (L, R, Lt, Rt, mid) => svg(320, 160,
    `<circle cx='112' cy='82' r='68' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2' opacity='.9'/>`
    + `<circle cx='208' cy='82' r='68' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2' opacity='.75'/>`
    + `<circle cx='112' cy='82' r='68' fill='none' stroke='var(--blue)' stroke-width='2'/>`
    + text(90, 44, L, {fs: 15, fw: 700, c: 'var(--blue)'}) + text(230, 44, R, {fs: 15, fw: 700})
    + Lt.map((t, k) => text(88, 78 + k * 24, t, {fs: 13})).join('') + Rt.map((t, k) => text(232, 78 + k * 24, t, {fs: 13})).join('')
    + (Array.isArray(mid) ? mid.map((t, k) => text(160, 80 + k * 18, t, {fs: 13, fw: 700, c: 'var(--red)'})).join('') : text(160, 92, mid, {fs: 22, fw: 700, c: 'var(--red)'})), 'Venn diagram');
  const VENN = venn('Jenny', 'Ken', ['a girl', 'fifth grade'], ['a boy', 'third grade'], '?');

  /* ---------- 重點卡圖 ---------- */
  const DAY7 = [['S', 'unday', '星期日'], ['M', 'onday', '星期一'], ['T', 'uesday', '星期二'], ['W', 'ednesday', '星期三'], ['T', 'hursday', '星期四'], ['F', 'riday', '星期五'], ['S', 'aturday', '星期六']];
  let n0 = '';
  DAY7.forEach(([c, rest, zh], i) => {
    const row = i < 4 ? 0 : 1, x = row ? 47.5 + (i - 4) * 83 : 6 + i * 83, y = row ? 84 : 6, cx = x + 40;
    n0 += card(x, y, 80, 70) + text(cx, y + 32, red(c) + rest, {fs: rest.length > 7 ? 13 : 14, fw: 700}) + text(cx, y + 56, zh, {fs: 13, c: 'var(--mute)'});
  });
  n0 += text(170, 174, '第一個字母一定要大寫！', {fs: 14, fw: 700, c: 'var(--red)'});
  const N0 = svg(340, 182, n0, 'seven days of the week');

  const N1 = svg(340, 214,
    kid(26, 32, 'b', 20) + bubble(56, 13, 196, 38, 'What day is today?', {tail: 'left'})
    + kid(312, 82, 'a', 20) + bubble(150, 63, 140, 38, "It's Monday.", {tail: 'right', fill: 'var(--greensoft)', st: 'var(--green)'})
    + `<line x1='10' y1='114' x2='330' y2='114' stroke='var(--il-tagline)' stroke-width='2' stroke-dasharray='6 5'/>`
    + kid(26, 146, 'b', 20) + bubble(56, 127, 180, 38, 'Is today Monday?', {tail: 'left'})
    + bubble(16, 174, 120, 34, 'Yes, it is.', {fill: 'var(--greensoft)', st: 'var(--green)', fs: 14})
    + bubble(146, 174, 188, 34, "No, it isn't. It's Tuesday.", {fill: 'var(--redsoft)', st: 'var(--red)', fs: 14}),
    'What day is today');

  const CHORES = [['Monday', 'clean the bedroom', '打掃臥室'], ['Wednesday', 'clean the bathroom', '打掃浴室'], ['Saturday', 'clean the living room', '打掃客廳']];
  let n2 = '';
  CHORES.forEach(([d, e, zh], i) => {
    const y = 28 + i * 50;
    n2 += tag(70, y, red('on') + ' ' + d) + arrow(128, y, 152) + text(160, y - 2, e, {a: 'start', fs: 14, fw: 700}) + text(160, y + 16, zh, {a: 'start', fs: 13, c: 'var(--mute)'});
  });
  const N2 = svg(340, 156, n2, 'on Monday');

  const SUBJ8 = [['art', ['art'], '美勞'], ['Chinese', ['Chinese'], '國語'], ['English', ['English'], '英語'], ['math', ['math'], '數學'],
    ['music', ['music'], '音樂'], ['PE', ['PE'], '體育'], ['science', ['science'], '自然'], ['social', ['social', 'studies'], '社會']];
  let n3 = '';
  SUBJ8.forEach(([k, en, zh], i) => {
    const x = 6 + (i % 4) * 83, y = 4 + Math.floor(i / 4) * 100, cx = x + 40;
    n3 += card(x, y, 80, 96) + ICON[k](cx, en.length > 1 ? y + 25 : y + 30)
      + (en.length > 1 ? text(cx, y + 63, en[0], {fs: 14, fw: 700}) + text(cx, y + 77, en[1], {fs: 14, fw: 700}) : text(cx, y + 66, en[0], {fs: 14, fw: 700}))
      + text(cx, y + 90, zh, {fs: 13, c: 'var(--mute)'});
  });
  const N3 = svg(340, 204, n3, 'eight subjects');

  const N4 = svg(340, 196,
    kid(26, 32, 'a', 20) + bubble(56, 13, 254, 38, "What's your favorite subject?", {tail: 'left'})
    + kid(312, 84, 'b', 20) + bubble(52, 65, 238, 38, 'My favorite subject is art.', {tail: 'right', fill: 'var(--greensoft)', st: 'var(--green)'})
    + `<line x1='10' y1='116' x2='330' y2='116' stroke='var(--il-tagline)' stroke-width='2' stroke-dasharray='6 5'/>`
    + kid(28, 142, 'b', 15) + text(54, 147, red('His') + ' favorite subject is PE.', {a: 'start', fs: 15, fw: 700}) + text(290, 147, '男生', {fs: 13, c: 'var(--mute)'})
    + kid(28, 178, 'a', 15) + text(54, 183, red('Her') + ' favorite subject is music.', {a: 'start', fs: 15, fw: 700}) + text(306, 183, '女生', {fs: 13, c: 'var(--mute)'}),
    'favorite subject');

  const POSS6 = [['I', 'my', '我的'], ['we', 'our', '我們的'], ['you', 'your', '你的'], ['he', 'his', '他的'], ['she', 'her', '她的'], ['they', 'their', '他們的']];
  let n5 = '';
  POSS6.forEach(([s, p, zh], i) => {
    const col = i < 3 ? 0 : 1, y = 24 + (i % 3) * 50, sx = col ? 206 : 36, px = col ? 296 : 126;
    n5 += tag(sx, y, s) + arrow(sx + 28, y, px - 30) + tag(px, y, p, {c: 'var(--red)', st: 'var(--red)'}) + text(px, y + 24, zh, {fs: 13, c: 'var(--mute)'});
  });
  n5 += `<line x1='170' y1='8' x2='170' y2='150' stroke='var(--il-tagline)' stroke-width='1.5'/>`;
  const N5 = svg(340, 158, n5, 'my our your his her their');

  const hi = (w, part) => part === '_e' ? w.replace(/([aeiou])([^aeiou]+)e$/, (m, v, c) => red(v) + c + red('e')) : w.replace(part, red(part));
  const phon = (cols, title, w, fsWord) => {
    const n = cols.length, cw = (340 - 6 * (n + 1)) / n;
    let t = title ? text(170, 18, title, {fs: 14, fw: 700}) : '';
    const top = title ? 28 : 4;
    cols.forEach(([head, sub, words], i) => {
      const x = 6 + i * (cw + 6), cx = x + cw / 2;
      t += card(x, top, cw, w - top - 4) + text(cx, top + 24, head, {fs: 18, fw: 700, c: 'var(--blue)'}) + (sub ? text(cx, top + 42, sub, {fs: 14, fw: 700, c: 'var(--mute)'}) : '');
      words.forEach(([word, part], k) => { t += text(cx, top + (sub ? 70 : 56) + k * 26, hi(word, part), {fs: fsWord, fw: 700}); });
    });
    return t;
  };
  const N6 = svg(340, 166, phon([['o_e', '', [['hole', '_e'], ['home', '_e'], ['nose', '_e']]], ['oa', '', [['boat', 'oa'], ['coat', 'oa'], ['road', 'oa']]], ['ow', '', [['snow', 'ow'], ['row', 'ow'], ['slow', 'ow']]]],
    '長母音 o：同一個音，三種拼法', 166, 16), 'o_e oa ow');
  const N7 = svg(340, 160, phon([['u_e', '[ju]', [['cube', '_e'], ['cute', '_e'], ['mule', '_e']]], ['u_e', '[u]', [['June', '_e'], ['rule', '_e'], ['flute', '_e']]], ['ue', '[u]', [['blue', 'ue'], ['glue', 'ue'], ['true', 'ue']]], ['ui', '[u]', [['fruit', 'ui'], ['juice', 'ui']]]],
    '', 160, 15), 'u_e ue ui');

  const CNY6 = [['firecrackers', '鞭炮', NEWYEAR.firecrackers], ['lucky money', '紅包', NEWYEAR.luckyMoney], ['tangerines', '橘子', NEWYEAR.tangerines],
    ['spring couplet', '春聯', NEWYEAR.couplet], ['rice cake', '年糕', NEWYEAR.riceCake], ['lion dance', '舞獅', NEWYEAR.lion]];
  let n8 = '';
  CNY6.forEach(([en, zh, f], i) => {
    const x = 2 + (i % 3) * 113, y = 4 + Math.floor(i / 3) * 106, cx = x + 55;
    n8 += card(x, y, 110, 102) + g(cx, y + 38, f(0, 0), ' scale(.6)') + text(cx, y + 80, en, {fs: 14, fw: 700}) + text(cx, y + 96, zh, {fs: 13, c: 'var(--mute)'});
  });
  const N8 = svg(340, 216, n8, 'Chinese New Year words');

  const N9 = venn('Amy', 'Ben', ['likes art', 'Monday'], ['likes math', 'Friday'], ['likes', 'PE']);

  const DAY = "星期單字", WDAY = "What day is today?", ON = "on + 星期與家事", SUBJ = "科目單字",
    FAV = "What's your favorite subject?", POSS = "所有格 my / your / his / her", OO = "Phonics：o_e / oa / ow",
    UU = "Phonics：u_e / ue / ui", CNYT = "Chinese New Year", READ = "閱讀測驗";
  const BL = "<span class='blank'>　</span>", sp = s => `<span class='spell'>${s}</span>`;

  (window.BANK = window.BANK || {})["g5-english"] = {
    grade: 5, id: "english", name: "英語",
    book: "康軒版 Wonder World 5（第 5 冊，五上）",
    paperTitle: "期末考模擬卷",
    scope: "Unit 3 A Fun Day、Unit 4 My Favorite Subject、Review 2、Chinese New Year 單字",
    lessons: [
      { no: "Unit 3", title: "A Fun Day", note: "星期單字、What day is today?、Is today …?、o_e / oa / ow" },
      { no: "Unit 4", title: "My Favorite Subject", note: "科目單字、What's your / his / her favorite subject?、所有格、u_e / ue / ui" },
      { no: "Review 2", title: "複習", note: "Unit 3、4 的單字與句型" },
      { no: "Culture & Festivals", title: "Chinese New Year", note: "firecrackers、lion dance、lucky money、rice cake、spring couplet、tangerines" }
    ],
    minutes: 40,
    tips: [
      "七個星期單字每天從 Sunday 念到 Saturday 一次，再挑最難的 Wednesday、Thursday 拼一次；記得第一個字母大寫。",
      "所有格配對大聲念：I my、we our、you your、he his、she her、they their。問 your 就答 my，問 his 就答 His。",
      "同一個音有不同拼法：長母音 o 有 o_e、oa、ow；[u] 有 u_e、ue、ui。拼字前先想「這個字是哪一種」。",
      "閱讀測驗先看題目，回文章把人名、星期、科目圈起來（Take Notes），比較兩個人時畫文氏圖。"
    ],
    notes: [
      {
        topic: DAY,
        hook: "一個星期有七天，七個英文字的結尾都是 day，好像七兄弟穿同一件制服！",
        fig: N0, figcap: "七個星期單字，第一個字母都大寫",
        points: [
          "<b>Sunday</b> 星期日、<b>Monday</b> 星期一、<b>Tuesday</b> 星期二、<b>Wednesday</b> 星期三、<b>Thursday</b> 星期四、<b>Friday</b> 星期五、<b>Saturday</b> 星期六。",
          "星期單字的<b>第一個字母一定大寫</b>，寫在句子中間也一樣：It's <b>F</b>riday.",
          "Sunday 的前一天是 Saturday，後一天是 Monday，一個星期繞一圈。",
          "美國的感恩節（Thanksgiving）固定在 11 月的第四個 <b>Thursday</b>；挪威的母親節在二月，和台灣的五月不一樣。"
        ],
        mnemonic: "Wednesday 拆成 Wed-nes-day 來拼；念的時候第一個 d 不發音。",
        trap: "Tuesday（星期二）和 Thursday（星期四）都是 T 開頭，最容易搞混。Tue 念起來有點像 two（二），用它記 Tuesday 是星期二。",
        joke: "Monday 大概是全世界最不受歡迎的一天，連鬧鐘都想多睡五分鐘。"
      },
      {
        topic: WDAY,
        hook: "早上睡迷糊了？用英文問一句 What day is today?，就知道要不要帶直笛了！",
        fig: N1, figcap: "問星期幾，和確認是不是某一天",
        points: [
          "問今天星期幾：<b>What day is today?</b>　回答：<b>It's</b> Sunday.（It's = It is）",
          "確認是不是某一天：<b>Is today</b> Monday?（也可以說 Is it Monday today?）",
          "是：<b>Yes, it is.</b>　不是：<b>No, it isn't.</b> 再補一句正確的：It's Tuesday.",
          "這裡的 <b>it</b> 不是指東西，是用來說日子、時間、天氣：It's Monday. It's sunny."
        ],
        mnemonic: "問 What day，答 It's＋星期；問 Is today，先答 Yes 或 No。",
        trap: "What day 問「星期幾」，What time 問「幾點」；回答 What day 不能說 It's ten o'clock。Yes 後面要寫完整的 it is，不能寫 Yes, it's.",
        joke: "如果有人每天問你 Is today Saturday?，他一定很想放假。"
      },
      {
        topic: ON,
        hook: "星期幾前面要黏一個 on，就像便當一定要配筷子！",
        fig: N2, figcap: "on＋星期幾，說哪一天做什麼家事",
        points: [
          "說在星期幾做某件事，星期前面用 <b>on</b>：We clean the bathroom <b>on</b> Saturday.",
          "好幾天都做：on Monday <b>and</b> Thursday。",
          "家裡的房間：<b>bedroom</b> 臥室、<b>bathroom</b> 浴室、<b>living room</b> 客廳；clean 是打掃。",
          "做家事的時間常寫成表格，讀的時候把「星期」和「做什麼」一組一組對好。"
        ],
        mnemonic: "星期幾，配 on：on Monday、on Friday。",
        trap: "不要寫 in Monday 或 at Monday；on 後面的星期還是要大寫。",
        joke: "每週一次 clean the bedroom 很好，可是不要等到 on Sunday night 才想起來。"
      },
      {
        topic: SUBJ,
        hook: "課表上的八個科目，英文名字你都叫得出來嗎？",
        fig: N3, figcap: "八個科目單字",
        points: [
          "<b>art</b> 美勞、<b>Chinese</b> 國語、<b>English</b> 英語、<b>math</b> 數學、<b>music</b> 音樂、<b>PE</b> 體育、<b>science</b> 自然、<b>social studies</b> 社會。",
          "<b>Chinese</b>、<b>English</b> 是語言的名字，第一個字母要大寫；<b>PE</b> 是 physical education 的縮寫，兩個字母都大寫。",
          "<b>social studies</b> 是兩個字，studies 結尾是 -ies。"
        ],
        mnemonic: "science 開頭的 sc 只念 /s/，但 c 不能漏寫：s-c-i-e-n-c-e。",
        trap: "music 不要寫成 musik，science 不要漏掉 c；social studies 不能只寫 social。",
        joke: "如果下課也是一個科目，全班的 favorite subject 應該都一樣。"
      },
      {
        topic: FAV,
        hook: "問同學最喜歡哪一科，比問他考幾分安全多了！",
        fig: N4, figcap: "問你答我；說男生用 His，說女生用 Her",
        points: [
          "問「你」：<b>What's your favorite subject?</b>　答：<b>My</b> favorite subject is English.",
          "問「他」（男生）：What's <b>his</b> favorite subject?　答：<b>His</b> favorite subject is science.",
          "問「她」（女生）：What's <b>her</b> favorite subject?　答：<b>Her</b> favorite subject is music.",
          "<b>favorite</b> 最喜歡的，<b>subject</b> 科目。"
        ],
        mnemonic: "問 your 答 my，問 his 答 His，問 her 答 Her。",
        trap: "不能說 She favorite subject…，要用所有格 Her；說男生不要用 Her。",
        joke: "老師問：What's your favorite subject? 有人回答：My favorite subject is lunch.（lunch 午餐不是科目喔！）"
      },
      {
        topic: POSS,
        hook: "所有格就是「誰的」：我的、你的、他的、她的…，名字後面掛一個名牌！",
        fig: N5, figcap: "人稱和所有格配對",
        points: [
          "I → <b>my</b>、we → <b>our</b>、you → <b>your</b>、he → <b>his</b>、she → <b>her</b>、they → <b>their</b>。",
          "所有格後面要接名詞：my book、her favorite subject、their teacher。",
          "說話的人包含自己（我們）用 <b>our</b>；說別的兩個人以上（他們）用 <b>their</b>。",
          "所有格放在句子開頭，第一個字母要大寫：<b>Our</b> favorite day is Saturday."
        ],
        mnemonic: "我 my、我們 our、你 your，他 his、她 her、他們 their。",
        trap: "her 是「她的」，不是 she；their 是「他們的」，不要寫成 there。",
        joke: "弟弟最常說的英文是 my：my toy、my cake、my TV…，可是聯絡簿就變成 your 了。"
      },
      {
        topic: OO,
        hook: "長母音 o 有三套衣服：o_e、oa、ow，換了衣服還是同一個聲音！",
        fig: N6, figcap: "o_e、oa、ow 都念長母音 o",
        points: [
          "長母音 o 就是念字母 O 的名字。",
          "<b>o_e</b>：hole、home、nose（字尾的 e 不發音）。",
          "<b>oa</b>：boat、coat、road（a 不發音）。",
          "<b>ow</b>：snow、row、slow（w 不發音）。",
          "同一個音可以有不同拼法，拼字時要記住這個字是哪一種。"
        ],
        mnemonic: "o_e、oa、ow，三兄弟都說「O」。",
        trap: "ow 不一定念長母音 o，像 cow、how 的 ow 念 /aʊ/；hot、box 沒有魔法 e，o 是短母音。",
        joke: "下雪天（snow）坐船（boat）回家（home），一路上都在說 O、O、O。"
      },
      {
        topic: UU,
        hook: "u_e 是雙胞胎：一個念 [ju] 像字母 U，一個念 [u]；ue、ui 也來湊熱鬧！",
        fig: N7, figcap: "u_e 有兩種念法；ue、ui 念 [u]",
        points: [
          "<b>u_e</b> 念 <b>[ju]</b>，像字母 U：cube、cute、mule。",
          "<b>u_e</b> 念 <b>[u]</b>：June、rule、flute。",
          "<b>ue</b> 念 [u]：blue、glue、true；<b>ui</b> 念 [u]：fruit、juice。",
          "u_e 字尾的 e、ue 的 e、ui 的 i 都不發音。"
        ],
        mnemonic: "藍色膠水（blue glue）黏住水果汁（fruit juice），四個字都念 [u]。",
        trap: "看到 u_e 要想一想：cute 念 [ju]，June 念 [u]，不是每個 u_e 都念字母 U。",
        joke: "可愛的方塊（cute cube）說：我們兩個都會念字母 U，比 June 多一個 [j] 喔！"
      },
      {
        topic: CNYT,
        hook: "過年最期待什麼？紅包、鞭炮、舞獅，英文一次學起來！",
        fig: N8, figcap: "Chinese New Year 六個單字",
        points: [
          "<b>firecrackers</b> 鞭炮、<b>lion dance</b> 舞獅、<b>lucky money</b> 紅包、<b>rice cake</b> 年糕、<b>spring couplet</b> 春聯、<b>tangerines</b> 橘子。",
          "過年前把 spring couplets 貼在門上；除夕全家吃年夜飯，長輩給小孩 lucky money。",
          "「橘」和「吉」音近，tangerines 代表吉利；年糕代表「年年高」。"
        ],
        mnemonic: "lucky money 是「幸運的錢」，就是紅包。",
        trap: "firecrackers、tangerines 常用複數（很多個），結尾有 s；money 不加 s。",
        joke: "lucky money 拿到手，媽媽說：我先幫你存起來。這是全台灣最常見的過年魔術。"
      },
      {
        topic: READ,
        hook: "英文短文不用每個字都懂，像偵探一樣抓人名、星期、科目就好！",
        fig: N9, figcap: "文氏圖：兩邊寫不同，中間寫相同",
        points: [
          "<b>Take Notes</b>：邊讀邊把「誰、星期幾、做什麼」圈起來或寫成表格。",
          "<b>Compare and Contrast</b>（比較異同）：畫文氏圖（Venn diagram），兩個人一樣的寫在中間，不一樣的寫在兩邊。",
          "題目問 his 就找男生的句子，問 her 就找女生的句子。"
        ],
        mnemonic: "先看題，再圈字，回到文章找答案。",
        trap: "文章裡出現好幾個星期和科目，要看清楚是誰的，不要張冠李戴。",
        joke: "文氏圖中間那一塊，就是你和好朋友都愛吃的雞排。"
      }
    ],
    passages: {
      p1: {
        title: "閱讀下面的短文，回答第 35–39 題",
        html: "<p>Hi! I'm Jenny. I'm in the fifth grade. My favorite subject is music. I have music on Monday and Thursday.</p>" +
          "<p>My brother Ken is in the third grade. His favorite subject is PE. He has PE on Tuesday and Friday. We both like art, too.</p>" +
          "<p>On the weekend, we help Mom and Dad at home. On Saturday, I clean the bathroom, and Ken cleans the living room. On Sunday, we clean our bedroom together.</p>" +
          "<p>Today is Thursday. I'm very happy. Do you know why?</p>" +
          "<p class='mute'>（grade 年級；have／has 有…課；both 都；weekend 週末；help 幫忙；bathroom 浴室；living room 客廳；bedroom 臥室；together 一起；why 為什麼）</p>"
      }
    },
    questions: [
      // 一、看圖是非題
      { section: "一、看圖是非題：下圖是 Amy 每天的第一節課。句子和圖相符打○，不相符打✕（每題 2 分，共 10 分）",
        type: "tf", points: 2, fig: WEEK, stem: "看下圖：Today is Thursday.", answer: true,
        topic: WDAY, level: "易", explain: "圖中「今天」標在星期四上面，星期四是 Thursday，所以對。" },
      { type: "tf", points: 2, fig: WEEK, stem: "看下圖：<br>A: Is today Wednesday?<br>B: Yes, it is.", answer: false,
        topic: WDAY, level: "易", explain: "今天是星期四（Thursday），不是星期三（Wednesday），B 應該回答 No, it isn't. It's Thursday." },
      { type: "tf", points: 2, fig: WEEK, stem: "看下圖：Amy has music on Monday.<br>（has 有…課）", answer: false,
        topic: ON, level: "易", explain: "星期一（Monday）的第一節是體育（PE），音樂（music）在星期二（Tuesday）。" },
      { type: "tf", points: 2, fig: WEEK, stem: "看下圖：Amy has art today.<br>（has 有…課；today 今天）", answer: true,
        topic: SUBJ, level: "難", explain: "今天是星期四，星期四的第一節是美勞，美勞是 art，所以對。" },
      { type: "tf", points: 2, fig: WEEK, stem: "看下圖：Amy has science on Friday.<br>（has 有…課）", answer: false,
        topic: SUBJ, level: "中", explain: "星期五（Friday）的第一節是英語（English）；自然（science）在星期三（Wednesday）。" },

      // 二、選擇題
      { section: "二、選擇題：字彙與句型（每題 2 分，共 20 分）",
        type: "single", points: 2, fig: CAL, stem: "下圖是小安的月曆，紅色圈起來的是今天。<br>What day is today?",
        options: ["It's Tuesday.", "It's Wednesday.", "It's Thursday.", "It's Friday."], answer: 2,
        topic: DAY, level: "易", explain: "圈起來的 17 日在「四」那一欄，星期四是 Thursday，所以答 It's Thursday.（Tuesday 是星期二。）" },
      { type: "single", points: 2, stem: "Sunday 的「前一天」是星期幾？",
        options: ["Saturday", "Monday", "Friday", "Thursday"], answer: 0,
        topic: DAY, level: "中", explain: "Sunday 是星期日，前一天是星期六 Saturday；後一天才是 Monday。" },
      { type: "single", points: 2, stem: "今天是星期六。<br>A: Is today Friday?<br>B: " + BL,
        options: ["Yes, it is.", "No, it isn't. It's Friday.", "Yes, it's Saturday.", "No, it isn't. It's Saturday."], answer: 3,
        topic: WDAY, level: "中", explain: "今天不是星期五，要先說 No, it isn't.，再說出正確的星期六：It's Saturday." },
      { type: "single", points: 2, stem: "A: " + BL + "<br>B: It's Sunday.",
        options: ["What's your favorite subject?", "How's the weather?", "What day is today?", "Is this your book?"], answer: 2,
        topic: WDAY, level: "易", explain: "B 回答「是星期日」，所以 A 問的是「今天星期幾？」What day is today?" },
      { type: "single", points: 2, say: "", stem: "下面哪一句寫得完全正確？",
        options: ["It's sunday.", "It's Sunday.", "it's Sunday.", "Its Sunday."], answer: 1,
        topic: DAY, level: "中", explain: "句子第一個字母要大寫（It's），星期單字第一個字母也要大寫（Sunday），It's 中間要有一撇（It is 的縮寫）。" },
      { type: "single", points: 2, stem: "「社會」這個科目的英文是哪一個？",
        options: ["science", "PE", "music", "social studies"], answer: 3,
        topic: SUBJ, level: "易", explain: "社會是 social studies；science 自然、PE 體育、music 音樂。" },
      { type: "single", points: 2, stem: "We clean the living room " + BL + " Sunday.<br>（clean 打掃；living room 客廳）",
        options: ["in", "at", "on", "under"], answer: 2,
        topic: ON, level: "中", explain: "在星期幾要用 on：on Sunday。" },
      { type: "single", points: 2, fig: LILY, stem: "看下圖。<br>A: What's her favorite subject?<br>B: " + BL,
        options: ["Her favorite subject is science.", "His favorite subject is science.", "Her favorite subject is music.", "She favorite subject is science."], answer: 0,
        topic: FAV, level: "中", explain: "Lily 是女生，「她的」用 Her；圖中她最喜歡自然（science）。His 是說男生，She 不能放在 favorite 前面。" },
      { type: "single", points: 2, stem: "Amy and Ben like math. " + BL + " favorite subject is math.",
        options: ["They", "Our", "Their", "Her"], answer: 2,
        topic: POSS, level: "中", explain: "Amy 和 Ben 是「他們」，「他們的」用 Their。They 是「他們」，後面不能直接接 favorite subject。" },
      { type: "single", points: 2, stem: "過年時，廟口鑼鼓喧天，有人披著獅頭跳來跳去。這在英文叫做什麼？",
        options: ["rice cake", "firecrackers", "lucky money", "lion dance"], answer: 3,
        topic: CNYT, level: "易", explain: "舞獅是 lion dance。rice cake 年糕、lucky money 紅包、firecrackers 鞭炮。" },

      // 三、填代號題
      { section: "三、填代號題（每題 4 分，共 12 分）",
        type: "code", points: 4, fig: KIDS, stem: "下圖是四個小朋友和他們最喜歡的科目。每個人最喜歡的科目是哪一個？填入代號。（有兩個用不到；Amy's = Amy 的）",
        bank: ["music", "art", "science", "math", "PE", "English"],
        blanks: ["Amy's favorite subject is …", "Ben's favorite subject is …", "Mia's favorite subject is …", "Tom's favorite subject is …"], answer: ["乙", "甲", "戊", "丁"],
        topic: FAV, level: "易", explain: "Amy 喜歡美勞 art（乙）；Ben 喜歡音樂 music（甲）；Mia 喜歡體育 PE（戊）；Tom 喜歡數學 math（丁）。science、English 沒有用到。" },
      { type: "code", points: 4, wide: true, stem: "選出正確的字，填入代號。（句子開頭的大小寫不用管；有兩個用不到）",
        bank: ["my", "our", "your", "their", "his", "her"],
        blanks: ["A: What's Kevin's favorite subject?（Kevin 是男生，B 是他的同學）　B: ＿ favorite subject is PE.", "A: What's Judy's favorite subject?（Judy 是女生，B 是她的同學）　B: ＿ favorite subject is art.", "A: What's ＿ favorite subject, Tom?　B: My favorite subject is music.", "Amy and Lily: We like science. ＿ favorite subject is science."],
        answer: ["戊", "己", "丙", "乙"],
        topic: POSS, level: "難", explain: "Kevin 是男生，「他的」用 his（戊）；Judy 是女生，「她的」用 her（己）；當面問 Tom，「你的」用 your（丙）；Amy 和 Lily 說自己，「我們的」用 our（乙）。my、their 沒有用到。" },
      { type: "code", points: 4, fig: CNY, marks: "甲乙丙丁戊", stem: "下圖是過年常見的東西。每個英文說的是哪一個？填入代號。（有一個用不到）",
        blanks: ["tangerines", "lucky money", "spring couplet", "firecrackers"], answer: ["丙", "乙", "丁", "甲"],
        topic: CNYT, level: "易", explain: "橘子 tangerines 是丙；紅包 lucky money 是乙；春聯 spring couplet 是丁；鞭炮 firecrackers 是甲。戊是年糕（rice cake），沒有用到。" },

      // 四、字母拼讀
      { section: "四、字母拼讀（每題 2 分，共 10 分）",
        type: "single", points: 2, stem: "哪一個字的畫線部分，發音和其他三個不一樣？",
        options: ["h<u>o</u>le", "g<u>oa</u>t", "sn<u>ow</u>", "h<u>o</u>t"], answer: 3,
        topic: OO, level: "易", explain: "hole（o_e）、goat（oa）、snow（ow）都念長母音 o；hot 沒有魔法 e，o 是短母音，所以不一樣。" },
      { type: "single", points: 2, stem: "boat 的 oa 念長母音 o。下面哪一個字的母音，也念長母音 o？",
        options: ["row", "top", "sun", "map"], answer: 0,
        topic: OO, level: "易", explain: "row 的 ow 念長母音 o，和 boat 的 oa 一樣。top 是短母音 o，sun 是短母音 u，map 是短母音 a。" },
      { type: "single", points: 2, stem: "哪一個字的 u_e 念 [ju]，和 cube 一樣？",
        options: ["rule", "June", "cute", "flute"], answer: 2,
        topic: UU, level: "中", explain: "cute 的 u_e 念 [ju]，像字母 U，和 cube 一樣；rule、June、flute 的 u_e 念 [u]。" },
      { type: "single", points: 2, stem: "哪一組兩個字畫線部分的發音相同？",
        options: ["c<u>u</u>p – c<u>u</u>te", "bl<u>ue</u> – fr<u>ui</u>t", "b<u>oa</u>t – b<u>o</u>x", "h<u>o</u>le – h<u>u</u>g"], answer: 1,
        topic: UU, level: "難", explain: "blue 的 ue 和 fruit 的 ui 都念 [u]，發音相同。cup 短母音、cute 長音 [ju]；boat 長母音 o、box 短母音 o；hole 是 o、hug 是 u。" },
      { type: "code", points: 2, multi: true, stem: "依照母音的發音，把字分成兩類，填入代號。",
        bank: ["snow", "glue", "juice", "home", "coat", "June"],
        blanks: ["念長母音 o，和 boat 一樣", "念 [u]，和 blue 一樣"], answer: ["甲丁戊", "乙丙己"],
        topic: UU, level: "中", explain: "snow（ow）、home（o_e）、coat（oa）念長母音 o；glue（ue）、juice（ui）、June（u_e）念 [u]。" },

      // 五、拼字
      { section: "五、拼字：依照提示，寫出完整的英文單字（每題 2 分，共 16 分）",
        type: "fill", points: 2, stem: "星期三：" + sp("W _ _ _ _ _ _ _ _") + "（共 9 個字母）", answer: ["Wednesday|ednesday"], say: "Wednesday",
        topic: DAY, level: "難", explain: "星期三 Wednesday：W-e-d-n-e-s-d-a-y。拆成 Wed-nes-day 好記，第一個 d 不發音。第一個字母要大寫。" },
      { type: "fill", points: 2, stem: "星期六：" + sp("S _ _ _ _ _ _ _") + "（共 8 個字母）", answer: ["Saturday|aturday"], say: "Saturday",
        topic: DAY, level: "易", explain: "星期六 Saturday：S-a-t-u-r-d-a-y。第一個字母要大寫。" },
      { type: "fill", points: 2, stem: "自然：" + sp("sc _ _ _ _ _") + "（共 7 個字母）", answer: ["science|ience"], say: "science",
        topic: SUBJ, level: "中", explain: "自然 science：s-c-i-e-n-c-e，開頭的 sc 念 /s/。" },
      { type: "fill", points: 2, stem: "音樂：" + sp("m _ _ _ _") + "（共 5 個字母）", answer: ["music|usic"], say: "music",
        topic: SUBJ, level: "易", explain: "音樂 music：m-u-s-i-c。" },
      { type: "fill", points: 2, stem: "My favorite " + sp("s _ _ _ _ _ _") + " is math.（科目，共 7 個字母）", answer: ["subject|ubject"], say: "My favorite subject is math.",
        topic: FAV, level: "中", explain: "科目是 subject：s-u-b-j-e-c-t。My favorite subject is math. 我最喜歡的科目是數學。" },
      { type: "fill", points: 2, stem: "紅包：" + sp("l _ _ _ _") + " money（共 5 個字母）", answer: ["lucky|ucky|lucky money|ucky money"], say: "lucky money",
        topic: CNYT, level: "易", explain: "紅包是 lucky money，lucky 是「幸運的」：l-u-c-k-y。" },
      { type: "fill", points: 2, stem: "雪：" + sp("sn _ _") + "（共 4 個字母，念長母音 o）", answer: ["snow|ow"], say: "snow",
        topic: OO, level: "易", explain: "雪 snow：s-n-o-w，ow 念長母音 o。" },
      { type: "fill", points: 2, stem: "膠水：" + sp("gl _ _") + "（共 4 個字母，母音念 [u]）", answer: ["glue|ue"], say: "glue",
        topic: UU, level: "中", explain: "膠水 glue：g-l-u-e，ue 念 [u]，和 blue 一樣。" },

      // 六、句型重組
      { section: "六、句型重組：把字詞排成正確的句子，寫在框內（每題 4 分，共 12 分）",
        type: "fill", points: 4, stem: "today ／ is ／ What ／ day ／ ?",
        answer: ["What day is today?"],
        topic: WDAY, level: "易", explain: "問「今天星期幾？」：What day is today?（What day 放在一起，What 的 W 大寫）" },
      { type: "fill", points: 4, stem: "favorite ／ What's ／ subject ／ your ／ ?",
        answer: ["What's your favorite subject?|What’s your favorite subject?|What is your favorite subject?"],
        topic: FAV, level: "易", explain: "問「你最喜歡的科目是什麼？」：What's your favorite subject?　your 放在 favorite subject 前面。" },
      { type: "fill", points: 4, stem: "art ／ subject ／ Her ／ is ／ favorite ／ .",
        answer: ["Her favorite subject is art.|Art is her favorite subject."],
        topic: POSS, level: "中", explain: "「她最喜歡的科目是美勞。」：Her favorite subject is art.　所有格 Her 放在名詞 favorite subject 前面。" },

      // 七、閱讀測驗
      { section: "七、閱讀測驗（每題 4 分，共 20 分）",
        type: "single", points: 4, passage: "p1", stem: "What's Ken's favorite subject?",
        options: ["His favorite subject is music.", "His favorite subject is PE.", "His favorite subject is art.", "His favorite subject is science."], answer: 1,
        topic: READ, level: "易", explain: "文章說 His favorite subject is PE.（Ken 最喜歡體育）。music 是 Jenny 最喜歡的；art 是兩個人都喜歡，但不是 Ken 最喜歡的。" },
      { type: "single", points: 4, passage: "p1", say: "", stem: "Jenny 星期幾有音樂課？",
        options: ["星期一和星期四", "星期二和星期五", "星期六和星期日", "只有星期四"], answer: 0,
        topic: READ, level: "易", explain: "Jenny 說 I have music on Monday and Thursday.，所以是星期一和星期四。星期二和星期五是 Ken 的體育課。" },
      { type: "single", points: 4, passage: "p1", stem: "Who cleans the living room?",
        options: ["Jenny.", "Ken.", "Mom and Dad.", "Jenny and Ken."], answer: 1,
        topic: READ, level: "易", explain: "文章說 On Saturday, I clean the bathroom, and Ken cleans the living room.，打掃客廳的是 Ken。Jenny 打掃浴室；兩個人一起打掃的是臥室。" },
      { type: "single", points: 4, passage: "p1", say: "", stem: "Jenny 說今天她很開心，最可能的原因是什麼？", wide: true,
        options: ["今天是週末，不用上學", "今天要和 Ken 一起打掃臥室", "今天 Ken 有體育課", "今天有她最喜歡的音樂課"], answer: 3,
        topic: READ, level: "難", explain: "今天是星期四（Thursday），Jenny 星期一和星期四有音樂課，音樂又是她最喜歡的科目，所以她很開心。星期四不是週末；一起打掃臥室是星期日；Ken 的體育課在星期二和星期五。" },
      { type: "single", points: 4, passage: "p1", fig: VENN, say: "", stem: "Jenny 用文氏圖比較她和 Ken，兩個人一樣的事要寫在中間。下圖中間「?」的地方，最適合寫哪一個？",
        options: ["likes art", "likes music", "has PE on Friday", "cleans the bathroom"], answer: 0,
        topic: READ, level: "中", explain: "文章說 We both like art, too.（我們兩個都喜歡美勞），所以中間寫 likes art。喜歡音樂、打掃浴室只有 Jenny；星期五有體育課只有 Ken。" }
    ]
  };
})();
