(function () {
  /* 五年級英語（康軒 Wonder World 5）期末考模擬卷（第二份）
     插圖用 window.ART 在這裡組：
     TT      Ben 的課表（今天是星期五）；TT0 同一張課表，沒有標今天
             一：國語 數學 音樂｜二：數學 體育 自然｜三：英語 美勞 美勞｜四：國語 社會 數學｜五：自然 英語 體育
     CAL     2027 年 1 月月曆（10–30 日），黃色圓點在 14 日（星期四）
     CHORE   Mia 家的家事表：星期一 Mom 客廳、星期三 Mia 浴室、星期五 Dad 臥室
     CNY     甲 rice cake、乙 lion dance、丙 lucky money、丁 firecrackers、戊 spring couplet、己 tangerines */
  const A = window.ART, {svg, g, text, tag, O} = A;
  const card = (x, y, w, h, st = 'var(--il-tagline)') => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='12' fill='var(--il-card)' stroke='${st}' stroke-width='1.5'/>`;
  const mark = (x, y, t) => `<circle cx='${x}' cy='${y}' r='13' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.6'/>` + text(x, y + 5, t, {fs: 15, fw: 700});
  const line = (x1, y1, x2, y2) => `<line x1='${x1}' y1='${y1}' x2='${x2}' y2='${y2}' stroke='var(--il-tagline)' stroke-width='1.5'/>`;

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

  /* ---------- Ben 的課表 ---------- */
  const DAYS = ['星期一', '星期二', '星期三', '星期四', '星期五'];
  const PER = ['第一節', '第二節', '第三節'];
  const TTD = [['國語', '數學', '音樂'], ['數學', '體育', '自然'], ['英語', '美勞', '美勞'], ['國語', '社會', '數學'], ['自然', '英語', '體育']];
  const LX = 4, LW = 56, DW = 55, TOP = 50, HH = 30, RH = 32;
  /* 標「今天」的底色；最右欄要配合外框的圓角 */
  const hilite = (x, y, w, h, last) => last
    ? `<path d='M${x} ${y} H${x + w - 9} Q${x + w} ${y} ${x + w} ${y + 9} V${y + h - 9} Q${x + w} ${y + h} ${x + w - 9} ${y + h} H${x} Z' fill='var(--yellowsoft)'/>`
    : `<rect x='${x}' y='${y}' width='${w}' height='${h}' fill='var(--yellowsoft)'/>`;
  const timetable = today => {
    let tt = text(8, 22, 'Ben 的課表', {a: 'start', fs: 15, fw: 700})
      + `<rect x='${LX}' y='${TOP}' width='${LW + DW * 5}' height='${HH + RH * 3}' rx='10' fill='var(--il-card)' stroke='var(--il-tagline)' stroke-width='1.5'/>`
      + (today >= 0 ? hilite(LX + LW + DW * today + 1, TOP + 1, DW - 2, HH + RH * 3 - 2, today === 4)
        + tag(LX + LW + DW * today + DW / 2, 34, '今天', {bg: 'var(--yellowsoft)', st: 'var(--yellow)'}) : '');
    for (let i = 0; i < 5; i++) tt += line(LX + LW + DW * i, TOP, LX + LW + DW * i, TOP + HH + RH * 3);
    for (let r = 0; r < 3; r++) tt += line(LX, TOP + HH + RH * r, LX + LW + DW * 5, TOP + HH + RH * r);
    DAYS.forEach((d, i) => { tt += text(LX + LW + DW * i + DW / 2, TOP + 20, d, {fs: 14, fw: 700}); });
    PER.forEach((p, r) => { tt += text(LX + LW / 2, TOP + HH + RH * r + 21, p, {fs: 13, c: 'var(--mute)'}); });
    TTD.forEach((col, i) => col.forEach((s, r) => { tt += text(LX + LW + DW * i + DW / 2, TOP + HH + RH * r + 22, s, {fs: 15}); }));
    return svg(340, 180, tt, 'Ben timetable');
  };
  const TT = timetable(4), TT0 = timetable(-1);

  /* ---------- 2027 年 1 月月曆 ---------- */
  let cal = card(4, 4, 292, 142) + text(150, 28, '2027 年 1 月', {fs: 15, fw: 700});
  '日一二三四五六'.split('').forEach((d, i) => { cal += text(30 + 40 * i, 54, d, {fs: 14, fw: 700, c: i === 0 || i === 6 ? 'var(--red)' : 'var(--ink)'}); });
  cal += line(12, 62, 288, 62) + `<circle cx='190' cy='81' r='14' fill='#ffd24d'/>`;
  [10, 17, 24].forEach((start, r) => { for (let i = 0; i < 7; i++) cal += text(30 + 40 * i, 86 + r * 24, start + i, {fs: 14, fw: start + i === 14 ? 700 : 400, c: start + i === 14 ? O : i === 0 || i === 6 ? 'var(--red)' : 'var(--ink)'}); });
  const CAL = svg(300, 150, cal, 'January 2027 calendar');

  /* ---------- Mia 家的家事表 ---------- */
  const CH = [['星期一', 'Mom', '客廳'], ['星期三', 'Mia', '浴室'], ['星期五', 'Dad', '臥室']];
  let ch = text(150, 22, 'Mia 家的家事表', {fs: 15, fw: 700})
    + `<rect x='10' y='34' width='280' height='138' rx='10' fill='var(--il-card)' stroke='var(--il-tagline)' stroke-width='1.5'/>`
    + `<rect x='11' y='35' width='278' height='30' rx='9' fill='var(--bluesoft)'/>`
    + line(10, 65, 290, 65) + line(10, 100, 290, 100) + line(10, 136, 290, 136) + line(100, 34, 100, 172) + line(190, 34, 190, 172);
  ['星期', '誰', '打掃哪裡'].forEach((h, i) => { ch += text(55 + 90 * i, 55, h, {fs: 14, fw: 700}); });
  CH.forEach((row, r) => row.forEach((c, i) => { ch += text(55 + 90 * i, 88 + 36 * r, c, {fs: 15, fw: i === 1 ? 700 : 400}); }));
  const CHORE = svg(300, 176, ch, 'chore chart');

  /* ---------- 過年圖：兩排三張 ---------- */
  const CNYITEMS = [NEWYEAR.riceCake, NEWYEAR.lion, NEWYEAR.luckyMoney, NEWYEAR.firecrackers, NEWYEAR.couplet, NEWYEAR.tangerines];
  let cny = '';
  CNYITEMS.forEach((f, i) => {
    const x = 3 + (i % 3) * 112, y = 3 + Math.floor(i / 3) * 104, cx = x + 55;
    cny += card(x, y, 108, 100) + g(cx + 8, y + 54, f(0, 0), ' scale(.75)') + mark(x + 17, y + 17, '甲乙丙丁戊己'[i]);
  });
  const CNY = svg(340, 210, cny, 'Chinese New Year things');

  const DAY = "星期單字", WDAY = "What day is today?", ON = "on + 星期與家事", SUBJ = "科目單字",
    FAV = "What's your favorite subject?", POSS = "所有格 my / your / his / her", OO = "Phonics：o_e / oa / ow",
    UU = "Phonics：u_e / ue / ui", CNYT = "Chinese New Year", READ = "閱讀測驗";
  const BL = "<span class='blank'>　</span>", sp = s => `<span class='spell'>${s}</span>`;

  (window.SETS = window.SETS || []).push({
    grade: 5, subject: "english", key: "2",
    title: "期末考模擬卷（第二份）",
    scope: "Unit 3 A Fun Day、Unit 4 My Favorite Subject、Review 2、Chinese New Year 單字",
    minutes: 40,
    passages: {
      p1: {
        title: "閱讀下面的課表和對話，回答第 35–39 題",
        html: "<p><b>Amy and Max's Class（Amy 和 Max 的班級課表）</b></p>" +
          "<table><tr><th>Day</th><th>第一節</th><th>第二節</th></tr>" +
          "<tr><td>Monday</td><td>Chinese</td><td>music</td></tr>" +
          "<tr><td>Tuesday</td><td>English</td><td>math</td></tr>" +
          "<tr><td>Wednesday</td><td>math</td><td>art</td></tr>" +
          "<tr><td>Thursday</td><td>PE</td><td>English</td></tr>" +
          "<tr><td>Friday</td><td>science</td><td>social studies</td></tr></table>" +
          "<p><b>Amy:</b> Hi, Max. What day is today?<br><b>Max:</b> It's Wednesday. We have art today.<br>" +
          "<b>Amy:</b> Great! Art is my favorite subject. What's your favorite subject?<br>" +
          "<b>Max:</b> My favorite subject is PE. But we don't have PE today.<br>" +
          "<b>Amy:</b> Don't worry. We have PE tomorrow.<br>" +
          "<b>Max:</b> Yes! And my sister Kelly has PE today. Her class has PE on Wednesday and Friday.</p>" +
          "<p class='mute'>（have／has 有…課；great 太好了；don't have 沒有；don't worry 別擔心；tomorrow 明天；sister 姊姊或妹妹；class 班級）</p>"
      }
    },
    questions: [
      // 一、看圖是非題
      { section: "一、看圖是非題：下圖是 Ben 的課表。句子和圖相符打○，不相符打✕（每題 2 分，共 10 分）",
        type: "tf", points: 2, fig: TT, stem: "看下圖：Today is Friday. Ben has PE today.", answer: true,
        topic: WDAY, level: "易", explain: "圖中「今天」標在星期五上面，星期五是 Friday；星期五的第三節是體育（PE），所以對。" },
      { type: "tf", points: 2, fig: TT, stem: "看下圖：Ben has PE on Monday and Thursday.<br>（has 有…課）", answer: false,
        topic: ON, level: "中", explain: "Ben 的體育課（PE）在星期二和星期五（Tuesday and Friday），星期一和星期四沒有體育課。" },
      { type: "tf", points: 2, fig: TT, stem: "看下圖：On Wednesday, Ben has music.", answer: false,
        topic: SUBJ, level: "中", explain: "星期三（Wednesday）是英語和兩節美勞；音樂（music）只在星期一。" },
      { type: "tf", points: 2, fig: TT, stem: "看下圖：Ben's first class today is science.<br>（first class 第一節課；today 今天）", answer: true,
        topic: SUBJ, level: "難", explain: "今天是星期五，星期五的第一節是自然，自然是 science，所以對。" },
      { type: "tf", points: 2, fig: TT, stem: "看下圖：Ben has social studies on Thursday.", answer: true,
        topic: SUBJ, level: "中", explain: "星期四（Thursday）的第二節是社會，社會是 social studies，所以對。" },

      // 二、選擇題
      { section: "二、選擇題：字彙與句型（每題 2 分，共 20 分）",
        type: "single", points: 2, fig: CAL, stem: "下圖是小安家 2027 年 1 月的月曆。媽媽的生日是畫上黃色圓點的那一天，那天是星期幾？",
        options: ["Tuesday", "Thursday", "Friday", "Wednesday"], answer: 1,
        topic: DAY, level: "易", explain: "黃色圓點畫在 14 日，14 日在「四」那一欄，星期四是 Thursday。（Tuesday 是星期二，兩個字很像，要小心。）" },
      { type: "single", points: 2, stem: "小安說：「我每個星期一、三、五都要去游泳。」<br>下面哪一天，小安「不用」去游泳？",
        options: ["Monday", "Wednesday", "Tuesday", "Friday"], answer: 2,
        topic: DAY, level: "中", explain: "小安星期一（Monday）、星期三（Wednesday）、星期五（Friday）去游泳。Tuesday 是星期二，不用去。" },
      { type: "single", points: 2, say: "", stem: "哪一組星期單字的中文意思「都」對？",
        options: ["Tuesday 星期二、Thursday 星期四", "Tuesday 星期四、Thursday 星期二", "Monday 星期三、Wednesday 星期一", "Friday 星期一、Monday 星期五"], answer: 0,
        topic: DAY, level: "中", explain: "Tuesday 是星期二、Thursday 是星期四；Monday 星期一、Wednesday 星期三；Friday 星期五。只有 (A) 兩個都對。" },
      { type: "single", points: 2, fig: TT0, stem: "看下圖的課表。Ben 說：「We have art two times today!」（two times 兩次）<br>今天是星期幾？",
        options: ["It's Monday.", "It's Tuesday.", "It's Wednesday.", "It's Friday."], answer: 2,
        topic: WDAY, level: "中", explain: "課表裡只有星期三有兩節美勞（art），所以今天是星期三：It's Wednesday." },
      { type: "single", points: 2, stem: "阿哲打電話給小晴。<br>阿哲：Is it Friday today?<br>小晴：No, it isn't. It's Thursday.<br>從對話可以知道什麼？",
        options: ["今天是星期五", "今天是星期四", "今天是星期三", "明天是星期四"], answer: 1,
        topic: WDAY, level: "中", explain: "阿哲問「今天是星期五嗎？」小晴回答 No, it isn't. It's Thursday.（不是，今天是星期四），所以今天是星期四（Thursday）。今天不是星期五；明天才是星期五，不是星期四。" },
      { type: "single", points: 2, stem: "Lucy 在操場上跑步、打球。<br>She has " + BL + " now.（now 現在）",
        options: ["music", "art", "science", "PE"], answer: 3,
        topic: SUBJ, level: "易", explain: "在操場跑步、打球是在上體育課，體育是 PE。music 音樂、art 美勞、science 自然。" },
      { type: "single", points: 2, stem: "班上來了新同學 Tina。小安想知道 Tina 最喜歡哪一科，小安應該怎麼問 Tina？",
        options: ["What's your favorite subject?", "What day is today?", "What's her favorite subject?", "Is art her favorite subject?"], answer: 0,
        topic: FAV, level: "中", explain: "小安當面問 Tina，「你的」要用 your：What's your favorite subject? her 是「她的」，用在問別人；What day is today? 是問星期幾。" },
      { type: "single", points: 2, fig: CHORE, stem: "看下圖。Who cleans the bedroom? On what day?<br>（clean 打掃；bedroom 臥室）",
        options: ["Mom, on Monday.", "Mia, on Wednesday.", "Dad, on Friday.", "Dad, on Thursday."], answer: 2,
        topic: ON, level: "中", explain: "表上打掃臥室（bedroom）的是 Dad，在星期五（Friday）：Dad, on Friday. Thursday 是星期四，不對。Mom 星期一打掃客廳，Mia 星期三打掃浴室。" },
      { type: "single", points: 2, stem: "Ben: Is this your book, Lily?<br>Lily: Yes, it's " + BL + " book.",
        options: ["your", "his", "my", "her"], answer: 2,
        topic: POSS, level: "中", explain: "Lily 在說自己的書，「我的」用 my：Yes, it's my book. your 是「你的」，his、her 是在說別人。" },
      { type: "single", points: 2, stem: "過年時，媽媽在桌上擺了一盤橘子，象徵大吉大利。「橘子」的英文是哪一個？",
        options: ["grapes", "tangerines", "guavas", "papayas"], answer: 1,
        topic: CNYT, level: "易", explain: "過年擺的橘子是 tangerines。grapes 葡萄、guavas 芭樂、papayas 木瓜。" },

      // 三、填代號題
      { section: "三、填代號題（每題 4 分，共 12 分）",
        type: "code", points: 4, wide: true,
        stem: "Ken 和 Lulu 在校車上聊天。選出適當的句子，填入代號。（有兩個用不到）<br>" +
          "Ken: Hi, Lulu. ①<br>Lulu: It's Friday. We have PE today!<br>Ken: ②<br>Lulu: ③ I love PE! Oh, look! That's your sister, Amy. ④<br>Ken: Her favorite subject is art.<br>（love 非常喜歡；look 你看）",
        bank: ["What day is today?", "Is PE your favorite subject?", "Yes, it is.", "What's your favorite subject?", "No, it isn't.", "What's her favorite subject?"],
        blanks: ["①", "②", "③", "④"], answer: ["甲", "乙", "丙", "己"],
        topic: FAV, level: "中", explain: "① Lulu 回答 It's Friday.，所以 Ken 問 What day is today?（甲）。② Lulu 用 Yes 或 No 回答，所以問的是 Is PE your favorite subject?（乙）。③ Lulu 接著說 I love PE!，所以是 Yes, it is.（丙）。④ Ken 回答 Her favorite subject is art.，所以 Lulu 問的是妹妹 Amy：What's her favorite subject?（己）。" },
      { type: "code", points: 4, fig: CNY, marks: "甲乙丙丁戊己",
        stem: "過年到了！下面每一句話，配上哪一張圖最適合？填入代號。（有兩張圖用不到）<br>（listen 你聽；loud 大聲；gives 給；put up 貼；sweet 甜的）",
        blanks: ["Listen! The firecrackers are loud.", "Grandma gives me lucky money.", "We put up a spring couplet on the door.", "We eat rice cake. It's sweet."], answer: ["丁", "丙", "戊", "甲"],
        topic: CNYT, level: "易", explain: "firecrackers 鞭炮是丁；lucky money 紅包是丙；spring couplet 春聯是戊；rice cake 年糕是甲。乙是舞獅、己是橘子（tangerines），沒有用到。" },
      { type: "code", points: 4, multi: true, wide: true,
        stem: "老師請大家檢查下面的句子，看畫線的所有格有沒有用對。把句子分成兩類，填入代號。",
        bank: ["Ken is a boy. <u>His</u> favorite subject is PE.", "Amy and I like art. <u>Their</u> favorite subject is art.", "Lisa is a girl. <u>Her</u> favorite subject is music.",
          "You like social studies. <u>Your</u> favorite subject is social studies.", "Ben and Sam like science. <u>Our</u> favorite subject is science.", "I like English. <u>My</u> favorite subject is English."],
        blanks: ["所有格用對了", "所有格用錯了"], answer: ["甲丙丁己", "乙戊"],
        topic: POSS, level: "難", explain: "Ken 是男生用 His（對）；Lisa 是女生用 Her（對）；you 的所有格是 Your（對）；I 的所有格是 My（對）。Amy and I 是「我們」，要用 Our，不是 Their（錯）；Ben and Sam 是「他們」，要用 Their，不是 Our（錯）。" },

      // 四、字母拼讀
      { section: "四、字母拼讀（每題 2 分，共 10 分）",
        type: "single", points: 2, stem: "小安把字卡放進「長母音 o」的盒子裡，哪一張放錯了？",
        options: ["soap", "nose", "slow", "top"], answer: 3,
        topic: OO, level: "易", explain: "soap（oa）、nose（o_e）、slow（ow）都念長母音 o；top 沒有魔法 e，o 念短母音，放錯了。" },
      { type: "single", points: 2, stem: "The goat in the boat likes the snow.<br>這句話裡，念長母音 o 的字有幾個？",
        options: ["1 個", "2 個", "3 個", "4 個"], answer: 2,
        topic: OO, level: "中", explain: "goat（oa）、boat（oa）、snow（ow）都念長母音 o，共 3 個。The、in、likes 都沒有長母音 o。" },
      { type: "single", points: 2, stem: "哪一個字的母音念 [u]，而且拼法是 ui？",
        options: ["true", "rule", "juice", "cute"], answer: 2,
        topic: UU, level: "中", explain: "juice 的 ui 念 [u]。true（ue）、rule（u_e）也念 [u]，但拼法不是 ui；cute 的 u_e 念 [ju]。" },
      { type: "code", points: 2, multi: true, stem: "依照母音的念法，把字分成兩類，填入代號。",
        bank: ["bus", "juice", "sun", "true", "rule", "nut"],
        blanks: ["念 [u]，和 blue 一樣", "念短母音 u，和 cup 一樣"], answer: ["乙丁戊", "甲丙己"],
        topic: UU, level: "易", explain: "juice（ui）、true（ue）、rule（u_e）都念 [u]；bus、sun、nut 沒有魔法 e，u 念短母音，和 cup 一樣。" },
      { type: "single", points: 2, stem: "小安說：「同一個音，一定只有一種拼法。」下面哪一組字，可以證明小安說錯了？",
        options: ["blue 和 fruit", "cup 和 cute", "hot 和 home", "bus 和 sun"], answer: 0,
        topic: UU, level: "難", explain: "blue 的 ue 和 fruit 的 ui 都念 [u]，同一個音有兩種拼法，所以小安說錯了。cup 和 cute、hot 和 home 是不同的音；bus 和 sun 是同一個音、同一種拼法，都不能證明。" },

      // 五、拼字
      { section: "五、拼字：依照提示，寫出完整的英文單字（每題 2 分，共 16 分）",
        type: "fill", points: 2, stem: "Friday 的後一天：" + sp("Sa _ _ _ _ _ _") + "（共 8 個字母）", answer: ["Saturday|turday"], say: "Saturday",
        topic: DAY, level: "中", explain: "Friday（星期五）的後一天是星期六 Saturday：S-a-t-u-r-d-a-y。第一個字母要大寫。" },
      { type: "fill", points: 2, stem: "A: Is it Saturday today?<br>B: No, it isn't. It's " + sp("S _ _ _ _ _") + ".（星期日，共 6 個字母）", answer: ["Sunday|unday"], say: "No, it isn't. It's Sunday.",
        topic: DAY, level: "易", explain: "星期日 Sunday：S-u-n-d-a-y。第一個字母要大寫。" },
      { type: "fill", points: 2, stem: "國語課：We read stories in " + sp("Ch _ n _ s _") + " class.（共 7 個字母；read stories 讀故事）", answer: ["Chinese|iee"], say: "We read stories in Chinese class.",
        topic: SUBJ, level: "中", explain: "國語 Chinese：C-h-i-n-e-s-e。語言的名字第一個字母要大寫。" },
      { type: "fill", points: 2, stem: "數學課：We learn numbers in " + sp("m _ _ h") + " class.（共 4 個字母；learn numbers 學數字）", answer: ["math|at"], say: "We learn numbers in math class.",
        topic: SUBJ, level: "易", explain: "數學 math：m-a-t-h，th 要咬舌頭。" },
      { type: "fill", points: 2, stem: "客廳：Mom cleans the " + sp("l _ v _ n g") + " room on Monday.（共 6 個字母；clean 打掃）", answer: ["living|ii|living room|ii room"], say: "Mom cleans the living room on Monday.",
        topic: ON, level: "中", explain: "客廳是 living room，living：l-i-v-i-n-g，兩個空格都是 i。" },
      { type: "fill", points: 2, stem: "舞獅：" + sp("l _ _ n") + " dance（共 4 個字母）", answer: ["lion|io|lion dance|io dance"], say: "lion dance",
        topic: CNYT, level: "易", explain: "舞獅是 lion dance，lion 是獅子：l-i-o-n。" },
      { type: "fill", points: 2, stem: "外套：" + sp("c _ _ t") + "（共 4 個字母，母音念長母音 o）", answer: ["coat|oa"], say: "coat",
        topic: OO, level: "易", explain: "外套 coat：c-o-a-t，oa 念長母音 o，和 boat 一樣。" },
      { type: "fill", points: 2, stem: "長笛：" + sp("fl _ t _") + "（共 5 個字母，母音念 [u]）", answer: ["flute|ue"], say: "flute",
        topic: UU, level: "中", explain: "長笛 flute：f-l-u-t-e，u_e 念 [u]，和 June 一樣，最後的 e 不發音。" },

      // 六、句型重組
      { section: "六、句型重組：把字詞排成正確的句子，寫在框內（每題 4 分，共 12 分）",
        type: "fill", points: 4, stem: "Saturday ／ today ／ Is ／ ?<br>（今天是星期六嗎？）",
        answer: ["Is today Saturday?|Is Saturday today?"],
        topic: WDAY, level: "易", explain: "問「今天是星期…嗎？」用 Is today …?：Is today Saturday?　回答用 Yes, it is. 或 No, it isn't." },
      { type: "fill", points: 4, stem: "Tom: My favorite subject is music.<br>Amy: Me, too! 我也是！（把 Amy 接下來的話排好）<br>subject ／ My ／ music ／ favorite ／ is ／ too ／ , ／ .",
        answer: ["My favorite subject is music, too.|My favorite subject is music too.|My favorite subject is music，too.|Music is my favorite subject, too.|Music is my favorite subject too.|Music is my favorite subject，too."],
        topic: FAV, level: "難", explain: "Amy 說自己，用 My：My favorite subject is music, too.（我最喜歡的科目也是音樂。）too（也）放在句尾，前面加逗號。" },
      { type: "fill", points: 4, stem: "（Amy 和 Ben 一起說）<br>bedroom ／ We ／ our ／ clean ／ on Sunday ／ .",
        answer: ["We clean our bedroom on Sunday.|On Sunday, we clean our bedroom.|On Sunday we clean our bedroom.|On Sunday，we clean our bedroom."],
        topic: POSS, level: "中", explain: "「我們星期日打掃我們的臥室。」：We clean our bedroom on Sunday.　所有格 our 放在 bedroom 前面，on Sunday 放在句尾。" },

      // 七、閱讀測驗
      { section: "七、閱讀測驗（每題 4 分，共 20 分）",
        type: "single", points: 4, passage: "p1", say: "", stem: "Amy 和 Max 這個星期哪一天有體育課？",
        options: ["星期二", "星期三", "星期四", "星期五"], answer: 2,
        topic: READ, level: "中", explain: "課表上 PE 只在 Thursday（星期四）。Amy 也說 We have PE tomorrow.，今天星期三，明天就是星期四。星期三和星期五是 Kelly 班上的體育課。" },
      { type: "single", points: 4, passage: "p1", say: "", stem: "誰最喜歡美勞課？",
        options: ["Amy", "Max", "Kelly", "Amy 和 Max"], answer: 0,
        topic: READ, level: "易", explain: "Amy 說 Art is my favorite subject.（美勞是我最喜歡的科目）。Max 最喜歡的是 PE；文章沒有說 Kelly 最喜歡什麼。" },
      { type: "single", points: 4, passage: "p1", say: "", stem: "Max 說今天是星期三。今天他們班的第一節是什麼課？",
        options: ["美勞", "數學", "英語", "體育"], answer: 1,
        topic: READ, level: "易", explain: "課表的 Wednesday 那一列，第一節是 math（數學），第二節才是 art（美勞）。" },
      { type: "single", points: 4, passage: "p1", stem: "Which sentence is true?（true 正確的）", wide: true,
        options: ["Max has science on Monday.", "Kelly is Amy's sister.", "Max's favorite subject is art.", "Amy's class has English on Tuesday and Thursday."], answer: 3,
        topic: READ, level: "中", explain: "課表上 English 在 Tuesday 的第一節和 Thursday 的第二節，所以 (D) 對。星期一是 Chinese 和 music，沒有 science；Kelly 是 Max 的姊妹（my sister）；Max 最喜歡的是 PE。" },
      { type: "single", points: 4, passage: "p1",
        stem: "Max 把對話整理成筆記（Take Notes）。下表「?」的地方應該寫什麼？<table><tr><th>Who</th><th>has PE on …</th></tr><tr><td>Max's class</td><td>Thursday</td></tr><tr><td>Kelly's class</td><td>?</td></tr></table>",
        options: ["Wednesday and Friday", "Thursday", "Wednesday and Thursday", "Tuesday and Friday"], answer: 0,
        topic: READ, level: "難", explain: "Max 說妹妹 Kelly 的班 Her class has PE on Wednesday and Friday.，所以填 Wednesday and Friday。Thursday 是 Max 班上的體育課。" }
    ]
  });
})();
