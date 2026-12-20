(function () {
  /* 畫圖小工具：屬性用單引號、顏色用 CSS 變數 */
  const svg = (w, h, s) => `<svg viewBox='0 0 ${w} ${h}' width='${w}' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'>${s}</svg>`;
  const tx = (x, y, s, o) => `<text x='${x}' y='${y}' font-size='${(o && o.s) || 14}' fill='var(--${(o && o.c) || 'ink'})' text-anchor='${(o && o.a) || 'middle'}'${o && o.b ? " font-weight='700'" : ''}>${s}</text>`;
  const wire = d => `<path d='${d}' fill='none' stroke='var(--ink)' stroke-width='2.2' stroke-linejoin='round'/>`;
  const dot = (x, y) => `<circle cx='${x}' cy='${y}' r='2.8' fill='var(--ink)'/>`;
  /* 燈泡加燈座：左接點 (x-18, y+18)、右接點 (x+18, y+18) */
  const bulb = (x, y) => `<circle cx='${x}' cy='${y}' r='11' fill='var(--paper)' stroke='var(--ink)' stroke-width='1.5'/><path d='M${x - 4} ${y + 4} L${x - 2} ${y - 3} L${x} ${y + 2} L${x + 2} ${y - 3} L${x + 4} ${y + 4}' fill='none' stroke='var(--mute)' stroke-width='1.2'/><rect x='${x - 6}' y='${y + 9}' width='12' height='6' fill='var(--line)' stroke='var(--ink)'/><rect x='${x - 18}' y='${y + 15}' width='36' height='7' rx='2' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.2'/>` + dot(x - 18, y + 18) + dot(x + 18, y + 18);
  /* 電池本體左邊 x、寬 w、中線 y；rev=true 時正極（凸點）朝左 */
  const bat = (x, y, w, rev) => `<rect x='${x}' y='${y - 8}' width='${w}' height='16' rx='2' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.5'/><rect x='${rev ? x - 4 : x + w}' y='${y - 3}' width='4' height='6' fill='var(--line)' stroke='var(--ink)'/>` + tx(rev ? x + 8 : x + w - 8, y + 4.5, '+', {s: 13, c: 'red', b: 1}) + tx(rev ? x + w - 8 : x + 8, y + 4.5, '−', {s: 13, c: 'blue', b: 1});
  const at = (x, y, s) => `<g transform='translate(${x} ${y})'>${s}</g>`;
  const arrow = (x1, y1, x2, y2, c, dash) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (r, t) => `${(x2 + r * Math.cos(a + t)).toFixed(1)} ${(y2 + r * Math.sin(a + t)).toFixed(1)}`;
    return `<line x1='${x1}' y1='${y1}' x2='${x2}' y2='${y2}' stroke='var(--${c})' stroke-width='2.4'${dash ? " stroke-dasharray='6 4'" : ''}/><path d='M${p(5, 0)} L${p(-7, 0.75)} L${p(-7, -0.75)} Z' fill='var(--${c})'/>`;
  };

  /* 第 15 題：四根管子 */
  const tubeRow = (n, y, d, extra) => tx(16, y + 5, n, {b: 1}) +
    `<ellipse cx='58' cy='${y}' rx='14' ry='8' fill='var(--paper)' stroke='var(--ink)' stroke-width='1.5'/><circle cx='61' cy='${y}' r='4' fill='var(--ink)'/>` +
    `<path d='${d}' fill='none' stroke='var(--ink)' stroke-width='17'/><path d='${d}' fill='none' stroke='var(--bluesoft)' stroke-width='13'/>` + (extra || '') +
    `<circle cx='258' cy='${y}' r='10' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.5'/>`;
  const tubes = svg(330, 250, tx(58, 18, '眼睛', {s: 13}) + tx(258, 18, '亮燈泡', {s: 13}) +
    tubeRow('甲', 58, 'M85 58 Q158 -2 232 58') + tubeRow('乙', 112, 'M85 112 C135 62 182 162 232 112') + tubeRow('丙', 168, 'M85 168 H232') +
    tubeRow('丁', 216, 'M85 216 H232', `<rect x='146' y='209.5' width='26' height='13' fill='var(--mute)'/>`) + tx(159, 243, '中間塞滿黏土', {s: 13}));

  /* 第 16 題：木棒頂端 (180,90)、影子尖端 (250,150)；丙 (96,18) 在同一直線上 */
  const lamp = (x, y, n, lx, ly) => `<circle cx='${x}' cy='${y}' r='9' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.5'/>` + tx(lx, ly, n, {b: 1, s: 15});
  const shadow = svg(340, 180, `<line x1='40' y1='150' x2='320' y2='150' stroke='var(--mute)' stroke-width='2'/><line x1='180' y1='153' x2='250' y2='153' stroke='var(--ink)' stroke-width='7'/><rect x='177' y='90' width='6' height='60' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.5'/>` +
    tx(160, 126, '木棒', {a: 'end'}) + tx(218, 175, '影子') + lamp(264, 18, '甲', 284, 23) + lamp(180, 18, '乙', 200, 23) + lamp(96, 18, '丙', 76, 23) + lamp(300, 88, '丁', 320, 93));

  /* 第 18 題：入射 (90,40)→(180,130)，反射 (180,130)→(270,40)，左右對稱 */
  const mirror = svg(340, 215, `<rect x='105' y='131' width='150' height='7' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.3'/>` + tx(96, 141, '鏡子', {a: 'end'}) +
    arrow(90, 40, 177, 127, 'red') + tx(112, 34, '射來的光', {a: 'start', c: 'red'}) +
    arrow(180, 130, 236, 186, 'blue', 1) + tx(252, 198, '甲', {b: 1, s: 15}) + arrow(180, 128, 267, 41, 'blue', 1) + tx(284, 40, '乙', {b: 1, s: 15}) +
    arrow(184, 126, 300, 126, 'blue', 1) + tx(320, 131, '丙', {b: 1, s: 15}) + arrow(162, 126, 80, 44, 'blue', 1) + tx(64, 44, '丁', {b: 1, s: 15}));

  /* 第 22 題：燈座接點 (62,46)、(98,46)；電池負極 (58,100)、正極 (106,100) */
  const cell = (n, s) => bulb(80, 28) + bat(58, 100, 44) + s + tx(80, 142, n, {b: 1, s: 15});
  const four = svg(340, 300,
    at(0, 0, cell('甲', wire('M106 100 H140 V46 H98') + wire('M106 100 V120 H20 V46 H62') + dot(106, 100))) +
    at(170, 0, cell('乙', wire('M106 100 H140 V46 H98') + wire('M62 46 H20 V100 H34') + dot(34, 100))) +
    at(0, 150, cell('丙', wire('M58 100 H20 V46 H62') + wire('M106 100 H140 V86') + wire('M140 58 V46 H98') + dot(140, 86) + dot(140, 58) + wire('M140 86 L156 64'))) +
    at(170, 150, cell('丁', wire('M58 100 H20 V46 H62') + wire('M106 100 H140 V46 H98'))));

  /* 第 24 題：甲＝正極對正極；乙＝正極接負極（串聯） */
  const two = svg(340, 152,
    at(0, 0, bulb(80, 28) + bat(37, 100, 36) + bat(91, 100, 36, true) + wire('M77 100 H87') + wire('M37 100 H15 V46 H62') + wire('M127 100 H145 V46 H98') + tx(80, 142, '甲', {b: 1, s: 15})) +
    at(175, 0, bulb(80, 28) + bat(37, 100, 36) + bat(87, 100, 36) + wire('M77 100 H87') + wire('M37 100 H15 V46 H62') + wire('M127 100 H145 V46 H98') + tx(80, 142, '乙', {b: 1, s: 15})));

  /* 第 26 題：兩燈泡並聯，開關只在乙那條支路，開關切開 */
  const branch = svg(310, 185, bulb(130, 22) + bulb(130, 88) + bat(108, 160, 44) +
    wire('M108 160 H50 V40 H112') + wire('M50 106 H112') + dot(50, 106) +
    wire('M156 160 H225 V40 H148') + wire('M148 106 H170') + wire('M202 106 H225') + dot(225, 106) + dot(170, 106) + dot(202, 106) + wire('M170 106 L194 86') +
    tx(186, 128, '開關', {s: 13}) + tx(238, 45, '燈泡甲', {a: 'start'}) + tx(238, 111, '燈泡乙', {a: 'start'}));

  /* ── 填代號題的圖 ── */
  const ln = (x1, y1, x2, y2, w, c) => `<line x1='${x1}' y1='${y1}' x2='${x2}' y2='${y2}' stroke='var(--${c || 'ink'})' stroke-width='${w || 1.8}' stroke-linecap='round'/>`;
  const name = (x, y, s) => tx(x, y, s, {b: 1, s: 15});
  const ear = (x, y) => `<circle cx='${x}' cy='${y}' r='12' fill='var(--paper)' stroke='var(--ink)' stroke-width='1.5'/>` + tx(x, y + 5, '耳');
  /* 鐵欄杆：丁的耳朵貼在欄杆右端 (200,70) */
  const rail = svg(340, 190, `<rect x='225' y='132' width='110' height='48' fill='var(--bluesoft)'/>` + ln(5, 130, 222, 130, 3, 'mute') + ln(225, 132, 335, 132, 1.5, 'blue') +
    ln(50, 70, 50, 130, 5, 'mute') + ln(115, 70, 115, 130, 5, 'mute') + ln(180, 70, 180, 130, 5, 'mute') + ln(30, 70, 200, 70, 7, 'mute') + tx(82, 106, '鐵欄杆', {s: 13}) +
    `<path d='M24 58 q-9 12 0 24 M16 52 q-13 18 0 36' fill='none' stroke='var(--red)' stroke-width='2'/>` + tx(36, 46, '敲這裡', {c: 'red', s: 13}) +
    ear(125, 28) + name(148, 33, '甲') + ear(285, 158) + name(308, 163, '乙') + tx(248, 163, '池水', {s: 13}) + ear(290, 50) + name(313, 55, '丙') + ear(215, 70) + name(238, 75, '丁'));
  /* 路燈 (170,18)、地面 145、木棒高 30：影子長＝水平距離×0.3，丙故意畫反 */
  const stick = (x, d, n) => ln(x, 147, x + d, 147, 6) + `<rect x='${x - 3}' y='115' width='6' height='30' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.4'/>` + name(x, 172, n);
  const poles = svg(340, 180, ln(10, 145, 330, 145, 2, 'mute') + ln(170, 26, 170, 145, 4, 'mute') + `<circle cx='170' cy='18' r='11' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.5'/>` + tx(192, 23, '路燈', {a: 'start'}) +
    stick(60, -33, '甲') + stick(110, -18, '乙') + stick(225, -17, '丙') + stick(280, 33, '丁'));
  /* 看見月亮：太陽、月亮、地球 */
  const moon = svg(330, 222, `<circle cx='45' cy='165' r='22' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.5'/>` + tx(45, 206, '太陽') + `<circle cx='252' cy='44' r='16' fill='var(--paper)' stroke='var(--ink)' stroke-width='1.5'/>` + tx(276, 34, '月亮', {a: 'start'}) +
    `<circle cx='252' cy='186' r='20' fill='var(--greensoft)' stroke='var(--ink)' stroke-width='1.5'/>` + tx(252, 191, '地球', {s: 13}) + tx(278, 206, '小晴', {a: 'start', s: 13}) +
    arrow(66, 144, 226, 40, 'red') + name(136, 82, '甲') + arrow(234, 60, 78, 162, 'red') + name(178, 132, '丁') + arrow(242, 160, 242, 70, 'red') + name(224, 124, '乙') + arrow(262, 66, 262, 156, 'red') + name(282, 118, '丙'));
  /* 手電筒：甲是按鈕開關 */
  const torch = svg(320, 158, `<path d='M110 50 L72 34 V116 L110 100 Z' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.5'/><rect x='110' y='50' width='180' height='50' rx='5' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.5'/>` + ln(72, 34, 72, 116, 4, 'mute') +
    `<rect x='170' y='41' width='34' height='9' rx='3' fill='var(--red)' stroke='var(--ink)'/><circle cx='94' cy='75' r='9' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.5'/><rect x='103' y='70' width='9' height='10' fill='var(--line)' stroke='var(--ink)'/>` + bat(124, 75, 70, true) + bat(204, 75, 70, true) +
    ln(187, 40, 187, 24, 1.2, 'mute') + name(187, 18, '甲') + ln(94, 85, 94, 132, 1.2, 'mute') + name(94, 150, '乙') + ln(240, 84, 240, 132, 1.2, 'mute') + name(240, 150, '丙') + ln(70, 75, 46, 75, 1.2, 'mute') + name(34, 80, '丁'));
  /* 線頭要接到燈座右接點 (178,58) 才會經過燈泡 */
  const loose = svg(330, 190, bulb(160, 40) + bat(130, 150, 50) + wire('M130 150 H50 V58 H142') + wire('M184 150 H280 V112') + `<circle cx='280' cy='110' r='5' fill='var(--red)'/>` + tx(280, 96, '線頭', {c: 'red'}) +
    dot(50, 104) + name(30, 109, '甲') + name(200, 63, '乙') + dot(130, 150) + name(122, 178, '丙') + ln(152, 32, 120, 24, 1.2, 'mute') + name(108, 29, '丁'));
  /* 兩樣東西接成一串 */
  const slot = (x, s) => `<rect x='${x}' y='32' width='62' height='28' rx='4' fill='var(--paper)' stroke='var(--ink)' stroke-dasharray='4 3'/>` + tx(x + 31, 51, s, {s: 13});
  const twin = svg(330, 150, bulb(80, 28) + bat(58, 125, 44) + wire('M58 125 H15 V46 H62') + wire('M98 46 H145') + slot(145, '東西一') + wire('M207 46 H225') + slot(225, '東西二') + wire('M287 46 H310 V125 H106'));
  /* 甲並聯、乙電池串聯、丙燈泡串聯（一個在下面）、丁只有一個燈泡 */
  const join = svg(340, 345,
    at(0, 0, bulb(80, 20) + bulb(80, 70) + bat(58, 130, 44) + wire('M58 130 H15 V38 H62') + wire('M62 88 H15') + wire('M106 130 H145 V38 H98') + wire('M98 88 H145') + dot(15, 88) + dot(145, 88) + name(80, 164, '甲')) +
    at(175, 0, bulb(80, 28) + bat(37, 130, 36) + bat(87, 130, 36) + wire('M77 130 H87') + wire('M37 130 H15 V46 H62') + wire('M127 130 H145 V46 H98') + name(80, 164, '乙')) +
    at(0, 175, bulb(80, 28) + bulb(112, 112) + bat(30, 130, 40) + wire('M30 130 H15 V46 H62') + wire('M74 130 H94') + wire('M130 130 H145 V46 H98') + name(80, 164, '丙')) +
    at(175, 175, bulb(80, 28) + bat(58, 130, 44) + wire('M58 130 H15 V46 H62') + wire('M106 130 H145 V46 H98') + name(80, 164, '丁')));
  /* 小晴家平面圖 */
  const room = (x, y, w, n, a, b, c) => `<rect x='${x}' y='${y}' width='${w}' height='100' fill='var(--${c})' stroke='var(--ink)' stroke-width='1.8'/>` + name(x + w / 2, y + 25, n) + tx(x + w / 2, y + 55, a) + tx(x + w / 2, y + 80, b);
  const house = svg(345, 210, room(5, 5, 112, '甲　客廳', '全家在看電視', '電視開著', 'paper') + room(117, 5, 112, '乙　廚房', '沒有人', '電燈亮著', 'paper') + room(229, 5, 112, '丙　浴室', '沒有人', '電燈關著', 'paper') +
    room(5, 105, 168, '丁　書房', '沒有人', '電腦和電扇開著', 'paper') + room(173, 105, 168, '戊　臥室', '沒有人', '冷氣開著，窗戶沒關', 'paper'));

  (window.SETS = window.SETS || []).push({
    grade: 4, subject: "science", key: "2",
    title: "期末考模擬卷（第二份）", scope: "第三單元 有趣的聲光現象、第四單元 好玩的電路", minutes: 40,
    questions: [
      {section: "一、是非題（每題 2 分，共 20 分）", type: "tf", points: 2, level: "易", topic: "聲音的產生", stem: "敲響音叉後，馬上把音叉輕輕碰一下水面，會濺起水花。這表示發出聲音的音叉正在振動。", answer: true, explain: "會發出聲音的音叉正在快速來回振動，所以碰到水面會把水濺起來。"},
      {type: "tf", points: 2, level: "中", topic: "聲音的產生", stem: "把收音機的音量轉大聲時，喇叭的振動會變小。", answer: false, explain: "聲音變大，是因為振動變大。音量轉大聲時，喇叭的振動也會變大。"},
      {type: "tf", points: 2, level: "中", topic: "聲音的傳播", stem: "月球上幾乎沒有空氣。兩位太空人隔著一段距離站著，不用無線電，只要大聲喊，就能聽到對方的聲音。", answer: false, explain: "聲音要靠物質來傳播。月球上幾乎沒有空氣可以傳聲，所以太空人要用無線電通話。"},
      {type: "tf", points: 2, level: "易", topic: "光的直線前進", stem: "陽光從窗簾的小縫射進有灰塵的房間，看起來是一道直直的光，這表示光會沿著直線前進。", answer: true, explain: "灰塵把光的路線顯現出來，我們看到的光是直直的，表示光沿著直線前進。"},
      {type: "tf", points: 2, level: "中", topic: "看見物體與光的反射", stem: "在完全沒有光的房間裡，只要眼睛睜得夠大，就能看見桌上的白紙。", answer: false, explain: "白紙自己不會發光，要有光照到白紙，再反射到眼睛，才看得見。完全沒有光時，眼睛睜再大也看不到。"},
      {type: "tf", points: 2, level: "易", topic: "聲與光的應用", stem: "有些路口的行人號誌除了燈號，還會發出提示聲，可以幫助看不清楚燈號的人過馬路。", answer: true, explain: "用聲音傳達訊息，看不清楚燈號的人也能知道什麼時候可以過馬路。"},
      {type: "tf", points: 2, level: "易", topic: "通路與斷路", stem: "只用一條電線把電池的正極和燈泡連起來，電池的負極什麼都沒接，燈泡也會亮。", answer: false, explain: "電要從電池出發，經過燈泡，再回到電池。負極沒有接，路就沒有接成一圈，燈泡不會亮。"},
      {type: "tf", points: 2, level: "易", topic: "導體與絕緣體", stem: "電線裡面用銅線，外面包一層塑膠，是因為銅容易導電，塑膠不容易導電。", answer: true, explain: "銅線讓電通過；外面的塑膠不容易導電，可以保護我們不會觸電。"},
      {type: "tf", points: 2, level: "中", topic: "燈泡的串聯與並聯", stem: "一個電路把兩個燈泡和一個開關全部串聯起來。把開關切開後，兩個燈泡會一起熄滅。", answer: true, explain: "串聯的電路只有一條路。開關切開，路就斷了，兩個燈泡都不會亮。"},
      {type: "tf", points: 2, level: "易", topic: "用電安全與節約", stem: "拔插頭的時候，要抓住電線用力拉，這樣最安全。", answer: false, explain: "用力拉電線，裡面的銅線可能會斷掉或露出來，很危險。要用手捏住插頭再拔。"},

      {section: "二、選擇題（每題 3 分，共 54 分）", points: 3, level: "易", topic: "聲音的產生", stem: "音樂課時，佑佑敲了一下三角鐵，聲音一直響。他想讓聲音馬上停下來，怎麼做最有效？", options: ["把三角鐵舉高一點", "用手緊緊握住三角鐵", "把教室的燈關掉", "再敲一下三角鐵"], answer: 1, explain: "用手握住三角鐵，它就不能再振動；振動停了，聲音也就停了。"},
      {points: 3, level: "難", topic: "聲音的產生", stem: "小晴想知道「撥橡皮筋的力氣大小，會不會影響聲音的大小」。下列哪一種做法最公平？", options: ["一條粗橡皮筋輕輕撥，一條細橡皮筋用力撥", "同一條橡皮筋，拉長時用力撥，放短時輕輕撥", "兩條不同的橡皮筋，都用一樣的力氣撥", "同一條橡皮筋拉一樣長，一次輕輕撥，一次用力撥"], answer: 3, wide: true, explain: "想知道力氣的影響，就只能改變「力氣」。橡皮筋的粗細和拉的長度都要一樣，比較才公平。"},
      {points: 3, level: "易", topic: "聲音的傳播", stem: "水上芭蕾選手把頭埋進水裡，還是聽得到「放在水裡的喇叭」播出的音樂。這說明聲音可以透過哪一種物質傳播？", options: ["液體", "光", "電", "影子"], answer: 0, explain: "水是液體。喇叭和選手的耳朵都在水裡，音樂是透過水傳過去的。"},
      {points: 3, level: "中", topic: "聲音的傳播", stem: "下列哪一種情形，聲音主要是透過「空氣」傳到耳朵的？", options: ["站在操場上，聽到司令台上的人說話", "耳朵貼著桌面，聽到另一頭輕輕敲桌子", "潛到水裡，聽到水中兩顆石頭相敲", "用棉線拉緊的傳聲筒，聽到同學說悄悄話"], answer: 0, wide: true, explain: "操場上說話的人和我們中間是空氣。桌面和棉線是固體，水是液體。"},
      {points: 3, level: "中", topic: "光的直線前進", stem: "如下圖，四根不透光的管子，右邊都放了一顆亮燈泡。眼睛從左邊的管口往裡面看，透過哪一根管子看得到亮燈泡？", fig: tubes, options: ["甲", "乙", "丙", "丁"], answer: 2, explain: "光沿著直線前進，所以管子要直、中間也不能擋住。甲、乙是彎的，丁被黏土塞住，只有丙看得到。"},
      {points: 3, level: "中", topic: "光的直線前進", stem: "如下圖，地上直立一根木棒。只打開其中一盞燈時，木棒的影子出現在木棒的右邊。打開的是哪一盞燈？", fig: shadow, options: ["甲", "乙", "丙", "丁"], answer: 2, explain: "影子會出現在背對光的那一邊。影子在右邊，表示光從左邊照過來，所以是丙燈。"},
      {points: 3, level: "難", topic: "光的直線前進", stem: "阿哲把手電筒和牆固定不動，只移動中間的玩偶，並量出牆上影子的高度，結果如下表。根據結果，下列哪一個說法正確？", fig: "<table><tr><th>玩偶和手電筒的距離</th><td>20 公分</td><td>30 公分</td><td>40 公分</td></tr><tr><th>影子的高度</th><td>30 公分</td><td>20 公分</td><td>15 公分</td></tr></table>", options: ["玩偶離手電筒越遠，影子越大", "玩偶離手電筒越遠，影子越小", "玩偶移動時，影子的大小都不變", "玩偶離手電筒 40 公分時，影子最大"], answer: 1, wide: true, explain: "距離從 20 公分變成 40 公分，影子從 30 公分縮小成 15 公分，所以玩偶離手電筒越遠，影子越小。"},
      {points: 3, level: "中", topic: "看見物體與光的反射", stem: "如下圖，一道光斜斜照到平放的鏡子上。光碰到鏡子後，會往哪個方向前進？", fig: mirror, options: ["甲", "乙", "丙", "丁"], answer: 1, explain: "光碰到鏡子會反射。光從左上方斜斜照下來，就會往右上方反射出去，所以是乙。光不會穿過鏡子，也不會貼著鏡面走。"},
      {points: 3, level: "易", topic: "看見物體與光的反射", stem: "下列哪一組物體，<b>兩個都</b>是自己會發光的？", options: ["月亮、太陽", "鏡子、亮著的手電筒", "白紙、點燃的蠟燭", "太陽、點燃的蠟燭"], answer: 3, explain: "太陽和點燃的蠟燭都會自己發光。月亮、鏡子、白紙自己不會發光，只能反射別的光。"},
      {points: 3, level: "中", topic: "看見物體與光的反射", stem: "晚上，腳踏車後面的反光片（不用裝電池）被汽車的燈照到時，看起來亮亮的。主要原因是什麼？", options: ["反光片把車燈的光反射出來", "反光片自己會發光", "反光片會把聲音變成光", "反光片讓車燈的光直接穿過去"], answer: 0, explain: "反光片沒有裝電池，自己不會發光。車燈的光照到反光片，再反射到駕駛的眼睛，所以看起來很亮。"},
      {points: 3, level: "易", topic: "聲與光的應用", stem: "下列哪一種設備，<b>同時</b>用聲音和光來提醒大家注意？", options: ["裁判吹的哨子", "海邊燈塔的燈", "火車平交道的警鈴和閃光燈", "學校的上課鐘"], answer: 2, explain: "平交道的警鈴是聲音，閃光燈是光，兩種一起提醒大家火車要來了。哨子和鐘只有聲音，燈塔的燈只有光。"},
      {points: 3, level: "中", topic: "通路與斷路", stem: "如下圖，電池、燈泡和燈座都是好的。哪一個電路的燈泡會亮？", fig: four, options: ["甲", "乙", "丙", "丁"], answer: 3, explain: "丁從電池正極經過燈泡回到負極，是完整的一圈。甲的兩條線都接在正極；乙的左邊電線沒有接到電池；丙的開關是切開的，所以都不會亮。"},
      {points: 3, level: "易", topic: "導體與絕緣體", stem: "小安用兩根金屬圖釘做開關，想找一個東西跨在兩根圖釘上，讓電可以通過。下列哪一個最適合？", options: ["木片", "金屬迴紋針", "棉線", "塑膠片"], answer: 1, explain: "金屬迴紋針容易導電，跨在兩根圖釘上就能接通電路。木片、棉線和塑膠片都不容易導電。"},
      {points: 3, level: "中", topic: "電池的串聯與並聯", stem: "如下圖，甲、乙兩個電路都用兩顆一樣的新電池和一個一樣的燈泡，只有電池的擺法不同。結果會怎樣？", fig: two, options: ["甲會亮，乙不會亮", "甲、乙都會亮", "甲不會亮，乙會亮", "甲、乙都不會亮"], answer: 2, explain: "電池串聯時，要一顆的正極接另一顆的負極，像乙這樣。甲是正極對著正極，電不能流通，燈泡不會亮。"},
      {points: 3, level: "難", topic: "電池的串聯與並聯", stem: "小安有兩顆一樣的電池和一個燈泡。他希望拿走其中一顆電池後，不用重新接線，燈泡仍然會亮。他應該怎麼接？", options: ["把兩顆電池串聯", "把兩顆電池的正極對著正極，排成一排", "把兩顆電池並聯", "只把一條電線接在兩顆電池的正極上"], answer: 2, wide: true, explain: "電池並聯時，每顆電池都有自己的一條路通到燈泡。拿走一顆，另一顆還是能讓燈泡亮。串聯時拿走一顆，路就斷了。"},
      {points: 3, level: "難", topic: "燈泡的串聯與並聯", stem: "如下圖，燈泡和電池都是好的，開關是切開的。這時候哪些燈泡會亮？", fig: branch, options: ["只有燈泡甲會亮", "只有燈泡乙會亮", "兩個燈泡都會亮", "兩個燈泡都不會亮"], answer: 0, explain: "兩個燈泡並聯，各有各的路。開關裝在燈泡乙的路上，切開後只有乙的路斷了；甲的路還是完整的一圈，所以甲會亮。"},
      {points: 3, level: "中", topic: "燈泡的串聯與並聯", stem: "小晴用一顆電池接了兩個燈泡，兩個都亮。她把其中一個燈泡轉鬆，另一個也熄了；再轉緊，兩個又都亮了。這兩個燈泡是怎麼接的？", options: ["兩個燈泡並聯", "兩個燈泡都沒接到電池", "兩個燈泡各接一顆電池", "兩個燈泡串聯"], answer: 3, explain: "一個轉鬆、另一個也熄，表示兩個燈泡在同一條路上，是串聯。"},
      {points: 3, level: "中", topic: "小馬達與伏打電池", stem: "阿哲用一顆電池讓小馬達轉動。他用同一個小馬達，改成<b>串聯兩顆</b>一樣的電池，小馬達會怎樣？", options: ["完全不轉", "轉得比較慢", "轉得比較快", "發出亮光"], answer: 2, explain: "電池串聯時提供的電力比較強，小馬達就會轉得比較快。"},

      {section: "三、填代號題：看圖或選項，把代號填進去（每題 2 分，共 16 分；有兩格的每格 1 分）", type: "code", points: 2, level: "易", topic: "聲音的傳播", stem: "如下圖，小安敲一下長長的鐵欄杆，四個地方都有人在聽。哪一個地方聽到的聲音，是沿著固體直接傳到耳朵的？", fig: rail, marks: "甲乙丙丁", answer: ["丁"], was: ["固|固體"], explain: "答案是丁。丁的耳朵貼著鐵欄杆，鐵是固體，聲音沿著欄杆傳過去。甲、丙是靠空氣（氣體）傳來的；乙在水裡，聲音要經過水（液體）。"},
      {type: "code", points: 2, level: "易", topic: "光的直線前進", stem: "如下圖，晚上只有一盞路燈亮著，路燈兩邊立了四根木棒，黑色粗線是木棒的影子。哪一根木棒的影子<b>畫錯</b>了？", fig: poles, marks: "甲乙丙丁", answer: ["丙"], was: ["後|後面|後方|正後|正後方|背後"], explain: "答案是丙。影子會出現在背對光的那一邊。丙在路燈的右邊，影子應該在丙的右邊，圖上卻畫在靠近路燈的左邊。甲、乙、丁的影子都背對路燈，畫對了。"},
      {type: "code", points: 2, level: "中", topic: "看見物體與光的反射", stem: "月亮自己不會發光，小晴卻看得到月亮。下圖畫了四個箭頭，哪兩個箭頭合起來，才是光進到小晴眼睛的正確路線？（要選兩個）", fig: moon, marks: "甲乙丙丁", multi: true, answer: ["甲丙"], was: ["太陽|太陽光|日"], explain: "答案是甲和丙。甲是太陽的光照到月亮，丙是月亮把光反射到地球上小晴的眼睛。乙、丁的方向相反。"},
      {type: "code", points: 2, level: "易", topic: "通路與斷路", stem: "下圖是手電筒的構造。哪一個零件可以控制電路接通或切斷，讓燈亮或不亮？", fig: torch, marks: "甲乙丙丁", answer: ["甲"], was: ["開關|電源開關|電燈開關|電源鍵|按鈕開關"], explain: "答案是甲，甲是開關，可以把電路接通或切斷。乙是燈泡，丙是電池，丁是前面的透明蓋子。"},
      {type: "code", points: 2, level: "易", topic: "通路與斷路", stem: "如下圖，電池和燈泡都是好的，只剩紅色線頭還沒有接。甲、乙、丙都是露出金屬的接點，丁是燈泡的玻璃。線頭要接到哪裡，才會成為讓燈泡發亮的通路？", fig: loose, marks: "甲乙丙丁", answer: ["乙"], was: ["通路|通"], explain: "答案是乙。線頭接到乙，電才能從電池出發，經過燈泡，再回到電池。接甲或丙，電不會經過燈泡，電池還會發燙，很危險；丁是玻璃，不容易導電。"},
      {type: "code", points: 2, level: "中", topic: "導體與絕緣體", stem: "如下圖，小安把兩樣東西接成一串，放進電路的缺口。下面四種組合，哪些會讓燈泡亮？哪些不會？", fig: twin, bank: ["鐵釘和橡皮擦", "鐵釘和鋁箔紙", "塑膠尺和硬幣", "硬幣和銅片"], multi: true, answer: ["乙丁", "甲丙"], was: ["2|二|兩|2種|二種|兩種", "3|三|3種|三種"], blanks: ["會亮", "不會亮"], explain: "會亮的是乙、丁，兩樣東西都是金屬，都容易導電。甲有橡皮擦，丙有塑膠尺，只要有一樣不容易導電，電就過不去，所以不會亮。"},
      {type: "code", points: 2, level: "中", topic: "燈泡的串聯與並聯", stem: "看下圖的四個電路，用手指沿著電線走一走。哪一個是<b>兩個燈泡串聯</b>？哪一個是<b>兩個燈泡並聯</b>？", fig: join, marks: "甲乙丙丁", answer: ["丙", "甲"], was: ["串|串聯", "並|並聯"], blanks: ["燈泡串聯", "燈泡並聯"], explain: "燈泡串聯是丙：兩個燈泡雖然一個在上、一個在下，但是都在同一條路上。燈泡並聯是甲：兩個燈泡各有一條路接到電池。乙是兩顆電池串聯，丁只有一個燈泡。"},
      {type: "code", points: 2, level: "中", topic: "小馬達與伏打電池", stem: "有些電器裡面裝了馬達，通電後會轉動，才能發揮主要的功能。下面哪些電器是這樣？（把對的都選出來）", bank: ["洗衣機", "電鍋", "果汁機", "檯燈", "電動削鉛筆機"], multi: true, answer: ["甲丙戊"], was: ["馬達|小馬達|電動馬達|電動機|電動小馬達|小型馬達|直流馬達"], explain: "答案是甲、丙、戊。洗衣機靠馬達轉動衣服，果汁機轉動刀片，電動削鉛筆機轉動削筆刀。乙電鍋是用電加熱，丁檯燈是用電發光。"},

      {section: "四、看圖或看情境填代號題（每題 5 分，共 10 分）", type: "code", points: 5, level: "中", topic: "用電安全與節約", stem: "阿哲在家裡做用電安全檢查，發現下面五種情形。每一種情形應該怎麼改善？請填入最適合的做法。<br>① 同一條延長線插著電鍋、電暖器和吹風機，三個都開著<br>② 電線的外皮破了，看得到裡面的銅線<br>③ 插著的插頭上積了很多灰塵<br>④ 剛洗完手，手還溼溼的，想去插插頭<br>⑤ 電視機突然冒煙，有燒焦味", bank: ["先把手擦乾再插", "分開插在不同的牆壁插座，不要同時使用", "馬上請大人關掉電源，再找人檢查修理", "不要碰它，請大人換一條新的電線", "請大人先拔下來，再用乾布擦乾淨", "用溼抹布直接擦乾淨"], wide: true, answer: ["乙", "丁", "戊", "甲", "丙"], was: ["open"], blanks: ["①", "②", "③", "④", "⑤"], explain: "① 乙：耗電的電器要分開插，電線才不會過熱。② 丁：碰到露出的銅線會觸電，要換新的電線。③ 戊：灰塵太多可能會起火，要拔下來用乾布清。④ 甲：溼手容易觸電，要先擦乾。⑤ 丙：電器冒煙要先關掉電源，再檢查。己用溼抹布擦插著電的插頭，會觸電，是危險的做法。"},
      {type: "code", points: 5, level: "易", topic: "用電安全與節約", stem: "下圖是小晴家晚上八點的情形。哪些地方正在<b>浪費電</b>，需要改善？哪些地方<b>沒有</b>浪費電？", fig: house, marks: "甲乙丙丁戊", multi: true, answer: ["乙丁戊", "甲丙"], was: ["open"], blanks: ["浪費電", "沒有浪費電"], explain: "浪費電的是乙、丁、戊：乙沒有人卻亮著燈；丁沒有人卻開著電腦和電扇；戊沒有人還開冷氣，冷風又從窗戶跑出去。沒有浪費電的是甲、丙：甲有人正在看電視，丙沒有人，燈也關了。"}
    ]
  });
})();
