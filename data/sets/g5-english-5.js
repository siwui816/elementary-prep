(function () {
  /* 五年級英語（康軒 Wonder World 5）期末考模擬卷（第五份）
     主打：找出錯誤的句子、依短文或卡片推論、選詞填入短文、字母拼讀分類。
     插圖用 window.ART 在這裡組：
     CHART  五年一班最喜歡的科目（一個圓點代表一個人）：science 5、math 4、PE 7、music 3
     CARDS  林老師做的「最喜歡的一天」卡片：甲 Ann Friday、乙 Dan Wednesday、丙 Kay Saturday（寫錯，應該是 Sunday）、丁 Ted Monday */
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
  const ROWS = [['science', 5], ['math', 4], ['PE', 7], ['music', 3]];
  let chart = card(4, 4, 332, 240) + text(170, 30, '五年一班最喜歡的科目', {fs: 15, fw: 700}) + text(170, 50, '（一個圓點代表一個人）', {fs: 13, c: 'var(--mute)'});
  ROWS.forEach(([k, nn], r) => {
    const y = 92 + r * 42;
    chart += ICON[k](44, y) + `<line x1='78' y1='${y - 20}' x2='78' y2='${y + 20}' stroke='var(--line)' stroke-width='1.5'/>`;
    for (let i = 0; i < nn; i++) chart += `<circle cx='${100 + i * 30}' cy='${y}' r='10' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/>`;
  });
  const CHART = svg(340, 248, chart, 'favorite subjects chart');

  const PEOPLE = [['Ann', 'a', 'Friday'], ['Dan', 'b', 'Wednesday'], ['Kay', 'a', 'Saturday'], ['Ted', 'b', 'Monday']];
  let cards = '';
  PEOPLE.forEach(([nm, k, d], i) => {
    const x = 4 + i * 84, cx = x + 40;
    cards += card(x, 4, 80, 150) + mark(x + 16, 22, '甲乙丙丁'[i]) + kid(cx, 54, k, 19) + tag(cx, 94, nm, {fs: 13})
      + `<line x1='${x + 8}' y1='112' x2='${x + 72}' y2='112' stroke='var(--il-tagline)' stroke-width='1.5'/>`
      + text(cx, 138, d, {fs: d.length > 7 ? 13 : 14, fw: 700, c: 'var(--blue)'});
  });
  const CARDS = svg(340, 158, cards, 'favorite day cards');

  const DAY = "星期單字", WD = "What day is today?", ON = "on + 星期與家事", SUB = "科目單字",
    FAV = "What's your favorite subject?", POSS = "所有格 my / your / his / her", CNYT = "Chinese New Year",
    OO = "Phonics：o_e / oa / ow", UU = "Phonics：u_e / ue / ui", READ = "閱讀測驗";
  const BL = "<span class='blank'>　</span>", sp = s => `<span class='spell'>${s}</span>`;
  const n = k => `<b>${'①②③④'[k]}</b>${BL}`;

  (window.SETS = window.SETS || []).push({
    grade: 5, subject: "english", key: "5",
    title: "期末考模擬卷（第五份）",
    scope: "Unit 3 A Fun Day、Unit 4 My Favorite Subject、Review 2、Chinese New Year 單字",
    minutes: 40,
    passages: {
      p1: {
        title: "閱讀下面的短文，回答第 35–39 題",
        html: "<p>Ms. Lin's class made a Favorite Day chart. Here is what four students wrote.</p>" +
          "<p><b>Ann:</b> My favorite day is Friday. We have PE and music on Friday. And the next day is Saturday!</p>" +
          "<p><b>Dan:</b> I like Wednesday. I have English class, and my mom makes pizza on Wednesday.</p>" +
          "<p><b>Kay:</b> My favorite day is Sunday. I don't go to school. But I clean the living room with Dad in the morning. I don't like that part!</p>" +
          "<p><b>Ted:</b> Monday is my favorite day. My friends think it's strange! But I have math and science on Monday. They are my favorite subjects.</p>" +
          "<p class='mute'>（chart 表；students 學生；wrote 寫了；next day 隔天；pizza 披薩；don't go to school 不用上學；morning 早上；part 部分；think 覺得；strange 奇怪的）</p>"
      }
    },
    questions: [
      // 一、是非題
      { section: "一、是非題：句子或對話正確打○，有錯誤打✕（每題 2 分，共 10 分）",
        type: "tf", points: 2, say: "", stem: "A: Is it Monday today?<br>B: Yes, it's.", answer: false,
        topic: WD, level: "中", explain: "回答 Yes 的時候要寫完整的 Yes, it is.，不能縮寫成 Yes, it's. 回答 No 才可以縮寫：No, it isn't." },
      { type: "tf", points: 2, stem: "Ms. Lee is our music teacher. His class is fun.<br>（teacher 老師；fun 好玩的）", answer: false,
        topic: POSS, level: "中", explain: "Ms. 是稱呼女生，Ms. Lee 是女老師，「她的」課要用 Her：Her class is fun. His 是「他的」，用在男生。" },
      { type: "tf", points: 2, say: "", stem: "A: What's your favorite subject?<br>B: Yes, I do. I like PE.", answer: false,
        topic: FAV, level: "中", explain: "What's 開頭的問句是問「什麼」，不能用 Yes 或 No 回答。應該說 My favorite subject is PE." },
      { type: "tf", points: 2, stem: "Dad and I clean the bedroom on Tuesday and Friday.<br>（clean 打掃）", answer: true,
        topic: ON, level: "易", explain: "bedroom 是臥室；好幾天都做，星期前面用 on，中間用 and 連接，星期第一個字母大寫。這句話完全正確：爸爸和我星期二和星期五打掃臥室。" },
      { type: "tf", points: 2, stem: "Rice cake is sticky. We eat it at Chinese New Year.<br>（sticky 黏黏的）", answer: true,
        topic: CNYT, level: "易", explain: "rice cake 是年糕，黏黏的，過年時吃，代表「年年高」。這句話正確。" },

      // 二、選擇題
      { section: "二、選擇題：字彙與句型（每題 2 分，共 20 分）",
        type: "single", points: 2, say: "", stem: "小安把星期卡排成一排，哪一排的順序<b>排錯</b>了？",
        options: ["Sunday → Monday → Tuesday", "Friday → Saturday → Monday", "Monday → Tuesday → Wednesday", "Friday → Saturday → Sunday"], answer: 1,
        topic: DAY, level: "易", explain: "Saturday（星期六）的下一天是 Sunday（星期日），不是 Monday，所以 (B) 排錯了。" },
      { type: "single", points: 2, say: "", stem: "Mia 每個星期一和星期三要上游泳課。今天是 Tuesday，Mia 下一次上游泳課是哪一天？",
        options: ["Monday", "Friday", "Sunday", "Wednesday"], answer: 3,
        topic: DAY, level: "中", explain: "Tuesday 是星期二，下一次上游泳課是隔天星期三，星期三是 Wednesday。" },
      { type: "single", points: 2, say: "", stem: "A: What day is today?<br>B: It's Tuesday.<br>下面哪一句和 B 說的意思一樣？",
        options: ["Tomorrow is Tuesday.", "Today is Tuesday.", "My favorite day is Tuesday.", "I have Tuesday."], answer: 1,
        topic: WD, level: "易", explain: "It's Tuesday. 回答「今天星期幾」，這裡的 it 指今天，意思就是 Today is Tuesday.（今天是星期二）。Tomorrow 是明天；My favorite day 是最喜歡的一天，意思都不一樣。" },
      { type: "single", points: 2, fig: CHART, say: "", stem: "下圖是五年一班最喜歡的科目調查。最多人最喜歡的科目是哪一科？",
        options: ["science", "PE", "math", "music"], answer: 1,
        topic: SUB, level: "易", explain: "球的那一排有 7 個圓點，最多。球代表體育課，體育是 PE。" },
      { type: "single", points: 2, say: "", stem: "Ben 想知道 Amy 的姊姊最喜歡哪一科。Ben 要問 Amy：「What's <span class='blank'>　</span> favorite subject?」",
        options: ["your sister's", "your sister", "my sister's", "her sister"], answer: 0,
        topic: FAV, level: "難", explain: "Ben 是對 Amy 說話，「你的姊姊」是 your sister；「你姊姊的」最喜歡的科目，要在 sister 後面加 's：What's your sister's favorite subject? 這一句。my sister's 是 Ben 自己的姊姊。" },
      { type: "single", points: 2, say: "", stem: "「你最喜歡的科目是什麼？」英文要怎麼說？",
        options: ["What's your favorite subject?", "What's you favorite subject?", "What's your subject favorite?", "What subject is your favorite day?"], answer: 0,
        topic: FAV, level: "易", explain: "「你的」是 your，不是 you；favorite（最喜歡的）要放在 subject（科目）的前面。所以是 What's your favorite subject?" },
      { type: "single", points: 2, say: "", stem: "Joy 寫了一段自我介紹，哪一句<b>寫錯</b>了？",
        options: ["I'm Joy.", "My brother is Sam.", "His favorite subject is PE.", "Sam and I like music. Their favorite subject is music."], answer: 3,
        topic: POSS, level: "中", explain: "Sam 和我（Joy）＝我們，「我們的」要用 Our：Our favorite subject is music. Their 是「他們的」，不包含說話的人。" },
      { type: "single", points: 2, say: "", stem: "小晴寫了四句過年的句子，哪一句<b>不合理</b>？<br>（buys 買；yummy 好吃的）",
        options: ["We put spring couplets on the door.", "Grandpa gives me lucky money.", "We eat firecrackers. They're yummy.", "Mom buys some rice cake."], answer: 2,
        topic: CNYT, level: "易", explain: "firecrackers 是鞭炮，是點火放的，不能吃，所以 (C) 不合理。春聯貼在門上、爺爺給紅包、媽媽買年糕都合理。" },
      { type: "single", points: 2, stem: "Tom 想知道今天是不是星期五，他要怎麼問？",
        options: ["Is today Friday?", "What day is today?", "Today is Friday.", "Is Friday your favorite day?"], answer: 0,
        topic: WD, level: "易", explain: "問「今天是不是星期五」用 Is today Friday? What day is today? 是問「今天星期幾」；Today is Friday. 不是問句；最後一句是問「星期五是不是你最喜歡的一天」。" },
      { type: "single", points: 2, say: "", stem: "Dad: I clean the living room on Sunday. Mom cleans the bedroom on Saturday.<br>星期日是誰打掃？打掃哪裡？",
        options: ["媽媽打掃臥室", "爸爸打掃臥室", "爸爸打掃客廳", "媽媽打掃客廳"], answer: 2,
        topic: ON, level: "中", explain: "爸爸說 I clean the living room on Sunday.：爸爸星期日打掃客廳（living room）。媽媽是星期六打掃臥室（bedroom）。" },

      // 三、選詞填入短文
      { section: "三、選詞填入短文：選出正確的字詞，填入代號（每題 4 分，共 12 分）",
        type: "code", points: 4, wide: true,
        stem: `讀短文，選出最適合的字詞填入代號。（有四個用不到）<br>Hi, I'm Jay. Today is Monday. Tomorrow is ${n(0)}. I have PE on that day. ${n(1)} day is my favorite day? It's ${n(2)}! It's the day after Friday. There's no school on that day. I clean my ${n(3)} on that day. My bed is in it.<br>（tomorrow 明天；the day after Friday 星期五的後一天；no school 不用上學；bed 床）`,
        bank: ["Tuesday", "Sunday", "What", "Who", "Saturday", "Wednesday", "bedroom", "living room"],
        blanks: ["①", "②", "③", "④"], answer: ["甲", "丙", "戊", "庚"],
        topic: DAY, level: "中", explain: "① 今天星期一，明天是星期二 Tuesday（甲）；② 問「哪一天」用 What day（丙）；③ 星期五的後一天是星期六 Saturday（戊）；④ 床在臥室裡，臥室是 bedroom（庚）。Sunday、Who、Wednesday、living room 沒有用到。" },
      { type: "code", points: 4, wide: true,
        stem: `讀短文，選出最適合的字詞填入代號。（句子開頭的大小寫不用管；有兩個用不到）<br>This is my family. ${n(0)} name is Kevin. My dad is a cook. ${n(1)} food is very yummy. My mom is a teacher. ${n(2)} students love her. My sister and I love music. ${n(3)} favorite subject is music.<br>（family 家人；cook 廚師；food 食物；yummy 好吃的；students 學生）`,
        bank: ["My", "Your", "His", "Her", "Our", "Their"],
        blanks: ["①", "②", "③", "④"], answer: ["甲", "丙", "丁", "戊"],
        topic: POSS, level: "中", explain: "① Kevin 介紹自己，「我的」名字用 My（甲）；② 爸爸是男生，「他的」用 His（丙）；③ 媽媽是女生，「她的」用 Her（丁）；④ 姊姊（或妹妹）和我＝我們，「我們的」用 Our（戊）。Your、Their 沒有用到。" },
      { type: "code", points: 4, wide: true,
        stem: `讀短文，選出最適合的科目填入代號。（有三個用不到）<br>I'm Iris. I like school. In ${n(0)} class, I play the piano. In ${n(1)} class, I run and jump. In ${n(2)} class, I learn numbers. In ${n(3)} class, I learn about maps and Taiwan.<br>（play the piano 彈鋼琴；run and jump 跑和跳；learn 學；numbers 數字；maps 地圖）`,
        bank: ["music", "PE", "math", "social studies", "science", "English", "Chinese"],
        blanks: ["①", "②", "③", "④"], answer: ["甲", "乙", "丙", "丁"],
        topic: SUB, level: "易", explain: "① 彈鋼琴是音樂課 music（甲）；② 跑跑跳跳是體育課 PE（乙）；③ 學數字是數學課 math（丙）；④ 學地圖和台灣是社會課 social studies（丁）。science、English、Chinese 沒有用到。" },

      // 四、字母拼讀
      { section: "四、字母拼讀（每題 2 分，共 10 分）",
        type: "code", points: 2, multi: true, stem: "依照畫線部分的發音，把字分成兩類，填入代號。",
        bank: ["h<u>o</u>me", "h<u>o</u>t", "c<u>ow</u>", "gr<u>ow</u>", "b<u>o</u>x", "r<u>oa</u>d"],
        blanks: ["念長母音 o（念字母 O 的名字）", "不是念長母音 o"], answer: ["甲丁己", "乙丙戊"],
        topic: OO, level: "中", explain: "home（o_e）、grow（ow）、road（oa）念長母音 o。hot、box 沒有魔法 e，o 念短母音；cow 的 ow 念 [aʊ]，像「ㄠ」，不是長母音 o。" },
      { type: "single", points: 2, say: "", stem: "road（馬路）和 rose（玫瑰）都有長母音 o。這兩個字的長母音 o，拼法和念法是怎樣？",
        options: ["拼法不同，念法一樣", "拼法一樣，念法不同", "拼法和念法都一樣", "拼法和念法都不一樣"], answer: 0,
        topic: OO, level: "中", explain: "road 用 oa 拼，rose 用 o_e 拼，拼法不同；但兩個都念長母音 o（字母 O 的名字），念法一樣。同一個音可以有不同的拼法。" },
      { type: "single", points: 2, stem: "June likes fruit juice.<br>這句話裡，有幾個字有 [u]（像 blue 的 ue）的音？",
        options: ["1 個", "2 個", "4 個", "3 個"], answer: 3,
        topic: UU, level: "中", explain: "June（u_e）、fruit（ui）、juice（ui）都念 [u]，共 3 個。likes 的 i 念 [aɪ]，沒有 [u]。" },
      { type: "single", points: 2, wide: true, say: "", stem: "Luke has a mule.（Luke 有一隻騾子。）<br>Luke 和 mule 都是 u_e，它們的 u_e 念法一樣嗎？",
        options: ["一樣，都念 [ju]", "一樣，都念 [u]", "不一樣：Luke 念 [u]，mule 念 [ju]", "不一樣：Luke 念 [ju]，mule 念 [u]"], answer: 2,
        topic: UU, level: "難", explain: "Luke 的 u_e 念 [u]，像 June、rule；mule 的 u_e 念 [ju]，像字母 U 的名字，和 cube、cute 一樣。同樣是 u_e，有兩種念法。" },
      { type: "single", points: 2, say: "", stem: "glue（膠水）、flute（長笛）、suit（西裝）都有 [u] 的音。這三個字的 [u] 依序是用哪三種拼法拼的？",
        options: ["ui、u_e、ue", "ue、ui、u_e", "u_e、ue、ui", "ue、u_e、ui"], answer: 3,
        topic: UU, level: "易", explain: "glue 用 ue、flute 用 u_e、suit 用 ui。[u] 這個音有 ue、u_e、ui 三種拼法。" },

      // 五、拼字
      { section: "五、拼字：依照提示，寫出完整的英文單字（每題 2 分，共 16 分）",
        type: "fill", points: 2, stem: "把字母排成星期四的英文：s、T、h、d、u、r、a、y", answer: ["Thursday"], say: "Thursday",
        topic: DAY, level: "中", explain: "星期四 Thursday：T-h-u-r-s-d-a-y。T 是大寫，所以放第一個。不要和星期二 Tuesday 搞混。" },
      { type: "fill", points: 2, stem: "We draw in " + sp("a _ _") + " class.（美勞，共 3 個字母）<br>（draw 畫畫）", answer: ["art|rt"], say: "We draw in art class.",
        topic: SUB, level: "易", explain: "美勞 art：a-r-t。在句子中間不用大寫。" },
      { type: "fill", points: 2, stem: "浴室：" + sp("ba _ _ room") + "（共 8 個字母）", answer: ["bathroom|th"], say: "bathroom",
        topic: ON, level: "中", explain: "浴室 bathroom：bath（洗澡）＋room（房間），b-a-t-h-r-o-o-m。" },
      { type: "fill", points: 2, stem: "橘子：" + sp("tang _ r _ nes") + "（共 10 個字母）", answer: ["tangerines|ei|tangerine"], say: "tangerines",
        topic: CNYT, level: "中", explain: "橘子 tangerines：t-a-n-g-e-r-i-n-e-s。過年擺好幾顆橘子，常用複數，結尾有 s。" },
      { type: "fill", points: 2, stem: "舞獅：lion " + sp("d _ _ c e") + "（共 5 個字母）", answer: ["dance|an|lion dance"], say: "lion dance",
        topic: CNYT, level: "易", explain: "舞獅 lion dance：dance 是跳舞，d-a-n-c-e。" },
      { type: "fill", points: 2, stem: "巨大的：" + sp("h _ g _") + "（共 4 個字母，母音念 [ju]）", answer: ["huge|ue"], say: "huge",
        topic: UU, level: "中", explain: "巨大的 huge：h-u-g-e。u_e 在這裡念 [ju]，像字母 U 的名字，和 cube、mule 一樣；字尾的 e 不發音。" },
      { type: "fill", points: 2, stem: "Uncle Joe has a big " + sp("b _ _ t") + ".（船，共 4 個字母，母音念長母音 o；uncle 叔叔、舅舅；big 大的）", answer: ["boat|oa"], say: "Uncle Joe has a big boat.",
        topic: OO, level: "易", explain: "船 boat：b-o-a-t。長母音 o 在字中間常用 oa 拼，o 念字母 O 的名字，a 不發音。" },
      { type: "fill", points: 2, stem: "規則：" + sp("r _ l _") + "（共 4 個字母，母音念 [u]）", answer: ["rule|ue"], say: "rule",
        topic: UU, level: "中", explain: "規則 rule：r-u-l-e。u_e 在這裡念 [u]，字尾的 e 不發音。" },

      // 六、句型重組
      { section: "六、句型重組：把字詞排成正確的句子，寫在框內（每題 4 分，共 12 分）",
        type: "fill", points: 4, stem: "today ／ It's ／ Wednesday ／ .", answer: ["It's Wednesday today.|Today it's Wednesday.|Today, it's Wednesday.|It is Wednesday today."],
        topic: WD, level: "易", explain: "回答 What day is today? 可以說 It's Wednesday today.（今天是星期三）。it 用來說日子。" },
      { type: "fill", points: 4, stem: "brother's ／ is ／ My ／ day ／ favorite ／ Sunday ／ .", answer: ["My brother's favorite day is Sunday.|Sunday is my brother's favorite day."],
        topic: POSS, level: "中", explain: "My brother's（我哥哥的／我弟弟的）後面接 favorite day（最喜歡的一天），再接 is Sunday。" },
      { type: "fill", points: 4, stem: "favorite ／ is ／ not ／ My ／ subject ／ math ／ .", answer: ["My favorite subject is not math.|Math is not my favorite subject."],
        topic: FAV, level: "中", explain: "My favorite subject is not math.（我最喜歡的科目不是數學）：not 放在 is 的後面。" },

      // 七、閱讀測驗
      { section: "七、閱讀測驗（每題 4 分，共 20 分）", passage: "p1",
        type: "single", points: 4, stem: "What's Dan's favorite day?",
        options: ["Her favorite day is Wednesday.", "His favorite day is Friday.", "His favorite day is Wednesday.", "His favorite day is Monday."], answer: 2,
        topic: READ, level: "易", explain: "Dan 說 I like Wednesday.，還說星期三有英語課、媽媽做披薩，所以他最喜歡的一天是星期三。Dan 是男生，用 His。" },
      { passage: "p1", type: "single", points: 4, say: "", stem: "Kay 星期日早上要做一件她不喜歡的事，是什麼事？",
        options: ["去上學", "和爸爸打掃客廳", "幫媽媽做披薩", "上數學課"], answer: 1,
        topic: READ, level: "易", explain: "Kay 說 I clean the living room with Dad in the morning. I don't like that part!：她不喜歡早上和爸爸打掃客廳。" },
      { passage: "p1", type: "single", points: 4, say: "", stem: "誰最可能喜歡數字和觀察植物？",
        options: ["Ann", "Dan", "Kay", "Ted"], answer: 3,
        topic: READ, level: "難", explain: "Ted 最喜歡的科目是 math（數學）和 science（自然）。學數字是數學課，觀察植物是自然課，所以最可能是 Ted。" },
      { passage: "p1", type: "single", points: 4, say: "", stem: "Ann 說：「And the next day is Saturday!」她最可能是想說什麼？",
        options: ["隔天要打掃家裡", "隔天不用上學，可以休息", "隔天有體育課", "隔天是她的生日"], answer: 1,
        topic: READ, level: "中", explain: "Ann 喜歡星期五，除了有體育課和音樂課，隔天（the next day）就是星期六，不用上學。短文沒有提到她星期六要打掃、上體育課或過生日。" },
      { passage: "p1", type: "single", points: 4, fig: CARDS, say: "", stem: "林老師把四個人最喜歡的一天做成下圖的卡片。有一張卡片寫錯了，是哪一張？",
        options: ["甲", "乙", "丙", "丁"], answer: 2,
        topic: READ, level: "中", explain: "Kay 最喜歡的一天是 Sunday（星期日），卡片卻寫 Saturday，所以丙寫錯了。Ann 喜歡 Friday、Dan 喜歡 Wednesday、Ted 喜歡 Monday，都寫對了。" }
    ]
  });
})();
