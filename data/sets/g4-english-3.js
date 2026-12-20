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

  /* 整理前：pencil、eraser 在 desk 上，box、book 在 desk 下；整理後：box、book 在 desk 上，pencil 在 box 裡，eraser 在 desk 下 */
  const half = (x, name, body) => g(x, 0, room(166, 200, 170) + shadow(83, 171, 68, 4) + g(13, 82, A.desk(140, 74)) + body + text(83, 191, name, {fs: 15, fw: 700}));
  const TIDY = svg(340, 200,
    half(0, '整理前', g(20, 70, A.pencil(70)) + g(104, 62, A.eraser(34, 20)) + openBox(44, 142, 40, 28) + g(91, 158, A.bookFlat(40, 12)))
    + half(174, '整理後', openBox(26, 50, 48, 32, g(57, 8, A.pencil(62), ' rotate(102)')) + g(100, 34, A.bookStand(38, 48)) + g(64, 150, A.eraser(36, 20))), 'before and after');

  /* 購物單：pencil、ruler、marker；買回來的是 pencil、marker */
  const SHOP = svg(320, 140, card(4, 4, 140, 132) + text(74, 28, '要買的東西', {fs: 15, fw: 700})
    + ['pencil', 'ruler', 'marker'].map((w, i) => text(28, 58 + i * 30, `${i + 1}. ${w}`, {fs: 17, a: 'start', fw: 700})).join('')
    + card(156, 4, 160, 132) + text(236, 28, '買回來的東西', {fs: 15, fw: 700}) + g(188, 52, A.marker(96)) + g(186, 96, A.pencil(100)), 'shopping list');

  /* 甲 on the desk、乙 under the desk、丙 in the box、丁 on the chair、戊 under the chair */
  const SPOTS = svg(340, 208, room(340, 208, 188) + shadow(76, 189, 62, 4) + shadow(191, 189, 38, 4) + shadow(286, 189, 44, 4)
    + g(12, 96, A.desk(128, 78)) + g(250, 134, A.chair(74, 54, 78))
    + mark(76, 82, '甲') + mark(76, 158, '乙') + openBox(160, 136, 62, 52, mark(191, 127, '丙')) + mark(280, 120, '丁') + mark(284, 166, '戊'), 'five places');

  const BALL = svg(220, 170, room(220, 170, 150) + shadow(110, 151, 56, 4) + g(64, 90, A.chair(92, 60, 72)) + A.ball(104, 135, 15), 'ball and chair');
  const DESK1 = svg(220, 120, shadow(110, 110, 80, 4) + g(30, 14, A.desk(160, 82)), 'furniture');

  const PEN = "文具單字", ISYOUR = "Is this your …?", POS = "位置 in / on / under", WHERE = "Where's …?",
    ROOM = "教室物品 desk / chair / box", OO = "發音 o 和 o_e", UU = "發音 u 和 u_e",
    TIME = "複習：時間", NUM = "複習：數字與天氣", READ = "閱讀測驗";
  const BL = "<span class='blank'>　</span>", sp = s => `<span class='spell'>${s}</span>`;

  (window.SETS = window.SETS || []).push({
    grade: 4, subject: "english", key: "3",
    title: "期末考模擬卷（第三份）",
    scope: "Unit 3 Be Honest、Unit 4 Earthquake Drill、Review 2（含少量數字、時間、天氣複習）",
    minutes: 40,
    passages: {
      p1: {
        title: "閱讀下面的失物招領表和對話，回答第 34–38 題",
        html: "<p><b>Lost and Found（失物招領）</b></p>" +
          "<table><tr><th>撿到的東西</th><th>顏色</th><th>撿到的地方</th></tr>" +
          "<tr><td>pen</td><td>black（黑色）</td><td>under the chair</td></tr>" +
          "<tr><td>book</td><td>red（紅色）</td><td>on the desk</td></tr>" +
          "<tr><td>eraser</td><td>green（綠色）</td><td>in the box</td></tr>" +
          "<tr><td>ruler</td><td>yellow（黃色）</td><td>on the chair</td></tr></table>" +
          "<p><b>Teacher:</b> Amy, is this your book?<br>" +
          "<b>Amy:</b> No, it's not. My book is blue.<br>" +
          "<b>Ben:</b> Oh! It's my book. Thank you!<br>" +
          "<b>Teacher:</b> Tom, is this your ruler?<br>" +
          "<b>Tom:</b> Yes, it is. Thank you!</p>" +
          "<p class='mute'>（blue 藍色；老師拿在手上問的，都是表上的東西）</p>"
      }
    },
    questions: [
      { section: "一、看圖是非題：小晴整理了書桌。看下圖，句子和圖相符打○，不相符打✕（每題 2 分，共 10 分）",
        type: "tf", points: 2, fig: TIDY, stem: "看下圖，整理「前」：<br>The pencil is under the desk.", answer: false,
        topic: POS, level: "易", explain: "整理前，鉛筆（pencil）在書桌的「上面」，要說 on the desk。在書桌下面的是書和盒子。" },
      { type: "tf", points: 2, fig: TIDY, stem: "看下圖，整理「前」：<br>The box is under the desk.", answer: true,
        topic: POS, level: "易", explain: "整理前，盒子（box）放在書桌下面，under 是「在…下面」，所以對。" },
      { type: "tf", points: 2, fig: TIDY, stem: "看下圖，整理「後」：<br>The pencil is in the box.", answer: true,
        topic: POS, level: "易", explain: "整理後，鉛筆（pencil）插進盒子裡了，in 是「在…裡面」，所以對。" },
      { type: "tf", points: 2, fig: TIDY, stem: "看下圖，整理「後」：<br>The eraser is on the desk.", answer: false,
        topic: POS, level: "中", explain: "整理後，橡皮擦（eraser）掉到書桌下面，要說 under the desk。整理前它才在書桌上。" },
      { type: "tf", points: 2, fig: TIDY, stem: "看下圖，整理完，小晴說：<br>Now the box is on the desk.<br>（now 現在）", answer: true,
        topic: POS, level: "中", explain: "整理後，盒子（box）從書桌下面搬到書桌上面了，所以 Now the box is on the desk. 對。" },

      { section: "二、選擇題：字彙與句型（每題 2 分，共 20 分）",
        type: "single", points: 2, fig: SHOP, stem: "小安照著購物單買文具。看下圖，小安「忘了買」哪一樣東西？",
        options: ["尺", "鉛筆", "麥克筆", "橡皮擦"], answer: 0,
        topic: PEN, level: "中", explain: "購物單上有 pencil（鉛筆）、ruler（尺）、marker（麥克筆）。買回來的是麥克筆和鉛筆，少了尺。橡皮擦不在購物單上。" },
      { type: "single", points: 2, say: "", stem: "「麥克筆」的英文，哪一個拼對了？",
        options: ["markar", "maker", "marcer", "marker"], answer: 3,
        topic: PEN, level: "中", explain: "麥克筆是 marker：前面是 mark，後面加 er。" },
      { type: "single", points: 2, stem: "老師拿著一把尺問三個小朋友：「Is this your ruler?」<br>小安：No, it's not.<br>阿哲：Yes, it is.<br>小晴：No, it's not.<br>這把尺是誰的？",
        options: ["小安的", "小晴的", "阿哲的", "老師的"], answer: 2,
        topic: ISYOUR, level: "易", explain: "只有阿哲回答 Yes, it is.（是的，它是），所以尺是阿哲的。" },
      { type: "single", points: 2, wide: true, stem: "「Is this a pen?」和「Is this your pen?」有什麼不同？",
        options: ["兩句的意思完全一樣", "第一句問是不是原子筆，第二句問是不是你的原子筆", "第一句問原子筆在哪裡，第二句問原子筆是什麼顏色", "第一句問是不是你的原子筆，第二句問有幾枝原子筆"], answer: 1,
        topic: ISYOUR, level: "中", explain: "a pen 是「一枝原子筆」，your pen 是「你的原子筆」。所以第一句問東西是什麼，第二句問是不是你的。" },
      { type: "single", points: 2, stem: "A: Is this your marker?<br>下面四個回答，哪一個「寫錯了」？",
        options: ["Yes, it is.", "No, it's not.", "No, it is not.", "Yes, it's."], answer: 3,
        topic: ISYOUR, level: "難", explain: "Yes 後面要寫完整的 it is，不能縮寫成 it's，所以 Yes, it's. 寫錯了。" },
      { type: "single", points: 2, wide: true, stem: "A: Where's the pen?<br>B: It's on the book.<br>A: Where's the book?<br>B: It's under the chair.<br>要去哪裡拿原子筆？",
        options: ["椅子上面的書裡", "椅子下面的書上", "書桌下面的盒子裡", "椅子上面的盒子上"], answer: 1,
        topic: WHERE, level: "中", explain: "原子筆在書的上面（on the book），書在椅子下面（under the chair），所以到椅子下面的書上拿。" },
      { type: "single", points: 2, stem: "佑佑問：「Where's my ruler?」<br>哪一個回答告訴佑佑尺「在哪裡」？",
        options: ["No, it's not.", "It's your ruler.", "It's twelve o'clock.", "It's in my box."], answer: 3,
        topic: WHERE, level: "易", explain: "in my box 是「在我的盒子裡」，有說出位置。其他三句都沒有說尺在哪裡。" },
      { type: "single", points: 2, stem: "We write on the desk. We sit on the " + BL + ".<br>（write 寫字；sit 坐）",
        options: ["eraser", "marker", "chair", "ruler"], answer: 2,
        topic: ROOM, level: "易", explain: "我們在書桌上寫字，坐在椅子（chair）上。" },
      { type: "single", points: 2, stem: "現在是「eight thirty」，再過 30 分鐘就要上課了。<br>上課的時候是幾點？",
        options: ["eight o'clock", "thirty eight", "nine o'clock", "nine thirty"], answer: 2,
        topic: TIME, level: "中", explain: "eight thirty 是八點半，再過 30 分鐘是九點整：nine o'clock。" },
      { type: "single", points: 2, wide: true, stem: "哪一組數字是「從小到大」排好的？",
        options: ["fifteen, twenty, forty, fifty", "fifty, forty, twenty, fifteen", "twenty, fifteen, forty, fifty", "fifteen, fifty, twenty, forty"], answer: 0,
        topic: NUM, level: "中", explain: "fifteen 15、twenty 20、forty 40、fifty 50，從小到大排好了。-teen 是十幾，-ty 是幾十。" },

      { section: "三、填代號題（每題 4 分，共 8 分）",
        type: "code", points: 4, fig: SPOTS, marks: "甲乙丙丁戊",
        stem: "小朋友說出東西放在哪裡。看下圖，每樣東西放在哪一個位置？填入代號。（有一個位置沒有放東西）",
        blanks: ["The book is on the chair.", "The pen is under the desk.", "The eraser is in the box.", "The marker is on the desk."], answer: ["丁", "乙", "丙", "甲"],
        topic: POS, level: "中", explain: "on the chair 椅子上面是丁；under the desk 書桌下面是乙；in the box 盒子裡面是丙；on the desk 書桌上面是甲。戊是 under the chair，沒有放東西。" },
      { type: "code", points: 4, wide: true,
        stem: "看 B 的回答，想一想 A 問了哪一句。填入代號。（有一句用不到）",
        bank: ["Where's my marker?", "Is this your ruler?", "What time is it?", "How's the weather?", "Is this your book?"],
        blanks: ["B: No, it's not. My book is green.", "B: It's under your desk.", "B: It's cloudy.", "B: It's one o'clock."], answer: ["戊", "甲", "丁", "丙"],
        topic: ISYOUR, level: "中", explain: "說「我的書是綠色的」，是在回答戊 Is this your book?；說位置，是在回答甲 Where's my marker?；說多雲，是在回答丁 How's the weather?；說幾點，是在回答丙 What time is it?" },

      { section: "四、自然發音（第 18–20 題每題 2 分，第 21 題 4 分，共 10 分）",
        type: "single", points: 2, stem: "小安把 o 唸「短母音」的字卡放進同一個盒子，可是有一張放錯了。是哪一張？",
        options: ["hot", "bone", "top", "fox"], answer: 1,
        topic: OO, level: "易", explain: "bone 的字尾有魔法 e，o 唸長母音，放錯了。hot、top、fox 的 o 都是短母音。" },
      { type: "single", points: 2, stem: "想一想發音的規律，空格要填哪一個字？<br>cut → cute<br>cub → " + BL,
        options: ["cup", "bus", "cube", "cut"], answer: 2,
        topic: UU, level: "易", explain: "cut 加上魔法 e 變成 cute；cub 加上魔法 e 就變成 cube，u 從短母音變成長母音。" },
      { type: "single", points: 2, wide: true, stem: "四個小朋友在討論 note 這個字，誰說得對？",
        options: ["小安：「字尾的 e 要大聲唸出來。」", "小晴：「o 唸短母音，和 not 一樣。」", "阿哲：「o 的發音和 hot 一樣。」", "佑佑：「o 唸長母音，像字母 O 的名字。」"], answer: 3,
        topic: OO, level: "中", explain: "note 的字尾有魔法 e，e 不發音，o 唸長母音，像字母 O 的名字。not 和 hot 的 o 是短母音。" },
      { type: "code", points: 4, multi: true,
        stem: "把下面的字分成兩類，填入代號。",
        bank: ["hug", "tube", "stone", "hop", "use", "nut"],
        blanks: ["母音唸「長母音」的字", "母音唸「短母音」的字"], answer: ["乙丙戊", "甲丁己"],
        topic: UU, level: "中", explain: "tube（乙）、stone（丙）、use（戊）的字尾都有魔法 e，u 或 o 唸長母音。hug（甲）、hop（丁）、nut（己）沒有魔法 e，唸短母音。" },

      { section: "五、拼字：依照提示，寫出完整的英文單字（每題 2 分，共 16 分）",
        type: "fill", points: 2, stem: "把字母排成正確的單字：" + sp("l、r、e、u、r") + "<br>提示：它的邊邊有一格一格的刻度。", answer: ["ruler"], say: "ruler",
        topic: PEN, level: "中", explain: "有刻度的文具是尺 ruler：r-u-l-e-r。" },
      { type: "fill", points: 2, say: "pencil", stem: "小安把「鉛筆」寫成 pensil，有一個字母錯了。請寫出正確的單字。", answer: ["pencil"],
        topic: PEN, level: "中", explain: "鉛筆是 pencil：p-e-n-c-i-l，中間是 c，不是 s。" },
      { type: "fill", points: 2, say: "It's a book.", stem: "把 l o o k 的第一個字母換掉，就變成可以閱讀的東西。<br>It's a " + sp("_ _ _ _") + ".", answer: ["book|a book"],
        topic: PEN, level: "易", explain: "把 look 的 l 換成 b，就變成書 book：b-o-o-k。" },
      { type: "fill", points: 2, fig: DESK1, stem: "看下圖，寫出這樣東西的英文：" + sp("_ _ _ k"), answer: ["desk|des|a desk"], say: "desk",
        topic: ROOM, level: "易", explain: "圖中是書桌 desk：d-e-s-k。" },
      { type: "fill", points: 2, stem: "在 h a i r（頭髮）的前面加一個字母，就變成可以坐的東西。<br>It's a " + sp("_ h a i r") + ".", answer: ["chair|c|a chair"], say: "It's a chair.",
        topic: ROOM, level: "中", explain: "hair 前面加上 c，就變成椅子 chair：c-h-a-i-r。" },
      { type: "fill", points: 2, stem: "這個字和 fox 只差第一個字母，可以用來裝東西。<br>It's a " + sp("_ o x") + ".", answer: ["box|b|a box"], say: "It's a box.",
        topic: ROOM, level: "易", explain: "把 fox 的 f 換成 b，就變成盒子 box：b-o-x。" },
      { type: "fill", points: 2, fig: BALL, stem: "看下圖，球（ball）在哪裡？填入一個表示位置的英文字。<br>The ball is " + sp("_ _ _ _ _") + " the chair.", answer: ["under"],
        topic: POS, level: "中", explain: "球在椅子的下面，用 under：u-n-d-e-r。" },
      { type: "fill", points: 2, stem: "小晴拿著一本書問阿哲：「這是『你的』書嗎？」<br>Is this " + sp("y _ _ _") + " book?", answer: ["your|our"], say: "Is this your book?",
        topic: ISYOUR, level: "中", explain: "「你的」是 your：y-o-u-r。不可以只寫 you（你）。" },

      { section: "六、句型重組：把字詞排成正確的句子，寫在框內（每題 4 分，共 16 分）",
        type: "fill", points: 4, stem: "marker ／ not ／ This ／ my ／ is ／ .<br>（這不是我的麥克筆。）", answer: ["This is not my marker.|This isn't my marker."],
        topic: ISYOUR, level: "中", explain: "先說 This is，再加 not，最後是 my marker：This is not my marker." },
      { type: "fill", points: 4, stem: "in ／ Is ／ the box ／ the pen ／ ?<br>（原子筆在盒子裡嗎？）", answer: ["Is the pen in the box?"],
        topic: WHERE, level: "中", explain: "問句用 Is 開頭，接著說東西 the pen，最後說位置 in the box：Is the pen in the box?" },
      { type: "fill", points: 4, stem: "is ／ the book ／ My eraser ／ on ／ .<br>（我的橡皮擦在書上面。）", answer: ["My eraser is on the book."],
        topic: WHERE, level: "易", explain: "先說東西 My eraser，再說 is，最後說位置 on the book：My eraser is on the book." },
      { type: "fill", points: 4, stem: "o'clock ／ it ／ six ／ Is ／ ?<br>（現在是六點嗎？）", answer: ["Is it six o'clock?"],
        topic: TIME, level: "難", explain: "這是問句，Is 放最前面，接著是 it，最後說幾點 six o'clock：Is it six o'clock?" },

      { section: "七、閱讀測驗（每題 4 分，共 20 分）",
        type: "single", points: 4, passage: "p1", stem: "老師在哪裡撿到綠色的橡皮擦？",
        options: ["under the chair", "on the desk", "on the chair", "in the box"], answer: 3,
        topic: READ, level: "易", explain: "表上寫 eraser 是 green（綠色），撿到的地方是 in the box（盒子裡）。" },
      { type: "single", points: 4, passage: "p1", say: "", stem: "紅色的書是誰的？",
        options: ["Ben 的", "Amy 的", "Tom 的", "老師的"], answer: 0,
        topic: READ, level: "中", explain: "表上的 book 是紅色。Amy 說不是她的，Ben 說 It's my book.（它是我的書），所以是 Ben 的。" },
      { type: "code", points: 4, multi: true, passage: "p1", say: "", stem: "讀完表格和對話，把四樣東西分成兩類，填入代號。",
        bank: ["pen", "book", "eraser", "ruler"],
        blanks: ["已經找到主人的東西", "還沒找到主人的東西"], answer: ["乙丁", "甲丙"],
        topic: READ, level: "中", explain: "書（乙）是 Ben 的，尺（丁）是 Tom 的，都找到主人了。原子筆（甲）和橡皮擦（丙）還沒有人來領。" },
      { type: "single", points: 4, passage: "p1", stem: "小晴跑來說：「老師，我的橡皮擦不見了，是綠色的。」<br>老師拿出表上的東西，要問小晴哪一句話？",
        options: ["Is this your ruler?", "Where's your book?", "Is this your eraser?", "What time is it?"], answer: 2,
        topic: READ, level: "中", explain: "表上正好有一個綠色的橡皮擦，所以老師要問 Is this your eraser?（這是你的橡皮擦嗎？）" },
      { type: "single", points: 4, passage: "p1", say: "", wide: true, stem: "根據表格和對話，哪一個說法是對的？",
        options: ["Amy 的書是藍色的", "原子筆是在書桌上撿到的", "Tom 的尺是黑色的", "尺是在椅子下面撿到的"], answer: 0,
        topic: READ, level: "難", explain: "Amy 說 My book is blue.（我的書是藍色的）。原子筆是在椅子下面撿到的；Tom 的尺是黃色的，是在椅子上面撿到的。" }
    ]
  });
})();
