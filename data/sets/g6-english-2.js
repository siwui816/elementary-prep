(function () {
  const A = window.ART, {svg, text, shadow, O} = A;
  const sc = (x, y, s, body) => `<g transform='translate(${x} ${y}) scale(${s})'>${body}</g>`;

  /* 小圖示 */
  const tomato = (cx, cy, r) => `<g><circle cx='${cx}' cy='${cy}' r='${r}' fill='#ef5350' stroke='${O}' stroke-width='1.8'/><path d='M${cx - 8} ${cy - r + 2} l4 3 l4 -6 l4 6 l4 -3 l-2 7 h-12z' fill='#43a047' stroke='${O}' stroke-width='1.2'/><ellipse cx='${cx - r * .5}' cy='${cy - r * .05}' rx='${r * .16}' ry='${r * .28}' fill='#fff' opacity='.5'/></g>`;
  const pizza = (cx, cy) => `<g><path d='M${cx - 14} ${cy - 8} L${cx} ${cy + 14} L${cx + 14} ${cy - 8}z' fill='#ffd24d' stroke='${O}' stroke-width='1.6'/><path d='M${cx - 16} ${cy - 8} q0 -6 6 -6 h20 q6 0 6 6 q0 3 -4 3 h-24 q-4 0 -4 -3z' fill='#d99a5b' stroke='${O}' stroke-width='1.6'/><circle cx='${cx - 4}' cy='${cy - .5}' r='2.8' fill='#e8434f' stroke='${O}' stroke-width='1'/><circle cx='${cx + 5}' cy='${cy - 1}' r='2.4' fill='#e8434f' stroke='${O}' stroke-width='1'/><circle cx='${cx}' cy='${cy + 6}' r='2.2' fill='#e8434f' stroke='${O}' stroke-width='1'/></g>`;
  const hotdog = (cx, cy) => `<g><rect x='${cx - 16}' y='${cy - 8}' width='32' height='17' rx='8' fill='#f0b25a' stroke='${O}' stroke-width='1.6'/><rect x='${cx - 19}' y='${cy - 4}' width='38' height='8' rx='4' fill='#d9583f' stroke='${O}' stroke-width='1.6'/><path d='M${cx - 13} ${cy} q3 -4 6 0 t6 0 t6 0 t6 0' fill='none' stroke='#ffd24d' stroke-width='2'/></g>`;
  const banana = (cx, cy) => `<g><path d='M${cx - 15} ${cy - 8} q2 20 22 18 q7 -1 9 -6 q-18 4 -25 -14z' fill='#ffd83d' stroke='${O}' stroke-width='1.6'/><path d='M${cx - 15} ${cy - 8} l0 -4 l5 -1 l1 3z' fill='#8a6a2a' stroke='${O}' stroke-width='1.2'/><path d='M${cx - 10} ${cy - 2} q5 12 18 11' fill='none' stroke='#e0a400' stroke-width='1.2'/></g>`;

  const soup = (cx, cy) => sc(cx, cy - 4, .5, `<path d='M-10 -10 q-6 -7 0 -14 M8 -10 q-6 -7 0 -14' fill='none' stroke='var(--mute)' stroke-width='3'/>` + A.bowl(0, 0, '', false) + `<ellipse cx='0' cy='0' rx='34' ry='8' fill='#ff9a4d' stroke='${O}' stroke-width='3'/><circle cx='-12' cy='0' r='3' fill='#4caf50'/><circle cx='10' cy='-1' r='3' fill='#4caf50'/><circle cx='0' cy='3' r='2.5' fill='#fff3cf'/>`);

  /* 木桌：桌面頂 y */
  const table = y => `<rect x='4' y='${y}' width='332' height='14' rx='5' fill='#d9a066' stroke='${O}' stroke-width='1.6'/><rect x='8' y='${y + 3}' width='324' height='3' rx='1.5' fill='#fff' opacity='.35'/>`;
  /* 五顆蛋、兩顆番茄 */
  const FOOD = svg(340, 112, table(90)
    + [34, 74, 114, 154, 194].map(x => shadow(x, 90, 14, 2.5) + A.egg(x, 75, 1.5)).join('')
    + [252, 302].map(x => shadow(x, 90, 18, 2.5) + tomato(x, 70, 20)).join(''), 'food on a table');
  /* 三瓶水（瓶底 = y + h + 3） */
  const WATER = svg(300, 120, `<rect x='4' y='96' width='292' height='14' rx='5' fill='#d9a066' stroke='${O}' stroke-width='1.6'/><rect x='8' y='99' width='284' height='3' rx='1.5' fill='#fff' opacity='.35'/>`
    + [60, 150, 240].map(x => shadow(x, 96, 22, 3) + A.bottle(x - 17, 13, '#bfe3ff', 80)
      + `<path d='M${x} 56 q-6 8 0 11 q6 -3 0 -11z' fill='#4f8fe8'/>`).join(''), 'drinks on a table');

  /* 菜單（品名與價錢不可改：pizza 70、hot dog 35、a bowl of soup 40、a cup of tea 20、banana 10） */
  const rows = [
    [pizza, 'pizza', 70], [hotdog, 'hot dog', 35],
    [(x, y) => soup(x, y), 'a bowl of soup', 40],
    [(x, y) => sc(x - 10, y - 6, .5, A.cup(0, 0)), 'a cup of tea', 20], [banana, 'banana', 10]];
  const MENU = svg(340, 250,
    `<rect x='12' y='12' width='320' height='234' rx='16' fill='#000' opacity='.1'/>`
    + `<rect x='8' y='6' width='324' height='236' rx='16' fill='var(--il-card)' stroke='${O}' stroke-width='2'/>`
    + `<path d='M8 22 q0 -16 16 -16 h292 q16 0 16 16 v26 h-324z' fill='#2e9b5a' stroke='${O}' stroke-width='2'/>`
    + `<path d='M8 48 ${Array.from({length: 18}, () => 'q9 10 18 0').join(' ')}' fill='#2e9b5a' stroke='${O}' stroke-width='1.6'/>`
    + text(170, 35, 'Sunny Lunch Bar　MENU', {fs: 18, fw: 900, c: '#fff'})
    + rows.map(([ic, name, p], i) => {
      const y = 84 + i * 35;
      return ic(38, y - 5) + text(68, y, name, {a: 'start', fs: 16, fw: 700})
        + `<line x1='${68 + A.tw(name, 16) + 12}' y1='${y - 4}' x2='226' y2='${y - 4}' stroke='var(--il-tagline)' stroke-width='2' stroke-dasharray='2 5'/>`
        + text(318, y, `${p} dollars`, {a: 'end', fs: 16, fw: 700});
    }).join(''), 'menu');

  const T_Y = "Phonics：字尾 y", T_OI = "Phonics：oi / oy", T_OU = "Phonics：ou / ow",
    T_C = "可數食物與複數", T_U = "不可數食物與量詞", T_HM = "How many / How much",
    T_SA = "some / any", T_SHOP = "購物對話與價錢", T_HE = "Topic 2 健康飲食";
  const sp = s => `<span class='spell'>${s}</span>`;

  (window.SETS = window.SETS || []).push({
    grade: 6, subject: "english", key: "2",
    title: "期末考模擬卷（第二份）",
    scope: "Phonics Fun 3–5、Topic 2 Healthy Eating、Lesson 3–4（可數／不可數食物、購物）",
    minutes: 40,
    passages: {
      p1: {
        title: "閱讀下面的文章，回答第 41–45 題",
        html: `<p><b>Grandpa's Soup</b></p>
<p>It is a cold Sunday. Grandpa wants to make vegetable soup. "What do we need?" asks Ben. "We need four potatoes and two onions," says Grandpa. "We have some tomatoes at home."</p>
<p>They go to the store. The potatoes are 40 dollars, and the onions are 25 dollars. Ben wants some cookies. "No cookies today. They are too sweet," says Grandpa. "Let's buy some bananas. Fruit is good for you." The bananas are 30 dollars.</p>
<p>At home, Ben washes the vegetables, and Grandpa cooks the soup. Grandma puts the hot soup in five bowls. "I don't like onions," says Ben, "but this soup is great! I want one more bowl, please."</p>`
      }
    },
    questions: [
      // 一、是非題
      { section: "一、是非題：英文句子寫得對打 ○，錯打 ✕（每題 2 分，共 10 分）", type: "tf", points: 2, topic: T_C, level: "易",
        stem: "We need five peaches for the party.", answer: true,
        explain: "five 後面要用複數，peach 字尾是 ch，複數加 es 變 peaches，句子正確。" },
      { type: "tf", points: 2, topic: T_U, level: "中",
        stem: "I'd like two bowl of soup, please.", answer: false,
        explain: "兩碗時，容器要用複數：two bowls of soup。soup 不可數，不加 s。" },
      { type: "tf", points: 2, topic: T_HM, level: "中",
        stem: "How much bananas do you need?", answer: false,
        explain: "banana 數得出來，而且 bananas 是複數，問數量要用 How many：How many bananas do you need?" },
      { type: "tf", points: 2, topic: T_SHOP, level: "易",
        stem: "How much are the cookies? They are 30 dollars.", answer: true,
        explain: "cookies 是複數，所以問 How much are the cookies?，回答用 They are，句子正確。" },
      { type: "tf", points: 2, topic: T_SA, level: "易",
        stem: "I want an banana and an egg.", answer: false,
        explain: "banana 開頭是子音，要用 a banana；egg 開頭是母音，用 an egg 才對。" },

      // 二、字母拼讀
      { section: "二、字母拼讀選擇題（每題 2 分，共 10 分）", type: "single", points: 2, topic: T_Y, level: "易",
        stem: "下列哪一個字畫線部分的發音和 jell<u>y</u> 相同？",
        options: ["m<u>y</u>", "bab<u>y</u>", "dr<u>y</u>", "fl<u>y</u>"], answer: 1,
        explain: "jelly 和 baby 都有兩個音節，字尾 y 唸 /i/；my、dry、fly 只有一個音節，y 唸 /aɪ/。" },
      { type: "single", points: 2, topic: T_Y, level: "中",
        stem: "下列哪一組，兩個字畫線部分的發音<b>不同</b>？",
        options: ["cr<u>y</u> – wh<u>y</u>", "cand<u>y</u> – happ<u>y</u>", "sk<u>y</u> – sunn<u>y</u>", "m<u>y</u> – fl<u>y</u>"], answer: 2,
        explain: "sky 的 y 唸 /aɪ/，sunny 的 y 唸 /i/，所以不同。cry、why、my、fly 都唸 /aɪ/；candy、happy 都唸 /i/。" },
      { type: "single", points: 2, topic: T_OI, level: "易",
        stem: "選出畫線部分發音和其他三個<b>不同</b>的字。",
        options: ["b<u>oy</u>", "<u>oi</u>l", "h<u>ou</u>se", "p<u>oi</u>nt"], answer: 2,
        explain: "boy、oil、point 的 oy、oi 都唸 /ɔɪ/；house 的 ou 唸 /aʊ/。" },
      { type: "single", points: 2, topic: T_OU, level: "中",
        stem: "下列哪一個字畫線部分的發音和 c<u>ow</u> 相同？",
        options: ["sn<u>ow</u>", "s<u>ou</u>p", "t<u>oy</u>", "<u>ou</u>t"], answer: 3,
        explain: "cow 的 ow 和 out 的 ou 都唸 /aʊ/。snow 的 ow 唸 /o/，soup 的 ou 唸 /u/，toy 的 oy 唸 /ɔɪ/。" },
      { type: "single", points: 2, topic: T_OU, level: "難", wide: true,
        stem: "下列哪一個選項，兩個畫線部分的發音<b>相同</b>？",
        options: ["a m<u>ou</u>se in the t<u>ow</u>n", "a br<u>ow</u>n c<u>oi</u>n", "a b<u>oy</u> and a c<u>ow</u>", "a t<u>oy</u> in the h<u>ou</u>se"], answer: 0,
        explain: "mouse 的 ou 和 town 的 ow 都唸 /aʊ/。其他三個選項都是一個唸 /aʊ/、一個唸 /ɔɪ/。" },

      // 三、選擇題
      { section: "三、選擇題（每題 2 分，共 24 分）", type: "single", points: 2, topic: T_C, level: "易", fig: FOOD, wide: true,
        stem: "Look at the picture. Which sentence is right?",
        options: ["There are three eggs.", "There are five eggs.", "There are two tomato.", "There is two tomatoes."], answer: 1,
        explain: "圖上有 5 顆蛋：There are five eggs。番茄有 2 顆，要說 There are two tomatoes.，C 沒有用複數，D 不能用 is。" },
      { type: "single", points: 2, topic: T_C, level: "易",
        stem: "There is one ______ in the bag.",
        options: ["eggs", "cookies", "sandwich", "onions"], answer: 2,
        explain: "one 是一個，後面要用單數。只有 sandwich 是單數，其他都加了 s，是複數。" },
      { type: "single", points: 2, topic: T_C, level: "中",
        stem: "下列哪一個字變成複數的方法和其他三個<b>不同</b>？",
        options: ["peach", "sandwich", "box", "apple"], answer: 3,
        explain: "peach、sandwich、box 的字尾是 ch 或 x，複數加 es；apple 的複數只加 s：apples。" },
      { type: "single", points: 2, topic: T_HM, level: "易",
        stem: "A: ______ onions do you need?<br>B: Three, please.",
        options: ["How many", "How much", "How old", "What time"], answer: 0,
        explain: "B 回答三個，A 問的是數量；onions 是可數複數，所以用 How many。" },
      { type: "single", points: 2, topic: T_SHOP, level: "中", wide: true,
        stem: "你想有禮貌地點一個漢堡，應該對店員說哪一句？",
        options: ["I don't like hamburgers.", "How many hamburgers do you have?", "You're welcome.", "I would like a hamburger, please."], answer: 3,
        explain: "點餐的禮貌用語是 I would like …, please。A 是說不喜歡漢堡，B 是問店裡有幾個，C 是別人道謝時才說的。" },
      { type: "single", points: 2, topic: T_SA, level: "難",
        stem: "We have ______ bananas, but we don't have ______ apples.",
        options: ["some / any", "any / some", "a / any", "some / an"], answer: 0,
        explain: "前半句是肯定句，用 some bananas；後半句有 don't，是否定句，用 any apples。複數前面不能用 a 或 an。" },
      { type: "single", points: 2, topic: T_SA, level: "中",
        stem: "Leo eats ______ egg every morning.",
        options: ["a", "an", "two", "many"], answer: 1,
        explain: "egg 是單數，而且開頭是母音，所以用 an egg。two 和 many 後面要接複數 eggs。" },
      { type: "single", points: 2, topic: T_U, level: "中", fig: WATER, wide: true,
        stem: "Look at the picture. What's on the table?",
        options: ["Three glasses of water.", "Three bottle of waters.", "A bottle of water.", "Three bottles of water."], answer: 3,
        explain: "圖上有 3 瓶水。容器要用複數 bottles，water 不可數，不加 s：three bottles of water。glass 是玻璃杯。" },
      { type: "single", points: 2, topic: T_U, level: "中", wide: true,
        stem: "下列哪一組的食物，<b>全部</b>都是不可數名詞？",
        options: ["milk, rice, water", "juice, egg, soup", "tea, apple, bread", "water, onion, milk"], answer: 0,
        explain: "milk、rice、water 都是不可數名詞。其他三組裡的 egg、apple、onion 數得出來，是可數名詞。" },
      { type: "single", points: 2, topic: T_U, level: "中",
        stem: "There is some ______ on the table.",
        options: ["apples", "eggs", "bread", "cookies"], answer: 2,
        explain: "句子用 is，後面要接不可數名詞 bread。apples、eggs、cookies 是複數，要用 There are。" },
      { type: "single", points: 2, topic: T_U, level: "易",
        stem: "I'm going to the park. I need a ______ of water.",
        options: ["pair", "bottle", "piece", "plate"], answer: 1,
        explain: "帶水出門用瓶子裝：a bottle of water（一瓶水）。pair 是一雙，piece 是一片、一塊，plate 是盤子，都不能裝水帶出門。" },
      { type: "single", points: 2, topic: T_HE, level: "易", wide: true, say: "",
        stem: "小晴想吃得健康，選哪一份午餐最好？",
        options: ["rice, vegetables, and an egg", "candy and cookies", "French fries and candy", "cookies and French fries"], answer: 0,
        explain: "飯、蔬菜和蛋有多種營養，最健康。糖果（candy）、餅乾（cookies）和薯條（French fries）太甜或太油，要少吃。" },

      // 四、拼字
      { section: "四、拼字填充：依照中文意思，寫出完整的英文單字（每題 2 分，共 16 分）", type: "fill", points: 2, topic: T_OI, level: "易",
        stem: "玩具：" + sp("t _ _") + "（提示：oi 或 oy）", answer: ["toy"], say: "toy",
        explain: "oy 通常在字尾，玩具是 toy。" },
      { type: "fill", points: 2, topic: T_OI, level: "易",
        stem: "油：" + sp("_ _ l") + "（提示：oi 或 oy）", answer: ["oil"], say: "oil",
        explain: "/ɔɪ/ 的聲音後面還有 l，不在字尾，用 oi：oil。" },
      { type: "fill", points: 2, topic: T_OU, level: "易",
        stem: "老鼠：" + sp("m _ _ s e"), answer: ["mouse"], say: "mouse",
        explain: "老鼠是 mouse，中間的 ou 唸 /aʊ/。" },
      { type: "fill", points: 2, topic: T_U, level: "易",
        stem: "水：" + sp("w _ t _ r"), answer: ["water"], say: "water",
        explain: "水是 water：w-a-t-e-r，不可數名詞。" },
      { type: "fill", points: 2, topic: T_U, level: "中",
        stem: "湯：" + sp("s _ _ p"), answer: ["soup"], say: "soup",
        explain: "湯是 soup，中間是 ou，不可數名詞。" },
      { type: "fill", points: 2, topic: T_C, level: "中",
        stem: "三根紅蘿蔔：three " + sp("c _ r r _ t _"), answer: ["carrots|three carrots"], say: "three carrots",
        explain: "紅蘿蔔是 carrot，three 後面要用複數，加 s 變 carrots。" },
      { type: "fill", points: 2, topic: T_C, level: "難",
        stem: "我們需要兩個三明治。We need two " + sp("s _ _ d w i c h _ _") + " .", answer: ["sandwiches|two sandwiches"], say: "We need two sandwiches.",
        explain: "三明治是 sandwich，字尾是 ch，複數加 es：sandwiches。" },
      { type: "fill", points: 2, topic: T_HE, level: "難",
        stem: "健康的：" + sp("h _ _ l t h y"), answer: ["healthy"], say: "healthy",
        explain: "健康的是 healthy：h-e-a-l-t-h-y，前面的 ea 別漏掉 a。" },

      // 五、對話選擇
      { section: "五、對話選擇：選出最適合的句子（每題 2 分，共 10 分）", type: "single", points: 2, topic: T_SHOP, level: "易", wide: true,
        stem: "（店員 A 把披薩拿給客人 B，B 拿出錢來付）<br>A: Here's your pizza. It's 90 dollars.<br>B: ______",
        options: ["Here you are.", "Yes, I am.", "It's Sunday.", "I'm from Taiwan."], answer: 0,
        explain: "B 正在付錢，把東西（錢）遞給別人時說 Here you are.（給你）。" },
      { type: "single", points: 2, topic: T_SHOP, level: "易", wide: true,
        stem: "A: What would you like?<br>B: ______",
        options: ["I'm fine, thank you.", "They're 70 dollars.", "I'd like some noodles, please.", "No, I don't."], answer: 2,
        explain: "A 問「你想要點什麼？」，B 要說想點的東西：I'd like some noodles, please." },
      { type: "single", points: 2, topic: T_SHOP, level: "中", wide: true,
        stem: "A: ______<br>B: They're 20 dollars.",
        options: ["How many bananas do you have?", "Do you like bananas?", "Where are the bananas?", "How much are the bananas?"], answer: 3,
        explain: "B 回答價錢（20 dollars），所以 A 問的是「香蕉多少錢？」：How much are the bananas?" },
      { type: "single", points: 2, topic: T_SA, level: "難", wide: true,
        stem: "A: Is there any milk in the glass?<br>B: Yes, ______",
        options: ["there isn't any.", "there is some.", "there are some.", "they are milk."], answer: 1,
        explain: "B 說 Yes，表示有，所以用 some；milk 不可數，要用 is：Yes, there is some。" },
      { type: "single", points: 2, topic: T_U, level: "中", wide: true,
        stem: "A: Would you like rice or noodles?<br>B: ______",
        options: ["A glass of juice, please.", "A bowl of rice, please.", "A bottle of milk, please.", "A cup of tea, please."], answer: 1,
        explain: "A 問「要飯還是麵？」，B 要從這兩樣選一樣：A bowl of rice, please.（一碗飯）。其他三個都是飲料。" },

      // 六、句子重組
      { section: "六、句子重組：把字詞排成正確的句子（每題 3 分，共 9 分）", type: "fill", points: 3, topic: T_HM, level: "易",
        stem: "( are / much / apples / how / the ) ?", answer: ["How much are the apples?"],
        explain: "問價錢：How much ＋ are ＋ 複數的東西 → How much are the apples?（這些蘋果多少錢？）" },
      { type: "fill", points: 3, topic: T_HM, level: "中",
        stem: "( we / juice / do / much / need / how ) ?", answer: ["How much juice do we need?"],
        explain: "juice 不可數，問需要多少用 How much juice，後面接 do we need → How much juice do we need?" },
      { type: "fill", points: 3, topic: T_U, level: "中",
        stem: "( of / wants / tea / a / she / cup ) .", answer: ["She wants a cup of tea."],
        explain: "先說誰（She），再說 wants，最後說 a cup of tea（一杯茶）→ She wants a cup of tea." },

      // 七、看菜單算錢
      { section: "七、看菜單回答問題，用阿拉伯數字作答（每題 3 分，共 6 分）", type: "fill", points: 3, topic: T_SHOP, level: "中", fig: MENU,
        stem: "Look at the menu. Amy wants a pizza and two cups of tea. How much is it?", unit: "dollars",
        answer: ["110|one hundred and ten|one hundred ten"],
        explain: "披薩 70 元；茶 2 杯：20 × 2 = 40；70 + 40 = 110（dollars）。" },
      { type: "fill", points: 3, topic: T_SHOP, level: "難", fig: MENU,
        stem: "Look at the menu. Sam has 100 dollars. He buys a bowl of soup. Then he wants to buy bananas with all the money he has left. How many bananas can he buy?", unit: "bananas",
        answer: ["6|six"],
        explain: "湯 40 元，剩下 100 − 40 = 60 元；香蕉一根 10 元，60 ÷ 10 = 6，可以買 6 根香蕉。" },

      // 八、閱讀測驗
      { section: "八、閱讀測驗（每題 3 分，共 15 分）", type: "single", points: 3, passage: "p1", topic: T_HE, level: "易",
        stem: "Who cooks the soup?",
        options: ["Ben.", "Grandma.", "Grandpa.", "Ben's mom."], answer: 2,
        explain: "第三段寫 Grandpa cooks the soup。Ben 負責洗菜，Grandma 負責盛湯。" },
      { type: "single", points: 3, passage: "p1", topic: T_HM, level: "易",
        stem: "How many potatoes do they need?",
        options: ["Two.", "Four.", "Five.", "Six."], answer: 1,
        explain: "Grandpa 說 We need four potatoes and two onions.，所以是四個。two 是洋蔥，five 是湯的碗數。" },
      { type: "single", points: 3, passage: "p1", topic: T_HE, level: "中", wide: true,
        stem: "Why does Grandpa say \"No cookies today\"?",
        options: ["Cookies are too sweet.", "Ben doesn't like cookies.", "They have cookies at home.", "The cookies are 40 dollars."], answer: 0,
        explain: "Grandpa 說 They are too sweet.（太甜了），所以不買餅乾，改買水果。40 dollars 是馬鈴薯的價錢。" },
      { type: "single", points: 3, passage: "p1", topic: T_SHOP, level: "中",
        stem: "How much are the potatoes, the onions, and the bananas?",
        options: ["65 dollars.", "70 dollars.", "95 dollars.", "105 dollars."], answer: 2,
        explain: "馬鈴薯 40 元、洋蔥 25 元、香蕉 30 元：40 + 25 + 30 = 95（dollars）。" },
      { type: "single", points: 3, passage: "p1", topic: T_HE, level: "難", wide: true,
        stem: "Which sentence is TRUE?",
        options: ["They buy some tomatoes at the store.", "Grandma washes the vegetables.", "They go to the store on Saturday.", "Ben likes the soup."], answer: 3,
        explain: "Ben 說 this soup is great!，還想再喝一碗，所以 D 對。番茄家裡已經有了；洗菜的是 Ben；那天是星期日（Sunday）。" }
    ]
  });
})();
