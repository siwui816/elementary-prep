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

  /* book 在 box 下面（都在 desk 上）、pencil 在 box 裡、ruler 在 desk 下；eraser 在 chair 上、pen 在 chair 下（地板 y=190） */
  const ROOM5 = svg(340, 210, room(340, 210, 190) + shadow(72, 191, 46, 4) + shadow(246, 191, 80, 4)
    + g(114, 130, A.chair(84, 60, 84), ' scale(-1 1)') + g(58, 108, A.eraser(38, 22)) + g(44, 178, A.pen(58))
    + g(168, 100, A.desk(156, 76)) + g(206, 82, A.bookFlat(84, 18, '#4f8fe8')) + openBox(218, 48, 58, 34, g(254, 4, A.pencil(66), ' rotate(102)')) + g(202, 174, A.ruler(84, 16)), 'classroom');

  /* 小安有 pen、ruler、book；小晴有 ruler、marker、pencil */
  const BOTH = svg(320, 172, card(4, 4, 152, 164) + card(164, 4, 152, 164) + text(80, 28, '小安的文具', {fs: 15, fw: 700}) + text(240, 28, '小晴的文具', {fs: 15, fw: 700})
    + g(32, 48, A.pen(96)) + g(30, 76, A.ruler(100, 18)) + g(50, 124, A.bookFlat(60, 18))
    + g(192, 46, A.marker(96)) + g(190, 82, A.pencil(100)) + g(190, 126, A.ruler(100, 18)), 'two sets of stationery');

  /* ruler 在 box 裡、box 在 chair 下、book 在 chair 上 */
  const FIND = svg(240, 210, room(240, 210, 190) + shadow(120, 191, 74, 4) + g(54, 92, A.chair(134, 98, 64)) + g(76, 76, A.bookFlat(62, 16)) + openBox(80, 152, 66, 38, g(128, 116, A.ruler(56, 13), ' rotate(96)')), 'chair and box');

  const CLOCKS = svg(320, 300, [[12, 30], [11, 0], [11, 30], [10, 30]].map(([h, m], i) => { const x = 4 + i % 2 * 158, y = 4 + (i >> 1) * 148; return card(x, y, 152, 142) + clk(x + 84, y + 70, h, m) + text(x + 14, y + 24, '甲乙丙丁'[i], {fs: 16, fw: 700}); }).join(''), 'four clocks');

  /* book 在 desk 上、marker 在 desk 下、pencil 在 box 裡、box 在 chair 上 */
  const CLOZE = svg(340, 210, room(340, 210, 190) + shadow(84, 191, 72, 4) + shadow(264, 191, 54, 4)
    + g(14, 92, A.desk(140, 84)) + g(62, 36, A.bookStand(44, 56)) + g(48, 176, A.marker(72))
    + g(212, 136, A.chair(106, 54, 88)) + openBox(222, 98, 58, 38, g(258, 50, A.pencil(70), ' rotate(102)')), 'classroom');

  const RULER = svg(220, 60, g(40, 18, A.ruler(140, 24)), 'stationery');
  const BOX1 = svg(220, 130, shadow(110, 119, 62, 4) + openBox(60, 50, 100, 68), 'a thing');
  const CLOCK530 = svg(170, 144, clk(85, 70, 5, 30), 'clock');
  const ONBOOK = svg(220, 100, shadow(110, 89, 62, 4) + g(60, 62, A.bookFlat(100, 26)) + g(70, 48, A.marker(80)), 'two things');

  const PEN = "文具單字", ISYOUR = "Is this your …?", POS = "位置 in / on / under", WHERE = "Where's …?",
    ROOM = "教室物品 desk / chair / box", OO = "發音 o 和 o_e", UU = "發音 u 和 u_e",
    TIME = "複習：時間", NUM = "複習：數字與天氣", READ = "閱讀測驗";
  const BL = "<span class='blank'>　</span>", sp = s => `<span class='spell'>${s}</span>`;

  (window.SETS = window.SETS || []).push({
    grade: 4, subject: "english", key: "5",
    title: "期末考模擬卷（第五份）",
    scope: "Unit 3 Be Honest、Unit 4 Earthquake Drill、Review 2（含少量數字、時間、天氣複習）",
    minutes: 40,
    passages: {
      p1: {
        title: "閱讀下面的尋寶遊戲，回答第 34–38 題",
        html: "<p>It's Saturday. It's one o'clock. Ben and Amy play a game.</p>" +
          "<p><b>Ben:</b> Where's my gift?<br>" +
          "<b>Amy:</b> Read the cards! Card 1 is on the desk.</p>" +
          "<p><b>Card 1:</b> Look under the chair.<br>" +
          "<b>Card 2:</b> Look in the red book.<br>" +
          "<b>Card 3:</b> The gift is in the box. The box is under the desk.</p>" +
          "<p><b>Ben:</b> It's a marker! Is this my gift?<br>" +
          "<b>Amy:</b> Yes, it is. Happy birthday, Ben!</p>" +
          "<p>Now it's one thirty. Ben is happy.</p>" +
          "<p class='mute'>（play a game 玩遊戲；gift 禮物；read 讀；card 卡片；look 找找看；happy 快樂）</p>"
      }
    },
    questions: [
      { section: "一、看圖是非題：看下圖，B 的回答正確打○，不正確打✕（每題 2 分，共 10 分）",
        type: "tf", points: 2, fig: ROOM5, stem: "看下圖，B 的回答正確嗎？<br>A: Is the pen on the chair?<br>B: Yes, it is.", answer: false,
        topic: POS, level: "易", explain: "原子筆（pen）在椅子的「下面」，所以要回答 No, it's not.　椅子上面的是橡皮擦。" },
      { type: "tf", points: 2, fig: ROOM5, stem: "看下圖，B 的回答正確嗎？<br>A: Is the book under the box?<br>B: Yes, it is.", answer: true,
        topic: POS, level: "中", explain: "盒子壓在書的上面，所以書（book）在盒子的下面，under the box 是對的。" },
      { type: "tf", points: 2, fig: ROOM5, stem: "看下圖，B 的回答正確嗎？<br>A: Is the eraser in the box?<br>B: No, it's not.", answer: true,
        topic: POS, level: "中", explain: "橡皮擦（eraser）在椅子上，不在盒子裡，所以回答 No, it's not. 是對的。盒子裡的是鉛筆。" },
      { type: "tf", points: 2, fig: ROOM5, stem: "看下圖，B 的回答正確嗎？<br>A: Is the ruler under the desk?<br>B: No, it's not.", answer: false,
        topic: POS, level: "中", explain: "尺（ruler）就在書桌下面的地板上，所以要回答 Yes, it is." },
      { type: "tf", points: 2, fig: ROOM5, stem: "看下圖，B 的回答正確嗎？<br>A: Where's the pencil?<br>B: It's under the book.", answer: false,
        topic: POS, level: "易", explain: "鉛筆（pencil）插在盒子裡面，要說 It's in the box." },

      { section: "二、選擇題：字彙與句型（每題 2 分，共 20 分）",
        type: "single", points: 2, stem: "小晴要先量出紙條有多長，再把寫錯的數字擦掉。她會「依序」用到哪兩樣文具？",
        options: ["eraser → ruler", "ruler → eraser", "marker → ruler", "book → eraser"], answer: 1,
        topic: PEN, level: "中", explain: "量長度用尺（ruler），擦掉寫錯的字用橡皮擦（eraser），所以先 ruler 再 eraser。" },
      { type: "single", points: 2, fig: BOTH, stem: "看下圖，哪一樣文具是小安和小晴「都有」的？",
        options: ["pen", "marker", "pencil", "ruler"], answer: 3,
        topic: PEN, level: "易", explain: "小安有原子筆、尺和書，小晴有麥克筆、鉛筆和尺。兩個人都有尺（ruler）。" },
      { type: "single", points: 2, stem: "阿哲寫了一段對話，有一句寫錯了，是哪一句？<br>① A: Is this your book?<br>② B: Yes, I am.<br>③ A: Here you are.（給你。）<br>④ B: Thank you!",
        options: ["第①句", "第②句", "第③句", "第④句"], answer: 1,
        topic: ISYOUR, level: "中", explain: "問的是「這本書」，不是問「你」，所以第②句要改成 Yes, it is." },
      { type: "single", points: 2, stem: "A: Is this your ruler?<br>B: Yes, it is.<br>B 說的「it」是指什麼？",
        options: ["A 手上的尺", "A 這個人", "B 這個人", "現在的時間"], answer: 0,
        topic: ISYOUR, level: "易", explain: "A 問的是尺（ruler），B 用 it 代替「這把尺」，意思是「是的，它是我的尺」。" },
      { type: "single", points: 2, wide: true, stem: "Amy: Is this your pen, Ben?<br>Ben: No, it's not. My pen is blue.（blue 藍色）<br>Amy: Is this your pen, Tom?<br>Tom: Yes, it is.<br>Amy 撿到的原子筆，哪一個說法正確？",
        options: ["是藍色的，是 Ben 的", "是 Amy 自己的", "是 Tom 的", "還不知道是誰的"], answer: 2,
        topic: ISYOUR, level: "中", explain: "Ben 說不是他的，Tom 說 Yes, it is.（是的，它是），所以是 Tom 的。藍色的是 Ben 自己的原子筆，不是撿到的這一枝。" },
      { type: "single", points: 2, fig: FIND, stem: "看下圖回答：<br>A: Where's the ruler?<br>B: It's in the box.<br>A: Where's the box?<br>B: " + BL,
        options: ["It's on the chair.", "It's in the book.", "It's on the book.", "It's under the chair."], answer: 3,
        topic: WHERE, level: "中", explain: "第二次問的是盒子（box）在哪裡。盒子在椅子下面，所以是 It's under the chair.　在椅子上面的是書。" },
      { type: "single", points: 2, stem: "哪一個問題「不可以」用「It's on the chair.」來回答？",
        options: ["What time is it?", "Where's the marker?", "Where is my book?", "Where's your box?"], answer: 0,
        topic: WHERE, level: "中", explain: "It's on the chair. 是在說位置，可以回答 Where 開頭的問題。What time is it? 是問幾點，要回答時間。" },
      { type: "single", points: 2, stem: "猜一猜，這是什麼？<br>We put books on it. We write on it. We get under it in an earthquake drill.<br>（put 放；write 寫字；earthquake drill 地震演練）",
        options: ["It's a box.", "It's a ruler.", "It's a desk.", "It's a chair."], answer: 2,
        topic: ROOM, level: "中", explain: "可以放書、在上面寫字，地震演練時要躲到它下面，就是書桌（desk）。" },
      { type: "single", points: 2, fig: CLOCKS, stem: "小安說：「It's eleven thirty.」<br>看下圖，小安看到的是哪一個時鐘？",
        options: ["甲", "乙", "丙", "丁"], answer: 2,
        topic: TIME, level: "中", explain: "eleven thirty 是十一點半，短針在 11 和 12 中間，長針指 6，是丙。甲是 12:30，乙是 11:00，丁是 10:30。" },
      { type: "single", points: 2, stem: "小晴出門前問：「How's the weather?」<br>爸爸說：「It's rainy.」<br>小晴應該帶什麼出門？",
        options: ["太陽眼鏡", "雨傘", "風箏", "扇子"], answer: 1,
        topic: NUM, level: "易", explain: "rainy 是下雨，所以要帶雨傘。" },

      { section: "三、填代號題（每題 4 分，共 8 分）",
        type: "code", points: 4, fig: CLOZE,
        stem: "看下圖，從下面的字選出正確的，把代號填進短文的空格。（有一個字用不到）<br>The book is on the ①. The pencil is in the ②. The box is ③ the chair. The marker is ④ the desk.",
        bank: ["under", "chair", "on", "desk", "box"],
        blanks: ["①", "②", "③", "④"], answer: ["丁", "戊", "丙", "甲"],
        topic: POS, level: "中", explain: "書在書桌（desk，丁）上；鉛筆在盒子（box，戊）裡；盒子在椅子的上面（on，丙）；麥克筆在書桌的下面（under，甲）。" },
      {"type":"code","points":4,"wide":true,"stem":"Ben 找不到麥克筆，Amy 撿到一枝麥克筆來問他。把下面四句話排成合理的對話，依序填入代號。","bank":["Ben: Yes, it is! Thank you, Amy.","Amy: Look! Is this your marker?","Amy: You're welcome.（不客氣。）","Ben: Where's my marker?"],"blanks":["第 1 句","第 2 句","第 3 句","第 4 句"],"answer":["丁","乙","甲","丙"],"topic":"Is this your …?","level":"中","explain":"Ben 先問麥克筆在哪裡（丁），Amy 拿出來問是不是他的（乙），Ben 說是並道謝（甲），最後 Amy 說不客氣（丙）。","say":""},

      { section: "四、自然發音（第 18–20 題每題 2 分，第 21 題 4 分，共 10 分）",
        type: "single", points: 2, stem: "小安說：「stone 和 clock 都有 o，所以 o 的發音一樣。」<br>小安說錯了。哪一個說法才對？",
        wide: true, options: ["stone 的 o 唸短母音，clock 的 o 唸長母音", "兩個字的 o 都不發音", "stone 的 o 唸長母音，clock 的 o 唸短母音", "stone 的 o 唸短母音，字尾的 e 要唸出來"], answer: 2,
        topic: OO, level: "易", explain: "stone 的字尾有魔法 e，o 唸長母音，e 不發音。clock 沒有魔法 e，o 唸短母音。" },
      { type: "single", points: 2, wide: true, stem: "關於 u 的發音，哪一個說法是對的？",
        options: ["tub 加上 e 變成 tube，u 就唸長母音", "cup 和 cute 的 u 發音一樣", "sun 的 u 唸長母音", "cube 最後面的 e 要唸出來"], answer: 0,
        topic: UU, level: "中", explain: "tub 的 u 是短母音，加上魔法 e 變成 tube，u 就唸長母音。cup、sun 的 u 是短母音；cube 的 e 不發音。" },
      { type: "single", points: 2, stem: "下面這些字裡，有幾個字的 o 唸「長母音」？<br>mop, bone, not, home, fox",
        options: ["1 個", "2 個", "3 個", "4 個"], answer: 1,
        topic: OO, level: "中", explain: "bone 和 home 的字尾有魔法 e，o 唸長母音，一共 2 個。mop、not、fox 的 o 都是短母音。" },
      { type: "code", points: 4, multi: true, stem: "唸一唸，哪些字的母音和 box 一樣？哪些字的母音和 nose 一樣？填入代號。（有一個字兩邊都不是）",
        bank: ["rock", "cone", "job", "rope", "bus", "robe"],
        blanks: ["和 box 的母音一樣", "和 nose 的母音一樣"], answer: ["甲丙", "乙丁己"],
        topic: OO, level: "中", explain: "rock（甲）、job（丙）和 box 一樣是短母音 o。cone（乙）、rope（丁）、robe（己）和 nose 一樣，有魔法 e，唸長母音 o。bus 的母音是 u，兩邊都不是。" },

      { section: "五、拼字：依照提示，寫出完整的英文單字（每題 2 分，共 16 分）",
        type: "fill", points: 2, fig: RULER, stem: "看下圖，寫出這樣文具的英文：" + sp("_ _ l e _"), answer: ["ruler|rur|a ruler"], say: "ruler",
        topic: PEN, level: "易", explain: "圖中是尺 ruler：r-u-l-e-r。" },
      { type: "fill", points: 2, say: "eraser", stem: "小晴把「橡皮擦」寫成 eracer，有一個字母錯了。請寫出正確的單字。", answer: ["eraser"],
        topic: PEN, level: "中", explain: "橡皮擦是 eraser：e-r-a-s-e-r，中間是 s，不是 c。" },
      { type: "fill", points: 2, stem: "把字母排成正確的單字：" + sp("o、k、b、o") + "<br>提示：去圖書館可以把它借回家看。", answer: ["book"], say: "book",
        topic: PEN, level: "易", explain: "圖書館可以借書，書是 book：b-o-o-k，中間兩個字母都是 o。" },
      { type: "fill", points: 2, fig: BOX1, stem: "看下圖，寫出這樣東西的英文：" + sp("_ _ _"), answer: ["box|a box"], say: "box",
        topic: ROOM, level: "易", explain: "圖中是盒子（箱子）box：b-o-x。" },
      { type: "fill", points: 2, say: "chair", stem: "佑佑把「椅子」寫成 chiar，有兩個字母的順序放反了。請寫出正確的單字。", answer: ["chair"],
        topic: ROOM, level: "中", explain: "椅子是 chair：c-h-a-i-r，先寫 a 再寫 i。" },
      { type: "fill", points: 2, stem: "In my classroom, I have a chair and a " + sp("_ e _ _") + ".<br>（在我的教室裡，我有一張椅子和一張書桌。classroom 教室）", answer: ["desk|dsk"], say: "In my classroom, I have a chair and a desk.",
        topic: ROOM, level: "中", explain: "書桌是 desk：d-e-s-k。所以是 I have a chair and a desk." },
      { type: "fill", points: 2, stem: "兩句話的意思一樣，空格要填哪一個表示位置的英文字？<br>The ruler is under the marker.<br>＝ The marker is " + sp("_ _") + " the ruler.", answer: ["on"], say: "The ruler is under the marker.",
        topic: POS, level: "難", explain: "尺在麥克筆的下面，也就是麥克筆在尺的上面，所以填 on。" },
      { type: "fill", points: 2, stem: "This is not your pencil. It's " + sp("_ _") + " pencil.<br>（這不是你的鉛筆，它是「我的」鉛筆。）", answer: ["my"], say: "It's my pencil.",
        topic: ISYOUR, level: "中", explain: "「我的」是 my，「你的」是 your，所以是 It's my pencil." },

      { section: "六、句型重組：把字詞排成正確的句子，寫在框內（每題 4 分，共 16 分）",
        type: "fill", points: 4, stem: "red ／ Is ／ your ／ this ／ marker ／ ?<br>（這是你的紅色麥克筆嗎？red 紅色的）", answer: ["Is this your red marker?"],
        topic: ISYOUR, level: "中", explain: "先說 Is this（這是…嗎），再說 your（你的），顏色 red 放在 marker 前面：Is this your red marker?" },
      { type: "fill", points: 4, stem: "your book ／ is ／ under ／ My ruler ／ .<br>（我的尺在你的書下面。）", answer: ["My ruler is under your book."],
        topic: WHERE, level: "中", explain: "先說東西 My ruler，再說 is，最後說位置 under your book：My ruler is under your book." },
      { type: "fill", points: 4, fig: ONBOOK, stem: "看下圖，選出需要的字詞，用 The marker 開頭，排成和圖相符的句子。（有兩個詞用不到）<br>the book ／ in ／ The marker ／ under ／ is ／ on ／ .", answer: ["The marker is on the book."],
        topic: WHERE, level: "難", explain: "麥克筆在書的上面，用 on，所以是 The marker is on the book.　in 和 under 用不到。" },
      { type: "fill", points: 4, fig: CLOCK530, stem: "看下圖的時鐘，選出需要的字詞，排成「現在幾點」的句子。（有兩個詞用不到）<br>thirty ／ o'clock ／ It's ／ five ／ six ／ .", answer: ["It's five thirty.|It is five thirty."],
        topic: TIME, level: "中", explain: "短針在 5 和 6 中間，長針指 6，是五點半：It's five thirty.　不是整點，不用 o'clock；six 也用不到。" },

      {"section":"七、閱讀測驗（每題 4 分，共 20 分）","type":"code","points":4,"passage":"p1","stem":"Ben 依序在哪些地方找到卡片和禮物？填入代號。（有一個地方用不到）","bank":["in the red book","on the desk","in the box","under the chair","on the chair"],"blanks":["Card 1","Card 2","Card 3","gift（禮物）"],"answer":["乙","丁","甲","丙"],"topic":"閱讀測驗","level":"難","explain":"Amy 說 Card 1 在書桌上（乙）。Card 1 叫 Ben 去椅子下面找，所以 Card 2 在椅子下面（丁）。Card 2 叫他找紅色的書，所以 Card 3 在書裡（甲）。Card 3 說禮物在盒子裡（丙）。","say":""},
      { type: "single", points: 4, passage: "p1", stem: "What's the gift?",
        options: ["It's a book.", "It's a card.", "It's a box.", "It's a marker."], answer: 3,
        topic: READ, level: "易", explain: "Ben 打開後說 It's a marker!，所以禮物是麥克筆。" },
      { type: "single", points: 4, passage: "p1", say: "", stem: "裝禮物的盒子放在哪裡？",
        options: ["書桌下面", "書桌上面", "椅子下面", "椅子上面"], answer: 0,
        topic: READ, level: "易", explain: "Card 3 寫 The box is under the desk.，所以盒子在書桌下面。" },
      { type: "single", points: 4, passage: "p1", say: "", stem: "從短文開始到最後，過了多久？",
        options: ["10 分鐘", "13 分鐘", "30 分鐘", "1 小時"], answer: 2,
        topic: READ, level: "中", explain: "開始是 one o'clock（1:00），最後是 one thirty（1:30），過了 30 分鐘。" },
      { type: "single", points: 4, passage: "p1", say: "", wide: true, stem: "Amy 為什麼要送 Ben 禮物？",
        options: ["因為 Ben 撿到 Amy 的書", "因為今天是 Ben 的生日", "因為 Ben 英文考一百分", "因為 Ben 的麥克筆不見了"], answer: 1,
        topic: READ, level: "中", explain: "Amy 說 Happy birthday, Ben!（生日快樂），所以今天是 Ben 的生日。" }
    ]
  });
})();
