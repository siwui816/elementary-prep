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
  const burger = `<path d='M-14 -2 q0 -12 14 -12 q14 0 14 12z' fill='#f0b25a' stroke='${O}' stroke-width='1.6'/><path d='M-15 -2 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 7 0' fill='#7cc35b' stroke='${O}' stroke-width='1.2'/><rect x='-14' y='1' width='28' height='5' rx='2' fill='#7a4a2a' stroke='${O}' stroke-width='1.4'/><rect x='-14' y='6' width='28' height='6' rx='3' fill='#f0b25a' stroke='${O}' stroke-width='1.6'/>`;
  const hotdog = `<rect x='-16' y='-8' width='32' height='17' rx='8' fill='#f0b25a' stroke='${O}' stroke-width='1.6'/><rect x='-19' y='-4' width='38' height='8' rx='4' fill='#d9583f' stroke='${O}' stroke-width='1.6'/><path d='M-13 0 q3 -4 6 0 t6 0 t6 0 t6 0' fill='none' stroke='#ffd24d' stroke-width='2'/>`;
  const pizza = `<path d='M-14 -8 L0 14 L14 -8z' fill='#ffd24d' stroke='${O}' stroke-width='1.6'/><path d='M-16 -8 q0 -6 6 -6 h20 q6 0 6 6 q0 3 -4 3 h-24 q-4 0 -4 -3z' fill='#d99a5b' stroke='${O}' stroke-width='1.6'/><circle cx='-4' cy='-.5' r='2.8' fill='#e8434f' stroke='${O}' stroke-width='1'/><circle cx='5' cy='-1' r='2.4' fill='#e8434f' stroke='${O}' stroke-width='1'/><circle cx='0' cy='6' r='2.2' fill='#e8434f' stroke='${O}' stroke-width='1'/>`;
  const noodles = A.bowl(0, 0, '', false) + `<ellipse cx='0' cy='0' rx='34' ry='9' fill='#ffe9a8' stroke='${O}' stroke-width='1.8'/><path d='M-24 0 q6 -6 12 0 t12 0 t12 0 t10 0 M-18 4 q6 -5 12 0 t12 0 t10 0' fill='none' stroke='#d79a00' stroke-width='1.8'/><path d='M4 -2 L28 -34 M12 -2 L36 -32' stroke='#a8643c' stroke-width='3'/>`;
  const soup = `<path d='M-10 -11 q-6 -7 0 -14 M8 -11 q-6 -7 0 -14' fill='none' stroke='var(--mute)' stroke-width='2'/>` + A.bowl(0, 0, '', false) + `<ellipse cx='0' cy='0' rx='34' ry='8' fill='#ff9a4d' stroke='${O}' stroke-width='1.8'/><circle cx='-12' cy='0' r='3' fill='#4caf50'/><circle cx='10' cy='-1' r='3' fill='#4caf50'/><circle cx='0' cy='3' r='2.5' fill='#fff3cf'/>`;
  const table = (w, y) => `<rect x='4' y='${y}' width='${w - 8}' height='14' rx='5' fill='#d9a066' stroke='${O}' stroke-width='1.6'/><rect x='8' y='${y + 3}' width='${w - 16}' height='3' rx='1.5' fill='#fff' opacity='.35'/>`;
  /* 淺木色托盤，東西平放在上面，方便數 */
  const tray = (x, y, w, h) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='12' fill='#d9a066' stroke='${O}' stroke-width='1.8'/><rect x='${x + 5}' y='${y + 5}' width='${w - 10}' height='${h - 10}' rx='8' fill='#f7e6c8' stroke='${O}' stroke-width='1'/>`;
  const card = (w, h, c) => `<rect x='10' y='10' width='${w - 16}' height='${h - 12}' rx='14' fill='#000' opacity='.1'/><rect x='6' y='5' width='${w - 16}' height='${h - 12}' rx='14' fill='var(--il-card)' stroke='${O}' stroke-width='2'/>${c ? `<path d='M6 19 q0 -14 14 -14 h${w - 44} q14 0 14 14 v24 h-${w - 16}z' fill='${c}' stroke='${O}' stroke-width='2'/>` : ''}`;

  /* 第 1 題：熱狗 3、漢堡 2 */
  const SNACKS = svg(340, 100, table(340, 78)
    + [40, 100, 160].map(x => shadow(x, 78, 24, 3) + sc(x, 66, 1.25, hotdog)).join('')
    + [232, 292].map(x => shadow(x, 78, 20, 3) + sc(x, 60, 1.4, burger)).join(''), 'food on a table');
  /* 第 11 題：籃子裡番茄 4、紅蘿蔔 3、香蕉 2 */
  const BASKET = svg(340, 130, tray(6, 6, 328, 118)
    + [40, 78, 116, 154].map(x => sc(x, 38, 1.15, tomato)).join('')
    + [216, 256, 296].map(x => sc(x, 46, 1.1, carrot)).join('')
    + [80, 150].map(x => sc(x, 92, 1.5, banana)).join(''), 'a shopping basket');
  /* 第 13 題：冰箱裡有一瓶牛奶、三顆番茄，沒有蛋 */
  const FRIDGE = svg(260, 190, `<rect x='20' y='6' width='220' height='178' rx='14' fill='#b9d3ea' stroke='${O}' stroke-width='2.2'/><rect x='32' y='18' width='196' height='154' rx='8' fill='#f4faff' stroke='${O}' stroke-width='1.4'/>`
    + `<rect x='32' y='96' width='196' height='6' fill='#9fc0dc' stroke='${O}' stroke-width='1.2'/>`
    + A.carton(60, 32) + [80, 130, 180].map(x => sc(x, 150, 1.5, tomato)).join('') + `<rect x='32' y='170' width='196' height='4' fill='#9fc0dc'/>`, 'food in the fridge');
  /* 填代號的食物圖 */
  const pic = (body, label) => svg(120, 100, body, label);
  const P_WATER = pic(shadow(60, 94, 22, 3) + A.bottle(43, 8, '#bfe3ff', 82) + `<path d='M60 52 q-6 8 0 11 q6 -3 0 -11z' fill='#4f8fe8'/>`, 'picture 1');
  const P_NOODLES = pic(shadow(60, 90, 30, 3) + sc(60, 54, 1.05, noodles), 'picture 2');
  const P_TEA = pic(shadow(58, 92, 28, 3) + sc(32, 34, 1.3, A.cup(0, 0)), 'picture 3');
  const P_RICE = pic(shadow(60, 90, 30, 3) + sc(60, 54, 1.05, A.bowl(0, 0)), 'picture 4');
  const P_SOUP = pic(shadow(60, 90, 30, 3) + sc(60, 54, 1.05, soup), 'picture 5');
  /* 第 36 題：收據 hot dog 35×2、orange juice 25×3，總價空著 */
  const RECEIPT = svg(320, 178, card(320, 178, '#2f6fd6') + text(158, 31, 'Moon Café', {fs: 18, fw: 900, c: '#fff'})
    + text(24, 66, 'Food', {a: 'start', fs: 14, c: 'var(--mute)'}) + text(196, 66, 'How many', {fs: 14, c: 'var(--mute)'}) + text(296, 66, 'One', {a: 'end', fs: 14, c: 'var(--mute)'})
    + [['hot dog', 2, 35], ['orange juice', 3, 25]].map(([n, k, p], i) => { const y = 94 + i * 28; return text(24, y, n, {a: 'start', fs: 16, fw: 700}) + text(196, y, `× ${k}`, {fs: 16, fw: 700}) + text(296, y, `$${p}`, {a: 'end', fs: 16, fw: 700}); }).join('')
    + `<line x1='24' y1='134' x2='296' y2='134' stroke='var(--mute)' stroke-width='1.5' stroke-dasharray='4 4'/>` + text(24, 156, 'Total', {a: 'start', fs: 16, fw: 900}) + text(296, 156, '$ ?', {a: 'end', fs: 16, fw: 900}), 'receipt');
  /* 第 37 題：特價海報 香蕉 5 根 30 元、蘋果 1 顆 20 元 */
  const SALE = svg(320, 168, card(320, 168, '#e8434f') + text(158, 31, 'SALE TODAY', {fs: 18, fw: 900, c: '#fff'})
    + [40, 64, 88, 112, 136].map(x => sc(x, 78, 1, banana)).join('') + text(170, 84, '5 bananas', {a: 'start', fs: 15, fw: 700}) + text(296, 84, '$30', {a: 'end', fs: 17, fw: 900})
    + `<line x1='24' y1='102' x2='296' y2='102' stroke='var(--il-tagline)' stroke-width='1.5'/>`
    + sc(88, 130, 1.1, apple) + text(170, 135, '1 apple', {a: 'start', fs: 15, fw: 700}) + text(296, 135, '$20', {a: 'end', fs: 17, fw: 900}), 'sale poster');

  const T_Y = "Phonics：字尾 y", T_OI = "Phonics：oi / oy", T_OU = "Phonics：ou / ow",
    T_C = "可數食物與複數", T_U = "不可數食物與量詞", T_HM = "How many / How much",
    T_SA = "some / any", T_SHOP = "購物對話與價錢", T_HE = "Topic 2 健康飲食";
  const sp = s => `<span class='spell'>${s}</span>`;

  (window.SETS = window.SETS || []).push({
    grade: 6, subject: "english", key: "3",
    title: "期末考模擬卷（第三份）",
    scope: "Phonics Fun 3–5、Topic 2 Healthy Eating、Lesson 3–4（可數／不可數食物、購物）",
    minutes: 40,
    passages: {
      p1: {
        title: "閱讀下面的電子郵件，回答第 38–42 題",
        html: `<p><b>To:</b> Tony　<b>From:</b> Ella<br><b>Subject:</b> Class picnic（野餐）</p>
<p>Hi Tony,</p>
<p>Our class picnic is this Friday! We are going to Green Farm by bus. Ms. Wang wants healthy food for the picnic.</p>
<p>There are six people in our group（小組）. I can make twelve small sandwiches. Ray can bring six bottles of water, and May can bring some bananas.</p>
<p>Can you bring some carrots and a big box? My box is too small. You can buy carrots at Sunny Store. They are 35 dollars a bag.</p>
<p>Please don't bring candy or cookies. Ms. Wang says they have too much sugar（糖）.</p>
<p>See you on Friday!<br>Ella</p>`
      }
    },
    questions: [
      // 一、是非題
      { section: "一、是非題：對的打 ○，不對的打 ✕（每題 2 分，共 10 分）", type: "tf", points: 2, topic: T_C, level: "易", fig: SNACKS,
        stem: "看下圖，這句話和圖相符嗎？<br>There are two hot dogs and three hamburgers on the table.", answer: false,
        explain: "圖上有 3 個熱狗、2 個漢堡，數量說反了。應該是 three hot dogs and two hamburgers。" },
      { type: "tf", points: 2, topic: T_U, level: "中",
        stem: "這個句子寫得對嗎？<br>My mom buys two bottles of milks.", answer: false,
        explain: "milk 不可數，不加 s。兩瓶牛奶只有容器加 s：two bottles of milk。" },
      { type: "tf", points: 2, topic: T_SA, level: "易",
        stem: "這個句子寫得對嗎？<br>Mia doesn't want any cake.", answer: true,
        explain: "doesn't 是否定，否定句用 any；cake 這裡是不可數，不加 s，句子正確。" },
      { type: "tf", points: 2, topic: T_SHOP, level: "易",
        stem: "這個說法對嗎？<br>店員說「Here's your pizza.」，是在問你想不想吃披薩。", say: "Here's your pizza.", answer: false,
        explain: "Here's your pizza. 是「這是你的披薩」，店員把披薩拿給你時說的，不是在問問題。" },
      { type: "tf", points: 2, topic: T_HM, level: "中",
        stem: "這個句子寫得對嗎？<br>How much money do you have?", answer: true,
        explain: "money（錢）是不可數名詞，問有多少錢用 How much，後面接 do you have，句子正確。" },

      // 二、字母拼讀
      { section: "二、字母拼讀選擇題（每題 2 分，共 10 分）", type: "single", points: 2, topic: T_Y, level: "易",
        stem: "小晴依照字尾 y 的發音，把字卡放進籃子。<br>1 號籃：cry、try　　2 號籃：candy、happy<br>下列哪一個字應該放進 <b>2 號籃</b>？",
        options: ["sh<u>y</u>", "wind<u>y</u>", "sp<u>y</u>", "wh<u>y</u>"], answer: 1,
        explain: "2 號籃的 candy、happy，字尾 y 唸 /i/。windy 有兩個音節，y 也唸 /i/；shy、spy、why 只有一個音節，y 唸 /aɪ/，要放 1 號籃。" },
      { type: "single", points: 2, topic: T_Y, level: "中", say: "My baby can't fly.",
        stem: "My baby can't fly.<br>這個句子裡，字尾 y 唸 /aɪ/ 的字有幾個？",
        options: ["0 個", "1 個", "2 個", "3 個"], answer: 2,
        explain: "My 和 fly 的 y 都唸 /aɪ/，一共 2 個；baby 有兩個音節，y 唸 /i/。" },
      { type: "single", points: 2, topic: T_OI, level: "中", say: "",
        stem: "下面的字都少了兩個字母。哪一個字要填 <b>oy</b>，其他三個都要填 oi？",
        options: ["c__n（硬幣）", "p__nt（指著）", "n__se（噪音）", "j__（歡樂）"], answer: 3,
        explain: "/ɔɪ/ 的聲音在字的最後面，多半拼成 oy，所以是 joy。在字的中間多半拼成 oi：coin、point、noise。" },
      { type: "single", points: 2, topic: T_OU, level: "中",
        stem: "選出畫線部分發音和其他三個<b>不同</b>的字。",
        options: ["cr<u>ow</u>n", "sl<u>ow</u>", "wind<u>ow</u>", "sn<u>ow</u>"], answer: 0,
        explain: "ow 有兩種常見唸法。crown（皇冠）的 ow 唸 /aʊ/；slow、window、snow 的 ow 都唸 /o/。" },
      { type: "single", points: 2, topic: T_OU, level: "難", wide: true,
        stem: "哪一句話裡，兩個畫線部分的發音<b>不同</b>？",
        options: ["H<u>ow</u> l<u>ou</u>d it is!", "The m<u>ou</u>se runs d<u>ow</u>n.", "The s<u>ou</u>p is br<u>ow</u>n.", "N<u>ow</u> we go <u>ou</u>t."], answer: 2,
        explain: "soup 的 ou 唸 /u/，brown 的 ow 唸 /aʊ/，兩個不同。其他三句畫線的地方都唸 /aʊ/。" },

      // 三、選擇題
      { section: "三、選擇題（每題 2 分，共 12 分）", type: "single", points: 2, topic: T_C, level: "中", fig: BASKET, wide: true,
        stem: "Dad's shopping list: <b>4 tomatoes, 5 carrots, 2 bananas</b><br>Look at the picture. This is Dad's basket. What does he still need?（still 還）",
        options: ["Two more carrots.", "Two more bananas.", "Three more carrots.", "One more tomato."], answer: 0,
        explain: "單子上要 5 根紅蘿蔔，籃子裡只有 3 根，還差 5 − 3 = 2 根：Two more carrots. 番茄 4 顆、香蕉 2 根都夠了。" },
      { type: "single", points: 2, topic: T_HM, level: "中",
        stem: "A: How much juice do you want?<br>B: ______",
        options: ["It's orange juice.", "Two bottles, please.", "On Monday.", "Yes, I do."], answer: 1,
        explain: "How much juice 問的是「要多少果汁」，要回答數量：Two bottles, please.（兩瓶）。A 說的是種類，C 說的是時間。" },
      { type: "single", points: 2, topic: T_SA, level: "中", fig: FRIDGE, wide: true,
        stem: "Look at the picture. What's in the fridge（冰箱）? Which sentence is right?",
        options: ["There isn't any milk.", "There is some milk, but there aren't any eggs.", "There are some eggs, but there isn't any milk.", "There are any tomatoes."], answer: 1,
        explain: "冰箱裡有牛奶和番茄，沒有蛋。有牛奶用 some milk，沒有蛋用 aren't any eggs。D 是肯定句，要用 some，不能用 any。" },
      { type: "single", points: 2, topic: T_SA, level: "易",
        stem: "阿哲寫了一句話，有一個畫線的地方寫錯了。是哪一個？<br>I have <u>an orange</u>, <u>a banana</u>, <u>a egg</u>, and <u>an apple</u> on my plate.",
        options: ["<u>an orange</u>", "<u>a banana</u>", "<u>a egg</u>", "<u>an apple</u>"], answer: 2,
        explain: "egg 開頭是母音，前面要用 an：an egg。orange、apple 開頭也是母音，用 an；banana 開頭是子音，用 a。" },
      { type: "single", points: 2, topic: T_U, level: "易",
        stem: "下列哪一個說法<b>不合理</b>？",
        options: ["a bottle of juice", "a cup of pizza", "a bowl of noodles", "a bowl of soup"], answer: 1,
        explain: "cup 是杯子，用來裝茶這類飲料，不會拿來裝披薩。披薩可以說 a piece of pizza（一片披薩）。" },
      { type: "single", points: 2, topic: T_HE, level: "易",
        stem: "下表是四個小朋友一星期裡，吃蔬菜和吃糖果的天數。<table><tr><th>Name</th><th>vegetables</th><th>candy</th></tr><tr><td>Amy</td><td>7 days</td><td>1 day</td></tr><tr><td>Ben</td><td>6 days</td><td>0 days</td></tr><tr><td>Coco</td><td>5 days</td><td>2 days</td></tr><tr><td>Dan</td><td>1 day</td><td>7 days</td></tr></table>Who needs to eat more vegetables and less candy?（less 較少）",
        options: ["Amy.", "Ben.", "Coco.", "Dan."], answer: 3,
        explain: "Dan 一星期只有 1 天吃蔬菜，卻天天吃糖果，最需要多吃蔬菜、少吃糖果。" },

      // 四、填代號題
      { section: "四、填代號題：看圖或選項，把代號填進去（每題 4 分，共 12 分）", type: "code", points: 4, topic: T_U, level: "易",
        stem: "下面的英文，各是哪一張圖？填入代號。（有一張圖用不到）",
        bank: [P_WATER, P_NOODLES, P_TEA, P_RICE, P_SOUP],
        blanks: ["a bowl of rice", "a bottle of water", "a bowl of soup", "a cup of tea"], answer: ["丁", "甲", "戊", "丙"],
        say: "a bowl of rice, a bottle of water, a bowl of soup, a cup of tea",
        explain: "a bowl of rice 一碗飯是丁；a bottle of water 一瓶水是甲；a bowl of soup 一碗湯是戊；a cup of tea 一杯茶是丙。乙是一碗麵 a bowl of noodles，用不到。" },
      { type: "code", points: 4, topic: T_C, level: "中", multi: true, say: "cake, box, farm, bus, peach, boy",
        stem: "這些字變成複數時，字尾要加什麼？把代號分成兩組。",
        bank: ["cake", "box", "farm", "bus", "peach", "boy"],
        blanks: ["只加 s", "要加 es"], answer: ["甲丙己", "乙丁戊"],
        explain: "字尾是 ch、x、s 的字加 es：boxes、buses、peaches（乙丁戊）。其他只加 s：cakes、farms、boys（甲丙己）；boy 的 y 前面是母音 o，不用改成 ies。" },
      { type: "code", points: 4, topic: T_SHOP, level: "中", wide: true,
        stem: "小安在店裡買熱狗。從選項中選出適合的句子，完成對話。（有兩句用不到）<br>Clerk（店員）: Good morning. ①<br>An: Yes. I'd like two hot dogs, please.<br>Clerk: OK. Here you are.<br>An: Thanks. ②<br>Clerk: ③<br>An: Here's 100 dollars.<br>Clerk: Thank you. ④<br>An: Thank you. Bye!", say: "",
        bank: ["How much are they?", "They're 70 dollars.", "Where are you from?", "Can I help you?", "Here's 30 dollars back.", "It's three o'clock."],
        blanks: ["①", "②", "③", "④"], answer: ["丁", "甲", "乙", "戊"],
        explain: "店員先招呼客人（丁 Can I help you?），小安問價錢（甲 How much are they?），店員說價錢（乙 70 dollars），小安付 100 元，店員找 100 − 70 = 30 元（戊）。丙問國家、己說時間，都用不到。" },

      // 五、拼字
      { section: "五、拼字填充：依照中文意思，寫出完整的英文單字（每題 2 分，共 16 分）", type: "fill", points: 2, topic: T_OI, level: "易",
        stem: "（水）煮沸、燒開：" + sp("b _ _ l") + "（提示：oi 或 oy）", answer: ["boil"], say: "boil",
        explain: "/ɔɪ/ 的聲音後面還有 l，在字的中間，用 oi：boil。" },
      { type: "fill", points: 2, topic: T_OI, level: "易",
        stem: "豆漿：" + sp("s _ _") + " milk（提示：oi 或 oy）", answer: ["soy|soy milk"], say: "soy milk",
        explain: "豆漿是 soy milk。/ɔɪ/ 的聲音在字的最後面，用 oy：soy（大豆）。" },
      { type: "fill", points: 2, topic: T_OU, level: "易",
        stem: "乳牛：" + sp("c _ _") + "（提示：ou 或 ow）", answer: ["cow"], say: "cow",
        explain: "/aʊ/ 的聲音在字的最後面，用 ow：cow。" },
      { type: "fill", points: 2, topic: T_U, level: "易",
        stem: "麵包：" + sp("b r _ _ d"), answer: ["bread"], say: "bread",
        explain: "麵包是 bread，中間是 ea，不可數名詞，不加 s。" },
      { type: "fill", points: 2, topic: T_U, level: "中",
        stem: "一杯牛奶（用玻璃杯裝）：a " + sp("g l _ _ s") + " of milk", answer: ["glass|a glass of milk"], say: "a glass of milk",
        explain: "玻璃杯是 glass，字尾有兩個 s：a glass of milk。" },
      { type: "fill", points: 2, topic: T_C, level: "難",
        stem: "六顆馬鈴薯：six " + sp("p _ t _ t _ _ _"), answer: ["potatoes|six potatoes"], say: "six potatoes",
        explain: "馬鈴薯是 potato，字尾是 o，複數加 es：potatoes。" },
      { type: "fill", points: 2, topic: T_C, level: "中",
        stem: "湯裡有四顆洋蔥。There are four " + sp("_ n _ o n _") + " in the soup.", answer: ["onions|four onions"], say: "There are four onions in the soup.",
        explain: "洋蔥是 onion，four 後面要用複數，加 s 變 onions。" },
      { type: "fill", points: 2, topic: T_HE, level: "中",
        stem: "水果：" + sp("f r _ _ t"), answer: ["fruit"], say: "fruit",
        explain: "水果是 fruit，中間是 ui，i 不發音，別漏掉。" },

      // 六、對話選擇
      { section: "六、對話選擇：選出最適合的句子（每題 2 分，共 10 分）", type: "single", points: 2, topic: T_SHOP, level: "易",
        stem: "（你點好餐了，不想再買別的東西。）<br>Clerk: Anything else?（還需要別的嗎？）<br>You: ______",
        options: ["No, thank you.", "I'm from Taiwan.", "You're welcome.", "Yes, two cookies, please."], answer: 0,
        explain: "不需要別的東西，有禮貌地說 No, thank you. D 是還要再買餅乾，和題目說的不合。" },
      { type: "single", points: 2, topic: T_SHOP, level: "中", wide: true,
        stem: "A: How much are these carrots?<br>B: They're 40 dollars.<br>A: ______（A 覺得便宜，決定要買）",
        options: ["They're in the box.", "No, thanks. I don't like carrots.", "Yes, they are carrots.", "OK. I'd like some, please."], answer: 3,
        explain: "決定要買，就說 OK. I'd like some, please.（好，請給我一些）。B 是不買；A、C 都沒有說要不要買。" },
      { type: "single", points: 2, topic: T_SHOP, level: "中", wide: true,
        stem: "（店員拿錯了，你想換回自己點的東西。）<br>You: I'd like some noodles, please.<br>Clerk: OK. Here's your rice.<br>You: ______",
        options: ["Excuse me. I'd like noodles, not rice.", "How much is the rice?", "Thank you. I'd like more rice.", "I'm sorry. I don't like noodles."], answer: 0,
        explain: "點的是麵，店員卻拿飯來，要有禮貌地說「不好意思，我要的是麵，不是飯」：Excuse me. I'd like noodles, not rice." },
      { type: "single", points: 2, topic: T_SA, level: "中", wide: true,
        stem: "A: I'm hungry. Are there any sandwiches?<br>B: No, there aren't. But ______",
        options: ["there are any noodles.", "there are some noodles.", "there is some noodles.", "there aren't some noodles."], answer: 1,
        explain: "沒有三明治，但是有麵。肯定句用 some；noodles 是複數，用 are：there are some noodles." },
      { type: "single", points: 2, topic: T_U, level: "易", wide: true,
        stem: "A: I'm so thirsty（口渴）.<br>B: ______<br>A: Yes, please.",
        options: ["How much is the rice?", "Do you like vegetables?", "Where is the water?", "Would you like some water?"], answer: 3,
        explain: "A 口渴，又回答 Yes, please.（好，麻煩你），所以 B 是問要不要喝水：Would you like some water?" },

      // 七、句子重組
      { section: "七、句子重組：把字詞排成正確的句子（每題 3 分，共 9 分）", type: "fill", points: 3, topic: T_HM, level: "中",
        stem: "( does / apples / she / how / want / many ) ?", answer: ["How many apples does she want?"],
        explain: "How many 後面接可數複數 apples，再接 does she want → How many apples does she want?（她想要幾顆蘋果？）" },
      { type: "fill", points: 3, topic: T_HM, level: "中",
        stem: "( you / water / how / drink / do / much ) ?", answer: ["How much water do you drink?"],
        explain: "water 不可數，用 How much water，再接 do you drink → How much water do you drink?（你喝多少水？）" },
      { type: "fill", points: 3, topic: T_U, level: "中",
        stem: "( juice / of / bottles / need / two / we ) .", answer: ["We need two bottles of juice."],
        explain: "先說誰（We），再說 need，最後說 two bottles of juice（兩瓶果汁）→ We need two bottles of juice." },

      // 八、看圖算錢
      { section: "八、看圖回答問題，用阿拉伯數字作答（每題 3 分，共 6 分）", type: "fill", points: 3, topic: T_SHOP, level: "中", fig: RECEIPT, unit: "dollars",
        stem: "下圖是一張收據，One 是一份的價錢。How much is it in total?（in total 總共）",
        answer: ["145|one hundred and forty-five|one hundred forty-five|one hundred and forty five|one hundred forty five"],
        explain: "熱狗 35 × 2 = 70；柳橙汁 25 × 3 = 75；70 + 75 = 145（dollars）。" },
      { type: "fill", points: 3, topic: T_SHOP, level: "難", fig: SALE, unit: "dollars",
        stem: "Look at the poster in the picture. Jill wants to buy ten bananas and two apples. How much is it?",
        answer: ["100|one hundred|a hundred"],
        explain: "5 根香蕉 30 元，10 根是 30 × 2 = 60；蘋果 2 顆 20 × 2 = 40；60 + 40 = 100（dollars）。" },

      // 九、閱讀測驗
      { section: "九、閱讀測驗（每題 3 分，共 15 分）", type: "single", points: 3, passage: "p1", topic: T_HE, level: "易",
        stem: "Where is the class picnic?",
        options: ["At Green Farm.", "At Sunny Store.", "At Ella's home.", "At school."], answer: 0,
        explain: "信裡寫 We are going to Green Farm by bus. Sunny Store 是買紅蘿蔔的地方。" },
      { type: "single", points: 3, passage: "p1", topic: T_HM, level: "中",
        stem: "Everyone in the group eats the same number of sandwiches.（the same number of 一樣多的）<br>How many sandwiches can one person have?",
        options: ["One.", "Two.", "Six.", "Twelve."], answer: 1,
        explain: "Ella 做 12 個三明治，小組有 6 個人，12 ÷ 6 = 2，一個人 2 個。" },
      { type: "single", points: 3, passage: "p1", topic: T_HE, level: "中", wide: true,
        stem: "What does Ella want Tony to bring?",
        options: ["Some water and some bananas.", "Some sandwiches.", "Some candy and cookies.", "Some carrots and a big box."], answer: 3,
        explain: "Ella 問 Tony：Can you bring some carrots and a big box? 水是 Ray 帶，香蕉是 May 帶，三明治是 Ella 自己做。" },
      { type: "single", points: 3, passage: "p1", topic: T_SHOP, level: "中",
        stem: "Tony has 100 dollars. He buys two bags of carrots at Sunny Store. How much money does he have then（那時候）?",
        options: ["30 dollars.", "35 dollars.", "65 dollars.", "70 dollars."], answer: 0,
        explain: "一袋紅蘿蔔 35 元，兩袋是 35 × 2 = 70 元；100 − 70 = 30，還有 30 元。" },
      { type: "single", points: 3, passage: "p1", topic: T_HE, level: "難", wide: true,
        stem: "Which sentence is <b>NOT</b> true?（哪一句不對？）",
        options: ["May can bring some bananas.", "They can eat cookies at the picnic.", "The picnic is on Friday.", "They go to the farm by bus."], answer: 1,
        explain: "信裡寫 Please don't bring candy or cookies.，所以野餐不會吃餅乾，B 不對。其他三句信裡都有寫。" }
    ]
  });
})();
