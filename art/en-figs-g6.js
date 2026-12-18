/* 六年級英語插圖（何嘉仁 Super Fun 7） */
(function () {
  const A = window.ART, {svg, g, text, tag, bubble, kid, badge, shadow, O} = A;
  const card = (x, y, w, h, fill = 'var(--il-card)', st = 'var(--il-tagline)') => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='14' fill='${fill}' stroke='${st}' stroke-width='1.8'/>`;
  const chip = (cx, cy, t, fs = 15) => tag(cx, cy, t, {fs, fw: 700});
  const chipRow = (cx, cy, ws, fs = 12) => { const wd = ws.map(w => A.tw(w, fs) + 18), tot = wd.reduce((a, b) => a + b, 0) + 4 * (ws.length - 1); let x = cx - tot / 2; return ws.map((w, i) => { const c = x + wd[i] / 2; x += wd[i] + 4; return chip(c, cy, w, fs); }).join(''); };
  const hl = (w, part, c) => w.replace(part, `<tspan fill='${c}'>${part}</tspan>`);
  const sc = (x, y, s, body) => `<g transform='translate(${x} ${y}) scale(${s})'>${body}</g>`;

  /* 小圖示 */
  const bird = (x, y) => `<path d='M${x - 6} ${y + 14} q-6 8 -2 14 q-6 6 0 12' fill='none' stroke='${O}' stroke-width='1.6'/><polygon points='${x},${y - 16} ${x + 13},${y} ${x},${y + 14} ${x - 13},${y}' fill='#ffb74d' stroke='${O}' stroke-width='1.8'/><polygon points='${x},${y - 16} ${x + 13},${y} ${x},${y}' fill='#e8434f'/><polygon points='${x},${y} ${x - 13},${y} ${x},${y + 14}' fill='#e8434f'/><polygon points='${x},${y - 16} ${x + 13},${y} ${x},${y + 14} ${x - 13},${y}' fill='none' stroke='${O}' stroke-width='1.8'/><path d='M${x} ${y + 14} q-4 6 -6 0' fill='none' stroke='${O}' stroke-width='1.4'/>`;
  const candy = (cx, cy, c = '#ff7aa2') => `<g><path d='M${cx - 14} ${cy} l-10 -8 v16z M${cx + 14} ${cy} l10 -8 v16z' fill='${c}' stroke='${O}' stroke-width='1.6'/><ellipse cx='${cx}' cy='${cy}' rx='15' ry='11' fill='${c}' stroke='${O}' stroke-width='1.8'/><path d='M${cx - 6} ${cy - 10} q6 10 0 20 M${cx + 4} ${cy - 10} q6 10 0 20' fill='none' stroke='#fff' stroke-width='2' opacity='.8'/></g>`;
  const cookie = (cx, cy) => `<g><circle cx='${cx}' cy='${cy}' r='13' fill='#e0a668' stroke='${O}' stroke-width='1.8'/>${[[-5, -4], [4, -6], [5, 4], [-4, 5], [0, 0]].map(([a, b]) => `<circle cx='${cx + a}' cy='${cy + b}' r='1.8' fill='#6b4423'/>`).join('')}</g>`;
  const peach = (cx, cy, r = 13) => `<g><circle cx='${cx}' cy='${cy}' r='${r}' fill='#ffab91' stroke='${O}' stroke-width='1.8'/><path d='M${cx} ${cy - r} q-5 ${r} 0 ${r * 2}' fill='none' stroke='#e57373' stroke-width='1.6'/><path d='M${cx} ${cy - r} q6 -8 12 -4 q-6 6 -12 4z' fill='#4caf50' stroke='${O}' stroke-width='1.2'/></g>`;
  const tomato = (cx, cy, r = 13) => `<g><circle cx='${cx}' cy='${cy}' r='${r}' fill='#ef5350' stroke='${O}' stroke-width='1.8'/><path d='M${cx - 7} ${cy - r + 2} l4 3 l3 -5 l3 5 l4 -3 l-2 6 h-10z' fill='#43a047' stroke='${O}' stroke-width='1.2'/><circle cx='${cx - r * .4}' cy='${cy - r * .1}' r='${r * .2}' fill='#fff' opacity='.5'/></g>`;
  const cherries = (cx, cy) => `<g><path d='M${cx - 7} ${cy} q2 -14 10 -18 M${cx + 7} ${cy} q-2 -12 -4 -18' fill='none' stroke='#6b4423' stroke-width='1.8'/><path d='M${cx + 3} ${cy - 18} q8 -4 10 2 q-6 2 -10 -2z' fill='#4caf50' stroke='${O}' stroke-width='1'/><circle cx='${cx - 7}' cy='${cy + 4}' r='7' fill='#d81b3c' stroke='${O}' stroke-width='1.6'/><circle cx='${cx + 7}' cy='${cy + 4}' r='7' fill='#d81b3c' stroke='${O}' stroke-width='1.6'/></g>`;
  const broccoli = (cx, cy) => `<g><path d='M${cx - 3} ${cy + 2} v12 h6 v-12z' fill='#8bc34a' stroke='${O}' stroke-width='1.4'/><circle cx='${cx - 8}' cy='${cy}' r='7' fill='#43a047' stroke='${O}' stroke-width='1.4'/><circle cx='${cx + 8}' cy='${cy}' r='7' fill='#43a047' stroke='${O}' stroke-width='1.4'/><circle cx='${cx}' cy='${cy - 6}' r='8' fill='#4caf50' stroke='${O}' stroke-width='1.4'/></g>`;
  const burger = (cx, cy) => `<g><path d='M${cx - 14} ${cy - 2} q0 -12 14 -12 q14 0 14 12z' fill='#f0b25a' stroke='${O}' stroke-width='1.6'/><path d='M${cx - 15} ${cy - 2} q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 7 0' fill='#7cc35b' stroke='${O}' stroke-width='1.2'/><rect x='${cx - 14}' y='${cy + 1}' width='28' height='5' rx='2' fill='#7a4a2a' stroke='${O}' stroke-width='1.4'/><rect x='${cx - 14}' y='${cy + 6}' width='28' height='6' rx='3' fill='#f0b25a' stroke='${O}' stroke-width='1.6'/><circle cx='${cx - 4}' cy='${cy - 8}' r='1' fill='#fff'/><circle cx='${cx + 4}' cy='${cy - 9}' r='1' fill='#fff'/></g>`;
  const sandwich = (cx, cy) => `<g><polygon points='${cx - 15},${cy + 10} ${cx + 15},${cy + 10} ${cx},${cy - 12}' fill='#f7d79a' stroke='${O}' stroke-width='1.6'/><path d='M${cx - 12} ${cy + 6} h24' stroke='#7cc35b' stroke-width='3'/><path d='M${cx - 9} ${cy + 1} h18' stroke='#ef5350' stroke-width='2.5'/></g>`;
  const miniGlass = (cx, cy, c) => `<g><path d='M${cx - 9} ${cy - 12} h18 l-2 22 h-14z' fill='#cfe3fb' stroke='${O}' stroke-width='1.6'/><path d='M${cx - 8} ${cy - 5} h16 l-1.4 14 h-13.2z' fill='${c}'/></g>`;
  const miniBottle = (cx, cy) => `<g><rect x='${cx - 3}' y='${cy - 15}' width='6' height='5' fill='#2f6fd6' stroke='${O}' stroke-width='1.2'/><path d='M${cx - 3} ${cy - 10} h6 q7 3 7 9 v12 q0 2 -2 2 h-16 q-2 0 -2 -2 v-12 q0 -6 7 -9z' fill='#ffb347' stroke='${O}' stroke-width='1.6'/></g>`;
  const clerkHat = (cx, cy, r = 16) => `<path d='M${cx - r * .95} ${cy - r * .55} q${r * .95} -${r * .9} ${r * 1.9} 0 h${r * .55} v${r * .2} h-${r * 2.45}z' fill='#2e9b5a' stroke='${O}' stroke-width='1.4'/>`;
  const wedge = (cx, cy, r, a0, a1, fill) => { const p = a => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)].map(v => v.toFixed(1)).join(' '); return `<path d='M${cx} ${cy} L${p(a0)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)} Z' fill='${fill}' stroke='${O}' stroke-width='1.4'/>`; };

  /* N0 字尾 y */
  const N0 = svg(340, 192,
    card(6, 6, 160, 156, 'var(--bluesoft)', 'var(--blue)') + card(174, 6, 160, 156, 'var(--yellowsoft)', 'var(--yellow)')
    + text(86, 30, '一個音節', {fs: 15, fw: 700, c: 'var(--blue)'}) + text(254, 30, '兩個以上音節', {fs: 15, fw: 700})
    + text(70, 68, '/aɪ/', {fs: 28, fw: 700}) + bird(132, 56)
    + text(238, 68, '/i/', {fs: 28, fw: 700}) + candy(296, 58)
    + chip(36, 98, 'cry') + chip(86, 98, 'fly') + chip(136, 98, 'sky') + chip(36, 134, 'my') + chip(86, 134, 'why') + chip(136, 134, 'dry')
    + chip(216, 98, 'jelly') + chip(292, 98, 'candy') + chip(216, 134, 'happy') + chip(292, 134, 'puppy')
    + text(170, 182, '大原則；例外：July、butterfly 字尾也唸 /aɪ/', {fs: 12, c: 'var(--mute)'}),
    'final y: cry fly sky my why dry; jelly candy happy puppy');

  /* N1 oi / oy、N2 ou / ow */
  const pair = (head, L, R) => svg(340, 182,
    tag(170, 16, head, {fs: 14, c: 'var(--red)'})
    + card(6, 32, 158, 144) + card(176, 32, 158, 144)
    + text(85, 64, L.big, {fs: 30, fw: 900, c: 'var(--blue)'}) + text(255, 64, R.big, {fs: 30, fw: 900, c: 'var(--green)'})
    + L.icon + text(112, 104, L.word, {fs: 20, fw: 700}) + R.icon + text(286, 104, R.word, {fs: 20, fw: 700})
    + chipRow(85, 134, L.chips) + chipRow(255, 134, R.chips)
    + text(85, 166, L.note, {fs: 12, c: 'var(--mute)'}) + text(255, 166, R.note, {fs: 12, c: 'var(--mute)'}),
    `${L.big} ${R.big}`);
  const N1 = pair('oi ＝ oy ＝ /ɔɪ/',
    {big: 'oi', icon: A.coin(46, 98, 16), word: hl('coin', 'oi', 'var(--blue)'), chips: ['oil', 'noise', 'point'], note: '多半在字首或字中'},
    {big: 'oy', icon: A.toyCar(196, 86), word: hl('toy', 'oy', 'var(--green)'), chips: ['boy', 'soy', 'joy'], note: '多半在字的最後'});
  const N2 = pair('ou、ow 常唸 /aʊ/',
    {big: 'ou', icon: A.cloud(46, 100, .9, '#e6ecf4'), word: hl('cloud', 'ou', 'var(--blue)'), chips: ['house', 'mouth', 'out'], note: 'mouse、house…'},
    {big: 'ow', icon: sc(178, 70, .72, A.cow(54, 30)), word: hl('cow', 'ow', 'var(--green)'), chips: ['how', 'down', 'brown'], note: 'town、down…'});

  /* N3 複數變身 */
  const rows = [
    [A.apple(28, 28, 12), '一般加 s', 'apple → apple<tspan fill="var(--red)">s</tspan>　egg → egg<tspan fill="var(--red)">s</tspan>', 'var(--greensoft)'],
    [peach(28, 76), 'ch, sh, x 加 es', 'peach → peach<tspan fill="var(--red)">es</tspan>　box → box<tspan fill="var(--red)">es</tspan>', 'var(--yellowsoft)'],
    [tomato(28, 124), '有些 o 加 es', 'tomato → tomato<tspan fill="var(--red)">es</tspan>', 'var(--bluesoft)'],
    [cherries(28, 172), '子音＋y：y 改 ies', 'cherry → cherr<tspan fill="var(--red)">ies</tspan>', 'var(--il-card)']];
  const N3 = svg(340, 200, rows.map(([ic, rule, ex, bg], i) => {
    const y = 6 + i * 48;
    return `<rect x='4' y='${y}' width='332' height='42' rx='10' fill='${bg}' stroke='var(--il-tagline)' stroke-width='1.2'/>` + ic
      + text(52, y + 18, rule, {a: 'start', fs: 14, fw: 700}) + text(52, y + 35, ex.replace(/"/g, "'"), {a: 'start', fs: 13})
      + (i === 2 ? text(328, y + 35, '例外：piano → pianos', {a: 'end', fs: 11, c: 'var(--mute)'}) : '');
  }).join(''), 'plurals: apples, peaches, tomatoes, cherries');

  /* N4 量詞 */
  const cols = [
    [A.bottle(25, 36, '#cfe8ff', 64), 'a bottle of', 'water'],
    [A.glass(107, 44, '#ffb347'), 'a glass of', 'juice'],
    [A.bowl(212, 74), 'a bowl of', 'rice'],
    [A.cup(276, 58), 'a cup of', 'tea']];
  const N4 = svg(340, 176,
    `<rect x='4' y='100' width='332' height='8' rx='4' fill='#d9a066' stroke='${O}' stroke-width='1.4'/>`
    + cols.map(([ic, a, b], i) => { const cx = [42, 125, 212, 299][i]; return ic + text(cx, 128, a, {fs: 14, fw: 700}) + text(cx, 146, b, {fs: 14, c: 'var(--mute)'}); }).join('')
    + text(170, 170, '兩杯：two glass<tspan fill="var(--red)">es</tspan> of juice（juice 不加 s）'.replace(/"/g, "'"), {fs: 13}),
    'a bottle of water, a glass of juice, a bowl of rice, a cup of tea');

  /* N5 How many / How much */
  const N5 = svg(340, 182,
    card(6, 6, 160, 170, 'var(--greensoft)', 'var(--green)') + card(174, 6, 160, 170, 'var(--yellowsoft)', 'var(--yellow)')
    + text(86, 32, 'How many', {fs: 19, fw: 900}) + text(254, 32, 'How much', {fs: 19, fw: 900})
    + text(86, 52, '＋可數複數', {fs: 13, c: 'var(--mute)'}) + text(254, 52, '＋不可數／問價錢', {fs: 13, c: 'var(--mute)'})
    + A.egg(56, 90) + A.egg(86, 90) + A.egg(116, 90)
    + A.carton(196, 58) + A.priceTag(252, 82, '$60')
    + text(86, 144, 'How many eggs', {fs: 14, fw: 700}) + text(86, 164, 'do you need?', {fs: 14, fw: 700})
    + text(254, 144, 'How much milk?', {fs: 14, fw: 700}) + text(254, 164, 'How much is it?', {fs: 14, fw: 700}),
    'How many eggs? How much milk? How much is it?');

  /* N6 some / any */
  const sa = [
    ['a', 'I have <tspan fill="var(--green)">some</tspan> eggs.', '肯定句', 'var(--greensoft)', 'var(--green)'],
    ['a', 'Would you like <tspan fill="var(--green)">some</tspan> tea?', '請客', 'var(--greensoft)', 'var(--green)'],
    ['b', 'I don\'t have <tspan fill="var(--blue)">any</tspan> juice.', '否定句', 'var(--bluesoft)', 'var(--blue)'],
    ['b', 'Do you have <tspan fill="var(--blue)">any</tspan> bananas?', '問句', 'var(--bluesoft)', 'var(--blue)']];
  const N6 = svg(340, 194, sa.map(([k, t, lab, f, s], i) => {
    const y = 6 + i * 47;
    return kid(24, y + 19, k, 17) + bubble(52, y, 216, 38, t.replace(/"/g, "'"), {tail: 'left', fill: f, st: s, fs: 14})
      + tag(306, y + 19, lab, {fs: 13, c: s});
  }).join(''), 'some and any');

  /* N7 購物四句話 */
  const shop = [
    ['clerk', 'Can I help you?'], ['me', "I'd like a sandwich."], ['me', 'How much is it?'], ['clerk', "It's 45 dollars."]];
  const N7 = svg(340, 200,
    shop.map(([who, t], i) => {
      const y = 6 + i * 46;
      return who === 'clerk'
        ? kid(24, y + 19, 'b', 16) + clerkHat(24, y + 19 - 8) + bubble(50, y, 196, 36, t, {tail: 'left', fs: 14}) + text(24, y + 46, '店員', {fs: 11, c: 'var(--mute)'})
        : kid(316, y + 19, 'a', 16) + bubble(94, y, 196, 36, t, {tail: 'right', fill: 'var(--yellowsoft)', st: 'var(--yellow)', fs: 14}) + text(316, y + 46, '我', {fs: 11, c: 'var(--mute)'});
    }).join('') + sandwich(70, 72) + A.priceTag(262, 150, '$45'),
    "Can I help you? I'd like a sandwich. How much is it? It's 45 dollars.");

  /* N8 健康餐盤 */
  const N8 = svg(340, 190,
    `<circle cx='92' cy='100' r='72' fill='#000' opacity='.08'/><circle cx='90' cy='96' r='72' fill='#ffffff' stroke='${O}' stroke-width='2'/>`
    + wedge(90, 96, 60, 0, 130, '#dff3e4') + wedge(90, 96, 60, 130, 230, '#ffe9d6') + wedge(90, 96, 60, 230, 360, '#fff3cf')
    + broccoli(122, 82) + A.apple(90, 136, 13)
    + A.egg(60, 72, .85) + `<ellipse cx='72' cy='94' rx='12' ry='6' fill='#fffdf6' stroke='${O}' stroke-width='1.2'/><path d='M44 88 q8 -6 14 0 q-2 8 -14 0z' fill='#c97b4a' stroke='${O}' stroke-width='1.2'/>`
    + tag(57, 14, 'rice, meat, eggs', {fs: 12}) + tag(150, 14, 'vegetables', {fs: 12}) + tag(90, 178, 'fruit', {fs: 12})
    + badge(214, 40, true) + text(232, 45, 'Eat more:', {a: 'start', fs: 15, fw: 700, c: 'var(--green)'}) + text(206, 68, 'fruit, vegetables', {a: 'start', fs: 14})
    + badge(214, 106, false) + text(232, 111, 'Eat less:', {a: 'start', fs: 15, fw: 700, c: 'var(--red)'}) + text(206, 134, 'candy, cookies', {a: 'start', fs: 14})
    + candy(236, 162, '#b388ff') + cookie(278, 162),
    'healthy plate');

  /* Q11 四顆蘋果 */
  const apples = svg(340, 120,
    `<rect x='4' y='94' width='332' height='14' rx='5' fill='#d9a066' stroke='${O}' stroke-width='1.6'/><rect x='8' y='97' width='324' height='3' rx='1.5' fill='#fff' opacity='.35'/>`
    + [70, 140, 210, 280].map(x => shadow(x, 94, 20, 3) + A.apple(x, 68, 24)).join(''),
    'apples on a table');

  /* 菜單（Q39、Q40；品名與價錢不可改） */
  const menuRows = [
    [burger, 'hamburger', '60'], [sandwich, 'sandwich', '45'], [(x, y) => miniGlass(x, y, '#ffffff'), 'a glass of milk', '25'],
    [miniBottle, 'a bottle of juice', '30'], [(x, y) => A.apple(x, y + 1, 11), 'apple', '15']];
  const menu = svg(340, 246,
    `<rect x='12' y='12' width='320' height='230' rx='16' fill='#000' opacity='.1'/>`
    + `<rect x='8' y='6' width='324' height='232' rx='16' fill='var(--il-card)' stroke='${O}' stroke-width='2'/>`
    + `<path d='M8 22 q0 -16 16 -16 h292 q16 0 16 16 v26 h-324z' fill='#e8434f' stroke='${O}' stroke-width='2'/>`
    + `<path d='M8 48 ${Array.from({length: 18}, (_, i) => `q9 10 18 0`).join(' ')}' fill='#e8434f' stroke='${O}' stroke-width='1.6'/>`
    + text(170, 36, 'Happy Snack Shop　MENU', {fs: 18, fw: 900, c: '#fff'})
    + menuRows.map(([ic, name, p], i) => {
      const y = 82 + i * 34;
      return ic(36, y - 5) + text(60, y, name, {a: 'start', fs: 16, fw: 700})
        + `<line x1='${60 + A.tw(name, 16) + 10}' y1='${y - 4}' x2='232' y2='${y - 4}' stroke='var(--il-tagline)' stroke-width='2' stroke-dasharray='2 5'/>`
        + text(318, y, `${p} dollars`, {a: 'end', fs: 16, fw: 700});
    }).join(''),
    'menu: hamburger 60, sandwich 45, a glass of milk 25, a bottle of juice 30, apple 15 dollars');

  window.FIGS = window.FIGS || {};
  window.FIGS.g6en = {apples, menu, notes: [N0, N1, N2, N3, N4, N5, N6, N7, N8]};
})();
