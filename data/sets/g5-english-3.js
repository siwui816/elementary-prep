(function () {
  /* 五年級英語（康軒 Wonder World 5）期末考模擬卷（第三份）
     主打：看圖判斷、行事曆與課表、生活情境對話。插圖用 window.ART 在這裡組：
     PLAN   Mia 這星期每天放學後（週末是白天）做的一件事，今天是星期三：
            日 看舞獅、一 美術班、二 打掃浴室、三 英語班（今天）、四 音樂班、五 喝珍珠奶茶、六 打掃客廳
     PAINT  水彩盤、畫筆、蠟筆（美勞用品）
     JACK   Jack 星期一的課表：第一節 Chinese、第二節 science、第三節 music、第四節 PE
     DEC    2026 年 12 月月曆（1 日是星期二）
     VENN   Tom（左，甲）、兩人都有（中，乙）、Lisa（右，丙） */
  const A = window.ART, {svg, g, text, tag, O} = A;
  const card = (x, y, w, h, st = 'var(--il-tagline)') => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='12' fill='var(--il-card)' stroke='${st}' stroke-width='1.5'/>`;
  const mark = (x, y, t) => `<circle cx='${x}' cy='${y}' r='13' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.6'/>` + text(x, y + 5, t, {fs: 15, fw: 700});
  const line = (x1, y1, x2, y2) => `<line x1='${x1}' y1='${y1}' x2='${x2}' y2='${y2}' stroke='var(--il-tagline)' stroke-width='1.5'/>`;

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

  /* ---------- 房間與飲料小圖，(cx, cy) 是中心，大約 50×40 ---------- */
  const tub = (cx, cy) => `<g><path d='M${cx - 16} ${cy - 2} v-14 q0 -6 6 -6 q6 0 6 5' fill='none' stroke='#8a94a6' stroke-width='3'/>`
    + `<circle cx='${cx - 12}' cy='${cy - 8}' r='4' fill='#cfe8ff' stroke='${O}' stroke-width='1'/><circle cx='${cx - 2}' cy='${cy - 11}' r='5' fill='#cfe8ff' stroke='${O}' stroke-width='1'/><circle cx='${cx + 8}' cy='${cy - 8}' r='4' fill='#cfe8ff' stroke='${O}' stroke-width='1'/>`
    + `<path d='M${cx - 24} ${cy - 3} h48 v6 q0 13 -13 13 h-22 q-13 0 -13 -13z' fill='#fdfdff' stroke='${O}' stroke-width='1.8'/>`
    + `<rect x='${cx - 26}' y='${cy - 6}' width='52' height='5' rx='2.5' fill='#6cb6f0' stroke='${O}' stroke-width='1.4'/>`
    + `<path d='M${cx - 15} ${cy + 15} l-3 6 M${cx + 15} ${cy + 15} l3 6' stroke='${O}' stroke-width='2.4'/></g>`;
  const sofa = (cx, cy) => `<g><rect x='${cx - 20}' y='${cy - 16}' width='40' height='20' rx='6' fill='#e2834c' stroke='${O}' stroke-width='1.8'/>`
    + `<rect x='${cx - 20}' y='${cy + 1}' width='40' height='11' rx='3' fill='#f0a070' stroke='${O}' stroke-width='1.6'/>`
    + `<rect x='${cx - 27}' y='${cy - 6}' width='9' height='20' rx='4' fill='#e2834c' stroke='${O}' stroke-width='1.8'/><rect x='${cx + 18}' y='${cy - 6}' width='9' height='20' rx='4' fill='#e2834c' stroke='${O}' stroke-width='1.8'/>`
    + `<path d='M${cx - 22} ${cy + 14} v5 M${cx + 22} ${cy + 14} v5' stroke='${O}' stroke-width='2.4'/></g>`;
  const bubbleTea = (cx, cy) => `<g><line x1='${cx + 2}' y1='${cy - 22}' x2='${cx + 7}' y2='${cy - 32}' stroke='#e84a5f' stroke-width='3.5'/>`
    + `<path d='M${cx - 13} ${cy - 20} h26 l-3 38 q0 3 -3 3 h-14 q-3 0 -3 -3z' fill='#d9a873' stroke='${O}' stroke-width='1.8'/>`
    + `<ellipse cx='${cx}' cy='${cy - 20}' rx='14' ry='3' fill='#fff' stroke='${O}' stroke-width='1.4'/>`
    + [[-6, 12], [0, 15], [6, 12], [-3, 8], [4, 7]].map(([dx, dy]) => `<circle cx='${cx + dx}' cy='${cy + dy}' r='2.6' fill='#3b2a20'/>`).join('') + `</g>`;

  /* ---------- Mia 這星期每天做的一件事 ---------- */
  const PLAN7 = [['星期日', (x, y) => g(x, y, NEWYEAR.lion(0, 0), ' scale(.55)'), '看舞獅'], ['星期一', ICON.art, '美術班'], ['星期二', (x, y) => g(x, y, tub(0, 0), ' scale(.9)'), '打掃浴室'], ['星期三', ICON.English, '英語班'],
    ['星期四', ICON.music, '音樂班'], ['星期五', (x, y) => g(x, y + 2, bubbleTea(0, 0), ' scale(.8)'), '喝珍珠奶茶'], ['星期六', sofa, '打掃客廳']];
  let plan = text(8, 22, 'Mia 這星期的行事曆', {a: 'start', fs: 15, fw: 700}) + tag(293, 22, '今天', {bg: 'var(--yellowsoft)', st: 'var(--yellow)'});
  PLAN7.forEach(([d, f, zh], i) => {
    const x = i < 4 ? 6 + i * 83 : 48 + (i - 4) * 83, y = i < 4 ? 40 : 142, cx = x + 39, today = i === 3;
    plan += card(x, y, 78, 96, today ? 'var(--yellow)' : 'var(--il-tagline)') + (today ? `<rect x='${x + 1.5}' y='${y + 1.5}' width='75' height='27' rx='10' fill='var(--yellowsoft)'/>` : '')
      + text(cx, y + 20, d, {fs: 14, fw: 700}) + line(x + 6, y + 29, x + 72, y + 29) + f(cx, y + 56) + text(cx, y + 89, zh, {fs: 13});
  });
  const PLAN = svg(340, 244, plan, 'Mia weekly plan');

  /* ---------- 美勞用品 ---------- */
  const PAINT = svg(240, 110, card(4, 4, 232, 102)
    + ICON.art(62, 56) + g(120, 30, `<rect x='0' y='0' width='9' height='44' rx='3' fill='#c98a4f' stroke='${O}' stroke-width='1.6'/><rect x='-1' y='44' width='11' height='8' fill='#c7ccd6' stroke='${O}' stroke-width='1.4'/><path d='M0 52 h9 l-2 14 q-2.5 4 -5 0z' fill='#3f7de0' stroke='${O}' stroke-width='1.4'/>`, ' rotate(-20)')
    + [['#e84a5f', 0], ['#ffc62b', 1], ['#3fbf73', 2], ['#3f7de0', 3]].map(([c, k]) => `<g transform='translate(${158 + k * 18} 30)'><rect x='0' y='8' width='12' height='46' rx='2' fill='${c}' stroke='${O}' stroke-width='1.4'/><path d='M0 8 l6 -10 l6 10z' fill='${c}' stroke='${O}' stroke-width='1.4'/><rect x='0' y='22' width='12' height='14' fill='#fff' opacity='.7'/></g>`).join(''),
    'paints, brush and crayons');

  /* ---------- Jack 星期一的課表 ---------- */
  const JM = [['第一節', 'Chinese'], ['第二節', 'science'], ['第三節', 'music'], ['第四節', 'PE']];
  let jm = text(120, 22, 'Jack 星期一的課表', {fs: 15, fw: 700})
    + `<rect x='20' y='34' width='200' height='136' rx='10' fill='var(--il-card)' stroke='var(--il-tagline)' stroke-width='1.5'/>` + line(90, 34, 90, 170);
  JM.forEach(([p, s], r) => { if (r) jm += line(20, 34 + 34 * r, 220, 34 + 34 * r); jm += text(55, 56 + 34 * r, p, {fs: 14, c: 'var(--mute)'}) + text(155, 57 + 34 * r, s, {fs: 16, fw: 700}); });
  const JACK = svg(240, 176, jm, 'Jack Monday timetable');

  /* ---------- 2026 年 12 月月曆 ---------- */
  let dec = card(4, 4, 292, 194) + text(150, 28, '2026 年 12 月', {fs: 15, fw: 700});
  '日一二三四五六'.split('').forEach((d, i) => { dec += text(30 + 40 * i, 54, d, {fs: 14, fw: 700, c: i === 0 || i === 6 ? 'var(--red)' : 'var(--ink)'}); });
  dec += line(12, 62, 288, 62);
  for (let n = 1; n <= 31; n++) { const k = n + 1, i = k % 7, r = Math.floor(k / 7); dec += text(30 + 40 * i, 84 + r * 24, n, {fs: 14, c: i === 0 || i === 6 ? 'var(--red)' : 'var(--ink)'}); }
  const DEC = svg(300, 202, dec, 'December 2026 calendar');

  /* ---------- 文氏圖，代號標在三個區域 ---------- */
  const VENN = svg(320, 164,
    `<circle cx='112' cy='88' r='68' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2' opacity='.9'/>`
    + `<circle cx='208' cy='88' r='68' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2' opacity='.75'/>`
    + `<circle cx='112' cy='88' r='68' fill='none' stroke='var(--blue)' stroke-width='2'/>`
    + text(86, 50, 'Tom', {fs: 15, fw: 700, c: 'var(--blue)'}) + text(234, 50, 'Lisa', {fs: 15, fw: 700})
    + mark(84, 96, '甲') + mark(160, 96, '乙') + mark(236, 96, '丙'),
    'Venn diagram');

  /* 「No, it isn't. It's Friday.」所有合理寫法 */
  const noFri = [];
  for (const c of [',', '，', '']) for (const m of ['.', '。', '']) for (const n of ["isn't", 'is not']) for (const t of ["It's", 'It is']) noFri.push(`No${c} it ${n}${m} ${t} Friday.`);

  const DAY = "星期單字", WDAY = "What day is today?", ON = "on + 星期與家事", SUBJ = "科目單字",
    FAV = "What's your favorite subject?", POSS = "所有格 my / your / his / her", OO = "Phonics：o_e / oa / ow",
    UU = "Phonics：u_e / ue / ui", CNYT = "Chinese New Year", READ = "閱讀測驗";
  const BL = "<span class='blank'>　</span>", sp = s => `<span class='spell'>${s}</span>`;

  (window.SETS = window.SETS || []).push({
    grade: 5, subject: "english", key: "3",
    title: "期末考模擬卷（第三份）",
    scope: "Unit 3 A Fun Day、Unit 4 My Favorite Subject、Review 2、Chinese New Year 單字",
    minutes: 40,
    passages: {
      p1: {
        title: "閱讀下面 Jack 的計畫表和日記，回答第 35–39 題",
        html: "<p><b>Jack's Week（Jack 這星期的計畫）</b></p>" +
          "<table><tr><th>Day</th><th>Plan</th></tr>" +
          "<tr><td>Monday</td><td>music test</td></tr>" +
          "<tr><td>Tuesday</td><td>clean my bedroom</td></tr>" +
          "<tr><td>Thursday</td><td>PE: play basketball</td></tr>" +
          "<tr><td>Friday</td><td>Grandma's birthday</td></tr>" +
          "<tr><td>Saturday</td><td>clean the living room with Dad</td></tr></table>" +
          "<p>Hi, I'm Jack. I'm in the fifth grade. Today is Thursday. I'm happy. We play basketball in PE class. PE is my favorite subject.</p>" +
          "<p>My sister Coco is in the third grade. Her favorite subject is art. She has art on Monday and Wednesday.</p>" +
          "<p>Tomorrow is Friday. It's Grandma's birthday. We have a big cake for her!</p>" +
          "<p class='mute'>（plan 計畫；test 考試；play basketball 打籃球；birthday 生日；with 和…一起；grade 年級；sister 姊姊或妹妹；tomorrow 明天；big cake 大蛋糕）</p>"
      }
    },
    questions: [
      // 一、看圖是非題
      { section: "一、看圖是非題：下圖是 Mia 這星期每天放學後（週末是白天）要做的一件事。句子和圖相符打○，不相符打✕（每題 2 分，共 10 分）",
        type: "tf", points: 2, fig: PLAN, stem: "看下圖：Mia drinks bubble tea today.<br>（drink 喝；bubble tea 珍珠奶茶；today 今天）", answer: false,
        topic: WDAY, level: "易", explain: "圖中「今天」標在星期三，星期三 Mia 要上英語班；喝珍珠奶茶（bubble tea）是星期五，所以不對。" },
      { type: "tf", points: 2, fig: PLAN, stem: "看下圖：Mia has music class on Friday.<br>（music class 音樂班）", answer: false,
        topic: SUBJ, level: "中", explain: "音樂班（music class）在星期四（Thursday）；星期五（Friday）Mia 是喝珍珠奶茶。" },
      { type: "tf", points: 2, fig: PLAN, stem: "看下圖：Mia watches the lion dance on Sunday.<br>（watch 看）", answer: true,
        topic: DAY, level: "易", explain: "星期日（Sunday）Mia 去看舞獅，舞獅是 lion dance，所以對。" },
      { type: "tf", points: 2, fig: PLAN, stem: "看下圖：Mia cleans the bathroom on Tuesday.<br>（clean 打掃；bathroom 浴室）", answer: true,
        topic: ON, level: "中", explain: "星期二（Tuesday）Mia 打掃浴室（bathroom），所以對。" },
      { type: "tf", points: 2, fig: PLAN, stem: "看下圖：Mia has art class tomorrow.<br>（art class 美術班；tomorrow 明天）", answer: false,
        topic: WDAY, level: "難", explain: "今天是星期三，明天是星期四，星期四是音樂班（music class）。美術班（art class）在星期一。" },

      // 二、選擇題
      { section: "二、選擇題：字彙與句型（每題 2 分，共 20 分）",
        type: "single", points: 2, stem: "週末（weekend）不用上學。週末是哪兩天？",
        options: ["Friday and Saturday", "Saturday and Sunday", "Sunday and Monday", "Thursday and Friday"], answer: 1,
        topic: DAY, level: "易", explain: "週末是星期六和星期日：Saturday and Sunday。" },
      { type: "single", points: 2, stem: "小晴每個星期二和星期四要上鋼琴課。英文要怎麼說？<br>I have piano lessons " + BL + ".（piano lessons 鋼琴課）",
        options: ["on Monday and Thursday", "on Tuesday and Saturday", "on Thursday and Sunday", "on Tuesday and Thursday"], answer: 3,
        topic: DAY, level: "中", explain: "星期二是 Tuesday、星期四是 Thursday，前面用 on：on Tuesday and Thursday。" },
      { type: "single", points: 2, stem: "小安：「明天是星期日，我們去爬山吧！」<br>阿哲：What day is today?<br>小安應該怎麼回答？",
        options: ["It's Saturday.", "It's Sunday.", "It's Monday.", "It's Friday."], answer: 0,
        topic: WDAY, level: "中", explain: "明天是星期日，今天就是星期日的前一天，星期六：It's Saturday." },
      { type: "single", points: 2, fig: PAINT, stem: "Tim 今天帶了下圖的東西到學校。<br>Tim has " + BL + " today.",
        options: ["music", "PE", "art", "science"], answer: 2,
        topic: SUBJ, level: "易", explain: "圖中是水彩盤、畫筆和蠟筆，是上美勞課用的，美勞是 art。" },
      { type: "single", points: 2, fig: JACK, say: "", stem: "看下圖。Jack 星期一的第二節是什麼課？",
        options: ["社會", "自然", "數學", "英語"], answer: 1,
        topic: SUBJ, level: "易", explain: "第二節寫著 science，science 是自然。社會是 social studies，數學是 math，英語是 English。" },
      { type: "single", points: 2, stem: "A: Is science your favorite subject?<br>B: No, it isn't. " + BL,
        options: ["Yes, I do.", "Her favorite subject is PE.", "It's Monday.", "My favorite subject is PE."], answer: 3,
        topic: FAV, level: "中", explain: "B 說不是自然，接著說出自己最喜歡的科目，「我的」用 My：My favorite subject is PE. Her 是說別人；Yes, I do. 和前面的 No 互相矛盾；It's Monday. 答非所問。" },
      { type: "single", points: 2, stem: "This is Mr. Chen. " + BL + " favorite subject is art.",
        options: ["He", "Her", "His", "Their"], answer: 2,
        topic: POSS, level: "易", explain: "Mr. Chen 是男生，「他的」用 His。He 是「他」，後面不能直接接 favorite subject；Her 是「她的」；Their 是「他們的」。" },
      { type: "single", points: 2, stem: "I'm in the fifth grade. My teacher is Ms. Lin.<br>Kim and Joe are in the third grade. " + BL + " teacher is Mr. Wu.<br>（grade 年級；teacher 老師）",
        options: ["Her", "Their", "They", "His"], answer: 1,
        topic: POSS, level: "難", explain: "Kim 和 Joe 是兩個人，三年級的老師是「他們的」老師，用 Their。Her 是「她的」、His 是「他的」，都只說一個人；They 是「他們」，後面不能接名詞。" },
      { type: "single", points: 2, fig: PLAN, wide: true, stem: "看下圖。What does Mia do on Saturday?",
        options: ["She cleans the bathroom.", "She watches the lion dance.", "She cleans the living room.", "She has music class."], answer: 2,
        topic: ON, level: "中", explain: "星期六（Saturday）Mia 打掃客廳，客廳是 living room：She cleans the living room. 打掃浴室是星期二，看舞獅是星期日，音樂班（music class）是星期四。" },
      { type: "single", points: 2, say: "", stem: "下面哪一個「不是」過年的應景習俗或年節物品？",
        options: ["lion dance", "hot chocolate", "rice cake", "lucky money"], answer: 1,
        topic: CNYT, level: "易", explain: "hot chocolate 是熱可可，是 Unit 1 學的飲料，不是過年的應景東西。lion dance 舞獅、rice cake 年糕、lucky money 紅包都是過年常見的。" },

      // 三、填代號題
      { section: "三、填代號題（每題 4 分，共 12 分）",
        type: "code", points: 4, fig: DEC, stem: "下圖是 2026 年 12 月的月曆。下面每件事在星期幾？填入代號。",
        bank: ["Sunday", "Monday", "Tuesday", "Thursday", "Friday", "Saturday"],
        blanks: ["12 月 3 日：校外教學", "12 月 12 日：打掃客廳", "12 月 21 日：英語小考", "12 月 25 日：聖誕節"], answer: ["丁", "己", "乙", "戊"],
        topic: DAY, level: "中", explain: "看月曆的欄位：3 日在「四」，是 Thursday（丁）；12 日在「六」，是 Saturday（己）；21 日在「一」，是 Monday（乙）；25 日在「五」，是 Friday（戊）。" },
      { type: "code", points: 4, fig: VENN, marks: "甲乙丙", wide: true,
        stem: "Tom 和 Lisa 在自我介紹，Tom 用下圖的文氏圖做比較：只有 Tom 是這樣的，寫在甲；兩個人都一樣的，寫在乙；只有 Lisa 是這樣的，寫在丙。下面每一項要寫在哪裡？填入代號。<br>" +
          "Tom: I'm in the fifth grade. My favorite subject is math. I clean the bathroom on Sunday.<br>" +
          "Lisa: I'm in the fifth grade, too. My favorite subject is music. I clean the bathroom on Sunday, too.<br>（grade 年級；too 也）",
        blanks: ["in the fifth grade", "favorite subject: math", "cleans the bathroom on Sunday", "favorite subject: music"], answer: ["乙", "甲", "乙", "丙"],
        topic: FAV, level: "中", explain: "兩個人都是五年級、都在星期日打掃浴室，寫在中間乙。Tom 最喜歡數學（math），只有 Tom，寫在甲；Lisa 最喜歡音樂（music），只有 Lisa，寫在丙。" },
      { type: "code", points: 4, wide: true, stem: "依照說明，選出過年東西的英文，填入代號。（有一個用不到）",
        bank: ["firecrackers", "rice cake", "lion dance", "tangerines", "lucky money"],
        blanks: ["很多人圍著看，「獅子」跟著鑼鼓跳來跳去", "裝著錢的紅色紙袋", "甜甜黏黏，象徵「年年高升」的點心", "點火以後劈哩啪啦，很大聲"], answer: ["丙", "戊", "乙", "甲"],
        topic: CNYT, level: "易", explain: "獅子跟著鑼鼓跳來跳去的是舞獅 lion dance（丙）；裝錢的紅色紙袋是紅包 lucky money（戊）；甜甜黏黏的是年糕 rice cake（乙）；劈哩啪啦很大聲的是鞭炮 firecrackers（甲）。tangerines 橘子沒有用到。" },

      // 四、字母拼讀
      { section: "四、字母拼讀（每題 2 分，共 10 分）",
        type: "single", points: 2, stem: "在 hop 的後面加上魔法 e，變成 hope。o 的發音會怎樣？",
        options: ["變成長母音 o", "還是短母音 o", "變成 [u] 的音", "字尾的 e 也要念出來"], answer: 0,
        topic: OO, level: "易", explain: "hop 的 o 是短母音；加上魔法 e 變成 hope，o 念長母音 o（念字母 O 的名字），字尾的 e 不發音。" },
      { type: "single", points: 2, say: "", stem: "I see a g _ _ t on the r _ _ d.（山羊；馬路）<br>兩個空格都填同一組字母，是哪一組？",
        options: ["ow", "ai", "oa", "ue"], answer: 2,
        topic: OO, level: "中", explain: "山羊 goat、馬路 road 都用 oa 拼出長母音 o：I see a goat on the road." },
      { type: "single", points: 2, stem: "下面哪一個字，在後面加上 e 以後，會變成念 [ju] 的字？",
        options: ["hop", "rob", "kit", "cub"], answer: 3,
        topic: UU, level: "中", explain: "cub 加上 e 變成 cube，u_e 念 [ju]，像字母 U 的名字。hop → hope、rob → robe 念長母音 o；kit → kite 念長母音 i。" },
      { type: "code", points: 2, multi: true, stem: "下面每個字的空格，都念 [u]。哪些要填 ue？哪些要填 ui？填入代號。",
        bank: ["fr＿t（水果）", "bl＿（藍色）", "gl＿（膠水）", "j＿ce（果汁）", "cl＿（線索）"],
        blanks: ["要填 ue", "要填 ui"], answer: ["乙丙戊", "甲丁"],
        topic: UU, level: "中", explain: "blue、glue、clue 用 ue；fruit、juice 用 ui。兩種拼法都念 [u]。" },
      { type: "single", points: 2, stem: "哪一組兩個字的母音，發音「不」一樣？",
        options: ["June – blue", "rule – fruit", "cute – flute", "glue – blue"], answer: 2,
        topic: UU, level: "難", explain: "cute 的 u_e 念 [ju]，flute 的 u_e 念 [u]，發音不同。June、blue、rule、fruit、glue 的母音都念 [u]。" },

      // 五、拼字
      { section: "五、拼字：依照提示，寫出完整的英文單字（每題 2 分，共 16 分）",
        type: "fill", points: 2, stem: "臥室：I clean my " + sp("b _ d r _ _ m") + " on Sunday.（共 7 個字母；clean 打掃）", answer: ["bedroom|eoo"], say: "I clean my bedroom on Sunday.",
        topic: ON, level: "中", explain: "臥室 bedroom：b-e-d-r-o-o-m，是 bed（床）加 room（房間）。" },
      { type: "fill", points: 2, stem: "星期三：" + sp("We _ _ _ sday") + "（共 9 個字母，有一個字母不發音）", answer: ["Wednesday|dne"], say: "Wednesday",
        topic: DAY, level: "難", explain: "星期三 Wednesday：W-e-d-n-e-s-d-a-y。Wed 的 d 不發音，拆成 Wed-nes-day 記。" },
      { type: "fill", points: 2, stem: "英語課：We sing ABC songs in " + sp("E _ g l _ s h") + " class.（共 7 個字母；sing songs 唱歌）", answer: ["English|ni"], say: "We sing ABC songs in English class.",
        topic: SUBJ, level: "易", explain: "英語 English：E-n-g-l-i-s-h。語言的名字第一個字母要大寫。" },
      { type: "fill", points: 2, stem: "社會課：We learn about Taiwan in " + sp("s _ c _ _ l") + " studies class.（共 6 個字母；learn about 學習關於…）", answer: ["social|oia|social studies|oia studies"], say: "We learn about Taiwan in social studies class.",
        topic: SUBJ, level: "中", explain: "社會 social studies，social：s-o-c-i-a-l，中間是 c-i-a 三個字母。" },
      { type: "fill", points: 2, stem: "Ben and I are in the same class. " + sp("O _ _") + " teacher is Mr. Ho.（same 同一個；我們的，共 3 個字母）", answer: ["Our|ur"], say: "Ben and I are in the same class. Our teacher is Mr. Ho.",
        topic: POSS, level: "中", explain: "「我們的」是 our：O-u-r。Ben 和我是「我們」，所以用 Our，放在句首第一個字母要大寫。" },
      { type: "fill", points: 2, stem: "春聯：" + sp("spr _ _ g") + " couplet（共 6 個字母）", answer: ["spring|in|spring couplet|in couplet"], say: "spring couplet",
        topic: CNYT, level: "中", explain: "春聯是 spring couplet，spring 是春天：s-p-r-i-n-g。" },
      { type: "fill", points: 2, stem: "鼻子：" + sp("n _ s _") + "（共 4 個字母，母音念長母音 o）", answer: ["nose|oe"], say: "nose",
        topic: OO, level: "易", explain: "鼻子 nose：n-o-s-e，o_e 念長母音 o，字尾的 e 不發音。" },
      { type: "fill", points: 2, stem: "真的：That's " + sp("tr _ _") + "!（共 4 個字母，母音念 [u]）", answer: ["true|ue"], say: "That's true!",
        topic: UU, level: "中", explain: "真的 true：t-r-u-e，ue 念 [u]，和 blue 一樣。" },

      // 六、句型重組
      { section: "六、句型重組：把字詞排成正確的句子，寫在框內（每題 4 分，共 12 分）",
        type: "fill", points: 4, stem: "今天是星期五。<br>A: Is today Thursday?<br>B: （把下面的字詞排好）<br>isn't ／ No ／ It's ／ it ／ Friday ／ , ／ .",
        answer: [noFri.join('|')],
        topic: WDAY, level: "中", explain: "今天不是星期四，先回答 No, it isn't.，再說出今天是星期五：It's Friday.　合起來是 No, it isn't. It's Friday." },
      { type: "fill", points: 4, stem: "（她最喜歡的科目不是體育。）<br>subject ／ favorite ／ Her ／ PE ／ isn't ／ .",
        answer: ["Her favorite subject isn't PE.|Her favorite subject is not PE.|PE isn't her favorite subject.|PE is not her favorite subject."],
        topic: FAV, level: "難", explain: "「她最喜歡的科目」是 Her favorite subject，「不是」用 isn't：Her favorite subject isn't PE." },
      { type: "fill", points: 4, stem: "（Ken 指著 Amy 的書包說）<br>bag ／ is ／ This ／ her ／ .",
        answer: ["This is her bag.|Her bag is this."],
        topic: POSS, level: "易", explain: "「這是她的書包。」：This is her bag.　所有格 her 放在 bag 前面。" },

      // 七、閱讀測驗
      { section: "七、閱讀測驗（每題 4 分，共 20 分）",
        type: "single", points: 4, passage: "p1", say: "", stem: "Jack 星期幾要和爸爸一起打掃客廳？",
        options: ["星期二", "星期四", "星期五", "星期六"], answer: 3,
        topic: READ, level: "易", explain: "計畫表上 Saturday 寫著 clean the living room with Dad（和爸爸一起打掃客廳），Saturday 是星期六。星期二是打掃自己的臥室。" },
      { type: "single", points: 4, passage: "p1", say: "", stem: "Coco 是 Jack 的什麼人？",
        options: ["姊姊", "妹妹", "同學", "媽媽"], answer: 1,
        topic: READ, level: "中", explain: "Jack 說 My sister Coco is in the third grade.，Coco 是他的 sister；Jack 五年級，Coco 三年級，比他小，所以是妹妹。" },
      { type: "single", points: 4, passage: "p1", say: "", stem: "今天是星期四。Jack 計畫表上的哪一件事，在今天「以前」就已經過去了？",
        options: ["Grandma's birthday", "clean the living room", "music test", "play basketball"], answer: 2,
        topic: READ, level: "難", explain: "music test（音樂考試）在星期一，比星期四早，已經過去了。play basketball 是今天；Grandma's birthday 是星期五、clean the living room 是星期六，都還沒到。" },
      { type: "single", points: 4, passage: "p1", stem: "Which sentence is true?（true 正確的）", wide: true,
        options: ["Coco has art on Monday and Wednesday.", "Jack has a music test on Tuesday.", "Grandma's birthday is on Saturday.", "Jack's favorite subject is art."], answer: 0,
        topic: READ, level: "中", explain: "Jack 說 She has art on Monday and Wednesday.，所以 (A) 對。音樂考試在星期一；奶奶生日在星期五；Jack 最喜歡的是 PE，art 是 Coco 最喜歡的。" },
      { type: "single", points: 4, passage: "p1", say: "", stem: "Jack 說「Tomorrow is Friday.」明天他們家要做什麼？",
        options: ["打掃客廳", "幫奶奶過生日", "考音樂", "打籃球"], answer: 1,
        topic: READ, level: "易", explain: "Tomorrow is Friday. It's Grandma's birthday.，明天星期五是奶奶的生日，他們準備了大蛋糕。打掃客廳是星期六，音樂考試是星期一，打籃球是今天。" }
    ]
  });
})();
