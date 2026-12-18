/* 四年級英語插圖（康軒 Wonder World 3 U3/U4/Review 2） */
(function () {
  const A = window.ART, {svg, g, text, tag, bubble, kid, badge, shadow, O} = A;
  const card = (x, y, w, h) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='12' fill='var(--il-card)' stroke='var(--il-tagline)' stroke-width='1.5'/>`;
  const star = (cx, cy, r, c = '#ffc83d') => { let p = []; for (let i = 0; i < 10; i++) { const a = (i * 36 - 90) * Math.PI / 180, rr = i % 2 ? r * .45 : r; p.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`); } return `<polygon points='${p.join(' ')}' fill='${c}' stroke='${O}' stroke-width='1.4'/>`; };
  const arrow = (x1, y, x2, c = 'var(--mute)') => `<line x1='${x1}' y1='${y}' x2='${x2 - 6}' y2='${y}' stroke='${c}' stroke-width='2.5'/><polygon points='${x2 - 8},${y - 6} ${x2},${y} ${x2 - 8},${y + 6}' fill='${c}'/>`;

  /* 看圖題教室場景：pencil 在 desk 上、book 在 desk 下、box 在 chair 上、ruler 在 box 裡、eraser 在 chair 下 */
  const [bxBack, bxFront] = A.boxParts(54, 36);
  const scene = svg(340, 210,
    `<rect x='0' y='0' width='340' height='210' rx='14' fill='var(--il-wall)'/>`
    + `<path d='M0 184 H340 V196 Q340 210 326 210 H14 Q0 210 0 196Z' fill='var(--il-floor)'/><line x1='0' y1='184' x2='340' y2='184' stroke='var(--il-tagline)' stroke-width='2'/>`
    + `<rect x='130' y='14' width='70' height='46' rx='4' fill='#cfe8ff' stroke='${O}' stroke-width='1.6' opacity='.7'/><line x1='165' y1='14' x2='165' y2='60' stroke='${O}' stroke-width='1.2' opacity='.6'/>`
    + shadow(98, 185, 80, 4) + shadow(259, 185, 50, 4)
    + g(18, 96, A.desk(160, 74))
    + g(50, 84, A.pencil(90))
    + g(70, 170, A.bookFlat(56, 14))
    + g(214, 128, A.chair(90, 56, 80))
    + g(224, 92, bxBack) + g(262, 54, A.ruler(66, 16), ' rotate(90)') + g(224, 92, bxFront)
    + g(238, 162, A.eraser(40, 22))
    + tag(98, 118, 'desk', {fs: 12}) + tag(110, 68, 'pencil') + tag(98, 156, 'book')
    + tag(232, 40, 'ruler') + tag(304, 30, 'chair') + tag(251, 114, 'box', {fs: 12}) + tag(258, 150, 'eraser'),
    'classroom: pencil, desk, book, chair, box, ruler, eraser');

  const clock330 = svg(160, 140, A.clock(80, 70, 64, 3, 30), 'clock');

  /* N0 文具六兄弟 */
  const items = [
    ['pencil', '鉛筆', (x, y) => g(x + 8, y + 26, A.pencil(90))],
    ['pen', '原子筆', (x, y) => g(x + 7, y + 30, A.pen(92))],
    ['eraser', '橡皮擦', (x, y) => g(x + 31, y + 20, A.eraser(44, 26))],
    ['ruler', '尺', (x, y) => g(x + 5, y + 24, A.ruler(96, 18))],
    ['book', '書', (x, y) => g(x + 32, y + 6, A.bookStand(46, 48))],
    ['marker', '麥克筆', (x, y) => g(x + 10, y + 30, A.marker(86))]];
  let n0 = '';
  items.forEach(([en, zh, draw], i) => {
    const x = 4 + (i % 3) * 112, y = 4 + Math.floor(i / 3) * 98;
    n0 += card(x, y, 108, 92) + draw(x, y) + text(x + 54, y + 72, en, {fs: 16, fw: 700}) + text(x + 54, y + 88, zh, {fs: 12, c: 'var(--mute)'});
  });
  const N0 = svg(340, 200, n0, 'pencil pen eraser ruler book marker');

  /* N1 Is this your pen? */
  const N1 = svg(340, 170,
    kid(30, 40, 'a') + bubble(64, 18, 186, 40, 'Is this your pen?', {tail: 'left'}) + g(262, 32, A.pen(70))
    + kid(310, 122, 'b')
    + bubble(118, 82, 160, 34, 'Yes, it is.', {tail: 'right', fill: 'var(--greensoft)', st: 'var(--green)'}) + badge(104, 99, true) + text(90, 104, '是我的', {a: 'end', fs: 13, c: 'var(--mute)'})
    + bubble(118, 126, 160, 34, "No, it's not.", {tail: 'right', fill: 'var(--redsoft)', st: 'var(--red)'}) + badge(104, 143, false) + text(90, 148, '不是我的', {a: 'end', fs: 13, c: 'var(--mute)'}),
    'Is this your pen? Yes, it is. No, it is not.');

  /* N2 in / on / under */
  const [b2Back, b2Front] = A.boxParts(54, 40);
  const panel = (x, body, label) => card(x, 4, 108, 142) + `<line x1='${x + 8}' y1='112' x2='${x + 100}' y2='112' stroke='var(--il-tagline)' stroke-width='2'/>` + body + tag(x + 54, 130, label);
  const N2 = svg(340, 150,
    panel(4, g(31, 72, b2Back) + A.ball(58, 70, 12) + g(31, 72, b2Front), 'in 裡面')
    + panel(116, g(143, 72, A.boxClosed(54, 40)) + A.ball(170, 50, 12), 'on 上面')
    + panel(228, g(242, 56, A.desk(80, 42)) + A.ball(282, 100, 12), 'under 下面'),
    'in, on, under');

  /* N3 Where's the eraser? */
  const N3 = svg(340, 180,
    kid(30, 36, 'b') + bubble(62, 16, 186, 38, "Where's the eraser?", {tail: 'left'})
    + kid(310, 92, 'a') + bubble(112, 72, 178, 38, "It's under the chair.", {tail: 'right', fill: 'var(--greensoft)', st: 'var(--green)'})
    + `<line x1='10' y1='160' x2='120' y2='160' stroke='var(--il-tagline)' stroke-width='2'/>`
    + g(24, 118, A.chair(70, 42, 50)) + g(44, 142, A.eraser(32, 18))
    + text(150, 140, "Where's = Where is", {a: 'start', fs: 13, c: 'var(--mute)'}) + text(150, 162, "It's = It is", {a: 'start', fs: 13, c: 'var(--mute)'}),
    "Where's the eraser? It's under the chair.");

  /* N4 desk chair box */
  const [b4Back, b4Front] = A.boxParts(64, 36);
  const N4 = svg(340, 162,
    `<line x1='4' y1='130' x2='336' y2='130' stroke='var(--il-tagline)' stroke-width='2'/>` + shadow(67, 131, 52) + shadow(185, 131, 34) + shadow(290, 131, 34)
    + g(12, 62, A.desk(110, 54)) + g(150, 84, A.chair(70, 46, 60)) + g(258, 94, b4Back + b4Front)
    + tag(67, 148, 'desk 書桌') + tag(185, 148, 'chair 椅子') + tag(290, 148, 'box 盒子'),
    'desk, chair, box');

  /* N5 N6 魔法 e */
  const magic = (v, pairs) => {
    const hi = (w, e) => w.replace(v, `<tspan fill='var(--blue)'>${v}</tspan>`) + (e ? `<tspan fill='var(--red)'>e</tspan>` : '');
    let t = tag(70, 18, `短母音 ${v}`, {c: 'var(--blue)'}) + tag(270, 18, `長母音 ${v}_e`, {c: 'var(--red)'})
      + `<line x1='158' y1='36' x2='176' y2='14' stroke='${O}' stroke-width='4'/><line x1='158' y1='36' x2='164' y2='29' stroke='#fff' stroke-width='2'/>` + star(178, 12, 9)
      + `<circle cx='192' cy='22' r='2' fill='#ffc83d'/><circle cx='164' cy='8' r='1.6' fill='#ffc83d'/>`;
    pairs.forEach((w, i) => {
      const y = 44 + i * 42;
      t += `<rect x='20' y='${y}' width='100' height='34' rx='10' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.8'/>` + text(70, y + 24, hi(w), {fs: 20, fw: 700, ls: 1})
        + `<rect x='220' y='${y}' width='100' height='34' rx='10' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='1.8'/>` + text(270, y + 24, hi(w, true), {fs: 20, fw: 700, ls: 1})
        + arrow(128, y + 17, 212) + text(170, y + 12, '+ e', {fs: 13, fw: 700, c: 'var(--green)'});
    });
    return svg(340, 172, t, `magic e: ${pairs.join(' ')}`);
  };
  const N5 = magic('o', ['hop', 'not', 'rob']), N6 = magic('u', ['cut', 'cub', 'tub']);

  /* N7 12:30 */
  const N7 = svg(340, 150,
    A.clock(72, 75, 64, 12, 30)
    + bubble(156, 20, 176, 40, 'What time is it?', {tail: 'left'})
    + bubble(156, 76, 176, 40, "It's twelve thirty.", {tail: 'left', fill: 'var(--greensoft)', st: 'var(--green)'})
    + tag(244, 136, '12:30', {fs: 14}),
    "What time is it? It's twelve thirty.");

  /* N8 teen / ty ＋ 天氣 */
  const num = (x, y, n, w, suf, c) => `<rect x='${x}' y='${y}' width='140' height='28' rx='8' fill='var(--il-card)' stroke='var(--il-tagline)' stroke-width='1.5'/>`
    + text(x + 14, y + 19, n, {a: 'start', fs: 15, fw: 900, c: 'var(--mute)'}) + text(x + 46, y + 19, `${w}<tspan fill='${c}'>${suf}</tspan>`, {a: 'start', fs: 16, fw: 700});
  const N8 = svg(340, 204,
    tag(85, 14, '-teen 十幾', {c: 'var(--blue)'}) + tag(255, 14, '-ty 幾十', {c: 'var(--red)'})
    + num(15, 32, '14', 'four', 'teen', 'var(--blue)') + num(15, 66, '15', 'fif', 'teen', 'var(--blue)')
    + num(185, 32, '40', 'for', 'ty', 'var(--red)') + num(185, 66, '50', 'fif', 'ty', 'var(--red)')
    + `<line x1='10' y1='108' x2='330' y2='108' stroke='var(--il-tagline)' stroke-width='1.5' stroke-dasharray='4 4'/>`
    + A.sun(45, 142, 14) + A.cloud(125, 146, 1) + A.rain(210, 146) + A.wind(292, 146)
    + [['sunny', 45], ['cloudy', 125], ['rainy', 210], ['windy', 292]].map(([w, x]) => text(x, 194, w, {fs: 15, fw: 700})).join(''),
    'fourteen fifteen forty fifty; sunny cloudy rainy windy');

  /* N9 閱讀三步驟 */
  const step = (x, n, c, icon, t1, t2) => card(x, 6, 104, 112) + `<circle cx='${x + 18}' cy='24' r='11' fill='${c}'/>` + text(x + 18, 29, n, {fs: 14, fw: 900, c: '#fff'}) + icon + text(x + 52, 92, t1, {fs: 14, fw: 700}) + text(x + 52, 110, t2, {fs: 12, c: 'var(--mute)'});
  const N9 = svg(340, 150,
    step(4, '1', '#2f6fd6', `<circle cx='54' cy='50' r='15' fill='#eaf3ff' stroke='${O}' stroke-width='2.2'/><line x1='65' y1='61' x2='76' y2='72' stroke='${O}' stroke-width='5'/>` + text(54, 56, '?', {fs: 18, fw: 900, c: '#2f6fd6'}), '先看題目', '問誰？在哪？')
    + step(118, '2', '#e0a100', text(170, 56, 'Where', {fs: 17, fw: 700}) + `<ellipse cx='170' cy='50' rx='34' ry='15' fill='none' stroke='#e84a5f' stroke-width='2.4'/>` + g(186, 64, A.pencil(50), ' rotate(-35)'), '圈關鍵字', 'Where → 位置')
    + step(232, '3', '#2e9b5a', `<rect x='266' y='32' width='36' height='42' rx='3' fill='#fffdf6' stroke='${O}' stroke-width='1.8'/>` + [42, 50, 58, 66].map(y => `<line x1='272' y1='${y}' x2='${y === 58 ? 290 : 296}' y2='${y}' stroke='#c7ccd6' stroke-width='2'/>`).join('') + `<rect x='270' y='54' width='24' height='8' rx='2' fill='#ffd24d' opacity='.7'/>` + badge(304, 70, true), '回文章找', '找到再選')
    + arrow(108, 62, 118, 'var(--ink)') + arrow(222, 62, 232, 'var(--ink)')
    + text(170, 140, 'Where → in / on / under　What time → 數字', {fs: 13, c: 'var(--mute)'}),
    'reading: read the question, circle key words, find the answer');

  window.FIGS = window.FIGS || {};
  window.FIGS.g4en = {scene, clock330, notes: [N0, N1, N2, N3, N4, N5, N6, N7, N8, N9]};
})();
