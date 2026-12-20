(function () {
  const A = window.ART, {svg, text, shadow, O} = A;
  const sc = (x, y, s, body) => `<g transform='translate(${x} ${y}) scale(${s})'>${body}</g>`;

  /* 小圖示（中心在 0,0，用 sc 放大、移動） */
  const carrot = `<path d='M-2 -11 q-9 -5 -9 -12 q8 1 10 8 q-1 -8 3 -11 q4 4 1 12 q3 -6 9 -6 q-1 7 -8 10z' fill='#43a047' stroke='${O}' stroke-width='1.2'/><path d='M-9 -9 q9 -6 18 0 q0 15 -9 30 q-9 -15 -9 -30z' fill='#ff8f3a' stroke='${O}' stroke-width='1.8'/><path d='M-7 -1 h6 M7 4 h-6 M-4 9 h5' stroke='#c75f14' stroke-width='1.5'/>`;
  const tomato = `<circle cx='0' cy='0' r='13' fill='#ef5350' stroke='${O}' stroke-width='1.8'/><path d='M-7 -11 l4 3 l3 -5 l3 5 l4 -3 l-2 6 h-10z' fill='#43a047' stroke='${O}' stroke-width='1.2'/><circle cx='-5' cy='-1' r='2.6' fill='#fff' opacity='.5'/>`;
  const banana = `<path d='M-15 -8 q2 20 22 18 q7 -1 9 -6 q-18 4 -25 -14z' fill='#ffd83d' stroke='${O}' stroke-width='1.6'/><path d='M-15 -8 l0 -4 l5 -1 l1 3z' fill='#8a6a2a' stroke='${O}' stroke-width='1.2'/><path d='M-10 -2 q5 12 18 11' fill='none' stroke='#e0a400' stroke-width='1.2'/>`;
  const apple = A.apple(0, 0, 13);
  const egg = A.egg(0, 1, 1.1);
  const peach = `<circle cx='0' cy='0' r='13' fill='#ffab91' stroke='${O}' stroke-width='1.8'/><path d='M0 -13 q-5 13 0 26' fill='none' stroke='#e57373' stroke-width='1.6'/><path d='M0 -13 q6 -8 12 -4 q-6 6 -12 4z' fill='#4caf50' stroke='${O}' stroke-width='1.2'/>`;
  const candy = `<path d='M-14 0 l-10 -8 v16z M14 0 l10 -8 v16z' fill='#ff7aa2' stroke='${O}' stroke-width='1.6'/><ellipse cx='0' cy='0' rx='15' ry='11' fill='#ff7aa2' stroke='${O}' stroke-width='1.8'/><path d='M-6 -10 q6 10 0 20 M4 -10 q6 10 0 20' fill='none' stroke='#fff' stroke-width='2' opacity='.8'/>`;
  const cookie = `<circle cx='0' cy='0' r='13' fill='#e0a668' stroke='${O}' stroke-width='1.8'/>` + [[-5, -4], [4, -6], [5, 4], [-4, 5], [0, 0]].map(([a, b]) => `<circle cx='${a}' cy='${b}' r='1.8' fill='#6b4423'/>`).join('');
  const hotdog = `<rect x='-16' y='-8' width='32' height='17' rx='8' fill='#f0b25a' stroke='${O}' stroke-width='1.6'/><rect x='-19' y='-4' width='38' height='8' rx='4' fill='#d9583f' stroke='${O}' stroke-width='1.6'/><path d='M-13 0 q3 -4 6 0 t6 0 t6 0 t6 0' fill='none' stroke='#ffd24d' stroke-width='2'/>`;
  const sandwich = `<polygon points='-15,10 15,10 0,-12' fill='#f7d79a' stroke='${O}' stroke-width='1.6'/><path d='M-12 6 h24' stroke='#7cc35b' stroke-width='3'/><path d='M-9 1 h18' stroke='#ef5350' stroke-width='2.5'/>`;
  const pizza = `<path d='M-14 -8 L0 14 L14 -8z' fill='#ffd24d' stroke='${O}' stroke-width='1.6'/><path d='M-16 -8 q0 -6 6 -6 h20 q6 0 6 6 q0 3 -4 3 h-24 q-4 0 -4 -3z' fill='#d99a5b' stroke='${O}' stroke-width='1.6'/><circle cx='-4' cy='-.5' r='2.8' fill='#e8434f' stroke='${O}' stroke-width='1'/><circle cx='5' cy='-1' r='2.4' fill='#e8434f' stroke='${O}' stroke-width='1'/><circle cx='0' cy='6' r='2.2' fill='#e8434f' stroke='${O}' stroke-width='1'/>`;
  const noodles = A.bowl(0, 0, '', false) + `<ellipse cx='0' cy='0' rx='34' ry='9' fill='#ffe9a8' stroke='${O}' stroke-width='1.8'/><path d='M-24 0 q6 -6 12 0 t12 0 t12 0 t10 0 M-18 4 q6 -5 12 0 t12 0 t10 0' fill='none' stroke='#d79a00' stroke-width='1.8'/><path d='M4 -2 L28 -34 M12 -2 L36 -32' stroke='#a8643c' stroke-width='3'/>`;
  const soup = `<path d='M-10 -11 q-6 -7 0 -14 M8 -11 q-6 -7 0 -14' fill='none' stroke='var(--mute)' stroke-width='2'/>` + A.bowl(0, 0, '', false) + `<ellipse cx='0' cy='0' rx='34' ry='8' fill='#ff9a4d' stroke='${O}' stroke-width='1.8'/><circle cx='-12' cy='0' r='3' fill='#4caf50'/><circle cx='10' cy='-1' r='3' fill='#4caf50'/><circle cx='0' cy='3' r='2.5' fill='#fff3cf'/>`;
  const table = (w, y) => `<rect x='4' y='${y}' width='${w - 8}' height='14' rx='5' fill='#d9a066' stroke='${O}' stroke-width='1.6'/><rect x='8' y='${y + 3}' width='${w - 16}' height='3' rx='1.5' fill='#fff' opacity='.35'/>`;
  /* 淺木色托盤，東西平放在上面，方便數 */
  const tray = (x, y, w, h) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='12' fill='#d9a066' stroke='${O}' stroke-width='1.8'/><rect x='${x + 5}' y='${y + 5}' width='${w - 10}' height='${h - 10}' rx='8' fill='#f7e6c8' stroke='${O}' stroke-width='1'/>`;
  const card = (w, h, c) => `<rect x='10' y='10' width='${w - 16}' height='${h - 12}' rx='14' fill='#000' opacity='.1'/><rect x='6' y='5' width='${w - 16}' height='${h - 12}' rx='14' fill='var(--il-card)' stroke='${O}' stroke-width='2'/>${c ? `<path d='M6 19 q0 -14 14 -14 h${w - 44} q14 0 14 14 v24 h-${w - 16}z' fill='${c}' stroke='${O}' stroke-width='2'/>` : ''}`;
  /* 代號圓牌 */
  const mark = (x, y, t) => `<circle cx='${x}' cy='${y}' r='12' fill='var(--il-card)' stroke='${O}' stroke-width='1.8'/>` + text(x, y + 5, t, {fs: 14, fw: 700});

  /* 第 1 題：三杯果汁 */
  const JUICE = svg(300, 100, table(300, 76) + [52, 132, 212].map(x => shadow(x + 18, 76, 20, 3) + A.glass(x, 19, '#ffb347')).join(''), 'drinks on a table');
  /* 第 11 題：Amy 蛋 4、蘋果 1；Ben 蛋 3、蘋果 3 */
  const TWO = svg(340, 140, tray(6, 6, 158, 100) + tray(176, 6, 158, 100)
    + [32, 66, 100, 134].map(x => sc(x, 34, 1.1, egg)).join('') + sc(85, 80, 1.1, apple)
    + [212, 255, 298].map(x => sc(x, 34, 1.1, egg) + sc(x, 80, 1.1, apple)).join('')
    + text(85, 128, 'Amy', {fs: 16, fw: 700}) + text(255, 128, 'Ben', {fs: 16, fw: 700}), 'two baskets');
  /* 第 16 題：健康飲食海報 */
  const POSTER = svg(340, 170, `<rect x='6' y='6' width='160' height='156' rx='14' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/><rect x='174' y='6' width='160' height='156' rx='14' fill='var(--redsoft)' stroke='var(--red)' stroke-width='2'/>`
    + text(86, 34, 'Eat more', {fs: 18, fw: 900}) + text(254, 34, 'Eat less', {fs: 18, fw: 900})
    + sc(48, 78, 1.2, carrot) + sc(120, 76, 1.3, apple) + text(48, 124, 'carrots', {fs: 14}) + text(120, 124, 'apples', {fs: 14})
    + sc(214, 78, 1.1, candy) + sc(292, 78, 1.3, cookie) + text(214, 124, 'candy', {fs: 14}) + text(292, 124, 'cookies', {fs: 14})
    + text(254, 150, '?', {fs: 18, fw: 900}), 'food poster');
  /* 第 17 題：食物圖卡，附英文 */
  const pic = (body, name) => svg(120, 120, body + text(60, 112, name, {fs: 16, fw: 700}), name);
  const F_RICE = pic(sc(60, 44, 1, A.bowl(0, 0)), 'rice');
  const F_EGG = pic(sc(60, 50, 2, egg), 'egg');
  const F_MILK = pic(A.carton(39, 16), 'milk');
  const F_WATER = pic(A.bottle(43, 10, '#bfe3ff', 74) + `<path d='M60 50 q-6 8 0 11 q6 -3 0 -11z' fill='#4f8fe8'/>`, 'water');
  const F_CARROT = pic(sc(60, 52, 1.7, carrot), 'carrot');
  const F_APPLE = pic(sc(60, 54, 2, apple), 'apple');
  /* 第 19 題：菜市場五個籃子 甲 紅蘿蔔 3、乙 番茄 5、丙 香蕉 5、丁 番茄 3、戊 紅蘿蔔 5 */
  const row5 = (x, ic, n, s) => (n === 3 ? [[26, 38], [58, 38], [90, 38]] : [[26, 32], [58, 32], [90, 32], [42, 72], [74, 72]]).map(([a, b]) => sc(x[0] + a - 3, x[1] + b + (n === 3 ? 14 : 4), s, ic)).join('');
  const stall = (x, y, ic, n, s, m) => tray(x, y, 110, 106) + row5([x, y], ic, n, s) + mark(x + 55, y + 122, m);
  const MARKET = svg(350, 286, stall(4, 4, carrot, 3, .9, '甲') + stall(120, 4, tomato, 5, 1, '乙') + stall(236, 4, banana, 5, .95, '丙')
    + stall(62, 146, tomato, 3, 1, '丁') + stall(178, 146, carrot, 5, .8, '戊'), 'five baskets');
  /* 第 36、37 題：單點與套餐（價錢不可改） */
  const COMBO = svg(340, 254, card(340, 254, '#2e9b5a') + text(168, 31, 'Star Snack Bar　MENU', {fs: 18, fw: 900, c: '#fff'})
    + [[hotdog, 'hot dog', 45], [sandwich, 'sandwich', 50], [sc(-7, -13, .42, A.bottle(0, 0, '#ffb347', 64)), 'juice', 35], [sc(-9, -13, .43, A.carton(0, 0)), 'milk', 30]].map(([ic, n, p], i) => { const y = 70 + i * 30; return sc(38, y - 5, .85, ic) + text(70, y, n, {a: 'start', fs: 16, fw: 700}) + `<line x1='${80 + A.tw(n, 16)}' y1='${y - 4}' x2='262' y2='${y - 4}' stroke='var(--il-tagline)' stroke-width='2' stroke-dasharray='2 5'/>` + text(314, y, `$${p}`, {a: 'end', fs: 16, fw: 700}); }).join('')
    + `<rect x='16' y='176' width='304' height='58' rx='10' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='1.5'/>`
    + text(28, 200, 'Set 1: hot dog + juice', {a: 'start', fs: 15, fw: 700}) + text(312, 200, '$65', {a: 'end', fs: 16, fw: 900})
    + text(28, 224, 'Set 2: sandwich + milk', {a: 'start', fs: 15, fw: 700}) + text(312, 224, '$70', {a: 'end', fs: 16, fw: 900}), 'menu');

  const T_Y = "Phonics：字尾 y", T_OI = "Phonics：oi / oy", T_OU = "Phonics：ou / ow",
    T_C = "可數食物與複數", T_U = "不可數食物與量詞", T_HM = "How many / How much",
    T_SA = "some / any", T_SHOP = "購物對話與價錢", T_HE = "Topic 2 健康飲食";
  const sp = s => `<span class='spell'>${s}</span>`;

  (window.SETS = window.SETS || []).push({
    grade: 6, subject: "english", key: "4",
    title: "期末考模擬卷（第四份）",
    scope: "Phonics Fun 3–5、Topic 2 Healthy Eating、Lesson 3–4（可數／不可數食物、購物）",
    minutes: 40,
    passages: {
      p1: {
        title: "閱讀下面的文章，回答第 38–42 題",
        html: `<p><b>From the Farm to the Table</b></p>
<p>This weekend, Nick is at his grandpa's farm. At five o'clock in the morning, they pick（採收） tomatoes and carrots. "It's so early!" says Nick. "Yes, but fresh（新鮮的） vegetables taste good," says Grandpa.</p>
<p>At seven, they put the vegetables in ten boxes and drive to the market. A woman wants some carrots. "They're 20 dollars a bag," says Nick. She buys three bags.</p>
<p>At eleven, there are only two boxes of tomatoes on the table. Grandpa gives one box to a school, and they take the other box home.</p>
<p>For lunch, Grandpa cooks tomatoes and eggs. Nick never eats tomatoes at home, but today he eats two big plates. "Grandpa, can I take some tomatoes to my mom?" he asks.</p>`
      }
    },
    questions: [
      // 一、是非題
      { section: "一、是非題：對的打 ○，不對的打 ✕（每題 2 分，共 10 分）", type: "tf", points: 2, topic: T_U, level: "易", fig: JUICE,
        stem: "看下圖，這句話和圖相符，而且寫得對嗎？<br>There are three glasses of juice on the table.", answer: true,
        explain: "桌上有 3 杯果汁。玻璃杯的複數是 glasses，juice 不可數，不加 s，句子正確。" },
      { type: "tf", points: 2, topic: T_C, level: "中",
        stem: "這個句子寫得對嗎？<br>We have two box of eggs at home.", answer: false,
        explain: "兩盒要用複數，box 字尾是 x，加 es：two boxes of eggs。" },
      { type: "tf", points: 2, topic: T_HM, level: "中",
        stem: "這個句子寫得對嗎？<br>How much water is in the bottle?", answer: true,
        explain: "water 不可數，問有多少水用 How much，動詞用 is，句子正確。" },
      { type: "tf", points: 2, topic: T_SA, level: "易",
        stem: "這個句子寫得對嗎？<br>We have any oranges for lunch.", answer: false,
        explain: "這是肯定句，表示「有一些」要用 some：We have some oranges for lunch." },
      { type: "tf", points: 2, topic: T_SHOP, level: "中",
        stem: "下面對話裡，B 的回答寫得對嗎？<br>A: How much is the pizza?<br>B: It has 90 dollars.", answer: false,
        explain: "說價錢要用 be 動詞：It's 90 dollars. It has … 是「它有……」的意思。" },

      // 二、字母拼讀
      { section: "二、字母拼讀選擇題（每題 2 分，共 10 分）", type: "single", points: 2, topic: T_Y, level: "中", wide: true,
        stem: "把 fly、spy、lucky、party 這四個字，依照字尾 y 的發音分成兩組。哪一種分法正確？",
        options: ["fly, lucky ／ spy, party", "fly, party ／ spy, lucky", "fly, spy ／ lucky, party", "fly ／ spy, lucky, party"], answer: 2,
        explain: "fly、spy 只有一個音節，y 唸 /aɪ/；lucky（幸運的）、party 有兩個音節，y 唸 /i/。" },
      {"type":"single","points":2,"topic":"Phonics：字尾 y","level":"易","say":"Why is the lady so busy and hungry?","stem":"唸唸看：Wh<u>y</u> is the lad<u>y</u> so bus<u>y</u> and hungr<u>y</u>?<br>哪一個畫線部分的發音和其他三個<b>不同</b>？","options":["Wh<u>y</u>","lad<u>y</u>","bus<u>y</u>","hungr<u>y</u>"],"answer":0,"explain":"Why 只有一個音節，y 唸 /aɪ/；lady、busy、hungry 都有兩個音節，y 唸 /i/。"},
      { type: "single", points: 2, topic: T_OI, level: "易", say: "",
        stem: "I give a new t___ to the b___ .（我送一個新玩具給那個男孩。）<br>兩個空格要填<b>一樣</b>的字母，是哪一組？",
        options: ["oi", "ou", "ow", "oy"], answer: 3,
        explain: "玩具是 toy，男孩是 boy。/ɔɪ/ 的聲音在字的最後面，拼成 oy。" },
      { type: "single", points: 2, topic: T_OU, level: "易",
        stem: "n<u>ow</u> 和哪一個字<b>押韻</b>（字尾的聲音一樣）？",
        options: ["sn<u>ow</u>", "c<u>ow</u>", "l<u>ow</u>", "b<u>oy</u>"], answer: 1,
        explain: "now 和 cow 的 ow 都唸 /aʊ/，所以押韻。snow、low 的 ow 唸 /o/，boy 的 oy 唸 /ɔɪ/。" },
      { type: "single", points: 2, topic: T_OU, level: "中", say: "The brown owl is in the snow near our house.",
        stem: "唸唸看：The br<u>ow</u>n <u>ow</u>l is in the sn<u>ow</u> near our h<u>ou</u>se.（owl 貓頭鷹）<br>哪一個畫線部分的發音和其他三個<b>不同</b>？",
        options: ["br<u>ow</u>n", "<u>ow</u>l", "sn<u>ow</u>", "h<u>ou</u>se"], answer: 2,
        explain: "snow 的 ow 唸 /o/；brown、owl 的 ow 和 house 的 ou 都唸 /aʊ/。" },

      // 三、選擇題
      { section: "三、選擇題（每題 2 分，共 12 分）", type: "single", points: 2, topic: T_C, level: "易", fig: TWO,
        stem: "Look at the picture. Which sentence is right?",
        options: ["Amy has three eggs.", "Amy has one apple.", "Ben has four eggs.", "Ben has one apple."], answer: 1,
        explain: "Amy 有 4 顆蛋、1 顆蘋果；Ben 有 3 顆蛋、3 顆蘋果。只有 Amy has one apple. 和圖相符。" },
      { type: "single", points: 2, topic: T_HM, level: "中",
        stem: "下面的空格，哪一個<b>不能</b>填 How many？",
        options: ["______ eggs do you have?", "______ soup do you want?", "______ girls are there?", "______ apples does he eat?"], answer: 1,
        explain: "soup 不可數，要用 How much soup。eggs、girls、apples 都是可數複數，用 How many。" },
      { type: "single", points: 2, topic: T_SA, level: "中",
        stem: "Mom: Do we have ______ milk at home?<br>Ken: No. But we have ______ juice.",
        options: ["any / some", "some / any", "any / a", "a / some"], answer: 0,
        explain: "第一句是問句，問有沒有用 any milk；第二句是肯定句，用 some juice。milk 和 juice 不可數，不能用 a。" },
      { type: "single", points: 2, topic: T_SA, level: "易",
        stem: "There is an ______ on the chair.",
        options: ["banana", "hot dog", "orange", "carrot"], answer: 2,
        explain: "前面是 an，後面的字開頭要是母音：an orange。banana、hot dog、carrot 開頭都是子音，要用 a。" },
      { type: "single", points: 2, topic: T_U, level: "中",
        stem: "There are four people in Lily's family. Everyone eats one piece of pizza. They need ______.",
        options: ["four pieces of pizza", "four piece of pizzas", "a piece of pizza", "four pizza of pieces"], answer: 0,
        explain: "四個人各吃一片，一共四片。片數用複數 pieces：four pieces of pizza。" },
      { type: "single", points: 2, topic: T_HE, level: "易", fig: POSTER,
        stem: "下圖是一張健康飲食海報。Which food can we put in the “Eat less” box?",
        options: ["tomatoes", "French fries", "milk", "bananas"], answer: 1,
        explain: "Eat less 是「少吃一點」。French fries（薯條）是油炸的，又油又鹹，要少吃。番茄、牛奶、香蕉都是健康的食物。" },

      // 四、填代號題
      { section: "四、填代號題：看圖或選項，把代號填進去（每題 4 分，共 12 分）", type: "code", points: 4, topic: T_U, level: "中", multi: true, say: "rice, egg, milk, water, carrot, apple",
        stem: "看卡片上的英文字，分成可數名詞和不可數名詞兩組，填入代號。",
        bank: [F_RICE, F_EGG, F_MILK, F_WATER, F_CARROT, F_APPLE],
        blanks: ["不可數名詞", "可數名詞"], answer: ["甲丙丁", "乙戊己"],
        explain: "rice、milk、water（甲丙丁）不能一個一個數，是不可數名詞。egg、carrot、apple（乙戊己）可以一個一個數，是可數名詞，複數加 s。" },
      { type: "code", points: 4, topic: T_SHOP, level: "易", multi: true, wide: true, say: "",
        stem: "在披薩店裡，下面的話是誰說的？把代號分成兩組。",
        bank: ["How much is it?", "Here's your pizza. It's 80 dollars.", "I'd like a small pizza, please.", "Can I help you?", "Here's 20 dollars back."],
        blanks: ["店員（clerk）說的", "客人說的"], answer: ["乙丁戊", "甲丙"],
        explain: "店員招呼客人（丁）、把披薩拿給客人並說價錢（乙）、找錢（戊）。客人點餐（丙）、問價錢（甲）。" },
      { type: "code", points: 4, topic: T_C, level: "易", fig: MARKET, marks: "甲乙丙丁戊",
        stem: "下圖是市場裡的五個籃子。每一句話說的是哪一個籃子？填入代號。（有一個用不到）",
        blanks: ["There are three tomatoes in it.", "There are five carrots in it.", "There are five bananas in it.", "There are three carrots in it."], answer: ["丁", "戊", "丙", "甲"],
        say: "There are three tomatoes in it. There are five carrots in it. There are five bananas in it. There are three carrots in it.",
        explain: "3 顆番茄是丁，5 根紅蘿蔔是戊，5 根香蕉是丙，3 根紅蘿蔔是甲。乙有 5 顆番茄，用不到。" },

      // 五、拼字
      { section: "五、拼字填充：依照中文意思，寫出完整的英文單字（每題 2 分，共 16 分）", type: "fill", points: 2, topic: T_OI, level: "易",
        stem: "（說話、唱歌的）聲音：" + sp("v _ _ c e") + "（提示：oi 或 oy）", answer: ["voice"], say: "voice",
        explain: "/ɔɪ/ 的聲音在字的中間，用 oi：voice。" },
      { type: "fill", points: 2, topic: T_Y, level: "易",
        stem: "天空：" + sp("s _ _"), answer: ["sky"], say: "sky",
        explain: "天空是 sky。只有一個音節，字尾 y 唸 /aɪ/。" },
      { type: "fill", points: 2, topic: T_OU, level: "易",
        stem: "嘴巴：" + sp("m _ _ t h") + "（提示：ou 或 ow）", answer: ["mouth"], say: "mouth",
        explain: "嘴巴是 mouth，/aʊ/ 的聲音在字的中間，這裡拼成 ou。" },
      { type: "fill", points: 2, topic: T_U, level: "易",
        stem: "茶：" + sp("t _ _"), answer: ["tea"], say: "tea",
        explain: "茶是 tea，ea 唸 /i/，不可數名詞，不加 s。" },
      { type: "fill", points: 2, topic: T_U, level: "中",
        stem: "一碗飯：a " + sp("b _ _ l") + " of rice", answer: ["bowl|a bowl of rice"], say: "a bowl of rice",
        explain: "碗是 bowl：a bowl of rice。這裡的 ow 唸 /o/，不是 /aʊ/。" },
      { type: "fill", points: 2, topic: T_C, level: "難",
        stem: "七顆桃子：seven " + sp("p _ _ c h _ _"), answer: ["peaches|seven peaches"], say: "seven peaches",
        explain: "桃子是 peach，字尾是 ch，複數加 es：peaches。" },
      { type: "fill", points: 2, topic: T_C, level: "中",
        stem: "他想要兩個漢堡。He wants two " + sp("h _ m b _ r g _ r _") + " .", answer: ["hamburgers|two hamburgers"], say: "He wants two hamburgers.",
        explain: "漢堡是 hamburger，two 後面要用複數，加 s 變 hamburgers。" },
      { type: "fill", points: 2, topic: T_HE, level: "中",
        stem: "這塊蛋糕太甜了。This cake is too " + sp("s w _ _ t") + " .", answer: ["sweet"], say: "This cake is too sweet.",
        explain: "甜的是 sweet，中間有兩個 e，唸 /i/。" },

      // 六、對話選擇
      {"section":"六、對話選擇：選出最適合的句子（每題 2 分，共 10 分）","type":"single","points":2,"topic":"some / any","level":"中","wide":true,"stem":"（番茄都賣完了，店裡只剩紅蘿蔔。）<br>Nina: I'd like some tomatoes, please.<br>Clerk: I'm sorry. ______","options":["We have some tomatoes.","I don't like tomatoes.","We only have some carrots today.","They're on the table."],"answer":2,"explain":"番茄賣完了，只剩紅蘿蔔，所以店員說 We only have some carrots today.（今天只有一些紅蘿蔔）。肯定句用 some。"},
      { type: "single", points: 2, topic: T_SHOP, level: "中", wide: true,
        stem: "Clerk: It's 75 dollars.<br>Girl: Here's 100 dollars.<br>Clerk: ______",
        options: ["Thank you. Here's 35 dollars back.", "Thank you. Here's 25 dollars back.", "Sorry, you need 25 more dollars.", "No, thank you. I'm not hungry."], answer: 1,
        explain: "付了 100 元，東西 75 元，店員要找 100 − 75 = 25 元：Here's 25 dollars back." },
      { type: "single", points: 2, topic: T_SHOP, level: "易", wide: true,
        stem: "A: ______<br>B: No, thank you. I'm full（吃飽了）.",
        options: ["Would you like more noodles?", "How much are the noodles?", "Where are the noodles?", "Are these your noodles?"], answer: 0,
        explain: "B 有禮貌地拒絕，還說自己吃飽了，所以 A 是問要不要再吃一點麵：Would you like more noodles?" },
      { type: "single", points: 2, topic: T_SHOP, level: "中", wide: true,
        stem: "Boy: I'd like that big cake. How much is it?<br>Clerk: It's 900 dollars.<br>Boy: Oh! ______ I only have 200 dollars.",
        options: ["I have some cakes.", "That's OK. I can buy it.", "You're welcome.", "That's too much money."], answer: 3,
        explain: "男孩只有 200 元，買不起 900 元的蛋糕，所以說 That's too much money.（太貴了，要花太多錢）。" },
      { type: "single", points: 2, topic: T_U, level: "中", wide: true,
        stem: "Mom: There's no bread for breakfast.<br>Dad: OK. ______",
        options: ["It is on the table.", "Let's eat the bread.", "I can buy some at the store.", "I need two breads."], answer: 2,
        explain: "家裡沒有麵包，爸爸說可以去店裡買一些：I can buy some at the store. 麵包不可數，不說 two breads。" },

      // 七、句子重組
      { section: "七、句子重組：把字詞排成正確的句子（每題 3 分，共 9 分）", type: "fill", points: 3, topic: T_HM, level: "難",
        stem: "( there / eggs / in / many / box / are / how / the ) ?", answer: ["How many eggs are there in the box?"],
        explain: "How many eggs 先放前面，接 are there，最後說地方 in the box → How many eggs are there in the box?（盒子裡有幾顆蛋？）" },
      { type: "fill", points: 3, topic: T_SA, level: "中",
        stem: "( any / we / carrots / have / do ) ?", answer: ["Do we have any carrots?"],
        explain: "問「有沒有」用 Do 開頭，接 we have，問句用 any → Do we have any carrots?（我們有紅蘿蔔嗎？）" },
      {"type":"fill","points":3,"topic":"不可數食物與量詞","level":"中","stem":"( some / is / bottle / in / there / milk / the ) .","answer":["There is some milk in the bottle.|In the bottle there is some milk.|In the bottle, there is some milk."],"explain":"說「有」用 There is，接 some milk，最後說地方 in the bottle → There is some milk in the bottle."},

      // 八、看菜單
      { section: "八、看菜單回答問題，用阿拉伯數字作答（每題 3 分，共 6 分）", type: "fill", points: 3, topic: T_SHOP, level: "中", fig: COMBO, unit: "dollars",
        stem: "看下圖的菜單，Set 是套餐。Ann wants one Set 1 and one Set 2. How much is it?",
        answer: ["135|one hundred and thirty-five|one hundred thirty-five|one hundred and thirty five|one hundred thirty five"],
        explain: "Set 1 是 65 元，Set 2 是 70 元，65 + 70 = 135（dollars）。" },
      { type: "fill", points: 3, topic: T_SHOP, level: "難", fig: COMBO, unit: "dollars",
        stem: "看下圖的菜單，Set 是套餐。Ben wants a hot dog and juice. Set 1 has both（兩樣都有）. How much money can he save（省下） with Set 1?",
        answer: ["15|fifteen"],
        explain: "分開買要 45 + 35 = 80 元，Set 1 只要 65 元，省下 80 − 65 = 15（dollars）。" },

      // 九、閱讀測驗
      { section: "九、閱讀測驗（每題 3 分，共 15 分）", type: "single", points: 3, passage: "p1", topic: T_HE, level: "易", wide: true,
        stem: "What do Nick and his grandpa do at five o'clock in the morning?",
        options: ["They cook lunch.", "They pick tomatoes and carrots.", "They drive to the market.", "They go to a school."], answer: 1,
        explain: "第一段寫早上五點，他們採收番茄和紅蘿蔔。開車去市場是七點的事。" },
      { type: "single", points: 3, passage: "p1", topic: T_HM, level: "易",
        stem: "How many boxes of vegetables do they take to the market?",
        options: ["Two.", "Three.", "Ten.", "Eleven."], answer: 2,
        explain: "第二段寫 they put the vegetables in ten boxes，一共 10 箱。two 是十一點剩下的箱數，three 是那位女士買的袋數。" },
      { type: "single", points: 3, passage: "p1", topic: T_SHOP, level: "中",
        stem: "How much are the woman's carrots?",
        options: ["60 dollars.", "20 dollars.", "23 dollars.", "80 dollars."], answer: 0,
        explain: "一袋 20 元，她買了三袋：20 × 3 = 60（dollars）。" },
      { type: "single", points: 3, passage: "p1", topic: T_HE, level: "中", wide: true,
        stem: "What happens to（發生什麼事） the last two boxes of tomatoes?",
        options: ["The woman buys them.", "One goes to a school, and they take one home.", "They give two boxes to a school.", "They put them in the car and go to the store."], answer: 1,
        explain: "第三段寫 Grandpa 送一箱給學校，另一箱他們帶回家。" },
      { type: "single", points: 3, passage: "p1", topic: T_HE, level: "難", wide: true,
        stem: "What can we learn about（知道關於） Nick?",
        options: ["He likes the tomatoes from the farm.", "He cooks lunch for Grandpa.", "He eats tomatoes at home every day.", "He wants to take some carrots to a school."], answer: 0,
        explain: "Nick 在家從不吃番茄，今天卻吃了兩大盤，還想帶一些給媽媽，可見他喜歡農場的番茄。午餐是 Grandpa 煮的。" }
    ]
  });
})();
