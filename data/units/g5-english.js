(function () {
  /* 五年級英語（康軒 Wonder World 5）單元小考：Unit 3、Unit 4、Review 2
     插圖用 window.ART 在這裡組（科目小圖示照抄第一份卷 data/g5-english.js）：
     TEAR   撕頁日曆：2026 年 12 月 31 日 星期四
     CHORES 打掃表：Monday Ben 打掃 bedroom、Wednesday Mom 打掃 bathroom、Saturday Amy and Ben 打掃 living room
     TWO    Mia（女生）最喜歡自然、Ken（男生）最喜歡音樂
     TABLE  阿哲星期三的課：數學、美勞、音樂、體育（沒有自然）
     VENN   Amy（a girl、likes art）和 Ben（a boy、likes music），中間 likes PE */
  const A = window.ART, {svg, g, text, tag, kid, shadow, O} = A;
  const card = (x, y, w, h, st = 'var(--il-tagline)') => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='12' fill='var(--il-card)' stroke='${st}' stroke-width='1.5'/>`;
  const heart = (cx, cy) => `<path d='M${cx} ${cy} c-3 -4 -8 -1 -5 3 l5 5 l5 -5 c3 -4 -2 -7 -5 -3z' fill='#e84a5f' stroke='${O}' stroke-width='1'/>`;

  /* ---------- 科目小圖示，(cx, cy) 是中心，大約 44×40（照抄第一份卷） ---------- */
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

  /* ---------- 房間小圖示，(cx, cy) 是中心，大約 56×36 ---------- */
  const ROOM = {
    bedroom: (cx, cy) => `<g><rect x='${cx - 26}' y='${cy - 16}' width='6' height='32' rx='2' fill='#a86d3c' stroke='${O}' stroke-width='1.5'/>`
      + `<rect x='${cx - 20}' y='${cy - 2}' width='46' height='12' rx='3' fill='#fffdf6' stroke='${O}' stroke-width='1.5'/>`
      + `<rect x='${cx - 18}' y='${cy - 9}' width='14' height='8' rx='3' fill='#fff' stroke='${O}' stroke-width='1.4'/>`
      + `<path d='M${cx - 3} ${cy - 4} h27 q3 0 3 3 v8 h-30z' fill='#6cb6f0' stroke='${O}' stroke-width='1.5'/>`
      + `<rect x='${cx + 21}' y='${cy + 10}' width='5' height='6' fill='#a86d3c' stroke='${O}' stroke-width='1.2'/></g>`,
    bathroom: (cx, cy) => `<g><path d='M${cx + 16} ${cy - 2} v-12 q0 -5 -5 -5 h-4' fill='none' stroke='#8a94a6' stroke-width='3'/>`
      + `<circle cx='${cx - 8}' cy='${cy - 7}' r='5' fill='#eef6ff' stroke='${O}' stroke-width='1.2'/><circle cx='${cx}' cy='${cy - 10}' r='4' fill='#eef6ff' stroke='${O}' stroke-width='1.2'/><circle cx='${cx + 6}' cy='${cy - 5}' r='3.5' fill='#eef6ff' stroke='${O}' stroke-width='1.2'/>`
      + `<path d='M${cx - 26} ${cy - 2} h52 v6 q0 12 -12 12 h-28 q-12 0 -12 -12z' fill='#fffdf6' stroke='${O}' stroke-width='1.6'/>`
      + `<rect x='${cx - 28}' y='${cy - 4}' width='56' height='5' rx='2' fill='#6cb6f0' stroke='${O}' stroke-width='1.4'/>`
      + `<line x1='${cx - 16}' y1='${cy + 16}' x2='${cx - 18}' y2='${cy + 19}' stroke='${O}' stroke-width='2'/><line x1='${cx + 16}' y1='${cy + 16}' x2='${cx + 18}' y2='${cy + 19}' stroke='${O}' stroke-width='2'/></g>`,
    living: (cx, cy) => `<g><rect x='${cx - 22}' y='${cy - 15}' width='44' height='18' rx='5' fill='#f0a04b' stroke='${O}' stroke-width='1.6'/>`
      + `<rect x='${cx - 28}' y='${cy - 4}' width='10' height='18' rx='4' fill='#f0a04b' stroke='${O}' stroke-width='1.6'/><rect x='${cx + 18}' y='${cy - 4}' width='10' height='18' rx='4' fill='#f0a04b' stroke='${O}' stroke-width='1.6'/>`
      + `<rect x='${cx - 18}' y='${cy + 1}' width='36' height='11' rx='3' fill='#f6c07e' stroke='${O}' stroke-width='1.5'/>`
      + `<line x1='${cx - 24}' y1='${cy + 14}' x2='${cx - 24}' y2='${cy + 18}' stroke='${O}' stroke-width='2.2'/><line x1='${cx + 24}' y1='${cy + 14}' x2='${cx + 24}' y2='${cy + 18}' stroke='${O}' stroke-width='2.2'/></g>`
  };

  /* ---------- 題目圖 ---------- */
  /* 撕頁日曆：2026 年 12 月 31 日是星期四 */
  const TEAR = svg(220, 176, shadow(110, 168, 70, 5)
    + `<rect x='44' y='22' width='132' height='142' rx='10' fill='var(--il-card)' stroke='${O}' stroke-width='1.8'/>`
    + `<path d='M44 32 q0 -10 10 -10 h112 q10 0 10 10 v22 h-132z' fill='#e2574c' stroke='${O}' stroke-width='1.8'/>`
    + `<rect x='74' y='12' width='8' height='20' rx='4' fill='#c7ccd6' stroke='${O}' stroke-width='1.4'/><rect x='138' y='12' width='8' height='20' rx='4' fill='#c7ccd6' stroke='${O}' stroke-width='1.4'/>`
    + text(110, 47, '2026 年 12 月', {fs: 14, fw: 700, c: '#fff'})
    + text(110, 116, '31', {fs: 50, fw: 900})
    + `<line x1='58' y1='130' x2='162' y2='130' stroke='var(--il-tagline)' stroke-width='1.5'/>`
    + text(110, 152, '星期四', {fs: 16, fw: 700}), 'a calendar page');

  /* 打掃表 */
  const CH = [['Monday', ['Ben'], 'bedroom', 'bedroom'], ['Wednesday', ['Mom'], 'bathroom', 'bathroom'], ['Saturday', ['Amy and Ben'], 'living', 'living room']];
  let ch = card(2, 2, 336, 228) + text(170, 26, 'Cleaning Days', {fs: 16, fw: 700})
    + `<line x1='12' y1='38' x2='328' y2='38' stroke='var(--il-tagline)' stroke-width='1.5'/>`
    + text(50, 56, 'Day', {fs: 14, fw: 700, c: 'var(--mute)'}) + text(136, 56, 'Who', {fs: 14, fw: 700, c: 'var(--mute)'}) + text(254, 56, 'Room', {fs: 14, fw: 700, c: 'var(--mute)'});
  CH.forEach(([d, who, r, lab], i) => {
    const y = 66 + i * 54;
    ch += `<line x1='12' y1='${y}' x2='328' y2='${y}' stroke='var(--il-tagline)' stroke-width='1'/>`
      + text(50, y + 32, d, {fs: 15, fw: 700}) + tag(136, y + 27, who[0], {fs: 13})
      + ROOM[r](218, y + 26) + text(290, y + 31, lab === 'living room' ? 'living' : lab, {fs: 13})
      + (lab === 'living room' ? text(290, y + 47, 'room', {fs: 13}) : '');
  });
  const CHORES = svg(340, 232, ch, 'cleaning chart');

  /* Mia 和 Ken 最喜歡的科目 */
  const TWO = svg(300, 126, [['Mia', 'a', 'science', '自然'], ['Ken', 'b', 'music', '音樂']].map(([nm, k, s, zh], i) => {
    const x = 4 + i * 148, cx = x + 70;
    return card(x, 4, 144, 118) + kid(x + 36, 46, k, 22) + tag(x + 36, 90, nm, {fs: 14})
      + heart(cx + 30, 26) + ICON[s](cx + 30, 72) + text(cx + 30, 106, zh, {fs: 14, c: 'var(--mute)'});
  }).join(''), 'favorite subjects of Mia and Ken');

  /* 阿哲星期三的課 */
  let tb = text(8, 22, '阿哲星期三的課', {a: 'start', fs: 15, fw: 700});
  [['第 1 節', 'math', '數學'], ['第 2 節', 'art', '美勞'], ['第 3 節', 'music', '音樂'], ['第 4 節', 'PE', '體育']].forEach(([p, k, zh], i) => {
    const x = 4 + i * 84, cx = x + 40;
    tb += card(x, 34, 80, 124) + text(cx, 56, p, {fs: 14, fw: 700}) + `<line x1='${x + 8}' y1='66' x2='${x + 72}' y2='66' stroke='var(--il-tagline)' stroke-width='1.5'/>`
      + ICON[k](cx, 102) + text(cx, 146, zh, {fs: 14});
  });
  const TABLE = svg(340, 162, tb, 'class schedule');

  /* 文氏圖 */
  const VENN = svg(320, 160,
    `<circle cx='112' cy='82' r='68' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2' opacity='.9'/>`
    + `<circle cx='208' cy='82' r='68' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2' opacity='.75'/>`
    + `<circle cx='112' cy='82' r='68' fill='none' stroke='var(--blue)' stroke-width='2'/>`
    + text(90, 44, 'Amy', {fs: 15, fw: 700, c: 'var(--blue)'}) + text(230, 44, 'Ben', {fs: 15, fw: 700})
    + ['a girl', 'likes art'].map((t, k) => text(86, 78 + k * 24, t, {fs: 13})).join('')
    + ['a boy', 'likes music'].map((t, k) => text(236, 78 + k * 24, t, {fs: 13})).join('')
    + ['likes', 'PE'].map((t, k) => text(160, 82 + k * 18, t, {fs: 13, fw: 700})).join(''), 'Venn diagram');

  const DAY = "星期單字", WDAY = "What day is today?", ON = "on + 星期與家事", SUBJ = "科目單字", FAV = "What's your favorite subject?",
    POSS = "所有格 my / your / his / her", PO = "Phonics：o_e / oa / ow", PU = "Phonics：u_e / ue / ui", CNY = "Chinese New Year", READ = "閱讀測驗";
  const BL = "<span class='blank'>　</span>", sp = s => `<span class='spell'>${s}</span>`;
  const S1 = "一、是非題：對的打○，不對的打✕（每題 5 分，共 20 分）", S2 = "二、選擇題（每題 7 分，共 56 分）", S3 = "三、填充題（每題 8 分，共 24 分）";

  (window.UNITS = window.UNITS || []).push({
    grade: 5, subject: "english", key: "u3",
    no: "Unit 3", title: "A Fun Day", scope: "星期單字、What day is today?、Is today …?、on + 星期與家事、長母音 o（o_e / oa / ow）", minutes: 15,
    passages: {},
    questions: [
      { section: S1, type: "tf", points: 5, fig: TEAR, topic: WDAY, level: "易", answer: false,
        stem: "下圖是小晴家今天的日曆。<br>A: What day is today?<br>B: It's Tuesday.<br>B 回答得對嗎？",
        explain: "日曆上寫星期四，今天是 Thursday；Tuesday 是星期二，所以不對。Tuesday 和 Thursday 都是 T 開頭，要小心分清楚。" },
      { type: "tf", points: 5, topic: PO, level: "中", answer: false,
        stem: "snow 的 ow 和 cow 的 ow，發音一樣。",
        explain: "snow 的 ow 念長母音 o（就是字母 O 的名字），w 不發音；cow（母牛）的 ow 念「ㄠ」的音，兩個不一樣。" },
      { type: "tf", points: 5, topic: ON, level: "易", answer: true,
        stem: "說「在星期一」做某件事，星期前面要用 on，例如：We clean the bedroom on Monday.",
        explain: "在星期幾做某件事，星期前面用 on：on Monday（在星期一）。星期的第一個字母要大寫。" },
      { type: "tf", points: 5, fig: CHORES, topic: ON, level: "易", answer: true,
        stem: "看下圖的打掃表，這句話對嗎？<br>On Saturday, Amy and Ben clean the living room.",
        explain: "表上 Saturday（星期六）那一列是 Amy and Ben 打掃 living room（客廳），所以對。" },

      { section: S2, type: "single", points: 7, fig: CHORES, topic: ON, level: "中", answer: 0,
        stem: "看下圖的打掃表，選出正確的答案。<br>Ben cleans the bedroom on " + BL + ".",
        options: ["Monday", "Wednesday", "Sunday", "Saturday"],
        explain: "Monday（星期一）那一列是 Ben 打掃 bedroom（臥室）。Ben 星期六也打掃，可是那天是和 Amy 一起打掃 living room（客廳）。" },
      { type: "single", points: 7, say: "Wednesday", topic: DAY, level: "易", answer: 2,
        stem: "Wednesday 是星期幾？",
        options: ["星期二", "星期六", "星期三", "星期四"],
        explain: "Wednesday 是星期三。拼的時候可以拆成 Wed-nes-day，念的時候第一個 d 不發音。" },
      { type: "single", points: 7, topic: DAY, level: "易", answer: 1,
        stem: "按照順序，空格要填哪一天？<br>Saturday, Sunday, " + BL + ", Tuesday",
        options: ["Wednesday", "Monday", "Sunday", "Saturday"],
        explain: "星期六、星期日、（星期一）、星期二，所以是 Monday。" },
      { type: "single", points: 7, topic: WDAY, level: "中", answer: 2, wide: true,
        stem: "今天是星期日。下面哪一組對話是對的？",
        options: ["A: Is today Sunday?　B: No, it is.", "A: What day is today?　B: Yes, it's Sunday.", "A: Is it Sunday today?　B: Yes, it is.", "A: What day is today?　B: It's Monday."],
        explain: "今天是星期日，問 Is it Sunday today? 要回答 Yes, it is.　(A) No 後面要接 it isn't；(B) What day 問星期幾，不能用 Yes 回答；(D) 今天不是星期一。" },
      { type: "single", points: 7, topic: WDAY, level: "難", answer: 3,
        stem: "下面哪一句的 it，是用來說「日子」，不是指一樣東西？",
        options: ["It's a goat.", "Is it a pen?", "It's a cake.", "It's Saturday."],
        explain: "It's Saturday.（今天是星期六）的 it 是用來說日子。其他三句的 it 都是指一樣東西：山羊、原子筆、蛋糕。" },
      { type: "single", points: 7, say: "coat", topic: PO, level: "中", answer: 1,
        stem: "「外套」的英文，哪一個拼法是對的？",
        options: ["cowt", "coat", "coet", "caot"],
        explain: "外套是 coat：c-o-a-t，oa 念長母音 o，a 不發音。" },
      { type: "single", points: 7, topic: PO, level: "中", answer: 0, wide: true,
        stem: "哪一組三個字，畫線部分「全部」都念長母音 o？",
        options: ["r<u>o</u>pe, g<u>oa</u>t, sl<u>ow</u>", "r<u>o</u>pe, r<u>o</u>ck, sl<u>ow</u>", "h<u>o</u>t, g<u>oa</u>t, gr<u>ow</u>", "n<u>o</u>se, b<u>o</u>x, t<u>o</u>p"],
        explain: "rope（o_e）、goat（oa）、slow（ow）是長母音 o 的三種拼法。rock、hot、box、top 的 o 沒有魔法 e，不念長母音。" },
      { type: "single", points: 7, topic: ON, level: "易", answer: 3, wide: true,
        stem: "「We clean the bathroom on Saturday.」是什麼意思？",
        options: ["我們星期五打掃浴室", "他們星期六打掃浴室", "我們星期六打掃臥室", "我們星期六打掃浴室"],
        explain: "We 是我們，clean 是打掃，bathroom 是浴室，on Saturday 是在星期六：我們星期六打掃浴室。" },

      { section: S3, type: "fill", points: 8, topic: DAY, level: "易", answer: ["Friday|riday"], say: "Friday",
        stem: "星期五：" + sp("F _ _ _ _ _") + "（共 6 個字母）",
        explain: "星期五是 Friday：F-r-i-d-a-y，第一個字母 F 要大寫。" },
      { type: "fill", points: 8, topic: PO, level: "中", answer: ["soap|oa"], say: "soap",
        stem: "肥皂：" + sp("s _ _ p") + "（共 4 個字母，念長母音 o）",
        explain: "肥皂是 soap：s-o-a-p，用 oa 拼長母音 o，a 不發音。" },
      { type: "fill", points: 8, fig: TEAR, topic: WDAY, level: "中", answer: ["Thursday|hursday"], say: "Thursday",
        stem: "看下圖的日曆，用英文寫出今天是星期幾：" + sp("T _ _ _ _ _ _ _") + "（共 8 個字母）",
        explain: "日曆上是星期四，星期四是 Thursday：T-h-u-r-s-d-a-y。小心不要寫成 Tuesday（星期二，7 個字母）。" }
    ]
  }, {
    grade: 5, subject: "english", key: "u4",
    no: "Unit 4", title: "My Favorite Subject", scope: "科目單字、What's your / his / her favorite subject?、所有格、u_e / ue / ui 的發音", minutes: 15,
    passages: {},
    questions: [
      { section: S1, type: "tf", points: 5, fig: TWO, topic: FAV, level: "中", answer: false,
        stem: "下圖是 Mia 和 Ken 最喜歡的科目。老師指著 Ken 問：「What's his favorite subject?」<br>Mia 回答：「Her favorite subject is music.」她答得對嗎？",
        explain: "Ken 最喜歡的科目是音樂沒錯，可是 Ken 是男生，「他的」要用 His：His favorite subject is music. Her（她的）是說女生用的，所以不對。" },
      { type: "tf", points: 5, topic: PU, level: "中", answer: false,
        stem: "June 的 u 和 cute 的 u，發音一樣。",
        explain: "cute 的 u_e 念 [ju]，像字母 U 的名字；June 的 u_e 念 [u]，前面沒有 [j] 的音，所以不一樣。" },
      { type: "tf", points: 5, topic: SUBJ, level: "易", answer: true,
        stem: "PE 是 physical education 的縮寫，指的是體育課。",
        explain: "PE 就是 physical education，體育課。兩個字母都要大寫。" },
      { type: "tf", points: 5, topic: POSS, level: "易", answer: true,
        stem: "they 的所有格是 their，例如：Their favorite subject is art.",
        explain: "they（他們）→ their（他們的），後面接名詞：their favorite subject。" },

      { section: S2, type: "single", points: 7, fig: TABLE, topic: SUBJ, level: "易", answer: 2,
        stem: "下圖是阿哲星期三的課。哪一科「沒有」在下圖裡？",
        options: ["math", "music", "science", "art"],
        explain: "圖中有數學（math）、美勞（art）、音樂（music）、體育（PE），沒有自然（science）。" },
      { type: "single", points: 7, topic: SUBJ, level: "易", answer: 0,
        stem: "哪一個「不是」學校的科目？",
        options: ["lemonade", "math", "music", "PE"],
        explain: "lemonade 是檸檬汽水，是飲料。math 數學、music 音樂、PE 體育都是科目。" },
      { type: "single", points: 7, topic: SUBJ, level: "易", answer: 3,
        stem: "上這一科的時候，要唱歌、吹直笛。這是哪一科？",
        options: ["art", "math", "science", "music"],
        explain: "唱歌、吹直笛是音樂課，英文是 music。" },
      { type: "single", points: 7, topic: FAV, level: "中", answer: 0,
        stem: "A: " + BL + "<br>B: His favorite subject is art.",
        options: ["What's his favorite subject?", "What's her favorite subject?", "Does he like tea?", "What's your favorite subject?"],
        explain: "B 回答 His favorite subject…（他最喜歡的科目…），所以 A 問的是「他」：What's his favorite subject?" },
      { type: "single", points: 7, topic: POSS, level: "難", answer: 3,
        stem: "林老師對小安說：「You and Tom like PE. " + BL + " favorite subject is PE.」（你和 Tom 都喜歡體育。）",
        options: ["Their", "My", "Her", "Your"],
        explain: "You and Tom 是「你們」，you 的所有格是 your（你的、你們的）：Your favorite subject is PE. 林老師是對著小安說話，所以不用 their（他們的）；林老師自己不在裡面，也不能用 our。" },
      { type: "single", points: 7, topic: FAV, level: "易", answer: 1,
        stem: "「My favorite subject is math.」是什麼意思？",
        options: ["我今天有數學課", "我最喜歡的科目是數學", "你最喜歡的科目是數學", "我最喜歡的科目是音樂"],
        explain: "My 是我的，favorite 是最喜歡的，subject 是科目，math 是數學：我最喜歡的科目是數學。說「你的」才用 your；音樂是 music。" },
      { type: "single", points: 7, topic: PU, level: "中", answer: 1,
        stem: "哪一個字的畫線部分，發音和其他三個不一樣？",
        options: ["j<u>ui</u>ce", "c<u>u</u>b<u>e</u>", "tr<u>ue</u>", "r<u>u</u>l<u>e</u>"],
        explain: "cube 的 u_e 念 [ju]，像字母 U；juice 的 ui、true 的 ue、rule 的 u_e 都念 [u]。" },
      { type: "single", points: 7, fig: VENN, topic: READ, level: "中", answer: 2,
        stem: "下圖是比較 Amy 和 Ben 的文氏圖，兩個人一樣的寫在中間。哪一句是對的？",
        options: ["Ben likes art.", "Amy likes music.", "Amy and Ben like PE.", "Amy is a boy."],
        explain: "中間寫 likes PE，是兩個人都一樣的：Amy and Ben like PE. 喜歡美勞的是 Amy，喜歡音樂的是 Ben，Amy 是女生（a girl）。" },

      { section: S3, type: "fill", points: 8, topic: SUBJ, level: "中", answer: ["studies|udies|social studies"], say: "social studies",
        stem: "社會：social " + sp("st _ _ _ _ _") + "（共 7 個字母）",
        explain: "社會是 social studies：s-t-u-d-i-e-s，結尾是 -ies。" },
      { type: "fill", points: 8, topic: PU, level: "中", answer: ["fruit|ui"], say: "fruit",
        stem: "水果：" + sp("fr _ _ t") + "（共 5 個字母，母音念 [u]）",
        explain: "水果是 fruit：f-r-u-i-t，ui 念 [u]，i 不發音。" },
      { type: "fill", points: 8, topic: SUBJ, level: "中", answer: ["English|lish"], say: "English",
        stem: "英語：" + sp("Eng _ _ _ _") + "（共 7 個字母）",
        explain: "英語是 English：E-n-g-l-i-s-h，是語言的名字，第一個字母 E 要大寫。" }
    ]
  }, {
    grade: 5, subject: "english", key: "r2",
    no: "Review 2", title: "字母拼讀與 Chinese New Year 單字複習", scope: "長母音 o（o_e / oa / ow）、u_e / ue / ui，Unit 3–4 句型，過年單字", minutes: 15,
    passages: {},
    questions: [
      { section: S1, type: "tf", points: 5, topic: CNY, level: "易", answer: false,
        stem: "spring couplets 是春天開的花。",
        explain: "spring couplets 是春聯，過年時貼在門上，不是花。" },
      { type: "tf", points: 5, topic: PO, level: "易", answer: true,
        stem: "coat、boat、soap 的 oa 都念長母音 o，a 不發音。",
        explain: "oa 是長母音 o 的一種拼法，o 念字母 O 的名字，a 不發音：coat、boat、soap 都一樣。" },
      { type: "tf", points: 5, topic: WDAY, level: "易", answer: true,
        stem: "「Is it Friday today?」和「Is today Friday?」的意思一樣。",
        explain: "兩句都是問「今天是星期五嗎？」，回答都可以用 Yes, it is. 或 No, it isn't." },
      { type: "tf", points: 5, topic: PO, level: "中", answer: false,
        stem: "boat 的 oa 和 snow 的 ow，發音不一樣。",
        explain: "boat 的 oa 和 snow 的 ow 都念長母音 o（字母 O 的名字），是同一個音的兩種拼法，發音一樣，所以這句話不對。" },

      { section: S2, type: "single", points: 7, topic: ON, level: "中", answer: 2,
        stem: "My mom " + BL + " the living room on Sunday.",
        options: ["clean", "cleaning", "cleans", "is clean"],
        explain: "My mom（我媽媽）是一個人，就像 she，動詞要加 s：My mom cleans the living room on Sunday.（我媽媽星期日打掃客廳。）就像 She likes tea. 一樣。" },
      { type: "single", points: 7, topic: CNY, level: "易", answer: 1,
        stem: "過年時，哪一樣東西點火以後會「砰砰砰」很大聲？",
        options: ["lucky money", "firecrackers", "tangerines", "spring couplets"],
        explain: "點火會砰砰響的是鞭炮，英文是 firecrackers。lucky money 是紅包，tangerines 是橘子，spring couplets 是春聯。" },
      { type: "single", points: 7, topic: PO, level: "易", answer: 3,
        stem: "哪一個字有長母音 o？",
        options: ["hot", "sock", "dog", "mole"],
        explain: "mole（鼴鼠）有魔法 e，o 念長母音 o。hot、sock、dog 的 o 都不是長母音。" },
      { type: "single", points: 7, topic: PU, level: "中", answer: 1,
        stem: "哪一個字的母音念 [u]，和 blue 的 ue 一樣？",
        options: ["bus", "rule", "mule", "cup"],
        explain: "rule 的 u_e 念 [u]，和 blue 一樣。mule 的 u_e 念 [ju]；bus、cup 的 u 是短母音。" },
      { type: "single", points: 7, topic: PU, level: "中", answer: 0,
        stem: "下面哪一個字「拼錯了」？",
        options: ["bloo", "juice", "glue", "cute"],
        explain: "藍色是 blue，拼成 b-l-u-e，ue 念 [u]。juice（果汁）、glue（膠水）、cute（可愛的）都拼對了。" },
      { type: "single", points: 7, topic: ON, level: "中", answer: 2, wide: true,
        stem: "下面哪一句寫得完全正確？",
        options: ["They clean the bathroom in Thursday.", "They cleans the bathroom on Thursday.", "They clean the bathroom on Thursday.", "They clean the bathroom on thursday."],
        explain: "在星期幾要用 on，星期的第一個字母要大寫；They 後面的 clean 不加 s。所以是 They clean the bathroom on Thursday." },
      { type: "single", points: 7, topic: POSS, level: "易", answer: 2,
        stem: "I like art. Art is " + BL + " favorite subject.",
        options: ["I", "his", "my", "your"],
        explain: "說「我的」要用 my：Art is my favorite subject.（美勞是我最喜歡的科目。）" },
      { type: "single", points: 7, topic: CNY, level: "易", answer: 0,
        stem: "過年時，奶奶給小安一個紅包。小安說：「Thank you for the " + BL + ", Grandma!」",
        options: ["lucky money", "tangerines", "firecrackers", "lion dance"],
        explain: "紅包的英文是 lucky money。" },

      { section: S3, type: "fill", points: 8, topic: PO, level: "中", answer: ["hole|oe"], say: "hole",
        stem: "洞：" + sp("h _ l _") + "（共 4 個字母，念長母音 o）",
        explain: "洞是 hole：h-o-l-e，用 o_e 拼長母音 o，字尾的 e 不發音。" },
      { type: "fill", points: 8, topic: PU, level: "中", answer: ["June|ue"], say: "June",
        stem: "六月：" + sp("J _ n _") + "（共 4 個字母）",
        explain: "六月是 June：J-u-n-e，u_e 念 [u]，第一個字母 J 要大寫。" },
      { type: "fill", points: 8, topic: CNY, level: "易", answer: ["rice|ic|rice cake"], say: "rice cake",
        stem: "年糕：" + sp("r _ _ e") + " cake（共 4 個字母）",
        explain: "年糕是 rice cake：r-i-c-e。" }
    ]
  });
})();
