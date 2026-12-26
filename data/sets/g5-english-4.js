(function () {
  /* 五年級英語（康軒 Wonder World 5）期末考模擬卷（第四份）
     主打：看卡片推論、找出錯誤的句子、選詞填入短文、字母拼讀分類。
     插圖用 window.ART 在這裡組：
     NORA  Nora 的自我介紹卡：五年級；最喜歡的科目＝數學圖示；最喜歡的一天＝星期五；
           弟弟 Leo 最喜歡的科目＝體育圖示；星期六的家事＝打掃客廳
     VENN  Owen（左）和 Ella（右）的文氏圖：甲 cleans the living room（Owen 那邊，寫錯了）、
           乙 fifth grade（中間）、丙 has a twin（中間）、丁 has art on Monday（Ella 那邊） */
  const A = window.ART, {svg, g, text, tag, kid, O} = A;
  const card = (x, y, w, h, st = 'var(--il-tagline)') => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='12' fill='var(--il-card)' stroke='${st}' stroke-width='1.5'/>`;
  const mark = (x, y, t) => `<circle cx='${x}' cy='${y}' r='12' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.6'/>` + text(x, y + 5, t, {fs: 14, fw: 700});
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
  const rowLine = y => `<line x1='112' y1='${y}' x2='326' y2='${y}' stroke='var(--line)' stroke-width='1.5'/>`;
  const NORA = svg(340, 204, card(4, 4, 332, 196)
    + kid(58, 70, 'a', 28) + tag(58, 120, 'Nora') + text(58, 152, '五年級', {fs: 14, c: 'var(--mute)'})
    + `<line x1='106' y1='14' x2='106' y2='190' stroke='var(--il-tagline)' stroke-width='1.5'/>`
    + text(120, 39, '最喜歡的科目', {a: 'start', fs: 14, fw: 700}) + ICON.math(290, 34)
    + rowLine(56)
    + text(120, 84, '最喜歡的一天', {a: 'start', fs: 14, fw: 700}) + tag(290, 79, '星期五', {fs: 14})
    + rowLine(102)
    + text(120, 131, '弟弟 Leo 的最愛', {a: 'start', fs: 14, fw: 700}) + ICON.PE(296, 126)
    + rowLine(148)
    + text(120, 177, '星期六的家事', {a: 'start', fs: 14, fw: 700}) + tag(282, 172, '打掃客廳', {fs: 14}),
    'Nora card');

  const item = (x, y, m, lines) => mark(x, y, m) + lines.map((t, k) => text(x, y + 26 + k * 17, t, {fs: 13, fw: 600})).join('');
  const VENN = svg(360, 208,
    `<ellipse cx='126' cy='110' rx='112' ry='88' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2' opacity='.9'/>`
    + `<ellipse cx='234' cy='110' rx='112' ry='88' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2' opacity='.75'/>`
    + `<ellipse cx='126' cy='110' rx='112' ry='88' fill='none' stroke='var(--blue)' stroke-width='2'/>`
    + text(72, 52, 'Owen', {fs: 15, fw: 700, c: 'var(--blue)'}) + text(288, 52, 'Ella', {fs: 15, fw: 700})
    + item(70, 88, '甲', ['cleans the', 'living room'])
    + item(180, 52, '乙', ['fifth grade'])
    + item(180, 120, '丙', ['has a twin'])
    + item(290, 88, '丁', ['has art on', 'Monday']),
    'Venn diagram of Owen and Ella');

  const DAY = "星期單字", WD = "What day is today?", ON = "on + 星期與家事", SUB = "科目單字",
    FAV = "What's your favorite subject?", POSS = "所有格 my / your / his / her", CNYT = "Chinese New Year",
    OO = "Phonics：o_e / oa / ow", UU = "Phonics：u_e / ue / ui", READ = "閱讀測驗";
  const BL = "<span class='blank'>　</span>", sp = s => `<span class='spell'>${s}</span>`;
  const n = k => `<b>${'①②③④'[k]}</b>${BL}`;

  (window.SETS = window.SETS || []).push({
    grade: 5, subject: "english", key: "4",
    title: "期末考模擬卷（第四份）",
    scope: "Unit 3 A Fun Day、Unit 4 My Favorite Subject、Review 2、Chinese New Year 單字",
    minutes: 40,
    passages: {
      p1: {
        title: "閱讀下面的短文，回答第 35–39 題",
        html: "<p>Hello! My name is Owen. I'm in the fifth grade. I have a twin sister, Ella. We are in the same class.</p>" +
          "<p>My favorite subject is math. I like numbers. Ella doesn't like math. Her favorite subject is art. She has art on Monday and Friday.</p>" +
          "<p>Our family has a chore chart. On Wednesday, I clean the bathroom. On Saturday, Ella cleans the living room, and we all clean our bedrooms.</p>" +
          "<p>Today, Ella is very happy. She has art class. Tomorrow, she cleans the living room. She doesn't like cleaning, but she likes art. Do you know what day it is today?</p>" +
          "<p class='mute'>（twin 雙胞胎；same 同一個；numbers 數字；chore chart 家事表；all 全部都；tomorrow 明天；cleaning 打掃）</p>"
      }
    },
    questions: [
      // 一、看卡片是非題
      { section: "一、看卡片是非題：下圖是 Nora 的自我介紹卡。句子和卡片相符打○，不相符打✕（每題 2 分，共 10 分）",
        type: "tf", points: 2, fig: NORA, stem: "看下圖：Nora's favorite subject is math.", answer: true,
        topic: SUB, level: "易", explain: "卡片上「最喜歡的科目」畫的是加減乘除的數學圖示，數學是 math，所以相符。" },
      { type: "tf", points: 2, fig: NORA, stem: "看下圖：Leo's favorite subject is art.<br>（Leo's = Leo 的）", answer: false,
        topic: FAV, level: "易", explain: "弟弟 Leo 的最愛畫的是球，是體育 PE，不是美勞 art。應該說 Leo's favorite subject is PE." },
      { type: "tf", points: 2, fig: NORA, stem: "看下圖：Nora's favorite day is Monday.", answer: false,
        topic: DAY, level: "易", explain: "卡片寫 Nora 最喜歡的一天是星期五（Friday），Monday 是星期一，所以不相符。" },
      { type: "tf", points: 2, fig: NORA, stem: "看下圖：Nora cleans the living room on Saturday.<br>（clean 打掃）", answer: true,
        topic: ON, level: "中", explain: "卡片寫星期六的家事是打掃客廳。客廳是 living room，星期六是 Saturday，星期前面用 on，所以相符。" },
      { type: "tf", points: 2, fig: NORA, stem: "看下圖：Leo 指著姊姊 Nora 說：「Her favorite day is Friday.」", answer: true,
        topic: POSS, level: "中", explain: "Her 是「她的」，指的是 Nora。卡片寫 Nora 最喜歡的一天是星期五 Friday，所以相符。" },

      // 二、選擇題
      { section: "二、選擇題：字彙與句型（每題 2 分，共 20 分）",
        type: "single", points: 2, say: "", stem: "小晴星期一到星期五要上學。下面哪一天，小晴<b>不用</b>上學？", options: ["Monday", "Wednesday", "Saturday", "Friday"], answer: 2,
        topic: DAY, level: "易", explain: "Saturday 是星期六，不用上學。Monday 星期一、Wednesday 星期三、Friday 星期五都要上學。" },
      { type: "single", points: 2, wide: true, say: "", stem: "A: Is it Wednesday today?<br>B: No, it isn't. It's Wednesday.<br>B 的回答哪裡有問題？",
        options: ["B 前後矛盾：今天如果是星期三，應該回答 Yes, it is.", "Wednesday 要寫成小寫 wednesday", "應該回答 Yes, I am.", "沒有問題，B 答得很好"], answer: 0,
        topic: WD, level: "中", explain: "B 先說 No, it isn't.（不是星期三），後面又說 It's Wednesday.（是星期三），前後矛盾。今天是星期三，就要回答 Yes, it is. 才對。星期單字第一個字母一定大寫；回答 Is it…? 要用 it is，不是 I am。" },
      { type: "single", points: 2, say: "", stem: "今天是 Wednesday。小安「後天」要去旗津玩，小安是星期幾去旗津？", options: ["Monday", "Thursday", "Saturday", "Friday"], answer: 3,
        topic: DAY, level: "中", explain: "Wednesday 是星期三，後天是再過兩天，星期三 → 星期四 → 星期五，星期五是 Friday。" },
      { type: "single", points: 2, wide: true, say: "", stem: "哪一句的畫線字<b>用錯</b>了？",
        options: ["Amy and Kim like art. <u>There</u> favorite subject is art.", "Sam is a girl. <u>Her</u> favorite day is Monday.", "Ms. Lin, is this <u>your</u> book?", "I'm Joy. <u>My</u> brother is Tim."], answer: 0,
        topic: POSS, level: "中", explain: "Amy 和 Kim 是「她們」，「她們的」要用 Their。There 是「那裡」，拼法很像，但意思不一樣。" },
      { type: "single", points: 2, stem: `Kate: My favorite subject is math. I like numbers. What about you, Leo?<br>Leo: ${BL} I like numbers, too!<br>（What about you? 那你呢？；too 也）`,
        options: ["Her favorite subject is math.", "My favorite subject is math, too.", "My favorite subject is art, too.", "Your favorite subject is math."], answer: 1,
        topic: FAV, level: "中", explain: "Leo 說自己也喜歡數字（I like numbers, too!），所以他最喜歡的科目也是數學，說自己要用 My：My favorite subject is math, too. 這一句。Kate 最喜歡的是數學不是美勞，所以 art, too 不對。" },
      { type: "single", points: 2, say: "", stem: "小安在筆記上寫了科目的英文和中文，哪一組<b>寫錯</b>了？",
        options: ["art — 美勞", "PE — 體育", "music — 數學", "science — 自然"], answer: 2,
        topic: SUB, level: "易", explain: "music 是音樂，數學是 math，所以 (C) 寫錯了。" },
      { type: "single", points: 2, say: "", stem: "下面哪一句的大小寫<b>完全正確</b>？",
        options: ["We have pe on Friday.", "Our favorite subject is Art.", "We have math on friday.", "I have Chinese on Monday."], answer: 3,
        topic: SUB, level: "中", explain: "Chinese（國語）是語言的名字，第一個字母要大寫；星期 Monday 也要大寫，所以 (D) 對。(A) 體育要寫 PE；(B) art 在句子中間不用大寫；(C) 星期五要寫 Friday。" },
      { type: "single", points: 2, say: "", stem: "Amy: I like PE and music. But my favorite subject is art.<br>（but 但是）<br>根據 Amy 說的話，下面哪一句是對的？",
        options: ["Amy 最喜歡的科目是體育", "Amy 最喜歡的科目是美勞", "Amy 不喜歡音樂", "Amy 最喜歡的科目是音樂"], answer: 1,
        topic: FAV, level: "中", explain: "Amy 喜歡體育和音樂，但是（but）她「最」喜歡的科目是 art（美勞）。她喜歡音樂，所以「不喜歡音樂」也是錯的。" },
      { type: "single", points: 2, stem: `A: ${BL}<br>B: No, it isn't. It's Monday.`,
        options: ["Is today Friday?", "Is today Monday?", "What day is today?", "What's your favorite subject?"], answer: 0,
        topic: WD, level: "中", explain: "B 先回答 No, it isn't.，所以 A 問的是「是不是星期幾」的問句；後面說今天是 Monday，A 猜的不是 Monday，所以是 Is today Friday? 這一句。What day is today? 不能用 Yes、No 回答。" },
      { type: "single", points: 2, say: "", stem: "A: What day is today?<br>下面哪一個<b>不能</b>用來回答這個問題？",
        options: ["It's Monday.", "Yes, it is.", "It's Friday today.", "Today is Wednesday."], answer: 1,
        topic: WD, level: "易", explain: "What day 問「星期幾」，要直接說出星期幾。Yes, it is. 是回答 Is today …? 這種「是不是」的問句用的。" },

      // 三、選詞填入短文
      { section: "三、選詞填入短文：選出正確的字詞，填入代號（每題 4 分，共 12 分）",
        type: "code", points: 4, wide: true,
        stem: `讀短文，選出最適合的字詞填入代號。（有兩個用不到）<br>It's Chinese New Year. On the table, there are some ${n(0)}. They are orange and sweet. They mean good luck. At night, we eat ${n(1)}. It is brown and sticky. Grandma gives me ${n(2)}. I can buy a book with it! In front of the temple, we watch the ${n(3)}. The big lion jumps up and down!<br>（mean 代表；good luck 好運；brown 咖啡色的；sticky 黏黏的；buy 買；in front of the temple 在廟的前面；watch 觀看；jumps up and down 跳上跳下）`,
        bank: ["tangerines", "rice cake", "lucky money", "lion dance", "lemonade", "soy milk"],
        blanks: ["①", "②", "③", "④"], answer: ["甲", "乙", "丙", "丁"],
        topic: CNYT, level: "易", explain: "① 擺在桌上、橘色甜甜、代表好運（「橘」和「吉」音近）的是橘子 tangerines（甲）；② 咖啡色、黏黏的、用 It is（一個）說的是年糕 rice cake（乙）；③ 奶奶給的、可以拿去買書的是紅包 lucky money（丙）；④ 在廟前看、有大獅子跳上跳下的是舞獅 lion dance（丁）。檸檬汁 lemonade、豆漿 soy milk 是飲料，不是吃的，也不是橘色。" },
      { type: "code", points: 4, wide: true,
        stem: `讀短文，選出最適合的字詞填入代號。（句子開頭的大小寫不用管；有三個用不到）<br>Hi, I'm Kai. ${n(0)} favorite subject is science. My sister Ivy likes music. ${n(1)} favorite subject is music. We both like ${n(2)}, too. We draw in that class. ${n(3)} day is today? It's Friday. Yay! We have that class today.<br>（both 都；draw 畫畫）`,
        bank: ["My", "Our", "Her", "Their", "What", "art", "PE"],
        blanks: ["①", "②", "③", "④"], answer: ["甲", "丙", "己", "戊"],
        topic: POSS, level: "中", explain: "① Kai 說自己「我的」用 My（甲）；② Ivy 是姊姊或妹妹，「她的」用 Her（丙）；③ 上課時畫畫的是美勞 art（己）；④ 問星期幾用 What day（戊）。Our、Their、PE 沒有用到（Ivy 喜歡的是音樂，所以 ① 不能用 Our）。" },
      { type: "code", points: 4, wide: true,
        stem: `讀短文，選出最適合的字詞填入代號。（有兩個用不到）<br>Our family cleans the house ${n(0)} Saturday. Mom cleans the ${n(1)}. There's a big sofa and a TV in it. I clean my ${n(2)}. My bed is in it. Dad cleans the ${n(3)}. He cleans the bathtub and the toilet.<br>（house 房子；sofa 沙發；bed 床；bathtub 浴缸；toilet 馬桶）`,
        bank: ["on", "in", "at", "bedroom", "bathroom", "living room"],
        blanks: ["①", "②", "③", "④"], answer: ["甲", "己", "丁", "戊"],
        topic: ON, level: "中", explain: "① 星期前面用 on（甲）；② 有沙發和電視的是客廳 living room（己）；③ 有床的是臥室 bedroom（丁）；④ 有浴缸和馬桶的是浴室 bathroom（戊）。in、at 沒有用到。" },

      // 四、字母拼讀
      { section: "四、字母拼讀（每題 2 分，共 10 分）",
        type: "single", points: 2, stem: "長母音 o 有 o_e、oa、ow 三種拼法。下面哪一個字的長母音 o，拼法和 home 一樣，是 o_e？",
        options: ["boat", "snow", "box", "bone"], answer: 3,
        topic: OO, level: "易", explain: "home 和 bone 都是 o＋子音＋e，字尾的 e 不發音，o 念長母音。boat 用 oa、snow 用 ow 拼；box 沒有 e，o 是短母音。" },
      { type: "single", points: 2, say: "", stem: "The sky is bl<span class='blank'>　</span>.（天空是藍色的。）<br>空格要填哪一組字母，才是「藍色」？",
        options: ["ui", "ue", "ai", "oa"], answer: 1,
        topic: UU, level: "中", explain: "藍色是 blue：b-l-u-e，[u] 用 ue 拼，e 不發音。ui 雖然也念 [u]（像 fruit），但藍色不是這樣拼。" },
      { type: "single", points: 2, stem: "押韻就是母音和後面的音都一樣，例如 cake 和 lake。下面哪一個字和 nose 押韻？",
        options: ["rope", "rose", "note", "nod"], answer: 1,
        topic: OO, level: "難", explain: "nose 念長母音 o，結尾是 [z] 的音；rose 也是長母音 o 加 [z]，所以押韻。rope 結尾是 [p]，note 結尾是 [t]，nod 的 o 是短母音，都不押韻。" },
      { type: "code", points: 2, multi: true, stem: "依照畫線部分的發音，把字分成兩類，填入代號。",
        bank: ["c<u>u</u>p", "tr<u>ue</u>", "s<u>u</u>n", "J<u>u</u>ne", "h<u>u</u>g", "fr<u>ui</u>t"],
        blanks: ["念 [u]，像 blue 的 ue", "念短母音 u，像 bus 的 u"], answer: ["乙丁己", "甲丙戊"],
        topic: UU, level: "中", explain: "true 的 ue、June 的 u_e、fruit 的 ui 都念 [u]；cup、sun、hug 沒有 e 或 i 幫忙，u 念短母音，和 bus 一樣。" },
      { type: "single", points: 2, wide: true, say: "", stem: "下面哪一個說法是<b>錯的</b>？",
        options: ["cube 和 mule（騾子）的 u_e 都念 [ju]", "glue 字尾的 e 不發音", "rule 的 u_e 念 [ju]，像字母 U 的名字", "suit（西裝）的 ui 念 [u]"], answer: 2,
        topic: UU, level: "難", explain: "rule 的 u_e 念 [u]，不念 [ju]，所以 (C) 錯。cube、mule 念 [ju]；glue 的 e 不發音；suit 的 ui 念 [u]，和 fruit 一樣。" },

      // 五、拼字
      { section: "五、拼字：依照提示，寫出完整的英文單字（每題 2 分，共 16 分）",
        type: "fill", points: 2, stem: "A " + sp("m _ l _") + " lives in a hole.（鼴鼠，共 4 個字母，母音念長母音 o）<br>（lives in a hole 住在洞裡）", answer: ["mole|oe"], say: "A mole lives in a hole.",
        topic: OO, level: "中", explain: "鼴鼠 mole：m-o-l-e。o＋子音＋e，字尾的 e 不發音，o 念長母音 o，和 hole、home 一樣。" },
      { type: "fill", points: 2, stem: "I don't go to school on " + sp("S _ _ _ _ _") + ".（星期日，共 6 個字母）<br>（don't go to school 不用上學）", answer: ["Sunday|unday"], say: "I don't go to school on Sunday.",
        topic: DAY, level: "易", explain: "星期日 Sunday：S-u-n-d-a-y，共 6 個字母。星期六 Saturday 有 8 個字母，所以不是它。" },
      { type: "fill", points: 2, stem: "鞭炮：" + sp("firecr _ ck _ rs") + "（共 12 個字母）", answer: ["firecrackers|ae|firecracker"], say: "firecrackers",
        topic: CNYT, level: "難", explain: "鞭炮 firecrackers：fire（火）＋crackers，f-i-r-e-c-r-a-c-k-e-r-s。一串鞭炮有很多個，常用複數。" },
      { type: "fill", points: 2, stem: "Mr. Lee is our " + sp("s _ _ _ _ l") + " studies teacher.（社會，共 6 個字母；teacher 老師）", answer: ["social|ocia|social studies|ocia studies"], say: "Mr. Lee is our social studies teacher.",
        topic: SUB, level: "中", explain: "社會 social studies：social 是 s-o-c-i-a-l，中間的 c-i-a 不要漏掉。在句子中間不用大寫。" },
      { type: "fill", points: 2, stem: "That's my grandpa. " + sp("H _ _") + " favorite day is Saturday.（grandpa 爺爺；他的，共 3 個字母）", answer: ["His|is"], say: "That's my grandpa.",
        topic: FAV, level: "易", explain: "爺爺是男生，「他的」是 His：H-i-s。Her 是「她的」，用在女生。" },
      { type: "fill", points: 2, stem: "春聯：spring " + sp("c _ _ plet") + "（共 7 個字母）", answer: ["couplet|ou|couplets|spring couplet|spring couplets"], say: "spring couplet",
        topic: CNYT, level: "中", explain: "春聯 spring couplet：couplet 是 c-o-u-p-l-e-t，ou 不要漏掉。門的兩邊各貼一張，所以也常說 spring couplets。" },
      { type: "fill", points: 2, stem: "慢的：" + sp("sl _ _") + "（共 4 個字母，母音念長母音 o）", answer: ["slow|ow"], say: "slow",
        topic: OO, level: "中", explain: "慢的 slow：s-l-o-w。長母音 o 在字尾常用 ow 拼，w 不發音，和 snow、row 一樣。" },
      { type: "fill", points: 2, stem: "可愛的：" + sp("c _ t _") + "（共 4 個字母，母音念 [ju]）", answer: ["cute|ue"], say: "cute",
        topic: UU, level: "易", explain: "可愛的 cute：c-u-t-e。u_e 念 [ju]，像字母 U 的名字，字尾的 e 不發音。" },

      // 六、句型重組
      { section: "六、句型重組：把字詞排成正確的句子，寫在框內（每題 4 分，共 12 分）",
        type: "fill", points: 4, stem: "it ／ Is ／ Monday ／ today ／ ?", answer: ["Is it Monday today?"],
        topic: WD, level: "中", explain: "問「今天是星期一嗎？」可以說 Is it Monday today?（it 用來說日子）。回答 Yes, it is. 或 No, it isn't." },
      { type: "fill", points: 4, stem: "is ／ English ／ Her ／ Ms. Chen ／ teacher ／ .", answer: ["Her English teacher is Ms. Chen.|Ms. Chen is her English teacher."],
        topic: POSS, level: "中", explain: "Her English teacher（她的英語老師）是主詞，後面接 is Ms. Chen。所有格 Her 後面要接名詞：Her English teacher。" },
      { type: "fill", points: 4, stem: "subject ／ Is ／ your ／ favorite ／ math ／ ?", answer: ["Is math your favorite subject?|Is your favorite subject math?"],
        topic: FAV, level: "中", explain: "問「數學是你最喜歡的科目嗎？」：Is 放最前面，Is math your favorite subject?（也可以說 Is your favorite subject math?）。回答 Yes, it is. 或 No, it isn't." },

      // 七、閱讀測驗
      { section: "七、閱讀測驗（每題 4 分，共 20 分）", passage: "p1",
        type: "single", points: 4, stem: "Who likes numbers?",
        options: ["Owen.", "Ella.", "Owen and Ella.", "Mom and Dad."], answer: 0,
        topic: READ, level: "易", explain: "第二段 Owen 說 My favorite subject is math. I like numbers.：喜歡數字的是 Owen。Ella 不喜歡數學。" },
      { passage: "p1", type: "single", points: 4, say: "", stem: "Owen 星期幾打掃浴室？",
        options: ["星期二", "星期五", "星期三", "星期六"], answer: 2,
        topic: READ, level: "易", explain: "第三段 On Wednesday, I clean the bathroom.：Owen 星期三（Wednesday）打掃浴室（bathroom）。" },
      { passage: "p1", type: "single", points: 4, stem: "What day is it today?",
        options: ["It's Monday.", "It's Wednesday.", "It's Saturday.", "It's Friday."], answer: 3,
        topic: READ, level: "難", explain: "今天 Ella 有美勞課，所以是星期一或星期五；明天她要打掃客廳，打掃客廳是星期六，所以今天是星期五 Friday。" },
      { passage: "p1", type: "single", points: 4, say: "", stem: "根據短文，下面哪一句是<b>錯的</b>？",
        options: ["Owen and Ella are in the same class.", "Owen's favorite subject is math.", "Ella likes math.", "They clean their bedrooms on Saturday."], answer: 2,
        topic: READ, level: "中", explain: "短文說 Ella doesn't like math.（Ella 不喜歡數學），所以 Ella likes math. 是錯的。其他三句短文裡都有寫。" },
      { passage: "p1", type: "single", points: 4, fig: VENN, say: "", stem: "Owen 讀完短文，畫了下圖的文氏圖：左邊只寫 Owen 的事，右邊只寫 Ella 的事，中間寫兩個人都一樣的事。有一個地方寫錯了，是哪一個？",
        options: ["甲", "乙", "丙", "丁"], answer: 0,
        topic: READ, level: "中", explain: "打掃客廳（cleans the living room）的是 Ella，不是 Owen，所以甲寫錯了。兩人都在五年級、是雙胞胎，寫在中間是對的；Ella 星期一有美勞課，寫在右邊也對。" }
    ]
  });
})();
