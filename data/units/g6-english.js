(function () {
  const A = window.ART, {svg, g, text, shadow, O} = A;
  const sc = (x, y, s, body) => `<g transform='translate(${x} ${y}) scale(${s})'>${body}</g>`;

  /* 小圖示（中心在 0,0 附近，用 sc 放大） */
  const candy = c => `<path d='M-14 0 l-10 -8 v16z M14 0 l10 -8 v16z' fill='${c}' stroke='${O}' stroke-width='1.6'/><ellipse cx='0' cy='0' rx='15' ry='11' fill='${c}' stroke='${O}' stroke-width='1.8'/><path d='M-6 -10 q6 10 0 20 M4 -10 q6 10 0 20' fill='none' stroke='#fff' stroke-width='2' opacity='.8'/>`;
  const cookie = `<circle cx='0' cy='0' r='13' fill='#e0a668' stroke='${O}' stroke-width='1.8'/>` + [[-5, -4], [4, -6], [5, 4], [-4, 5], [0, 0]].map(([a, b]) => `<circle cx='${a}' cy='${b}' r='1.8' fill='#6b4423'/>`).join('');
  const broccoli = `<path d='M-3 2 v12 h6 v-12z' fill='#8bc34a' stroke='${O}' stroke-width='1.4'/><circle cx='-8' cy='0' r='7' fill='#43a047' stroke='${O}' stroke-width='1.4'/><circle cx='8' cy='0' r='7' fill='#43a047' stroke='${O}' stroke-width='1.4'/><circle cx='0' cy='-6' r='8' fill='#4caf50' stroke='${O}' stroke-width='1.4'/>`;
  const fries = [-10, -5, 0, 5].map((x, i) => `<rect x='${x}' y='${[-16, -20, -18, -15][i]}' width='5' height='24' fill='#ffd24d' stroke='${O}' stroke-width='1.2'/>`).join('') + `<path d='M-13 -3 q13 7 26 0 l-3 19 h-20z' fill='#e8434f' stroke='${O}' stroke-width='1.6'/>`;
  const tomato = `<circle cx='0' cy='0' r='13' fill='#ef5350' stroke='${O}' stroke-width='1.8'/><path d='M-7 -11 l4 3 l3 -5 l3 5 l4 -3 l-2 6 h-10z' fill='#43a047' stroke='${O}' stroke-width='1.2'/><circle cx='-5' cy='-1' r='2.6' fill='#fff' opacity='.5'/>`;
  const onion = `<path d='M0 -15 q2 7 8 9 q8 4 8 10 q0 10 -16 10 q-16 0 -16 -10 q0 -6 8 -10 q6 -2 8 -9z' fill='#d8a0c8' stroke='${O}' stroke-width='1.8'/><path d='M0 -8 q-8 10 -3 21 M0 -8 q8 10 3 21' fill='none' stroke='#a8649a' stroke-width='1.4'/>`;
  const banana = `<path d='M-15 -8 q2 20 22 18 q7 -1 9 -6 q-18 4 -25 -14z' fill='#ffd83d' stroke='${O}' stroke-width='1.6'/><path d='M-15 -8 l0 -4 l5 -1 l1 3z' fill='#8a6a2a' stroke='${O}' stroke-width='1.2'/><path d='M-10 -2 q5 12 18 11' fill='none' stroke='#e0a400' stroke-width='1.2'/>`;
  const sandwich = `<polygon points='-15,10 15,10 0,-12' fill='#f7d79a' stroke='${O}' stroke-width='1.6'/><path d='M-12 6 h24' stroke='#7cc35b' stroke-width='3'/><path d='M-9 1 h18' stroke='#ef5350' stroke-width='2.5'/>`;
  const noodles = sc(0, -3, .5, A.bowl(0, 0, '', false) + `<ellipse cx='0' cy='0' rx='34' ry='9' fill='#ffe9a8' stroke='${O}' stroke-width='3'/><path d='M-24 0 q6 -6 12 0 t12 0 t12 0 t10 0 M-18 4 q6 -5 12 0 t12 0 t10 0' fill='none' stroke='#d79a00' stroke-width='2.4'/><path d='M4 -2 L28 -34 M12 -2 L36 -32' stroke='#a8643c' stroke-width='4'/>`);
  const table = (w, y) => `<rect x='4' y='${y}' width='${w - 8}' height='14' rx='5' fill='#d9a066' stroke='${O}' stroke-width='1.6'/><rect x='8' y='${y + 3}' width='${w - 16}' height='3' rx='1.5' fill='#fff' opacity='.35'/>`;

  /* 兩份午餐：A 有青菜、蛋、蘋果；B 有糖果、餅乾、薯條 */
  const plate = (cx, t) => `<circle cx='${cx}' cy='83' r='74' fill='#000' opacity='.08'/><circle cx='${cx}' cy='80' r='74' fill='#ffffff' stroke='${O}' stroke-width='2'/><circle cx='${cx}' cy='80' r='60' fill='none' stroke='#d5dbe4' stroke-width='1.6'/>` + text(cx, 178, t, {fs: 16, fw: 700});
  const LUNCH = svg(340, 190, plate(86, 'Lunch A') + plate(254, 'Lunch B')
    + sc(62, 60, 1.5, broccoli) + A.egg(114, 64, 1.5) + A.apple(86, 110, 18)
    + sc(226, 64, 1.1, candy('#ff7aa2')) + sc(280, 66, 1.4, cookie) + sc(254, 112, 1.2, fries), 'two lunches');
  const RICE = svg(220, 120, shadow(110, 109, 48, 4) + sc(110, 54, 1.6, A.bowl(0, 0)), 'food in a bowl');

  /* 購物單：egg 6、apple 4、tomato 3、onion 2 */
  const LIST = svg(260, 204, `<rect x='12' y='12' width='240' height='188' rx='12' fill='#000' opacity='.1'/><rect x='8' y='6' width='244' height='190' rx='12' fill='var(--il-card)' stroke='${O}' stroke-width='2'/>`
    + text(130, 32, 'Shopping List', {fs: 18, fw: 900}) + `<line x1='24' y1='42' x2='236' y2='42' stroke='var(--il-tagline)' stroke-width='2'/>`
    + [[A.egg(0, 1, 1.15), 6], [A.apple(0, 0, 13), 4], [tomato, 3], [onion, 2]].map(([ic, n], i) => sc(84, 64 + i * 37, 1, ic) + text(170, 71 + i * 37, `× ${n}`, {fs: 20, fw: 700})).join(''), 'shopping list');
  const BANANAS = svg(300, 92, table(300, 70) + [58, 148, 238].map(x => shadow(x, 70, 30, 3) + sc(x, 50, 1.7, banana)).join(''), 'fruit on a table');
  const CUPS = svg(300, 100, table(300, 76) + [46, 132, 218].map(x => shadow(x + 18, 76, 22, 3) + A.cup(x, 37) + `<path d='M${x + 11} 30 q-5 -6 0 -12 M${x + 22} 30 q-5 -6 0 -12' fill='none' stroke='var(--mute)' stroke-width='2'/>`).join(''), 'drinks on a table');

  /* 菜單（品名與價錢不可改：a bowl of noodles 50、sandwich 45、a glass of milk 25、a cup of tea 20、egg 15） */
  const glass = `<path d='M-9 -12 h18 l-2 22 h-14z' fill='#cfe3fb' stroke='${O}' stroke-width='1.6'/><path d='M-8 -5 h16 l-1.4 14 h-13.2z' fill='#ffffff'/>`;
  const rows = [[noodles, 'a bowl of noodles', 50], [sandwich, 'sandwich', 45], [glass, 'a glass of milk', 25], [sc(-10, -9, .5, A.cup(0, 0)), 'a cup of tea', 20], [A.egg(0, 1, 1), 'egg', 15]];
  const MENU = svg(340, 246, `<rect x='12' y='12' width='320' height='230' rx='16' fill='#000' opacity='.1'/><rect x='8' y='6' width='324' height='232' rx='16' fill='var(--il-card)' stroke='${O}' stroke-width='2'/><path d='M8 22 q0 -16 16 -16 h292 q16 0 16 16 v28 h-324z' fill='#2f6fd6' stroke='${O}' stroke-width='2'/>`
    + text(170, 35, 'Blue Bird Café　MENU', {fs: 18, fw: 900, c: '#fff'})
    + rows.map(([ic, name, p], i) => { const y = 82 + i * 35; return sc(38, y - 5, 1, ic) + text(68, y, name, {a: 'start', fs: 16, fw: 700}) + `<line x1='${72 + A.tw(name, 16) + 12}' y1='${y - 4}' x2='228' y2='${y - 4}' stroke='var(--il-tagline)' stroke-width='2' stroke-dasharray='2 5'/>` + text(318, y, `${p} dollars`, {a: 'end', fs: 16, fw: 700}); }).join(''), 'menu');

  const T_Y = "Phonics：字尾 y", T_OI = "Phonics：oi / oy", T_OU = "Phonics：ou / ow",
    T_C = "可數食物與複數", T_U = "不可數食物與量詞", T_HM = "How many / How much",
    T_SA = "some / any", T_SHOP = "購物對話與價錢", T_HE = "Topic 2 健康飲食";
  const sp = s => `<span class='spell'>${s}</span>`;
  const P1 = "一、字母拼讀選擇題（每題 10 分，共 70 分）", P2 = "二、拼字填充題（每題 10 分，共 30 分）";
  const S2 = "二、選擇題（每題 7 分，共 56 分）", S3 = "三、填充題（每題 8 分，共 24 分）";

  (window.UNITS = window.UNITS || []).push({
    grade: 6, subject: "english", key: "p3",
    no: "Phonics Fun 3", title: "字尾 y 的兩種發音", scope: "字尾 y 唸 /aɪ/ 或 /i/", minutes: 10,
    passages: {},
    questions: [
      { section: P1, type: "single", points: 10, topic: T_Y, level: "易", answer: 1,
        stem: "下列哪一個字畫線部分的發音和 sk<u>y</u> 相同？",
        options: ["pupp<u>y</u>", "dr<u>y</u>", "cand<u>y</u>", "bab<u>y</u>"],
        explain: "sky 和 dry 都只有一個音節，字尾 y 唸 /aɪ/；puppy、candy、baby 有兩個音節，y 唸 /i/。" },
      { type: "single", points: 10, topic: T_Y, level: "易", answer: 2,
        stem: "選出畫線部分發音和其他三個<b>不同</b>的字。",
        options: ["bab<u>y</u>", "jell<u>y</u>", "fl<u>y</u>", "man<u>y</u>"],
        explain: "fly 只有一個音節，y 唸 /aɪ/；baby、jelly、many 有兩個音節，y 唸 /i/。" },
      { type: "single", points: 10, say: "A. sky, dry, my. B. fly, candy, my. C. sunny, sky, dry. D. baby, fly, jelly.", topic: T_Y, level: "中", answer: 0,
        stem: "哪一組的三個字，畫線部分<b>全部</b>都唸 /aɪ/？",
        options: ["sk<u>y</u>, dr<u>y</u>, m<u>y</u>", "fl<u>y</u>, cand<u>y</u>, m<u>y</u>", "sunn<u>y</u>, sk<u>y</u>, dr<u>y</u>", "bab<u>y</u>, fl<u>y</u>, jell<u>y</u>"],
        explain: "sky、dry、my 都只有一個音節，y 都唸 /aɪ/。candy、sunny、baby、jelly 的 y 唸 /i/。" },
      { type: "single", points: 10, topic: T_Y, level: "中", answer: 3,
        stem: "下列哪一個選項，兩個畫線部分的發音<b>相同</b>？",
        options: ["m<u>y</u> bab<u>y</u>", "a sunn<u>y</u> sk<u>y</u>", "m<u>y</u> jell<u>y</u>", "a funn<u>y</u> pupp<u>y</u>"],
        explain: "funny 和 puppy 都有兩個音節，y 都唸 /i/。my、sky 的 y 唸 /aɪ/，和 baby、sunny、jelly 的 y 不同。" },
      { type: "single", points: 10, say: "", topic: T_Y, level: "易", answer: 0, wide: true,
        stem: "字尾是 y 的字，下列哪一個說法符合發音的大原則？",
        options: ["只有一個音節的字，y 通常唸 /aɪ/", "只有一個音節的字，y 通常唸 /i/", "有兩個音節的字，y 通常不發音", "不管有幾個音節，y 都唸 /aɪ/"],
        explain: "大原則是：一個音節的字，字尾 y 唸 /aɪ/，像 sky；兩個以上音節的字，字尾 y 唸 /i/，像 candy。" },
      { type: "single", points: 10, topic: T_Y, level: "中", answer: 3, wide: true,
        stem: "puppy（小狗）有幾個音節？字尾的 y 怎麼唸？",
        options: ["1 個音節，y 唸 /aɪ/", "1 個音節，y 唸 /i/", "2 個音節，y 唸 /aɪ/", "2 個音節，y 唸 /i/"],
        explain: "puppy 可以拍兩下：pup-py，有 2 個音節，字尾 y 唸 /i/。" },
      { type: "single", points: 10, say: "A. candy. B. butterfly. C. sky. D. sunny.", topic: T_Y, level: "難", answer: 1,
        stem: "哪一個字有<b>兩個以上</b>的音節，字尾 y 卻唸 /aɪ/，是大原則的例外？",
        options: ["candy", "butterfly", "sky", "sunny"],
        explain: "butterfly（蝴蝶）有三個音節，可是字尾 y 唸 /aɪ/，是例外。sky 只有一個音節；candy、sunny 的 y 唸 /i/。" },
      { section: P2, type: "fill", points: 10, topic: T_Y, level: "易", answer: ["cry|ry"], say: "cry",
        stem: "哭：" + sp("c _ _"),
        explain: "哭是 cry，只有一個音節，字尾 y 唸 /aɪ/。" },
      { type: "fill", points: 10, topic: T_Y, level: "中", answer: ["happy|ay"], say: "happy",
        stem: "快樂的：" + sp("h _ p p _"),
        explain: "快樂的是 happy，中間有兩個 p，字尾 y 唸 /i/。" },
      { type: "fill", points: 10, topic: T_Y, level: "中", answer: ["why|hy"], say: "Why are you sad?",
        stem: "你為什麼難過？" + sp("W _ _") + " are you sad?",
        explain: "問「為什麼」用 Why，只有一個音節，字尾 y 唸 /aɪ/。w 後面的 h 別漏掉。" }
    ]
  }, {
    grade: 6, subject: "english", key: "p4",
    no: "Phonics Fun 4", title: "oi / oy", scope: "oi、oy 的發音 /ɔɪ/ 和拼字", minutes: 10,
    passages: {},
    questions: [
      { section: P1, type: "single", points: 10, topic: T_OI, level: "易", answer: 2,
        stem: "下列哪一個字畫線部分的發音和 t<u>oy</u> 相同？",
        options: ["c<u>a</u>ke", "b<u>ir</u>d", "c<u>oi</u>n", "m<u>y</u>"],
        explain: "oy 和 oi 都唸 /ɔɪ/，所以 coin 的 oi 和 toy 的 oy 發音相同。" },
      { type: "single", points: 10, topic: T_OI, level: "易", answer: 0,
        stem: "選出畫線部分發音和其他三個<b>不同</b>的字。",
        options: ["h<u>o</u>me", "s<u>oy</u>", "c<u>oi</u>n", "b<u>oy</u>"],
        explain: "soy、coin、boy 的畫線部分都唸 /ɔɪ/；home 的 o 唸長母音 /o/。" },
      { type: "single", points: 10, say: "", topic: T_OI, level: "中", answer: 3,
        stem: "下列哪一個字的拼法是<b>正確</b>的？",
        options: ["coyn", "toi", "oyl", "boy"],
        explain: "/ɔɪ/ 在字尾常寫成 oy：boy、toy；在字首或字中常寫成 oi：coin、oil。只有 boy 拼對。" },
      { type: "single", points: 10, say: "", topic: T_OI, level: "易", answer: 1,
        stem: "/ɔɪ/ 的聲音在一個字的<b>最後面</b>時，通常會拼成哪兩個字母？",
        options: ["oi", "oy", "or", "ir"],
        explain: "在字尾通常用 oy，例如 boy、toy、soy。oi 多半放在字首或字中。" },
      { type: "single", points: 10, topic: T_OI, level: "中", answer: 0,
        stem: "哪一組的三個字，畫線部分的發音<b>全部</b>相同？",
        options: ["c<u>oi</u>n, b<u>oy</u>, <u>oi</u>l", "t<u>oy</u>, s<u>oy</u>, b<u>ir</u>d", "<u>oi</u>l, f<u>or</u>, b<u>oy</u>", "c<u>ar</u>, t<u>oy</u>, c<u>oi</u>n"],
        explain: "coin、boy、oil 的 oi、oy 都唸 /ɔɪ/。bird 的 ir、for 的 or、car 的 ar 都不是 /ɔɪ/。" },
      { type: "single", points: 10, topic: T_OI, level: "難", answer: 2,
        stem: "The boy has a toy and a coin.<br>這個句子裡，有幾個字有 /ɔɪ/ 的聲音？",
        options: ["1 個", "2 個", "3 個", "4 個"],
        explain: "boy、toy、coin 這 3 個字有 /ɔɪ/ 的聲音。" },
      { type: "single", points: 10, topic: T_OI, level: "中", answer: 3,
        stem: "哪一組的英文和中文配<b>對</b>了？",
        options: ["toy－男孩", "oil－硬幣", "coin－玩具", "soy－大豆"],
        explain: "soy 是大豆。toy 是玩具，oil 是油，coin 是硬幣。" },
      { section: P2, type: "fill", points: 10, topic: T_OI, level: "易", answer: ["noise|oi"], say: "noise",
        stem: "噪音：" + sp("n _ _ s e") + "（提示：oi 或 oy）",
        explain: "/ɔɪ/ 在字的中間，用 oi：noise。" },
      { type: "fill", points: 10, topic: T_OI, level: "易", answer: ["joy|oy"], say: "joy",
        stem: "歡樂、喜悅：" + sp("j _ _") + "（提示：oi 或 oy）",
        explain: "/ɔɪ/ 在字尾，用 oy：joy。" },
      { type: "fill", points: 10, topic: T_OI, level: "中", answer: ["point|oin"], say: "Point to the desk.",
        stem: "請指著書桌。" + sp("P _ _ _ t") + " to the desk.",
        explain: "用手指著是 point：p-o-i-n-t。/ɔɪ/ 在字的中間，用 oi。" }
    ]
  }, {
    grade: 6, subject: "english", key: "p5",
    no: "Phonics Fun 5", title: "ou / ow", scope: "ou、ow 的發音 /aʊ/ 和拼字", minutes: 10,
    passages: {},
    questions: [
      { section: P1, type: "single", points: 10, topic: T_OU, level: "易", answer: 2,
        stem: "下列哪一個字畫線部分的發音和 t<u>ow</u>n 相同？",
        options: ["sn<u>ow</u>", "b<u>oo</u>k", "m<u>ou</u>th", "c<u>a</u>ke"],
        explain: "town 的 ow 和 mouth 的 ou 都唸 /aʊ/。snow 的 ow 唸 /o/，不一樣。" },
      { type: "single", points: 10, topic: T_OU, level: "中", answer: 3,
        stem: "選出畫線部分發音和其他三個<b>不同</b>的字。",
        options: ["c<u>ow</u>", "h<u>ow</u>", "d<u>ow</u>n", "yell<u>ow</u>"],
        explain: "cow、how、down 的 ow 都唸 /aʊ/；yellow 的 ow 唸 /o/。" },
      { type: "single", points: 10, topic: T_OU, level: "中", answer: 0,
        stem: "下列哪一組，兩個字畫線部分的發音<b>相同</b>？",
        options: ["m<u>ou</u>se – h<u>ow</u>", "cl<u>ou</u>d – sn<u>ow</u>", "s<u>ou</u>p – c<u>ow</u>", "yell<u>ow</u> – d<u>ow</u>n"],
        explain: "mouse 的 ou 和 how 的 ow 都唸 /aʊ/。snow、yellow 的 ow 唸 /o/，soup 的 ou 唸 /u/。" },
      { type: "single", points: 10, say: "", topic: T_OU, level: "中", answer: 2,
        stem: "下列哪一個字的拼法是<b>正確</b>的？",
        options: ["clowd", "toun", "mouth", "mowse"],
        explain: "嘴巴 mouth 拼對了。正確的拼法是 cloud（雲）、town（城鎮）、mouse（老鼠）。" },
      { type: "single", points: 10, say: "A. down. B. soup. C. mouse. D. town.", topic: T_OU, level: "難", answer: 1,
        stem: "哪一個字<b>沒有</b> /aʊ/ 的聲音？",
        options: ["down", "soup", "mouse", "town"],
        explain: "soup（湯）的 ou 唸 /u/，是例外。down、mouse、town 都有 /aʊ/ 的聲音。" },
      { type: "single", points: 10, topic: T_OU, level: "易", answer: 3,
        stem: "哪一組的英文和中文配<b>對</b>了？",
        options: ["cow－老鼠", "cloud－嘴巴", "mouth－城鎮", "down－向下"],
        explain: "down 是「向下」。cow 是乳牛，cloud 是雲，mouth 是嘴巴。" },
      { type: "single", points: 10, topic: T_OU, level: "易", answer: 1,
        stem: "把 cow 的第一個字母 c 換成 h，會變成哪一個意思的字？",
        options: ["雲", "如何、怎麼樣", "向下", "乳牛"],
        explain: "c 換成 h 變成 how，意思是「如何、怎麼樣」，ow 一樣唸 /aʊ/。" },
      { section: P2, type: "fill", points: 10, topic: T_OU, level: "易", answer: ["house|ou"], say: "house",
        stem: "房子：" + sp("h _ _ s e") + "（提示：ou 或 ow）",
        explain: "房子是 house，中間的 /aʊ/ 拼成 ou。" },
      { type: "fill", points: 10, topic: T_OU, level: "中", answer: ["brown|ow"], say: "brown",
        stem: "咖啡色的：" + sp("b r _ _ n") + "（提示：ou 或 ow）",
        explain: "咖啡色是 brown，/aʊ/ 拼成 ow，和 down、town 一樣後面接 n。" },
      { type: "fill", points: 10, topic: T_OU, level: "中", answer: ["out|ou"], say: "Let's go out.",
        stem: "我們出去吧！Let's go " + sp("_ _ t") + ".（提示：ou 或 ow）",
        explain: "「出去」是 go out，/aʊ/ 在字首，拼成 ou。" }
    ]
  }, {
    grade: 6, subject: "english", key: "t2",
    no: "Topic 2", title: "Healthy Eating 健康飲食", scope: "健康飲食的單字、句子和短文閱讀", minutes: 15,
    passages: {
      p1: {
        title: "閱讀下面的短文，回答問題",
        html: `<p><b>Ken and the Sweet Tomato</b></p>
<p>Ken likes French fries, cookies, and candy. He doesn't like vegetables. He is always tired at school. "You need healthy food, Ken," says his teacher. "Let's visit a farm on Saturday!"</p>
<p>On the farm, Ken sees carrots, tomatoes, and chickens. The chickens don't live in small boxes. They run on the grass. The farmer gives Ken a fresh tomato. "Wow! It's so sweet!" says Ken.</p>
<p>Now Ken eats fruit and vegetables every day. He is strong and healthy. He likes cookies, too, but he eats them only on Sundays.</p>
<p class='mute'>（tired 疲倦的；visit 參觀；grass 草地；fresh 新鮮的；strong 強壯的）</p>`
      }
    },
    questions: [
      { section: "一、是非題：對的打 ○，不對的打 ✕（每題 5 分，共 20 分）", type: "tf", points: 5, fig: LUNCH, topic: T_HE, level: "易", answer: true,
        stem: "看下圖，這句話對嗎？<br>Lunch A has an egg and an apple.",
        explain: "Lunch A 有蛋（egg）、蘋果（apple）和青花菜，所以對。" },
      { type: "tf", points: 5, fig: LUNCH, topic: T_HE, level: "易", answer: false,
        stem: "看下圖，這句話對嗎？<br>Lunch B has fruit and vegetables.",
        explain: "Lunch B 是糖果、餅乾和薯條，沒有水果（fruit），也沒有蔬菜（vegetables）。" },
      { type: "tf", points: 5, topic: T_HE, level: "易", answer: false,
        stem: "這個說法對嗎？<br>Eating lots of candy every day is healthy.",
        explain: "每天吃很多糖果（candy）不健康（healthy 是「健康的」），糖果要少吃。" },
      { type: "tf", points: 5, topic: T_HE, level: "中", answer: true,
        stem: "這個說法對嗎？<br>Carrots（紅蘿蔔）and onions（洋蔥）are vegetables.",
        explain: "紅蘿蔔（carrots）和洋蔥（onions）都是蔬菜（vegetables），所以對。" },

      { section: S2, type: "single", points: 7, topic: T_HE, level: "中", answer: 2,
        stem: "哪一種食物和其他三種<b>不是</b>同一類？",
        options: ["apple", "banana", "carrot", "orange"],
        explain: "apple、banana、orange 都是水果（fruit）；carrot 紅蘿蔔是蔬菜。" },
      { type: "single", points: 7, topic: T_HE, level: "易", answer: 3,
        stem: "小晴肚子餓了，想吃健康的點心。哪一個最適合？",
        options: ["candy", "cookies", "French fries", "a banana"],
        explain: "香蕉（banana）是水果，最健康。糖果、餅乾太甜，薯條太油，要少吃。" },
      { type: "single", points: 7, fig: LUNCH, say: "", topic: T_HE, level: "易", answer: 0, wide: true,
        stem: "看下圖，哪一份午餐比較健康？為什麼？",
        options: ["Lunch A，因為有蔬菜、水果和蛋", "Lunch A，因為有很多糖", "Lunch B，因為有新鮮的蔬菜", "Lunch B，因為有新鮮的水果"],
        explain: "Lunch A 有青花菜、蘋果和蛋，營養比較多。Lunch B 是糖果、餅乾和薯條，太甜也太油。" },
      { type: "single", points: 7, topic: T_HE, level: "易", answer: 1,
        stem: "A: I want to be healthy.<br>B: ______",
        options: ["Eat more candy.", "Eat more vegetables.", "Eat lots of cookies.", "Eat lots of French fries."],
        explain: "想要健康，要多吃蔬菜：Eat more vegetables.　more 是「更多」。" },
      { type: "single", points: 7, passage: "p1", say: "", topic: T_HE, level: "易", answer: 0, wide: true,
        stem: "還沒去農場以前，Ken 喜歡吃什麼？",
        options: ["薯條、餅乾和糖果", "水果和蔬菜", "紅蘿蔔和番茄", "沙拉和蛋"],
        explain: "第一段寫 Ken likes French fries, cookies, and candy，就是薯條、餅乾和糖果。" },
      { type: "single", points: 7, passage: "p1", topic: T_HE, level: "易", answer: 3,
        stem: "Where do they go on Saturday?",
        options: ["To the park.", "To a store.", "To a pizza shop.", "To a farm."],
        explain: "老師說 Let's visit a farm on Saturday!，所以星期六去農場（farm）。" },
      { type: "single", points: 7, passage: "p1", topic: T_HE, level: "中", answer: 3, wide: true,
        stem: "What do the chickens do on the farm?",
        options: ["They sleep in small boxes.", "They eat cookies.", "They go to school.", "They run on the grass."],
        explain: "第二段寫 They run on the grass，雞可以在草地上跑。文章說牠們不是住在小箱子裡。" },
      { type: "single", points: 7, passage: "p1", topic: T_HE, level: "難", answer: 1, wide: true,
        stem: "Which sentence is TRUE?",
        options: ["Ken eats cookies every day now.", "Ken eats vegetables every day now.", "The farmer gives Ken some candy.", "Ken doesn't like the tomato."],
        explain: "最後一段寫 Now Ken eats fruit and vegetables every day，所以 B 對。Ken 只在星期日吃餅乾；農夫給的是番茄，Ken 覺得很甜。" },

      { section: S3, type: "fill", points: 8, topic: T_HE, level: "易", answer: ["meat|ea"], say: "meat",
        stem: "肉：" + sp("m _ _ t"),
        explain: "肉是 meat：m-e-a-t，中間是 ea。" },
      { type: "fill", points: 8, fig: RICE, topic: T_HE, level: "易", answer: ["rice|ie"], say: "rice",
        stem: "下圖碗裡白白的食物是飯：" + sp("r _ c _"),
        explain: "飯是 rice：r-i-c-e。" },
      { type: "fill", points: 8, topic: T_HE, level: "中", answer: ["market|ae|farmers' market|a farmers' market"], say: "farmers' market",
        stem: "農夫市集，可以買到新鮮的蔬果：farmers' " + sp("m _ r k _ t"),
        explain: "市集、市場是 market：m-a-r-k-e-t。" }
    ]
  }, {
    grade: 6, subject: "english", key: "l3",
    no: "Lesson 3", title: "可數食物", scope: "可數食物的單複數、a / an、How many … do you need?", minutes: 15,
    passages: {},
    questions: [
      { section: "一、是非題：對的打 ○，不對的打 ✕（每題 5 分，共 20 分）", type: "tf", points: 5, topic: T_C, level: "易", answer: false,
        stem: "這個句子寫得對嗎？<br>I need two tomato.",
        explain: "two 後面要用複數。tomato 的複數要加 es：two tomatoes。" },
      { type: "tf", points: 5, topic: T_HM, level: "中", answer: false,
        stem: "這個句子寫得對嗎？<br>How many potato do you need?",
        explain: "How many 後面要接複數。potato 的複數加 es：How many potatoes do you need?" },
      { type: "tf", points: 5, topic: T_C, level: "易", answer: true,
        stem: "這個句子寫得對嗎？<br>I have one egg and three carrots.",
        explain: "one 後面用單數 egg，three 後面用複數 carrots，句子正確。" },
      { type: "tf", points: 5, fig: LIST, topic: T_C, level: "易", answer: true,
        stem: "看下圖的購物單，這句話對嗎？<br>We need four apples.",
        explain: "購物單上蘋果的數量是 4，four 後面用複數 apples，所以對。" },

      { section: S2, type: "single", points: 7, fig: LIST, topic: T_HM, level: "易", answer: 1,
        stem: "看下圖的購物單回答：<br>A: How many eggs do we need?<br>B: ______",
        options: ["Four.", "Six.", "Three.", "Two."],
        explain: "How many 問數量。購物單上蛋的數量是 6，所以回答 Six." },
      { type: "single", points: 7, topic: T_C, level: "中", answer: 2,
        stem: "下列哪一個複數的寫法是<b>錯</b>的？",
        options: ["eggs", "boxes", "cherrys", "hamburgers"],
        explain: "cherry 字尾是子音 r 加 y，要把 y 改成 ies：cherries。其他三個都寫對了。" },
      { type: "single", points: 7, topic: T_C, level: "易", answer: 2,
        stem: "We need six ______.",
        options: ["peach", "peachs", "peaches", "a peach"],
        explain: "six 後面要用複數。peach 字尾是 ch，複數加 es：peaches。" },
      { type: "single", points: 7, topic: T_SA, level: "易", answer: 1,
        stem: "Amy has ______ orange.",
        options: ["a", "an", "two", "many"],
        explain: "orange 是單數，開頭是母音，用 an orange。two 和 many 後面要接複數 oranges。" },
      { type: "single", points: 7, topic: T_SA, level: "中", answer: 3,
        stem: "下列哪一句寫得對？",
        options: ["I have an carrot.", "I have a egg.", "I have a onion.", "I have an apple."],
        explain: "apple、egg、onion 的開頭都是母音，要用 an；carrot 的開頭是子音，要用 a。只有 an apple 寫對。" },
      { type: "single", points: 7, topic: T_C, level: "中", answer: 0,
        stem: "There are ______ in the box.",
        options: ["seven onions", "one potato", "an egg", "a tomato"],
        explain: "There are 後面要接複數，只有 seven onions 是複數。其他三個都只有一個，要用 There is。" },
      { type: "single", points: 7, topic: T_HM, level: "易", answer: 0, wide: true,
        stem: "A: ______<br>B: I need ten eggs.",
        options: ["How many eggs do you need?", "How old are you?", "What time is it?", "Where are you from?"],
        explain: "B 回答需要十顆蛋，所以 A 問的是「你需要幾顆蛋？」：How many eggs do you need?" },
      { type: "single", points: 7, topic: T_HM, level: "難", answer: 3,
        stem: "Ben makes sandwiches. He needs two eggs for one sandwich. He wants to make four sandwiches.<br>How many eggs does he need?",
        options: ["Two eggs.", "Six eggs.", "Eight egg.", "Eight eggs."],
        explain: "一個三明治要 2 顆蛋，4 個要 2 × 4 = 8 顆。eight 後面用複數，所以是 Eight eggs." },

      { section: S3, type: "fill", points: 8, fig: BANANAS, topic: T_C, level: "中", answer: ["bananas|aas|three bananas"], say: "three bananas",
        stem: "看下圖，桌上有三根香蕉：three " + sp("b _ n a n _ _"),
        explain: "香蕉是 banana，three 後面用複數，加 s 變 bananas。" },
      { type: "fill", points: 8, topic: T_C, level: "中", answer: ["cookies|oos|six cookies"], say: "six cookies",
        stem: "六塊餅乾：six " + sp("c _ _ k i e _"),
        explain: "餅乾是 cookie，中間有兩個 o；six 後面用複數，加 s 變 cookies。" },
      { type: "fill", points: 8, topic: T_C, level: "易", answer: ["I need five carrots."],
        stem: "把字詞排成正確的句子：（我需要五根紅蘿蔔。）<br>( five / need / carrots / I ) .",
        explain: "先說誰（I），再說 need，最後說數量和東西（five carrots）：I need five carrots." }
    ]
  }, {
    grade: 6, subject: "english", key: "l4",
    no: "Lesson 4", title: "不可數食物、點餐與價錢", scope: "不可數食物與量詞、some / any、點餐、How much is it?", minutes: 15,
    passages: {},
    questions: [
      { section: "一、是非題：英文句子寫得對打 ○，錯打 ✕（每題 5 分，共 20 分）", type: "tf", points: 5, topic: T_U, level: "中", answer: false,
        stem: "There are some rice in the bowl.",
        explain: "rice 是不可數名詞，要用 There is：There is some rice in the bowl." },
      { type: "tf", points: 5, topic: T_SHOP, level: "易", answer: true,
        stem: "I'd like a glass of milk, please.",
        explain: "I'd like …, please. 是點餐的禮貌說法，milk 不可數，用 a glass of milk，句子正確。" },
      { type: "tf", points: 5, topic: T_SA, level: "易", answer: true,
        stem: "I don't have any bread.",
        explain: "否定句（don't have）用 any，bread 不可數，不加 s，句子正確。" },
      { type: "tf", points: 5, topic: T_HM, level: "中", answer: false,
        stem: "How much is the hot dogs?",
        explain: "hot dogs 是複數，要用 are：How much are the hot dogs?" },

      { section: S2, type: "single", points: 7, fig: CUPS, topic: T_U, level: "中", answer: 2,
        stem: "看下圖，杯子裡裝的是茶。哪一個和圖相符，而且寫法正確？",
        options: ["a cup of tea", "three cup of teas", "three cups of tea", "three bowls of tea"],
        explain: "圖上有 3 杯茶。要用複數的是容器 cups，tea 不可數，不加 s：three cups of tea。bowl 是碗。" },
      { type: "single", points: 7, topic: T_HM, level: "中", answer: 1,
        stem: "How much ______ do you need?",
        options: ["eggs", "soup", "onions", "apples"],
        explain: "How much 後面接不可數名詞，soup（湯）不可數。eggs、onions、apples 是可數複數，要用 How many。" },
      { type: "single", points: 7, topic: T_SA, level: "中", answer: 3,
        stem: "A: Would you like ______ juice?<br>B: Yes, please.",
        options: ["two", "an", "many", "some"],
        explain: "請別人喝東西時用 some：Would you like some juice?　這裡的 juice 沒有加 s，不能用 two、an 或 many。" },
      { type: "single", points: 7, topic: T_SA, level: "易", answer: 0,
        stem: "Sorry, we don't have ______ milk.",
        options: ["any", "many", "a", "two"],
        explain: "否定句（don't have）用 any。milk 不可數，不能用 many、a 或 two。" },
      { type: "single", points: 7, topic: T_SHOP, level: "難", answer: 0,
        stem: "把下面的句子排成合理的點餐對話，順序是哪一個？<br>① How much is it?<br>② Can I help you?<br>③ It's 45 dollars.<br>④ I'd like a sandwich, please.",
        options: ["②④①③", "①②③④", "④③②①", "②①④③"],
        explain: "店員先問 Can I help you?，客人點餐 I'd like a sandwich, please.，再問價錢 How much is it?，最後店員回答 It's 45 dollars." },
      { type: "single", points: 7, fig: MENU, topic: T_SHOP, level: "中", answer: 1,
        stem: "Look at the menu. Amy wants a bowl of noodles and a cup of tea. How much is it?",
        options: ["65 dollars.", "70 dollars.", "75 dollars.", "95 dollars."],
        explain: "一碗麵 50 元，一杯茶 20 元：50 + 20 = 70（dollars）。" },
      { type: "single", points: 7, topic: T_U, level: "易", answer: 0,
        stem: "I want a ______ of bread.",
        options: ["piece", "cup", "glass", "pair"],
        explain: "一片麵包是 a piece of bread。cup 和 glass 是裝飲料的杯子，pair 是一雙。" },
      { type: "single", points: 7, topic: T_SHOP, level: "易", answer: 2,
        stem: "A: Here's your soup.<br>B: Thank you.<br>A: ______",
        options: ["Yes, please.", "How much is it?", "You're welcome.", "I'd like some soup."],
        explain: "別人說 Thank you.，要回答 You're welcome.（不客氣）。" },

      { section: S3, type: "fill", points: 8, topic: T_U, level: "中", answer: ["bottle|ol"], say: "a bottle of water",
        stem: "一瓶水：a " + sp("b _ t t _ e") + " of water",
        explain: "瓶子是 bottle：b-o-t-t-l-e，中間有兩個 t。" },
      { type: "fill", points: 8, fig: MENU, topic: T_SHOP, level: "難", unit: "dollars", answer: ["20|twenty"],
        stem: "Look at the menu. Tom has 100 dollars. He buys a bowl of noodles and two eggs. How much money does he have now?",
        explain: "一碗麵 50 元，蛋 2 顆：15 × 2 = 30；共 50 + 30 = 80 元。100 − 80 = 20（dollars）。" },
      { type: "fill", points: 8, topic: T_SHOP, level: "中", answer: ["I would like some tea."],
        stem: "把字詞排成正確的句子：（我想要一些茶。）<br>( some / like / I / tea / would ) .",
        explain: "點餐句型 I would like ＋ 想要的東西：I would like some tea." }
    ]
  });
})();
