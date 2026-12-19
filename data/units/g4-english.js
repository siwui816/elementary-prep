(function () {
  const A = window.ART, {svg, g, text, kid, shadow, O} = A;
  const card = (x, y, w, h) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='12' fill='var(--il-card)' stroke='var(--il-tagline)' stroke-width='1.5'/>`;
  const room = (w, h, fy) => `<rect x='0' y='0' width='${w}' height='${h}' rx='14' fill='var(--il-wall)'/><path d='M0 ${fy} H${w} V${h - 14} Q${w} ${h} ${w - 14} ${h} H14 Q0 ${h} 0 ${h - 14}Z' fill='var(--il-floor)'/><line x1='0' y1='${fy}' x2='${w}' y2='${fy}' stroke='var(--il-tagline)' stroke-width='2'/>`;

  /* 兩個人的文具：小晴有 eraser、marker、book；阿哲有 pen、ruler、pencil */
  const OWN = svg(340, 176,
    card(4, 4, 332, 80) + card(4, 92, 332, 80)
    + kid(36, 38, 'a', 20) + text(36, 77, '小晴', {fs: 14, fw: 700}) + kid(36, 126, 'b', 20) + text(36, 165, '阿哲', {fs: 14, fw: 700})
    + g(80, 31, A.eraser(46, 27)) + g(150, 38, A.marker(86)) + g(266, 18, A.bookStand(42, 52))
    + g(74, 127, A.pen(78)) + g(164, 124, A.ruler(76, 16)) + g(252, 126, A.pencil(76)), 'two kids and their things');

  /* 封面寫著 Ben 的書 */
  const BOOK = svg(220, 150, shadow(110, 139, 52, 5)
    + `<rect x='68' y='14' width='90' height='124' rx='4' fill='#fff8ec' stroke='${O}' stroke-width='1.8'/><rect x='62' y='10' width='90' height='126' rx='5' fill='#4f8fe8' stroke='${O}' stroke-width='2'/><rect x='62' y='10' width='13' height='126' rx='5' fill='#000' opacity='.18'/>`
    + `<rect x='83' y='36' width='60' height='34' rx='4' fill='#fffdf6' stroke='${O}' stroke-width='1.5'/>` + text(113, 60, 'Ben', {fs: 20, fw: 900, c: O}), 'a book');

  /* box 在 chair 上、eraser 在 box 上、pen 在 chair 下（地板 y=196） */
  const CHAIR = svg(260, 214, room(260, 214, 196) + shadow(130, 197, 64, 4)
    + g(70, 130, A.chair(120, 66, 88)) + g(86, 94, A.boxClosed(62, 36)) + g(97, 66, A.eraser(40, 22)) + g(92, 183, A.pen(70)), 'chair and box');

  /* book 在 desk 上、marker 在 desk 下、pencil 在地上的 box 裡（地板 y=184） */
  const [bB, bF] = A.boxParts(72, 46);
  const DESK = svg(330, 202, room(330, 202, 184) + shadow(95, 185, 76, 4) + shadow(266, 185, 42, 4)
    + g(20, 80, A.desk(150, 90)) + g(74, 22, A.bookStand(46, 58)) + g(54, 169, A.marker(80))
    + g(230, 138, bB) + g(274, 74, A.pencil(96), ' rotate(98)') + g(230, 138, bF), 'desk and box');

  /* eraser 在 box 裡 */
  const [cB, cF] = A.boxParts(110, 62);
  const INBOX = svg(220, 150, shadow(110, 139, 62, 5) + g(55, 76, cB) + g(76, 54, A.eraser(66, 36), ' rotate(-14)') + g(55, 76, cF), 'a box');

  const num = (n, y, x = 80) => `<text x='${x}' y='${y}' text-anchor='middle' font-size='13' font-weight='700' fill='${O}' stroke='#fffdf6' stroke-width='4' paint-order='stroke'>${n}</text>`;   // 數字疊在長針上面，才看得清楚
  const CLOCK730 = svg(160, 140, A.clock(80, 70, 64, 7, 30) + num(6, 112.5), 'clock');
  const CLOCK10 = svg(160, 140, A.clock(80, 70, 64, 10, 0) + num(12, 37) + num(10, 55.9, 47.4), 'clock');

  /* 天氣表：台北 rainy、台中 cloudy、高雄 sunny、花蓮 windy */
  const WEATHER = svg(340, 108, [['台北', (x, y) => A.rain(x, y)], ['台中', (x, y) => A.cloud(x, y + 2, 1)], ['高雄', (x, y) => A.sun(x, y, 14)], ['花蓮', (x, y) => A.wind(x, y)]]
    .map(([c, f], i) => { const x = 4 + i * 84; return card(x, 4, 80, 100) + f(x + 40, 44) + text(x + 40, 94, c, {fs: 15, fw: 700}); }).join(''), 'weather');

  const PEN = "文具單字", ISYOUR = "Is this your …?", POS = "位置 in / on / under", WHERE = "Where's …?",
    ROOM = "教室物品 desk / chair / box", OO = "發音 o 和 o_e", UU = "發音 u 和 u_e", TIME = "複習：時間", NUM = "複習：數字與天氣";
  const BL = "<span class='blank'>　</span>", sp = s => `<span class='spell'>${s}</span>`;
  const S1 = "一、是非題：對的打○，不對的打✕（每題 5 分，共 20 分）", S2 = "二、選擇題（每題 7 分，共 56 分）", S3 = "三、填充題（每題 8 分，共 24 分）";

  (window.UNITS = window.UNITS || []).push({
    grade: 4, subject: "english", key: "u3",
    no: "Unit 3", title: "Be Honest", scope: "文具單字、Is this your …? 和回答", minutes: 15,
    passages: {},
    questions: [
      { section: S1, type: "tf", points: 5, fig: OWN, topic: ISYOUR, level: "中", answer: false,
        stem: "下圖是小晴和阿哲全部的文具。老師拿著尺問小晴：「Is this your ruler?」<br>小晴應該回答：「Yes, it is.」",
        explain: "圖中的尺（ruler）是阿哲的，不是小晴的，所以小晴要回答 No, it's not." },
      { type: "tf", points: 5, fig: OWN, topic: ISYOUR, level: "易", answer: true,
        stem: "下圖是小晴和阿哲全部的文具。老師拿著原子筆問阿哲：「Is this your pen?」<br>阿哲應該回答：「Yes, it is.」",
        explain: "圖中的原子筆（pen）是阿哲的，所以阿哲回答 Yes, it is.（是的，它是。）" },
      { type: "tf", points: 5, topic: ISYOUR, level: "易", answer: true,
        stem: "「It's a book.」和「It is a book.」的意思一樣。",
        explain: "It's 是 It is 的縮寫，兩句都是「它是一本書」。" },
      { type: "tf", points: 5, topic: ISYOUR, level: "易", answer: false,
        stem: "「Is this your book?」的意思是「這是我的書嗎？」",
        explain: "your 是「你的」，所以是「這是你的書嗎？」。「我的」是 my。" },

      { section: S2, type: "single", points: 7, topic: PEN, level: "易", answer: 2,
        stem: "小安寫錯字了，想把鉛筆字擦掉，要用哪一樣文具？",
        options: ["ruler", "book", "eraser", "pen"],
        explain: "擦掉鉛筆字要用橡皮擦，英文是 eraser。ruler 是尺，book 是書，pen 是原子筆。" },
      { type: "single", points: 7, fig: OWN, topic: PEN, level: "中", answer: 0,
        stem: "下圖是小晴和阿哲全部的文具。老師撿到一樣東西，和小晴說了下面的對話。<br>老師：Is this your " + BL + "?<br>小晴：Yes, it is.<br>老師撿到的是哪一樣？",
        options: ["marker", "pencil", "pen", "ruler"],
        explain: "小晴說 Yes，所以是小晴的東西。小晴有橡皮擦、麥克筆和書，選項裡只有 marker（麥克筆）是小晴的。" },
      { type: "single", points: 7, topic: PEN, level: "易", answer: 2,
        stem: "哪一組的英文和中文「配錯」了？",
        options: ["pen－原子筆", "ruler－尺", "marker－橡皮擦", "book－書"],
        explain: "marker 是麥克筆，橡皮擦是 eraser，所以這一組配錯了。" },
      { type: "single", points: 7, fig: BOOK, topic: ISYOUR, level: "中", answer: 1,
        stem: "老師撿到下圖的書，封面上寫著主人的名字。老師問 Tom：「Is this your book?」<br>哪一個回答是對的？",
        options: ["Yes, it is.", "No, it's not.", "Yes, I am.", "It's a pen."],
        explain: "封面上寫著 Ben，這是 Ben 的書，不是 Tom 的，所以 Tom 要說 No, it's not." },
      { type: "single", points: 7, say: "", topic: ISYOUR, level: "易", answer: 3, wide: true,
        stem: "小安在走廊撿到一枝鉛筆。哪一個做法最 honest（誠實）？",
        options: ["放進自己的鉛筆盒", "趁沒有人看到，丟進垃圾桶", "把鉛筆送給好朋友", "問附近的同學：「Is this your pencil?」"],
        explain: "撿到東西要找主人。問同學 Is this your pencil?（這是你的鉛筆嗎？），把鉛筆還給主人，才是誠實。" },
      { type: "single", points: 7, topic: ISYOUR, level: "中", answer: 3, wide: true,
        stem: "想問「這是你的麥克筆嗎？」，哪一句寫得對？",
        options: ["Is this you marker?", "Are this your marker?", "Is your this marker?", "Is this your marker?"],
        explain: "問句的順序是 Is ＋ this ＋ your ＋ 東西：Is this your marker?　「你的」是 your，不是 you；this 前面用 Is，不用 Are。" },
      { type: "single", points: 7, topic: PEN, level: "中", answer: 1,
        stem: "It's " + BL + " eraser.（它是「一個」橡皮擦。）",
        options: ["a", "an", "is", "it"],
        explain: "eraser 的開頭是母音 e，「一個橡皮擦」要說 an eraser。" },
      { type: "single", points: 7, topic: ISYOUR, level: "難", answer: 0,
        stem: "A: " + BL + "<br>B: No, it's not. My pencil is red.",
        options: ["Is this your pencil?", "Is this your marker?", "How's the weather?", "What's this?"],
        explain: "B 回答「不，它不是，我的鉛筆是紅色的」，所以 A 問的是 Is this your pencil?（這是你的鉛筆嗎？）" },

      { section: S3, type: "fill", points: 8, topic: PEN, level: "易", answer: ["book|oo|a book"], say: "It's a book.",
        stem: "打開它就可以讀故事。It's a " + sp("b _ _ k") + ".",
        explain: "可以讀故事的是書：b-o-o-k，中間有兩個 o。" },
      { type: "fill", points: 8, topic: PEN, level: "中", answer: ["pencil|ec"], say: "pencil",
        stem: "用它寫字前要先削尖：" + sp("p _ n _ i l"),
        explain: "要削尖才能寫的是鉛筆：p-e-n-c-i-l。" },
      { type: "fill", points: 8, topic: ISYOUR, level: "中", answer: ["it", "is"], say: "Is this your eraser?",
        stem: "A: Is this your eraser?<br>B: Yes, " + BL + " " + BL + ".（是的，它是。）",
        explain: "回答「是的，它是」要寫完整：Yes, it is.　Yes 後面不可以只寫 it's。" }
    ]
  }, {
    grade: 4, subject: "english", key: "u4",
    no: "Unit 4", title: "Earthquake Drill", scope: "in / on / under、desk / chair / box、Where's …?", minutes: 15,
    passages: {},
    questions: [
      { section: S1, type: "tf", points: 5, fig: CHAIR, topic: POS, level: "易", answer: true,
        stem: "看下圖，這句話對嗎？<br>The pen is under the chair.",
        explain: "原子筆（pen）在椅子（chair）下面的地板上，under 是「在…下面」，所以對。" },
      { type: "tf", points: 5, fig: CHAIR, topic: POS, level: "易", answer: true,
        stem: "看下圖，這句話對嗎？<br>The box is on the chair.",
        explain: "盒子（box）放在椅子（chair）上面，on 是「在…上面」，所以對。" },
      { type: "tf", points: 5, fig: CHAIR, topic: POS, level: "中", answer: false,
        stem: "看下圖，這句話對嗎？<br>The eraser is under the box.",
        explain: "橡皮擦（eraser）放在盒子（box）的「上面」，要說 on the box，不是 under。" },
      { type: "tf", points: 5, topic: POS, level: "易", answer: false,
        stem: "地震演練時，老師說：「Get under the desk!」<br>這句話是叫我們站到書桌上面。",
        explain: "under the desk 是「書桌下面」，老師是叫我們躲到書桌下面，保護頭和身體。" },

      { section: S2, type: "single", points: 7, fig: DESK, topic: WHERE, level: "易", answer: 2,
        stem: "看下圖回答：<br>Where's the marker?",
        options: ["It's on the desk.", "It's in the box.", "It's under the desk.", "It's on the box."],
        explain: "麥克筆（marker）在書桌（desk）下面的地板上，所以是 It's under the desk." },
      { type: "single", points: 7, fig: DESK, topic: POS, level: "易", answer: 1,
        stem: "看下圖，選出正確的字。<br>The " + BL + " is in the box.",
        options: ["book", "pencil", "marker", "desk"],
        explain: "插在盒子裡面（in the box）的是鉛筆（pencil）。書在書桌上，麥克筆在書桌下。" },
      { type: "single", points: 7, topic: WHERE, level: "難", answer: 0,
        stem: "阿哲先把尺放進盒子裡，再把盒子放在椅子上。<br>A: Where's the ruler?<br>B: " + BL,
        options: ["It's in the box.", "It's on the box.", "It's under the box.", "It's under the chair."],
        explain: "尺放「進」盒子裡，所以是 in the box。盒子在椅子上，可是尺不在盒子上面，也不在椅子下面。" },
      { type: "single", points: 7, topic: WHERE, level: "中", answer: 0,
        stem: "「Where's」是哪兩個字合起來的？",
        options: ["Where is", "Where it", "What is", "Where this"],
        explain: "Where's 是 Where is 的縮寫，用來問「在哪裡」。" },
      { type: "single", points: 7, topic: WHERE, level: "中", answer: 3,
        stem: "A: Where's my book?<br>B: " + BL + " under the desk.",
        options: ["Yes", "Is", "Where's", "It's"],
        explain: "回答東西在哪裡，用 It's（它在）開頭：It's under the desk." },
      { type: "single", points: 7, topic: ROOM, level: "易", answer: 2,
        stem: "哪一個字和其他三個「不是同一類」？",
        options: ["in", "on", "chair", "under"],
        explain: "in、on、under 都是說位置的字，chair 是椅子，是一樣東西。" },
      { type: "single", points: 7, topic: POS, level: "中", answer: 3, wide: true,
        stem: "「The pen is under the book.」是什麼意思？",
        options: ["書在原子筆的下面", "原子筆在書的上面", "原子筆夾在書的裡面", "原子筆在書的下面"],
        explain: "先說的是 pen，再說它在 under the book（書的下面），所以是原子筆在書的下面。" },
      { type: "single", points: 7, topic: POS, level: "易", answer: 1,
        stem: "地震演練時，Amy 躲到書桌下面。哪一句話是對的？",
        options: ["Amy is on the desk.", "Amy is under the desk.", "Amy is in the box.", "Amy is on the chair."],
        explain: "在書桌下面是 under the desk，所以是 Amy is under the desk." },

      { section: S3, type: "fill", points: 8, topic: ROOM, level: "易", answer: ["desk|ek|a desk"], say: "The book is on the desk.",
        stem: "The book is on the " + sp("d _ s _") + ".（書在書桌上面。）",
        explain: "書桌是 desk：d-e-s-k，結尾是 sk。" },
      { type: "fill", points: 8, topic: ROOM, level: "中", answer: ["chair|hr|a chair"], say: "The ruler is under the chair.",
        stem: "The ruler is under the " + sp("c _ a i _") + ".（尺在椅子下面。）",
        explain: "椅子是 chair：c-h-a-i-r，ch 後面接 air。" },
      { type: "fill", points: 8, fig: INBOX, topic: POS, level: "易", answer: ["in"],
        stem: "看下圖，橡皮擦在哪裡？填入一個表示位置的英文字（2 個字母）。<br>The eraser is " + BL + " the box.",
        explain: "橡皮擦在盒子的裡面，用 in：The eraser is in the box." }
    ]
  }, {
    grade: 4, subject: "english", key: "r2",
    no: "Review 2", title: "發音 o/u 與數字、時間、天氣複習", scope: "o 和 o_e、u 和 u_e 的發音，數字、時間與天氣", minutes: 15,
    passages: {},
    questions: [
      { section: S1, type: "tf", points: 5, fig: CLOCK730, topic: TIME, level: "易", answer: true,
        stem: "看下圖的時鐘，B 的回答正確嗎？<br>A: What time is it?<br>B: It's seven thirty.",
        explain: "短針在 7 和 8 中間，長針指 6，是七點半：seven thirty。" },
      { type: "tf", points: 5, topic: UU, level: "易", answer: false,
        stem: "cube 的 u 和 cup 的 u，發音一樣。",
        explain: "cube 有魔法 e，u 唸長母音；cup 沒有魔法 e，u 唸短母音，所以不一樣。" },
      { type: "tf", points: 5, topic: NUM, level: "中", answer: false,
        stem: "「fifteen」是數字 50。",
        explain: "-teen 是「十幾」，fifteen 是 15；50 是 fifty。" },
      { type: "tf", points: 5, topic: OO, level: "易", answer: true,
        stem: "home 最後面的 e 不發音。",
        explain: "home 的 e 是魔法 e，自己不發音，只讓前面的 o 唸長母音。" },

      { section: S2, type: "single", points: 7, fig: WEATHER, topic: NUM, level: "易", answer: 2,
        stem: "看下圖的天氣表，選出正確的回答。<br>小安打電話到台中問：「How's the weather?」<br>台中的阿姨說：「It's " + BL + ".」",
        options: ["sunny", "windy", "cloudy", "rainy"],
        explain: "圖中台中的天氣是一朵雲，多雲是 cloudy。台北是 rainy，高雄是 sunny，花蓮是 windy。" },
      { type: "single", points: 7, topic: NUM, level: "中", answer: 2,
        stem: "哪一個數字最小？",
        options: ["thirty", "fifty", "fifteen", "twenty"],
        explain: "thirty 是 30，fifty 是 50，fifteen 是 15，twenty 是 20，最小的是 fifteen。" },
      { type: "single", points: 7, topic: TIME, level: "中", answer: 1,
        stem: "小晴每天早上六點半起床。小晴起床時說：「It's " + BL + ".」",
        options: ["thirty six", "six thirty", "six thirteen", "six o'clock"],
        explain: "先說幾點，再說幾分：六點半是 six thirty。six o'clock 是六點整。" },
      { type: "single", points: 7, topic: OO, level: "易", answer: 3,
        stem: "哪一個字的 o，和 nose 的 o 發音一樣？",
        options: ["dog", "top", "not", "hope"],
        explain: "hope 和 nose 都有魔法 e，o 都唸長母音；dog、top、not 的 o 都不是長母音。" },
      { type: "single", points: 7, topic: UU, level: "難", answer: 0,
        stem: "哪一組的三個字，u 全部都唸「短母音」？",
        options: ["bus, cut, sun", "cup, cube, duck", "tube, tub, sun", "mule, cub, bus"],
        explain: "bus、cut、sun 都沒有魔法 e，u 都唸短母音。cube、tube、mule 有魔法 e，u 唸長母音。" },
      { type: "single", points: 7, topic: OO, level: "中", answer: 0,
        stem: "哪一個字的 o，發音和其他三個不一樣？",
        options: ["mop", "rope", "note", "home"],
        explain: "mop 沒有魔法 e，o 唸短母音；rope、note、home 都有魔法 e，o 唸長母音。" },
      { type: "single", points: 7, topic: TIME, level: "易", answer: 1,
        stem: "A: " + BL + "<br>B: It's nine o'clock.",
        options: ["How's the weather?", "What time is it?", "Is this your book?", "What's this?"],
        explain: "B 回答「九點」，所以 A 問的是時間：What time is it?（現在幾點？）" },
      { type: "single", points: 7, topic: NUM, level: "中", answer: 3,
        stem: "按照規律，空格要填哪一個數字？<br>twenty, thirty, " + BL + ", fifty",
        options: ["fourteen", "four", "sixteen", "forty"],
        explain: "20、30、（40）、50，每次多 10，所以是 forty。fourteen 是 14。" },

      { section: S3, type: "fill", points: 8, topic: OO, level: "中", answer: ["rose|oe"], say: "rose",
        stem: "玫瑰花：" + sp("r _ s _"),
        explain: "玫瑰花是 rose：r-o-s-e。o 唸長母音，字尾有不發音的 e。" },
      { type: "fill", points: 8, topic: UU, level: "中", answer: ["cute|ue"], say: "cute",
        stem: "可愛的：" + sp("c _ t _"),
        explain: "可愛的是 cute：c-u-t-e。u 唸長母音，字尾有不發音的 e。" },
      { type: "fill", points: 8, fig: CLOCK10, topic: TIME, level: "中", answer: ["ten"],
        stem: "看下圖的時鐘，用英文字回答幾點（3 個字母）。<br>It's " + BL + " o'clock.",
        explain: "短針指 10，長針指 12，是十點整：It's ten o'clock." }
    ]
  });
})();
