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
  const burger = `<path d='M-14 -2 q0 -12 14 -12 q14 0 14 12z' fill='#f0b25a' stroke='${O}' stroke-width='1.6'/><path d='M-15 -2 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 7 0' fill='#7cc35b' stroke='${O}' stroke-width='1.2'/><rect x='-14' y='1' width='28' height='5' rx='2' fill='#7a4a2a' stroke='${O}' stroke-width='1.4'/><rect x='-14' y='6' width='28' height='6' rx='3' fill='#f0b25a' stroke='${O}' stroke-width='1.6'/>`;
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

  /* 第 1 題：籃子裡香蕉 2、紅蘿蔔 3，沒有番茄 */
  const BASKET = svg(300, 92, tray(6, 6, 288, 80) + [48, 104].map(x => sc(x, 48, 1.4, banana)).join('') + [168, 212, 256].map(x => sc(x, 48, 1.1, carrot)).join(''), 'food in a basket');
  /* 第 11 題：長條圖 apples 7、bananas 9、peaches 4 */
  const yOf = n => 176 - n * 15;
  const CHART = svg(350, 226, text(184, 20, 'Our Favorite Fruit', {fs: 16, fw: 700})
    + [0, 2, 4, 6, 8, 10].map(n => `<line x1='44' y1='${yOf(n)}' x2='342' y2='${yOf(n)}' stroke='var(--il-tagline)' stroke-width='1.2'/>` + text(34, yOf(n) + 5, n, {a: 'end', fs: 14})).join('')
    + [[apple, 'apples', 7, 'var(--red)'], [banana, 'bananas', 9, 'var(--yellow)'], [peach, 'peaches', 4, 'var(--green)']].map(([ic, n, v, c], i) => { const x = 94 + i * 100; return `<rect x='${x - 20}' y='${yOf(v)}' width='40' height='${v * 15}' fill='${c}' stroke='${O}' stroke-width='1.6'/>` + sc(x - 34, 198, .8, ic) + text(x - 18, 203, n, {a: 'start', fs: 14, fw: 700}); }).join('')
    + `<line x1='44' y1='176' x2='342' y2='176' stroke='var(--ink)' stroke-width='2'/>`, 'bar chart');
  /* 第 15 題：兩碗湯、一瓶果汁 */
  const LUNCH = svg(320, 110, table(320, 86) + [60, 160].map(x => shadow(x, 86, 34, 3) + sc(x, 53, 1, soup)).join('') + shadow(260, 86, 22, 3) + A.bottle(243, 5, '#ffb347', 78), 'lunch on a table');
  /* 第 17 題：五份食物 */
  const pic = (body, label) => svg(120, 100, body, label);
  const P_MILK = pic(shadow(60, 93, 18, 3) + sc(34, 10, 1.25, A.carton(0, 0)), 'picture 1');
  const P_RICE = pic(shadow(60, 90, 30, 3) + sc(60, 54, 1.05, A.bowl(0, 0)), 'picture 2');
  const P_NOODLES = pic(shadow(60, 90, 30, 3) + sc(60, 54, 1.05, noodles), 'picture 3');
  const P_JUICE = pic(shadow(60, 93, 18, 3) + sc(35, 12, 1.4, A.glass(0, 0, '#ffb347')), 'picture 4');
  const P_SAND = pic(shadow(60, 82, 34, 3) + sc(60, 52, 2.6, sandwich), 'picture 5');
  /* 第 18 題：桌上番茄 1、蛋 3、紅蘿蔔 2、牛奶一瓶 */
  const KITCHEN = svg(350, 110, table(350, 86) + shadow(34, 86, 16, 3) + sc(34, 68, 1.35, tomato)
    + [86, 120, 154].map(x => shadow(x, 86, 12, 2.5) + sc(x, 71, 1.25, egg)).join('')
    + [206, 246].map(x => shadow(x, 86, 11, 2.5) + sc(x, 58, 1.25, carrot)).join('')
    + shadow(306, 86, 24, 3) + sc(281, 11, 1.17, A.carton(0, 0)), 'food on a table');
  /* 第 19 題：五種食物的價錢（不可改） */
  const item = (x, y, ic, p, m, s = 1.7) => `<rect x='${x}' y='${y}' width='104' height='98' rx='12' fill='var(--il-card)' stroke='${O}' stroke-width='1.6'/>` + mark(x + 18, y + 18, m) + sc(x + 62, y + 42, s, ic) + text(x + 52, y + 88, `$${p}`, {fs: 17, fw: 900});
  const SHELF = svg(340, 214, item(6, 4, burger, 60, '甲') + item(118, 4, sandwich, 45, '乙') + item(230, 4, pizza, 80, '丙', 1.5)
    + item(62, 110, hotdog, 35, '丁', 1.5) + item(174, 110, sc(0, -4, .6, noodles), 50, '戊', 1.4), 'food and prices');
  /* 第 36、37 題：超市傳單（價錢不可改） */
  const FLYER = svg(330, 196, card(330, 196, '#7a4fc4') + text(163, 31, 'Lucky Supermarket', {fs: 18, fw: 900, c: '#fff'})
    + [[egg, '10 eggs', 70], [sc(-7, -14, .42, A.bottle(0, 0, '#ffffff', 64)), 'a bottle of milk', 45], [peach, '3 peaches', 60], [cookie, 'a box of cookies', 90]].map(([ic, n, p], i) => { const y = 72 + i * 32; return sc(36, y - 5, .9, ic) + text(62, y, n, {a: 'start', fs: 16, fw: 700}) + `<line x1='${74 + A.tw(n, 16)}' y1='${y - 4}' x2='254' y2='${y - 4}' stroke='var(--il-tagline)' stroke-width='2' stroke-dasharray='2 5'/>` + text(304, y, `$${p}`, {a: 'end', fs: 16, fw: 700}); }).join(''), 'supermarket flyer');

  const T_Y = "Phonics：字尾 y", T_OI = "Phonics：oi / oy", T_OU = "Phonics：ou / ow",
    T_C = "可數食物與複數", T_U = "不可數食物與量詞", T_HM = "How many / How much",
    T_SA = "some / any", T_SHOP = "購物對話與價錢", T_HE = "Topic 2 健康飲食";
  const sp = s => `<span class='spell'>${s}</span>`;

  (window.SETS = window.SETS || []).push({
    grade: 6, subject: "english", key: "5",
    title: "期末考模擬卷（第五份）",
    scope: "Phonics Fun 3–5、Topic 2 Healthy Eating、Lesson 3–4（可數／不可數食物、購物）",
    minutes: 40,
    passages: {
      p1: {
        title: "閱讀下面的文章，回答第 38–42 題",
        html: `<p><b>Two Boxes of Eggs</b></p>
<p>Zoe and her mom are at the supermarket. They want to make a cake. There are two kinds of eggs. The white box is 60 dollars, and the green box is 95 dollars. There are ten eggs in each（每一個） box.</p>
<p>"The white box is cheap（便宜的）. Let's buy it!" says Zoe. Mom points to the picture on the green box. "Look. These hens（母雞） walk and play on the grass（草地）. They don't live in small cages（籠子）," she says.</p>
<p>Zoe looks at the picture for a long time. "I want the hens to have a good life," she says. "Let's buy the green box. We don't need any candy today, so we can save（省下） some money."</p>
<p>At home, they make the cake with six eggs. Zoe's brother eats it and says, "Wow! This is the best cake!"</p>`
      }
    },
    questions: [
      // 一、是非題
      { section: "一、是非題：對的打 ○，不對的打 ✕（每題 2 分，共 10 分）", type: "tf", points: 2, topic: T_SA, level: "易", fig: BASKET,
        stem: "看下圖，這句話和圖相符，而且寫得對嗎？<br>There aren't any tomatoes in the basket.", answer: true,
        explain: "籃子裡只有香蕉和紅蘿蔔，沒有番茄。否定句用 any，句子正確。" },
      { type: "tf", points: 2, topic: T_C, level: "中",
        stem: "這個句子寫得對嗎？<br>There is seven eggs in the box.", answer: false,
        explain: "七顆蛋是複數，要用 are：There are seven eggs in the box." },
      { type: "tf", points: 2, topic: T_SHOP, level: "易", say: "What would you like?",
        stem: "這個說法對嗎？<br>店員問「What would you like?」，是想知道你要點什麼。", answer: true,
        explain: "What would you like? 是「你想要點什麼？」，可以回答 I'd like …, please." },
      { type: "tf", points: 2, topic: T_HM, level: "易",
        stem: "下面這段對話，問和答配得起來，而且寫得對嗎？<br>A: How many bananas does Tim eat every week?<br>B: Seven.", answer: true,
        explain: "bananas 是可數複數，用 How many 問數量；回答數字 Seven.（七根），對話正確。" },
      { type: "tf", points: 2, topic: T_U, level: "中",
        stem: "這個句子寫得對嗎？<br>I drink a lot of waters every day.", answer: false,
        explain: "water 不可數，不加 s。很多水是 a lot of water。" },

      // 二、字母拼讀
      { section: "二、字母拼讀選擇題（每題 2 分，共 10 分）", type: "single", points: 2, topic: T_Y, level: "中",
        stem: "佑佑說：「只要字尾是 y，y 都唸 /aɪ/。」<br>下列哪一個字可以證明他說<b>錯</b>了？",
        options: ["dr<u>y</u>", "m<u>y</u>", "stor<u>y</u>", "fl<u>y</u>"], answer: 2,
        explain: "story（故事）有兩個音節，字尾 y 唸 /i/，所以佑佑說錯了。dry、my、fly 的 y 都唸 /aɪ/。" },
      { type: "single", points: 2, topic: T_Y, level: "中", say: "Don't cry, baby. Let's try again on a rainy day.",
        stem: "唸唸看：Don't cr<u>y</u>, bab<u>y</u>. Let's tr<u>y</u> again on a rain<u>y</u> day.<br>哪兩個字，畫線的 y <b>都</b>唸 /i/？",
        options: ["cr<u>y</u>, tr<u>y</u>", "bab<u>y</u>, tr<u>y</u>", "cr<u>y</u>, rain<u>y</u>", "bab<u>y</u>, rain<u>y</u>"], answer: 3,
        explain: "baby、rainy 有兩個音節，字尾 y 唸 /i/；cry、try 只有一個音節，y 唸 /aɪ/。" },
      { type: "single", points: 2, topic: T_OI, level: "難",
        stem: "c<u>oi</u>n 和 b<u>oy</u> 的畫線部分，<b>拼法不同，發音相同</b>。哪一組也是這樣？",
        options: ["p<u>oi</u>nt – t<u>oy</u>", "c<u>ow</u> – b<u>oy</u>", "<u>oi</u>l – n<u>oi</u>se", "h<u>ow</u> – sn<u>ow</u>"], answer: 0,
        explain: "point 的 oi 和 toy 的 oy 拼法不同，都唸 /ɔɪ/。B 發音不同；C 拼法相同；D 拼法相同，發音卻不同。" },
      { type: "single", points: 2, topic: T_OU, level: "中", say: "cloud, flower",
        stem: "雲：cl__d　　花：fl__er<br>兩個空格要依序填什麼？",
        options: ["ou / ow", "ow / ou", "ow / ow", "ou / oy"], answer: 0,
        explain: "雲是 cloud，花是 flower。ou 和 ow 在這兩個字裡都唸 /aʊ/，拼法要記清楚。" },
      { type: "single", points: 2, topic: T_OU, level: "中", wide: true,
        stem: "小老鼠走迷宮，每一步踩到的字，畫線部分都要唸 /aʊ/ 才走得出去。哪一條路是對的？",
        options: ["m<u>ou</u>se → sl<u>ow</u> → <u>ou</u>t", "h<u>ou</u>se → d<u>ow</u>n → l<u>ou</u>d", "c<u>ow</u> → s<u>ou</u>p → n<u>ow</u>", "yell<u>ow</u> → r<u>ou</u>nd → h<u>ow</u>"], answer: 1,
        explain: "house、down、loud 的畫線部分都唸 /aʊ/。slow、yellow 的 ow 唸 /o/，soup 的 ou 唸 /u/，走到那裡就不通了。" },

      // 三、選擇題
      { section: "三、選擇題（每題 2 分，共 12 分）", type: "single", points: 2, topic: T_C, level: "中", fig: CHART, wide: true,
        stem: "下圖是全班最喜歡的水果，左邊的數字是人數。Look at the picture. Which sentence is right?",
        options: ["Nine children like peaches.", "Four children like bananas.", "Seven children like apples.", "More children like peaches than apples."], answer: 2,
        explain: "蘋果 7 人、香蕉 9 人、桃子 4 人，所以 Seven children like apples. 對。D 說喜歡桃子的人比蘋果多，剛好相反。" },
      { type: "single", points: 2, topic: T_HM, level: "中",
        stem: "We want to make some soup. ______ water and ______ tomatoes do we need?",
        options: ["How many / how much", "How much / how much", "How many / how many", "How much / how many"], answer: 3,
        explain: "water 不可數，用 How much；tomatoes 是可數複數，用 how many。" },
      { type: "single", points: 2, topic: T_SA, level: "中", wide: true,
        stem: "Amy: I want to make a cake. Do we have any eggs?<br>（Bob 打開冰箱，裡面只有牛奶。）<br>Bob: ______",
        options: ["No, we don't have any eggs.", "Yes, we have some eggs.", "Sorry, we don't have any milk.", "Yes, we have any eggs."], answer: 0,
        explain: "冰箱裡只有牛奶，沒有蛋，要用否定句和 any：No, we don't have any eggs. C 說沒有牛奶，和情況不合。" },
      { type: "single", points: 2, topic: T_SA, level: "難",
        stem: "I'd like some ______ .<br>下列哪一個<b>不能</b>直接填進空格？",
        options: ["noodles", "sandwich", "bread", "soup"], answer: 1,
        explain: "some 後面接可數複數或不可數名詞。sandwich 是可數名詞，要用複數：some sandwiches。noodles 已經是複數；bread、soup 不可數。" },
      { type: "single", points: 2, topic: T_U, level: "中", fig: LUNCH, wide: true,
        stem: "Look at the picture. This is Sam's lunch order（點的餐）. What does he say?",
        options: ["I'd like a bowl of soup and two bottles of juice.", "I'd like two bowl of soups and a bottle of juice.", "I'd like two bottles of soup and a bowl of juice.", "I'd like two bowls of soup and a bottle of juice."], answer: 3,
        explain: "圖上有兩碗湯、一瓶果汁。兩碗的碗用複數 bowls，soup 不可數，不加 s：two bowls of soup and a bottle of juice。" },
      { type: "single", points: 2, topic: T_HE, level: "中", wide: true,
        stem: "Andy wants <b>one vegetable, one fruit, and some water</b> for lunch. Which lunch is right?",
        options: ["carrots, a banana, and water", "carrots, cookies, and water", "an apple, a banana, and water", "carrots, an apple, and milk"], answer: 0,
        explain: "紅蘿蔔是蔬菜，香蕉是水果，再加上水，三樣都對。C 沒有蔬菜，B 沒有水果，D 沒有水。" },

      // 四、填代號題
      { section: "四、填代號題：看圖或選項，把代號填進去（每題 4 分，共 12 分）", type: "code", points: 4, topic: T_U, level: "中",
        stem: "讀一讀每個人說的話，他們想要哪一份？填入圖的代號。（有一張圖用不到）<br>Grandpa: I'd like a hot bowl of food, but no rice, please.<br>Amy: I'm thirsty. I don't like juice.<br>Ben: I'd like some bread with vegetables.<br>Mom: I'm thirsty, but I don't want any milk.",
        bank: [P_MILK, P_RICE, P_NOODLES, P_JUICE, P_SAND],
        blanks: ["Grandpa", "Amy", "Ben", "Mom"], answer: ["丙", "甲", "戊", "丁"],
        explain: "Grandpa 要一碗熱的，但不要飯，是麵（丙）。Amy 口渴又不喜歡果汁，是牛奶（甲）。Ben 要麵包夾蔬菜，是三明治（戊）。Mom 口渴但不要牛奶，是果汁（丁）。" },
      { type: "code", points: 4, topic: T_C, level: "中", fig: KITCHEN, say: "",
        stem: "看下圖，選出正確的字，完成句子，填入代號。（每個代號最多用一次）<br>Look at the table. There is one ① and three ②. There are two ③, too. We also have some ④. We can make lunch now!（also 也）",
        bank: ["egg", "eggs", "milk", "milks", "tomato", "tomatoes", "carrot", "carrots"],
        blanks: ["①", "②", "③", "④"], answer: ["戊", "乙", "辛", "丙"],
        explain: "番茄只有一顆，用單數 tomato（戊）；蛋有三顆，用 eggs（乙）；紅蘿蔔兩根，用 carrots（辛）；牛奶不可數，用 milk（丙），沒有 milks。" },
      { type: "code", points: 4, topic: T_SHOP, level: "難", fig: SHELF, marks: "甲乙丙丁戊",
        stem: "看下圖的價錢，想想看每個人買的是什麼，填入代號。（有一個用不到）<br>Amy: I only have 40 dollars, so I can buy only one thing here.<br>Ben: I buy one thing. I pay（付） 100 dollars and get 20 dollars back.<br>Coco: I buy two. They're 120 dollars.<br>Dan: It's 5 dollars more than the sandwich.",
        blanks: ["Amy", "Ben", "Coco", "Dan"], answer: ["丁", "丙", "甲", "戊"],
        explain: "Amy 只有 40 元，只買得起 35 元的熱狗（丁）。Ben 付 100 找 20，是 80 元的披薩（丙）。Coco 兩個 120 元，一個 60 元，是漢堡（甲）。Dan 的比三明治 45 元多 5 元，是 50 元的麵（戊）。" },

      // 五、拼字
      { section: "五、拼字填充：依照中文意思，寫出完整的英文單字（每題 2 分，共 16 分）", type: "fill", points: 2, topic: T_OI, level: "易",
        stem: "加入、參加：" + sp("j _ _ n") + "（提示：oi 或 oy）", answer: ["join"], say: "join",
        explain: "/ɔɪ/ 的聲音後面還有 n，在字的中間，用 oi：join。" },
      { type: "fill", points: 2, topic: T_Y, level: "易",
        stem: "果凍：" + sp("j _ l l _"), answer: ["jelly"], say: "jelly",
        explain: "果凍是 jelly，有兩個音節，字尾 y 唸 /i/。" },
      { type: "fill", points: 2, topic: T_OU, level: "中",
        stem: "城鎮、小鎮：" + sp("t _ _ n") + "（提示：ou 或 ow）", answer: ["town"], say: "town",
        explain: "小鎮是 town，/aʊ/ 的聲音在這個字裡拼成 ow。" },
      { type: "fill", points: 2, topic: T_U, level: "中",
        stem: "一片披薩：a " + sp("p _ _ c e") + " of pizza", answer: ["piece|a piece of pizza"], say: "a piece of pizza",
        explain: "一片、一塊是 piece，i 在 e 前面：a piece of pizza。" },
      { type: "fill", points: 2, topic: T_U, level: "中",
        stem: "兩杯熱茶：two " + sp("c _ p _") + " of hot tea", answer: ["cups|two cups of hot tea"], say: "two cups of hot tea",
        explain: "裝熱茶的杯子是 cup，兩杯要用複數 cups；tea 不可數，不加 s。" },
      { type: "fill", points: 2, topic: T_C, level: "中",
        stem: "八顆柳橙：eight " + sp("_ r _ n g _ _"), answer: ["oranges|eight oranges"], say: "eight oranges",
        explain: "柳橙是 orange，eight 後面要用複數，字尾已經有 e，加 s 就好：oranges。" },
      { type: "fill", points: 2, topic: T_C, level: "難",
        stem: "蛋糕上有五顆櫻桃（單數是 cherry）。There are five " + sp("c h _ r r _ _ _") + " on the cake.", answer: ["cherries|five cherries"], say: "There are five cherries on the cake.",
        explain: "cherry 字尾是子音 r 加 y，複數要把 y 改成 ies：cherries。" },
      { type: "fill", points: 2, topic: T_HE, level: "中",
        stem: "農夫：" + sp("f _ r m _ r"), answer: ["farmer"], say: "farmer",
        explain: "農場是 farm，在農場工作的人加 er：farmer（農夫）。" },

      // 六、對話選擇
      { section: "六、對話選擇：選出最適合的句子（每題 2 分，共 10 分）", type: "single", points: 2, topic: T_SHOP, level: "中",
        stem: "（B 打電話訂披薩，請店家送到家裡。）<br>A: OK. Two big pizzas. ______<br>B: I live at 25 Park Road.",
        options: ["What time is it?", "Where do you live?", "Who are you?", "Do you like pizza?"], answer: 1,
        explain: "B 回答住址（I live at …），所以 A 問的是「你住哪裡？」：Where do you live?" },
      { type: "single", points: 2, topic: T_SHOP, level: "中",
        stem: "A: One apple is 15 dollars. How much are three apples?<br>B: ______",
        options: ["They're 15 dollars.", "They're 30 dollars.", "There are three apples.", "They're 45 dollars."], answer: 3,
        explain: "一顆 15 元，三顆是 15 × 3 = 45 元：They're 45 dollars. C 說的是數量，不是價錢。" },
      { type: "single", points: 2, topic: T_SHOP, level: "難", wide: true,
        stem: "Girl: How much is the big pizza?<br>Clerk: It's 90 dollars.<br>Girl: Oh, no! I only have 50 dollars.<br>Clerk: ______",
        options: ["Thank you. Here's 40 dollars back.", "You can have this small pizza. It's 45 dollars.", "Yes. You can buy two big pizzas.", "Yes, please. I'm very hungry."], answer: 1,
        explain: "女孩只有 50 元，買不起 90 元的大披薩，店員就介紹她買得起的 45 元小披薩。錢不夠，不可能找錢，也買不了兩個。" },
      {"type":"single","points":2,"topic":"some / any","level":"中","wide":true,"stem":"A: I'm going to the store. Do we need anything?（我們需要買什麼嗎？）<br>B: Yes. ______ Please buy two bottles.","options":["We have a lot of milk.","There aren't any eggs.","We don't have any milk.","I don't like milk."],"answer":2,"explain":"B 請 A 買兩瓶，表示家裡沒有了，而且是用瓶子裝的東西，所以是 We don't have any milk. 蛋不用瓶子裝。否定句用 any。"},
      { type: "single", points: 2, topic: T_U, level: "易", wide: true,
        stem: "A: Do you want some rice?<br>B: Yes, please.<br>A: How much do you want?<br>B: ______",
        options: ["One small bowl, please.", "One small bottle, please.", "It's 20 dollars.", "I want two rices."], answer: 0,
        explain: "飯用碗裝，所以說 One small bowl, please.（一小碗）。瓶子不裝飯；這裡問的是要多少飯，不是價錢；rice 不可數，不加 s。" },

      // 七、句子重組
      { section: "七、句子重組：把字詞排成正確的句子（每題 3 分，共 9 分）", type: "fill", points: 3, topic: T_HM, level: "中",
        stem: "( can / many / make / sandwiches / how / you ) ?", answer: ["How many sandwiches can you make?"],
        explain: "How many 後面接複數 sandwiches，再接 can you make → How many sandwiches can you make?（你會做幾個三明治？）" },
      { type: "fill", points: 3, topic: T_SA, level: "中",
        stem: "( juice / there / on / any / is / the / table ) ?", answer: ["Is there any juice on the table?"],
        explain: "問「有沒有」把 Is 放前面，接 there any juice，最後說地方 → Is there any juice on the table?（桌上有果汁嗎？）" },
      { type: "fill", points: 3, topic: T_U, level: "難",
        stem: "( glass / drinks / every / of / a / day / she / milk ) .", answer: ["She drinks a glass of milk every day.|Every day she drinks a glass of milk.|Every day, she drinks a glass of milk."],
        explain: "She drinks 後面接 a glass of milk（一杯牛奶），時間 every day 放最後 → She drinks a glass of milk every day." },

      // 八、看傳單
      { section: "八、看傳單回答問題，用阿拉伯數字作答（每題 3 分，共 6 分）", type: "fill", points: 3, topic: T_SHOP, level: "中", fig: FLYER, unit: "dollars",
        stem: "看下圖的超市傳單。Grandma has 200 dollars. She wants to buy two boxes of cookies and a bottle of milk. How much more money does she need?（還差多少錢？）",
        answer: ["25|twenty-five|twenty five"],
        explain: "餅乾一盒 90 元，兩盒是 90 × 2 = 180 元；180 + 45 = 225 元；225 − 200 = 25，還差 25（dollars）。" },
      { type: "fill", points: 3, topic: T_SHOP, level: "難", fig: FLYER, unit: "bottles",
        stem: "看下圖的超市傳單。Ted buys only milk. He pays（付） 200 dollars and gets 65 dollars back. How many bottles of milk does he buy?",
        answer: ["3|three"],
        explain: "Ted 花了 200 − 65 = 135 元；牛奶一瓶 45 元，135 ÷ 45 = 3，買了 3 瓶。" },

      // 九、閱讀測驗
      { section: "九、閱讀測驗（每題 3 分，共 15 分）", type: "single", points: 3, passage: "p1", topic: T_HE, level: "易", wide: true,
        stem: "What do Zoe and her mom want to make?",
        options: ["Some candy.", "A cake.", "A picture.", "A box."], answer: 1,
        explain: "第一段寫 They want to make a cake. 她們買蛋就是為了做蛋糕。" },
      { type: "single", points: 3, passage: "p1", topic: T_SHOP, level: "中",
        stem: "The green box is ______ dollars more than the white box.",
        options: ["35", "45", "60", "95"], answer: 0,
        explain: "綠色盒 95 元，白色盒 60 元，多 95 − 60 = 35 元。" },
      { type: "single", points: 3, passage: "p1", topic: T_HE, level: "中", wide: true,
        stem: "Why does Zoe want to buy the green box?",
        options: ["The green box has more eggs.", "The green box is cheap.", "Her brother likes the green box.", "The hens don't live in small cages."], answer: 3,
        explain: "綠色盒的母雞可以在草地上走動、玩耍，不住小籠子，Zoe 希望母雞過得好。兩盒都是 10 顆蛋，而且白色盒才便宜。" },
      { type: "single", points: 3, passage: "p1", topic: T_HM, level: "中",
        stem: "How many eggs are in the green box after（在……之後） they make the cake?",
        options: ["Six.", "Four.", "Ten.", "Sixteen."], answer: 1,
        explain: "綠色盒有 10 顆蛋，做蛋糕用掉 6 顆，剩下 10 − 6 = 4 顆。" },
      { type: "single", points: 3, passage: "p1", topic: T_HE, level: "難", wide: true,
        stem: "Which sentence is TRUE?",
        options: ["Zoe's brother makes the cake.", "Mom wants to buy the white box.", "Zoe doesn't buy any candy today.", "They eat the cake at the supermarket."], answer: 2,
        explain: "Zoe 說 We don't need any candy today，省下錢來買綠色盒的蛋，所以 C 對。蛋糕是 Zoe 和媽媽在家做的；想買白色盒的是 Zoe，不是媽媽。" }
    ]
  });
})();
