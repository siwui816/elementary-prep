(function () {
  const A = window.ART, {svg, g, text, shadow, O} = A;
  const room = (w, h, fy) => `<rect x='0' y='0' width='${w}' height='${h}' rx='14' fill='var(--il-wall)'/><path d='M0 ${fy} H${w} V${h - 14} Q${w} ${h} ${w - 14} ${h} H14 Q0 ${h} 0 ${h - 14}Z' fill='var(--il-floor)'/><line x1='0' y1='${fy}' x2='${w}' y2='${fy}' stroke='var(--il-tagline)' stroke-width='2'/>`;
  const card = (x, y, w, h) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='12' fill='var(--il-card)' stroke='var(--il-tagline)' stroke-width='1.5'/>`;
  const mark = (x, y, t) => `<circle cx='${x}' cy='${y}' r='13' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.6'/>` + text(x, y + 5, t, {fs: 15, fw: 700});
  /* 開口箱子，(x, y) 是箱子前面的左上角；inside 畫在箱子裡 */
  const openBox = (x, y, w, h, inside = '') => { const [b, f] = A.boxParts(w, h); return g(x, y, b) + inside + g(x, y, f); };
  /* 時鐘：被指針蓋住的數字疊在最上面，才看得清楚 */
  const clk = (cx, cy, h, m) => { const num = n => { const a = n * Math.PI / 6, r = 38.6; return `<text x='${(cx + r * Math.sin(a)).toFixed(1)}' y='${(cy - r * Math.cos(a) + 4.7).toFixed(1)}' text-anchor='middle' font-size='13' font-weight='700' fill='${O}' stroke='#fffdf6' stroke-width='4' paint-order='stroke'>${n}</text>`; };
    return A.clock(cx, cy, 65, h, m) + num(m ? m / 5 : 12); };

  /* eraser 在 book 上、book 在 desk 上；ruler 在 box 上、box 在 desk 下；marker 在 chair 上、pencil 在 chair 下（地板 y=190） */
  const ROOM4 = svg(340, 210, room(340, 210, 190) + shadow(91, 191, 78, 4) + shadow(268, 191, 46, 4)
    + g(16, 90, A.desk(150, 86)) + g(56, 74, A.bookFlat(70, 16)) + g(72, 54, A.eraser(36, 20))
    + g(62, 156, A.boxClosed(62, 34)) + g(66, 134, A.ruler(54, 12))
    + g(226, 134, A.chair(84, 56, 84)) + g(227, 120, A.marker(62)) + g(239, 178, A.pencil(56)), 'classroom');

  /* 文具價錢：pen 30、marker 25、eraser 15、book 50 */
  const PRICE = svg(320, 168, [[30, g(16, 22, A.pen(92))], [25, g(18, 22, A.marker(90))], [15, g(38, 16, A.eraser(48, 28))], [50, g(40, 6, A.bookStand(42, 46))]]
    .map(([n, b], i) => { const x = 4 + i % 2 * 160, y = 4 + (i >> 1) * 84; return card(x, y, 152, 76) + g(x, y, b + text(76, 69, n + ' 元', {fs: 15, fw: 700})); }).join(''), 'price list');

  /* chair 3 張、desk 2 張、box 1 個 */
  const COUNT = svg(350, 124, room(350, 124, 106) + [8, 84].map(x => g(x, 56, A.desk(70, 36))).join('')
    + [164, 206, 248].map(x => g(x, 72, A.chair(36, 34, 46))).join('') + g(298, 78, A.boxClosed(42, 28)), 'furniture');

  /* 甲 pencil 在 box 裡、乙 book 在 chair 上、丙 eraser 在 desk 下、丁 ruler 在 desk 上、戊 pen 在 box 裡、己 marker 在 chair 下 */
  const cells = [openBox(34, 48, 50, 34, g(68, 12, A.pencil(56), ' rotate(102)')),
    g(26, 52, A.chair(64, 32, 42)) + g(28, 40, A.bookFlat(36, 12)),
    g(12, 34, A.desk(88, 36)) + g(41, 68, A.eraser(26, 16)),
    g(12, 34, A.desk(88, 36)) + g(26, 22, A.ruler(58, 12)),
    openBox(34, 48, 50, 34, g(66, 12, A.pen(60), ' rotate(102)')),
    g(22, 50, A.chair(70, 34, 42)) + g(35, 71, A.marker(42))];
  const SIX = svg(340, 208, cells.map((b, i) => { const x = 2 + i % 3 * 114, y = 2 + (i > 2) * 104; return card(x, y, 108, 98) + g(x, y, b) + text(x + 15, y + 22, '甲乙丙丁戊己'[i], {fs: 16, fw: 700}); }).join(''), 'six pictures');

  const row = (y, c, fw) => c.map((t, i) => text([37, 101, 165, 260][i], y, t, {fs: 15, fw})).join('');
  const OWNER = svg(320, 118, card(4, 4, 312, 110) + row(30, ['', 'pen', 'book', '書在哪裡'], 700) + row(66, ['Amy', '藍色', '紅色', '書桌上面'], 400) + row(102, ['Ben', '紅色', '綠色', '椅子下面'], 400)
    + [42, 78].map(y => `<line x1='5' y1='${y}' x2='315' y2='${y}' stroke='var(--line)' stroke-width='1.5'/>`).join('') + [70, 133, 198].map(x => `<line x1='${x}' y1='5' x2='${x}' y2='113' stroke='var(--line)' stroke-width='1.5'/>`).join(''), 'table');

  const MARKER = svg(220, 60, g(45, 22, A.marker(130)), 'stationery');
  const CHAIR1 = svg(220, 150, shadow(110, 141, 54, 4) + g(66, 82, A.chair(88, 58, 72)), 'furniture');
  const STACK = svg(220, 190, room(220, 190, 170) + shadow(110, 171, 60, 4) + g(35, 116, A.desk(150, 40)) + openBox(80, 78, 60, 38, g(112, 28, A.marker(74), ' rotate(102)')), 'box and desk');

  const PEN = "文具單字", ISYOUR = "Is this your …?", POS = "位置 in / on / under", WHERE = "Where's …?",
    ROOM = "教室物品 desk / chair / box", OO = "發音 o 和 o_e", UU = "發音 u 和 u_e",
    TIME = "複習：時間", NUM = "複習：數字與天氣", READ = "閱讀測驗";
  const BL = "<span class='blank'>　</span>", sp = s => `<span class='spell'>${s}</span>`;

  (window.SETS = window.SETS || []).push({
    grade: 4, subject: "english", key: "4",
    title: "期末考模擬卷（第四份）",
    scope: "Unit 3 Be Honest、Unit 4 Earthquake Drill、Review 2（含少量數字、時間、天氣複習）",
    minutes: 40,
    passages: {
      p1: {
        title: "閱讀下面的短文，回答第 34–38 題",
        html: "<p>It's Sunday. It's rainy. This is Amy's cat, Coco.</p>" +
          "<p>It's seven o'clock. Coco is on the chair.<br>" +
          "It's ten thirty. Coco is in the box.<br>" +
          "It's two o'clock. Coco is under the desk.</p>" +
          "<p>Now it's four thirty. It's time to eat.<br>" +
          "<b>Mom:</b> Where's Coco?<br>" +
          "<b>Amy:</b> Coco is not on the chair. Coco is not in the box. Coco is not under the desk.<br>" +
          "<b>Mom:</b> Look! Coco is on the bed. Is this your book, Amy? It's under Coco!<br>" +
          "<b>Amy:</b> Yes, it is. Oh, Coco! That's my book!</p>" +
          "<p class='mute'>（cat 貓；now 現在；time to eat 吃東西的時間；bed 床；Look! 你看！）</p>"
      }
    },
    questions: [
      { section: "一、看圖是非題：看下圖，正確的打○，不正確的打✕（每題 2 分，共 10 分）",
        type: "tf", points: 2, fig: ROOM4, stem: "看下圖，這句話對嗎？<br>The eraser is on the book.", answer: true,
        topic: POS, level: "易", explain: "橡皮擦（eraser）放在書（book）的上面，on 是「在…上面」，所以對。" },
      { type: "tf", points: 2, fig: ROOM4, stem: "看下圖，這句話對嗎？<br>The ruler is under the box.", answer: false,
        topic: POS, level: "中", explain: "尺（ruler）放在盒子的「上面」，要說 on the box，不是 under。" },
      { type: "tf", points: 2, fig: ROOM4, stem: "看下圖，B 的回答正確嗎？<br>A: Is the marker under the chair?<br>B: No, it's not.", answer: true,
        topic: POS, level: "中", explain: "麥克筆（marker）在椅子的「上面」，不在椅子下面，所以回答 No, it's not. 是對的。" },
      { type: "tf", points: 2, fig: ROOM4, stem: "看下圖，這句話對嗎？<br>The box and the ruler are under the desk.<br>（and 和）", answer: true,
        topic: POS, level: "中", explain: "盒子在書桌下面，尺放在盒子上，也在書桌下面，所以盒子和尺都在 under the desk。" },
      { type: "tf", points: 2, fig: ROOM4, stem: "看下圖，這句話對嗎？<br>The pencil is on the chair.", answer: false,
        topic: POS, level: "易", explain: "鉛筆（pencil）在椅子「下面」的地板上，要說 under the chair。椅子上面的是麥克筆。" },

      { section: "二、選擇題：字彙與句型（每題 2 分，共 20 分）",
        type: "single", points: 2, fig: PRICE, stem: "看下圖的價錢，買 a marker and an eraser 一共要多少元？",
        options: ["fourteen", "fifty", "forty", "thirty"], answer: 2,
        topic: PEN, level: "中", explain: "麥克筆（marker）25 元，橡皮擦（eraser）15 元，25 + 15 = 40，40 是 forty。fourteen 是 14。" },
      { type: "single", points: 2, stem: "小安把英文字照「字母的數量」從少到多排好。空格可以填哪一個字？<br>pen → book → ruler → " + BL,
        options: ["desk", "pencil", "box", "chair"], answer: 1,
        topic: PEN, level: "中", explain: "pen 3 個字母、book 4 個、ruler 5 個，接下來要比 5 個多。pencil 有 6 個字母；desk 4 個、box 3 個、chair 5 個，都不行。" },
      { type: "single", points: 2, wide: true, stem: "Teacher: Is this your box, Ben?<br>Ben: No, it's not. It's Amy's box.<br>老師想確定盒子是誰的，接下來最適合做什麼？",
        options: ["問 Ben：「Where's your box?」", "問 Ben：「Is this your chair?」", "問 Amy：「How's the weather?」", "問 Amy：「Is this your box?」"], answer: 3,
        topic: ISYOUR, level: "中", explain: "Ben 說盒子是 Amy 的，所以老師要拿盒子去問 Amy：Is this your box?（這是你的盒子嗎？）" },
      { type: "single", points: 2, stem: "A: Is this " + BL + " eraser?<br>B: Yes, it is. It's your eraser.",
        options: ["my", "your", "I", "you"], answer: 0,
        topic: ISYOUR, level: "難", explain: "B 說「它是你的橡皮擦」，所以 A 問的是「這是『我的』橡皮擦嗎？」，我的是 my。" },
      { type: "single", points: 2, wide: true, stem: "哪一種情況，你應該回答「No, it's not.」？",
        options: ["同學拿著別人的書，問你：「Is this your book?」", "老師拿著你的尺，問你：「Is this your ruler?」", "媽媽問你：「What time is it?」", "同學問你：「Where's the box?」"], answer: 0,
        topic: ISYOUR, level: "中", explain: "書是別人的，不是你的，所以回答 No, it's not.　尺是你的，要回答 Yes, it is.；問時間和問在哪裡，都不能用 Yes 或 No 回答。" },
      { type: "single", points: 2, stem: "A: Is my pen in the box?<br>B: No, it's not.<br>A: Is it on the desk?<br>B: No, it's not.<br>A: Is it under the chair?<br>B: Yes, it is.<br>A 的原子筆在哪裡？",
        options: ["盒子裡面", "椅子下面", "書桌上面", "椅子上面"], answer: 1,
        topic: WHERE, level: "易", explain: "B 只有在問 under the chair（椅子下面）的時候回答 Yes，所以原子筆在椅子下面。" },
      { type: "single", points: 2, stem: "兩個空格要填什麼？<br>A: ① this?　B: It's a ruler.<br>A: ② my ruler?　B: It's on the desk.",
        options: ["① Where's　② What's", "① Where's　② Where's", "① What's　② What's", "① What's　② Where's"], answer: 3,
        topic: WHERE, level: "中", explain: "第一句回答「它是一把尺」，是問「這是什麼」：What's this?　第二句回答「在書桌上」，是問「在哪裡」：Where's my ruler?" },
      { type: "single", points: 2, fig: COUNT, stem: "數一數下圖的東西，哪一個是對的？",
        options: ["three chairs", "three desks", "two boxes", "two chairs"], answer: 0,
        topic: ROOM, level: "易", explain: "圖中有三張椅子（three chairs）、兩張書桌（two desks）和一個盒子（one box）。" },
      { type: "single", points: 2, stem: "四個小朋友早上到學校的時間不一樣，誰「最早」到？",
        options: ["小安：eight o'clock", "小晴：seven thirty", "阿哲：seven o'clock", "佑佑：eight thirty"], answer: 2,
        topic: TIME, level: "中", explain: "seven o'clock 是 7:00，seven thirty 是 7:30，eight o'clock 是 8:00，eight thirty 是 8:30，所以阿哲最早到。" },
      { type: "single", points: 2, stem: "媽媽看著窗外說：「It's sunny. It's not windy.」<br>今天的天氣「不適合」做哪一件事？",
        options: ["曬棉被", "放風箏", "到公園散步", "在戶外畫畫"], answer: 1,
        topic: NUM, level: "易", explain: "sunny 是出太陽，not windy 是風不大。沒有風，風箏飛不起來，所以不適合放風箏。" },

      { section: "三、填代號題（每題 4 分，共 8 分）",
        type: "code", points: 4, multi: true, fig: SIX, marks: "甲乙丙丁戊己",
        stem: "看下圖，說出每一張圖裡的文具在哪裡時，要用 in、on 還是 under？把「用 on」和「用 under」的圖找出來，填入代號。",
        blanks: ["用 on 的圖", "用 under 的圖"], answer: ["乙丁", "丙己"],
        topic: POS, level: "中", explain: "用 on：乙（書在椅子上）、丁（尺在書桌上）。用 under：丙（橡皮擦在書桌下）、己（麥克筆在椅子下）。甲和戊的筆都在盒子裡，要用 in。" },
      {"type":"code","points":4,"fig":"<svg viewBox='0 0 320 118' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='table' stroke-linejoin='round' stroke-linecap='round' font-family='inherit'><rect x='4' y='4' width='312' height='110' rx='12' fill='var(--il-card)' stroke='var(--il-tagline)' stroke-width='1.5'/><text x='37' y='30' text-anchor='middle' font-size='15' font-weight='700' fill='var(--ink)'></text><text x='101' y='30' text-anchor='middle' font-size='15' font-weight='700' fill='var(--ink)'>pen</text><text x='165' y='30' text-anchor='middle' font-size='15' font-weight='700' fill='var(--ink)'>book</text><text x='260' y='30' text-anchor='middle' font-size='15' font-weight='700' fill='var(--ink)'>書在哪裡</text><text x='37' y='66' text-anchor='middle' font-size='15' font-weight='400' fill='var(--ink)'>Amy</text><text x='101' y='66' text-anchor='middle' font-size='15' font-weight='400' fill='var(--ink)'>藍色</text><text x='165' y='66' text-anchor='middle' font-size='15' font-weight='400' fill='var(--ink)'>紅色</text><text x='260' y='66' text-anchor='middle' font-size='15' font-weight='400' fill='var(--ink)'>書桌上面</text><text x='37' y='102' text-anchor='middle' font-size='15' font-weight='400' fill='var(--ink)'>Ben</text><text x='101' y='102' text-anchor='middle' font-size='15' font-weight='400' fill='var(--ink)'>紅色</text><text x='165' y='102' text-anchor='middle' font-size='15' font-weight='400' fill='var(--ink)'>綠色</text><text x='260' y='102' text-anchor='middle' font-size='15' font-weight='400' fill='var(--ink)'>椅子下面</text><line x1='5' y1='42' x2='315' y2='42' stroke='var(--line)' stroke-width='1.5'/><line x1='5' y1='78' x2='315' y2='78' stroke='var(--line)' stroke-width='1.5'/><line x1='70' y1='5' x2='70' y2='113' stroke='var(--line)' stroke-width='1.5'/><line x1='133' y1='5' x2='133' y2='113' stroke='var(--line)' stroke-width='1.5'/><line x1='198' y1='5' x2='198' y2='113' stroke='var(--line)' stroke-width='1.5'/></svg>","wide":true,"stem":"下圖的表寫著 Amy 和 Ben 的東西。老師問問題，他們應該怎麼回答？填入代號。（有一個回答用不到）","bank":["It's on my desk.","No, it's not.","It's in my box.","Yes, it is.","It's under my chair."],"blanks":["老師拿著紅色的 pen 問 Ben：Is this your pen?","老師拿著紅色的 book 問 Ben：Is this your book?","老師問 Ben：Where's your book?","老師問 Amy：Where's your book?"],"answer":["丁","乙","戊","甲"],"topic":"Is this your …?","level":"難","explain":"Ben 的 pen 是紅色，回答丁 Yes, it is.；Ben 的 book 是綠色，紅色的不是他的，回答乙 No, it's not.　Ben 的書在椅子下面，是戊；Amy 的書在書桌上面，是甲。","say":""},

      { section: "四、自然發音（第 18–20 題每題 2 分，第 21 題 4 分，共 10 分）",
        type: "single", points: 2, stem: "哪一個字和 tube「押韻」（後面的聲音一樣）？",
        options: ["tub", "cup", "cute", "cube"], answer: 3,
        topic: UU, level: "中", explain: "tube 和 cube 後面都是 ube，u 都唸長母音，聲音一樣。tub、cup 是短母音；cute 最後的聲音是 t，不是 b。" },
      { type: "single", points: 2, stem: "哪一組裡，兩樣東西的 o「都」唸長母音？",
        options: ["a fox in a box", "a rose and a stone", "a dog and a bone", "a mop at home"], answer: 1,
        topic: OO, level: "中", explain: "rose 和 stone 的字尾都有魔法 e，o 都唸長母音。fox、box、dog、mop 的 o 不是長母音。" },
      { type: "single", points: 2, stem: "哪一個字的字尾加上 e，會變成另一個英文字，而且 o 變成長母音？",
        options: ["not", "box", "fox", "hot"], answer: 0,
        topic: OO, level: "難", explain: "not 加上 e 變成 note（筆記），o 變成長母音。box、fox、hot 加上 e 都不是英文字。" },
      { type: "code", points: 4, stem: "哪一個字的母音，唸起來和題目的字一樣？填入代號。（有一個字用不到）",
        bank: ["joke", "jump", "huge", "pot", "pen"],
        blanks: ["和 cup 一樣", "和 cute 一樣", "和 hot 一樣", "和 home 一樣"], answer: ["乙", "丙", "丁", "甲"],
        topic: UU, level: "中", explain: "jump（乙）和 cup 都是短母音 u；huge（丙）和 cute 都是長母音 u；pot（丁）和 hot 都是短母音 o；joke（甲）和 home 都是長母音 o。pen 的母音是 e，用不到。" },

      { section: "五、拼字：依照提示，寫出完整的英文單字（每題 2 分，共 16 分）",
        type: "fill", points: 2, stem: "把 p e n c i l 最後面的三個字母拿掉，就變成另一種文具。<br>It's a " + sp("_ _ _") + ".", answer: ["pen|a pen"], say: "It's a pen.",
        topic: PEN, level: "易", explain: "pencil 拿掉 cil，就剩下 pen（原子筆）。" },
      { type: "fill", points: 2, fig: MARKER, stem: "看下圖，寫出這樣文具的英文：" + sp("m _ r _ _ r"), answer: ["marker|ake|a marker"], say: "marker",
        topic: PEN, level: "中", explain: "圖中是麥克筆 marker：m-a-r-k-e-r。" },
      { type: "fill", points: 2, stem: "把字母排成正確的單字：" + sp("s、e、r、r、a、e") + "<br>提示：它可以把鉛筆字擦掉。", answer: ["eraser"], say: "eraser",
        topic: PEN, level: "中", explain: "可以擦掉鉛筆字的是橡皮擦 eraser：e-r-a-s-e-r，開頭和中間都有 e。" },
      { type: "fill", points: 2, fig: CHAIR1, stem: "看下圖，寫出這樣東西的英文：" + sp("_ _ a i r"), answer: ["chair|ch|a chair"], say: "chair",
        topic: ROOM, level: "易", explain: "圖中是椅子 chair：c-h-a-i-r，開頭是 ch。" },
      { type: "fill", points: 2, stem: "把字母排成正確的單字：" + sp("k、e、s、d") + "<br>提示：我們在它上面寫功課，地震時躲到它下面。", answer: ["desk"], say: "desk",
        topic: ROOM, level: "中", explain: "這是書桌 desk：d-e-s-k，最後是 sk。" },
      { type: "fill", points: 2, stem: "My book is in the " + sp("_ _ x") + ".（我的書在盒子裡面。）", answer: ["box|bo"], say: "My book is in the box.",
        topic: ROOM, level: "易", explain: "盒子是 box：b-o-x。" },
      { type: "fill", points: 2, fig: STACK, stem: "看下圖，兩格各填一個表示位置的英文字。<br>The marker is ① the box.<br>The box is ② the desk.", blanks: ["①", "②"], answer: ["in", "on"],
        topic: POS, level: "易", explain: "麥克筆在盒子「裡面」，用 in；盒子在書桌「上面」，用 on。" },
      { type: "fill", points: 2, stem: "把 it is 縮寫成一個字，填進空格。<br>A: Is this your chair?<br>B: No, " + BL + " not.", answer: ["it's"], say: "Is this your chair?",
        topic: ISYOUR, level: "中", explain: "it is 的縮寫是 it's，中間有一撇，代替 i。所以是 No, it's not." },

      { section: "六、句型重組：把字詞排成正確的句子，寫在框內（每題 4 分，共 16 分）",
        type: "fill", points: 4, stem: "my ／ is ／ Yes, ／ pen ／ it ／ .<br>（是的，它是我的原子筆。）", answer: ["Yes, it is my pen.|Yes it is my pen.|Yes，it is my pen.|Yes, it's my pen.|Yes it's my pen.|Yes，it's my pen."],
        topic: ISYOUR, level: "中", explain: "先說 Yes，再說 it is，最後是 my pen：Yes, it is my pen." },
      { type: "fill", points: 4, stem: "in ／ not ／ The pencil ／ the box ／ is ／ .<br>（鉛筆不在盒子裡。）", answer: ["The pencil is not in the box.|The pencil isn't in the box."],
        topic: WHERE, level: "中", explain: "先說 The pencil is，「不在」要在 is 後面加 not，最後說位置 in the box：The pencil is not in the box." },
      { type: "fill", points: 4, stem: "the desk ／ I ／ a ruler ／ see ／ under ／ .<br>（我看見書桌下面有一把尺。see 看見）", answer: ["I see a ruler under the desk.|Under the desk I see a ruler.|Under the desk, I see a ruler."],
        topic: WHERE, level: "難", explain: "先說誰看見 I see，再說看見什麼 a ruler，最後說位置 under the desk：I see a ruler under the desk." },
      { type: "fill", points: 4, stem: "ten ／ not ／ o'clock ／ It's ／ .<br>（現在不是十點。）", answer: ["It's not ten o'clock.|It is not ten o'clock.|It isn't ten o'clock."],
        topic: TIME, level: "中", explain: "先說 It's not（不是），再說幾點 ten o'clock：It's not ten o'clock." },

      { section: "七、閱讀測驗（每題 4 分，共 20 分）",
        type: "single", points: 4, passage: "p1", say: "", wide: true, stem: "這一天為什麼「不適合」到公園野餐？",
        options: ["因為風很大", "因為要上學", "因為有地震演練", "因為在下雨"], answer: 3,
        topic: READ, level: "易", explain: "第一行寫 It's Sunday. It's rainy.，這一天是星期天，不用上學，可是在下雨，所以不適合野餐。" },
      {"type":"code","points":4,"passage":"p1","stem":"Coco 在不同的時間，待在不同的地方。依照短文填入代號。（有一個地方用不到）","bank":["under the desk","on the bed","on the chair","in the box","under the chair"],"blanks":["seven o'clock","ten thirty","two o'clock","four thirty"],"answer":["丙","丁","甲","乙"],"topic":"閱讀測驗","level":"中","explain":"七點在椅子上（丙），十點半在盒子裡（丁），兩點在書桌下（甲），四點半媽媽說 Coco is on the bed.（乙）。","say":""},
      { type: "single", points: 4, passage: "p1", say: "", wide: true, stem: "媽媽為什麼要找 Coco？",
        options: ["要帶 Coco 出去玩", "吃東西的時間到了", "要幫 Coco 洗澡", "Coco 把盒子弄壞了"], answer: 1,
        topic: READ, level: "易", explain: "四點半時寫 It's time to eat.（吃東西的時間到了），接著媽媽就問 Where's Coco?" },
      { type: "single", points: 4, passage: "p1", stem: "四點半的時候，Where's Amy's book?",
        options: ["It's on the desk.", "It's in the box.", "It's on the chair.", "It's under Coco."], answer: 3,
        topic: READ, level: "中", explain: "媽媽說 It's under Coco!，書被 Coco 壓在下面，所以書在 Coco 的下面。" },
      { type: "single", points: 4, passage: "p1", say: "", wide: true, stem: "根據短文，哪一個說法是「錯的」？",
        options: ["Coco 是一隻貓", "Amy 找過三個地方，都沒看到 Coco", "最後是 Amy 先看到 Coco 的", "床上的書是 Amy 的"], answer: 2,
        topic: READ, level: "難", explain: "最後是媽媽先看到 Coco，說 Look! Coco is on the bed.，不是 Amy。Amy 說 Coco 不在椅子上、盒子裡、書桌下，一共三個地方。" }
    ]
  });
})();
