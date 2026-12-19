(function () {
  const A = window.ART, {svg, g, tag, shadow, O} = A;

  /* 看圖是非：eraser、pen 在 desk 上；box 在 desk 下；marker 在 box 裡；book 在 chair 上；ruler 在 chair 下（地板 y=198） */
  const [bxBack, bxFront] = A.boxParts(52, 34);
  const SCENE = svg(340, 224,
    `<rect x='0' y='0' width='340' height='224' rx='14' fill='var(--il-wall)'/>`
    + `<path d='M0 198 H340 V210 Q340 224 326 224 H14 Q0 224 0 210Z' fill='var(--il-floor)'/><line x1='0' y1='198' x2='340' y2='198' stroke='var(--il-tagline)' stroke-width='2'/>`
    + `<rect x='88' y='14' width='70' height='46' rx='4' fill='#cfe8ff' stroke='${O}' stroke-width='1.6' opacity='.7'/><line x1='123' y1='14' x2='123' y2='60' stroke='${O}' stroke-width='1.2' opacity='.6'/>`
    + shadow(70, 199, 44, 4) + shadow(245, 199, 84, 4)
    + g(110, 132, A.chair(80, 66, 74), ' scale(-1 1)')
    + g(56, 118, A.bookFlat(46, 14)) + g(46, 184, A.ruler(50, 14))
    + g(160, 78, A.desk(170, 106))
    + g(178, 56, A.eraser(40, 22)) + g(236, 66, A.pen(78))
    + g(188, 164, bxBack) + g(206, 184, A.marker(66), ' rotate(-68)') + g(188, 164, bxFront)
    + tag(48, 42, 'chair') + tag(82, 103, 'book') + tag(70, 168, 'ruler', {fs: 13})
    + tag(198, 40, 'eraser') + tag(275, 46, 'pen') + tag(245, 98, 'desk', {fs: 13})
    + tag(279, 136, 'marker', {fs: 13}) + tag(214, 182, 'box', {fs: 13}),
    'classroom');

  /* 四樣文具：pencil、eraser、book、ruler（沒有 marker） */
  const cell = (x, y, body) => `<rect x='${x}' y='${y}' width='126' height='66' rx='12' fill='var(--il-card)' stroke='var(--il-tagline)' stroke-width='1.5'/>` + body;
  const ITEMS = svg(280, 156,
    cell(8, 8, g(26, 35, A.pencil(90))) + cell(146, 8, g(185, 27, A.eraser(48, 28)))
    + cell(8, 82, g(48, 88, A.bookStand(46, 54))) + cell(146, 82, g(161, 106, A.ruler(96, 18))), 'stationery');

  /* pencil 在 box 裡、box 在 desk 上、book 在 desk 下（地板 y=184） */
  const [b2Back, b2Front] = A.boxParts(56, 36);
  const DESK2 = svg(260, 204,
    `<rect x='0' y='0' width='260' height='204' rx='14' fill='var(--il-wall)'/>`
    + `<path d='M0 184 H260 V190 Q260 204 246 204 H14 Q0 204 0 190Z' fill='var(--il-floor)'/><line x1='0' y1='184' x2='260' y2='184' stroke='var(--il-tagline)' stroke-width='2'/>`
    + shadow(130, 185, 80, 4) + g(50, 96, A.desk(160, 74))
    + g(102, 60, b2Back) + g(137, 14, A.pencil(74), ' rotate(102)') + g(102, 60, b2Front)
    + g(100, 168, A.bookFlat(60, 16, '#4f8fe8')), 'desk and box');

  const CLOCK4 = svg(160, 140, A.clock(80, 70, 64, 4, 0)
    + `<text x='80' y='37' text-anchor='middle' font-size='13' font-weight='700' fill='${O}' stroke='#fffdf6' stroke-width='4' paint-order='stroke'>12</text>`, 'clock')   // 12 疊在長針上面，才看得清楚;

  const PEN = "文具單字", ISYOUR = "Is this your …?", POS = "位置 in / on / under", WHERE = "Where's …?",
    ROOM = "教室物品 desk / chair / box", OO = "發音 o 和 o_e", UU = "發音 u 和 u_e",
    TIME = "複習：時間", NUM = "複習：數字與天氣", READ = "閱讀測驗";
  const BL = "<span class='blank'>　</span>", sp = s => `<span class='spell'>${s}</span>`;

  (window.SETS = window.SETS || []).push({
    grade: 4, subject: "english", key: "2",
    title: "期末考模擬卷（第二份）",
    scope: "Unit 3 Be Honest、Unit 4 Earthquake Drill、Review 2（含少量數字、時間、天氣複習）",
    minutes: 40,
    passages: {
      p1: {
        title: "閱讀下面的對話，回答第 37–41 題",
        html: "<p>It's Friday. It's one thirty. It's sunny and windy.</p>" +
          "<p><b>Lily:</b> Where's my book? It's not on my desk.<br>" +
          "<b>Tom:</b> Is this your book?<br>" +
          "<b>Lily:</b> No, it's not. My book is red.<br>" +
          "<b>Tom:</b> Is it in the box?<br>" +
          "<b>Lily:</b> No. I see a marker and a pen in the box.<br>" +
          "<b>Tom:</b> Look! It's on your chair!<br>" +
          "<b>Lily:</b> Yes! Thank you, Tom.</p>" +
          "<p>Now it's two o'clock. Lily and Tom read the red book.</p>" +
          "<p class='mute'>（see 看見；look 看；read 閱讀）</p>"
      }
    },
    questions: [
      // 一、是非題
      { section: "一、看圖是非題：看下圖，B 的回答正確打○，不正確打✕（每題 2 分，共 10 分）",
        type: "tf", points: 2, fig: SCENE, stem: "看下圖，B 的回答正確嗎？<br>A: Where's the eraser?<br>B: It's under the desk.", answer: false,
        topic: POS, level: "易", explain: "橡皮擦（eraser）在書桌的「上面」，要說 It's on the desk。" },
      { type: "tf", points: 2, fig: SCENE, stem: "看下圖，B 的回答正確嗎？<br>A: Where's the marker?<br>B: It's in the box.", answer: true,
        topic: POS, level: "易", explain: "麥克筆（marker）插在盒子（box）裡面，in 是「在…裡面」，所以對。" },
      { type: "tf", points: 2, fig: SCENE, stem: "看下圖，B 的回答正確嗎？<br>A: Where's the box?<br>B: It's under the desk.", answer: true,
        topic: POS, level: "中", explain: "盒子（box）放在書桌（desk）下面的地板上，under 是「在…下面」，所以對。" },
      { type: "tf", points: 2, fig: SCENE, stem: "看下圖，B 的回答正確嗎？<br>A: Where's the book?<br>B: It's under the chair.", answer: false,
        topic: POS, level: "易", explain: "書（book）在椅子的「上面」，要說 It's on the chair.；在椅子下面的是尺（ruler）。" },
      { type: "tf", points: 2, fig: SCENE, stem: "看下圖，B 的回答正確嗎？<br>A: Where's the pen?<br>B: It's in the box.", answer: false,
        topic: POS, level: "易", explain: "原子筆（pen）在書桌上（on the desk），盒子裡的是麥克筆（marker）。" },

      // 二、選擇題
      { section: "二、選擇題：字彙與句型（每題 2 分，共 28 分）",
        type: "single", points: 2, fig: ITEMS, stem: "下圖裡「沒有」哪一樣東西？",
        options: ["pencil", "marker", "ruler", "book"], answer: 1,
        topic: PEN, level: "易", explain: "圖中有鉛筆（pencil）、橡皮擦（eraser）、書（book）和尺（ruler），沒有麥克筆（marker）。" },
      { type: "single", points: 2, stem: "小安想量一量鉛筆有幾公分長，要用哪一樣文具？",
        options: ["eraser", "marker", "book", "ruler"], answer: 3,
        topic: PEN, level: "易", explain: "量長度要用尺，尺的英文是 ruler。eraser 橡皮擦、marker 麥克筆、book 書。" },
      { type: "single", points: 2, stem: "地震演練開始了，要躲到下面保護頭和身體。老師會說：<br>「Get under the " + BL + ".」",
        options: ["desk", "pen", "book", "eraser"], answer: 0,
        topic: ROOM, level: "易", explain: "地震時要躲到書桌下面：Get under the desk。原子筆、書、橡皮擦都太小，沒辦法躲。" },
      { type: "single", points: 2, fig: DESK2, stem: "哪一句話和下圖相符？", wide: true,
        options: ["The pencil is in the box.", "The box is under the desk.", "The book is in the box.", "The book is on the desk."], answer: 0,
        topic: POS, level: "中", explain: "鉛筆插在盒子裡面，所以 The pencil is in the box. 對。盒子在書桌上面（on），書在書桌下面（under）。" },
      { type: "single", points: 2, stem: "小晴找不到橡皮擦，阿哲說：「It's on the chair.」<br>小晴應該去哪裡找？",
        options: ["椅子下面", "書桌上面", "椅子上面", "盒子裡面"], answer: 2,
        topic: POS, level: "易", explain: "on 是「在…上面」，chair 是椅子，所以橡皮擦在椅子上面。" },
      { type: "single", points: 2, stem: "A: " + BL + "<br>B: Yes, it is. It's my ruler.",
        options: ["Is this your ruler?", "Where's your ruler?", "What time is it?", "Is this your eraser?"], answer: 0,
        topic: ISYOUR, level: "中", explain: "B 回答「是的，它是我的尺」，所以 A 問的是 Is this your ruler?（這是你的尺嗎？）。問 eraser 的話，B 不會說 my ruler。" },
      { type: "single", points: 2, stem: "哪一組對話的問和答是合理的？", wide: true,
        options: ["A: What time is it?　B: Yes, it is.", "A: Where's the pen?　B: No, it's not.", "A: Is this your pen?　B: It's ten o'clock.", "A: Is this your pen?　B: Yes, it is."], answer: 3,
        topic: ISYOUR, level: "中", explain: "Is this your pen? 要回答 Yes, it is. 或 No, it's not。問時間要回答幾點，問 Where's 要回答在哪裡。" },
      { type: "single", points: 2, stem: "佑佑只有一個藍色的橡皮擦。小安撿到一個紅色的橡皮擦，問佑佑：「Is this your eraser?」<br>佑佑應該怎麼回答？",
        options: ["Yes, it is.", "Yes, I am.", "It's on the desk.", "No, it's not."], answer: 3,
        topic: ISYOUR, level: "易", explain: "撿到的是紅色的，佑佑的是藍色的，所以不是佑佑的，要誠實回答 No, it's not。" },
      { type: "single", points: 2, stem: "Is this " + BL + " book?（這是「你的」書嗎？）",
        options: ["you", "your", "I", "it"], answer: 1,
        topic: ISYOUR, level: "中", explain: "「你的」是 your，後面接東西：your book。you 是「你」，後面不能直接接 book。" },
      { type: "single", points: 2, stem: "A: Where's the pen?<br>B: " + BL,
        options: ["Yes, it is.", "It's under the book.", "It's cloudy.", "No, it's not."], answer: 1,
        topic: WHERE, level: "中", explain: "Where's 問「在哪裡」，要回答位置：It's under the book.（它在書的下面。）Yes 和 No 是回答 Is this …? 的。" },
      { type: "single", points: 2, stem: "媽媽問小晴：「Where's your book?」<br>媽媽想知道什麼？",
        options: ["書在哪裡", "書是誰的", "書是什麼顏色", "現在幾點"], answer: 0,
        topic: WHERE, level: "易", explain: "Where's 是 Where is，問「在哪裡」，所以媽媽想知道書在哪裡。" },
      { type: "single", points: 2, fig: CLOCK4, stem: "看下圖的時鐘回答：<br>A: What time is it?<br>B: It's " + BL + ".",
        options: ["twelve o'clock", "four twelve", "four o'clock", "twelve four"], answer: 2,
        topic: TIME, level: "中", explain: "短針指 4、長針指 12，是四點整。整點用 o'clock：It's four o'clock。" },
      { type: "single", points: 2, say: "", stem: "小安有 20 枝鉛筆，又買了 10 枝，一共有幾枝？選出正確的英文數字。",
        options: ["thirteen", "twenty", "thirty", "forty"], answer: 2,
        topic: NUM, level: "中", explain: "20 + 10 = 30，30 是 thirty。thirteen 是 13，twenty 是 20，forty 是 40。" },
      { type: "single", points: 2, stem: "外面的風好大，阿哲的帽子被吹走了！<br>A: How's the weather?<br>B: It's " + BL + ".",
        options: ["sunny", "rainy", "cloudy", "windy"], answer: 3,
        topic: NUM, level: "易", explain: "風很大是 windy；sunny 晴天、rainy 下雨、cloudy 多雲。" },

      // 三、自然發音
      { section: "三、自然發音（每題 2 分，共 10 分）",
        type: "single", points: 2, stem: "哪一個字的 o 是「長母音」，和 note 的 o 一樣？",
        options: ["box", "top", "rope", "fox"], answer: 2,
        topic: OO, level: "易", explain: "rope 是 o + p + e，有魔法 e，o 唸長母音，和 note 一樣；box、top、fox 的 o 都是短母音。" },
      { type: "single", points: 2, stem: "哪一個字的 u 是「短母音」，和 bus 的 u 一樣？",
        options: ["cute", "cut", "cube", "tube"], answer: 1,
        topic: UU, level: "易", explain: "cut 沒有魔法 e，u 是短母音，和 bus 一樣；cute、cube、tube 都有魔法 e，u 唸長母音。" },
      { type: "single", points: 2, stem: "哪一組的兩個字，o 的發音「不一樣」？",
        options: ["fox – hot", "home – nose", "mop – rose", "not – box"], answer: 2,
        topic: OO, level: "中", explain: "mop 的 o 是短母音，rose 有魔法 e，o 是長母音，所以不一樣。fox、hot、not、box 都是短母音；home、nose 都是長母音。" },
      { type: "single", points: 2, stem: "哪一組的三個字，o 全部都唸「長母音」？",
        options: ["hot, home, hop", "rope, note, home", "nose, box, rose", "fox, not, top"], answer: 1,
        topic: OO, level: "中", explain: "rope、note、home 的字尾都有魔法 e，o 都唸長母音。其他組裡有 hot、hop、box、fox、not、top 這些短母音的字。" },
      { type: "single", points: 2, stem: "哪一組的兩個字，u 的發音「一樣」？",
        options: ["cut – cute", "bus – cube", "tub – tube", "cup – sun"], answer: 3,
        topic: UU, level: "難", explain: "cup 和 sun 的 u 都是短母音。其他三組都是前面的字唸短母音，後面的字有魔法 e 唸長母音。" },

      // 四、拼字
      { section: "四、拼字：看中文提示，寫出完整的英文單字（每題 2 分，共 16 分）",
        type: "fill", points: 2, stem: "橡皮擦：" + sp("e r _ _ e r"), answer: ["eraser|as"], say: "eraser",
        topic: PEN, level: "中", explain: "橡皮擦 eraser：e-r-a-s-e-r，結尾是 -er。" },
      { type: "fill", points: 2, stem: "麥克筆：" + sp("m _ _ k e r"), answer: ["marker|ar"], say: "marker",
        topic: PEN, level: "易", explain: "麥克筆 marker：m-a-r-k-e-r，前面是 mar，後面是 ker。" },
      { type: "fill", points: 2, stem: "原子筆：" + sp("p _ _"), answer: ["pen|en"], say: "pen",
        topic: PEN, level: "易", explain: "原子筆 pen：p-e-n。" },
      { type: "fill", points: 2, stem: "它四四方方的，可以把玩具裝進去。It's a " + sp("b _ x") + ".", answer: ["box|o|a box"], say: "It's a box.",
        topic: ROOM, level: "易", explain: "可以裝東西的盒子是 box：b-o-x。" },
      { type: "fill", points: 2, stem: "上課時我們坐在它上面。It's a " + sp("c h _ _ r") + ".", answer: ["chair|ai|a chair"], say: "It's a chair.",
        topic: ROOM, level: "中", explain: "我們坐在椅子上，椅子是 chair：ch 後面接 a-i-r。" },
      { type: "fill", points: 2, stem: "寫功課時，我們把簿子放在它上面寫字。It's a " + sp("d _ _ k") + ".", answer: ["desk|es|a desk"], say: "It's a desk.",
        topic: ROOM, level: "易", explain: "在書桌上寫功課，書桌是 desk：d-e-s-k。" },
      { type: "fill", points: 2, stem: "The marker is " + sp("_ _") + " the book.（麥克筆在書的「上面」，2 個字母）", answer: ["on"], say: "The marker is on the book.",
        topic: POS, level: "易", explain: "「在…上面」是 on。in 是在裡面，under 是在下面。" },
      { type: "fill", points: 2, stem: "Is " + sp("t h _ _") + " your ruler?（「這個」是你的尺嗎？）", answer: ["this|is"], say: "Is this your ruler?",
        topic: ISYOUR, level: "中", explain: "「這個」是 this：t-h-i-s。問句是 Is this your ruler?" },

      // 五、句型重組
      { section: "五、句型重組：把字詞排成正確的句子，寫在框內（每題 4 分，共 16 分）",
        type: "fill", points: 4, stem: "pen ／ my ／ Is ／ this ／ ?", answer: ["Is this my pen?"],
        topic: ISYOUR, level: "中", explain: "問句用 Is 開頭，接著是 this，最後是 my pen：Is this my pen?（這是我的原子筆嗎？）" },
      { type: "fill", points: 4, stem: "my ／ is ／ ruler ／ Where ／ ?", answer: ["Where is my ruler?|Where's my ruler?"],
        topic: WHERE, level: "中", explain: "問「我的尺在哪裡？」：Where is my ruler?　Where 放最前面，後面接 is。" },
      { type: "fill", points: 4, stem: "desk ／ is ／ the ／ under ／ The box ／ .<br>（盒子在書桌下面。）", answer: ["The box is under the desk."],
        topic: WHERE, level: "易", explain: "先說東西（The box），再說 is，最後說位置（under the desk）：The box is under the desk." },
      { type: "fill", points: 4, stem: "thirty ／ It's ／ two ／ .<br>（現在是兩點半。）", answer: ["It's two thirty.|It is two thirty."],
        topic: TIME, level: "難", explain: "先說幾點，再說幾分：兩點半是 two thirty，所以是 It's two thirty。thirty-two 是數字 32。" },

      // 六、閱讀測驗
      { section: "六、閱讀測驗（每題 4 分，共 20 分）",
        type: "single", points: 4, passage: "p1", stem: "How's the weather?",
        options: ["It's rainy.", "It's sunny and windy.", "It's cloudy.", "It's rainy and windy."], answer: 1,
        topic: READ, level: "易", explain: "第一段寫 It's sunny and windy.，所以是晴天，而且有風。" },
      { type: "single", points: 4, passage: "p1", say: "", stem: "Lily 在找什麼東西？",
        options: ["書", "麥克筆", "原子筆", "椅子"], answer: 0,
        topic: READ, level: "易", explain: "Lily 說 Where's my book?（我的書在哪裡？），所以在找書。" },
      { type: "single", points: 4, passage: "p1", stem: "What's in the box?",
        options: ["A marker and a pen.", "A book and a pen.", "A ruler and a marker.", "A red book."], answer: 0,
        topic: READ, level: "中", explain: "Lily 說 I see a marker and a pen in the box.，所以盒子裡有麥克筆和原子筆。" },
      { type: "single", points: 4, passage: "p1", stem: "Where's Lily's book?",
        options: ["It's on the desk.", "It's in the box.", "It's under the chair.", "It's on the chair."], answer: 3,
        topic: READ, level: "中", explain: "Tom 說 Look! It's on your chair!，所以 Lily 的書在椅子上面。Lily 說過書不在書桌上，也不在盒子裡。" },
      { type: "single", points: 4, passage: "p1", say: "", stem: "根據對話，哪一個說法是對的？", wide: true,
        options: ["Lily 的書是藍色的", "盒子裡有一把尺", "Tom 先問的那本書，不是 Lily 的", "兩點的時候，Lily 還沒有找到書"], answer: 2,
        topic: READ, level: "難", explain: "Tom 問 Is this your book?，Lily 回答 No, it's not.，所以那本不是 Lily 的。Lily 的書是紅色的；盒子裡是麥克筆和原子筆；兩點時他們已經在看那本紅色的書了。" }
    ]
  });
})();
