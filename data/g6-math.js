(window.BANK = window.BANK || {})["g6-math"] = {
  grade: 6, id: "math", name: "數學",
  book: "康軒版 第 11 冊（六上）",
  paperTitle: "期末考模擬卷",
  scope: "第 6–9 單元：圓周長與扇形周長、圓面積與扇形面積、認識速率、放大圖縮圖與比例尺",
  lessons: [
    { no: "第 6 單元", title: "圓周長與扇形周長" },
    { no: "第 7 單元", title: "圓面積與扇形面積" },
    { no: "第 8 單元", title: "認識速率" },
    { no: "第 9 單元", title: "放大圖、縮圖與比例尺" }
  ],
  minutes: 40,
  tips: [
    "全卷圓周率都用 3.14。先列式、最後才乘 3.14，可以少算很多次小數。",
    "扇形周長一定要記得加上 2 個半徑；求面積的題目答案單位是「平方」。",
    "速率題先看單位：公里還是公尺？小時還是分鐘？單位統一了再算。",
    "比例尺題先把公里、公尺都換成公分，再乘或除。"
  ],
  notes: [
    {
      topic: "圓周長",
      hook: "圓形很害羞，不肯讓你用直尺量它的邊，所以我們只好請 3.14 出馬。",
      fig: "<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg'><circle cx='85' cy='85' r='65' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='3'/><line x1='20' y1='85' x2='150' y2='85' stroke='var(--red)' stroke-width='3'/><circle cx='85' cy='85' r='3' fill='var(--ink)'/><text x='85' y='78' font-size='14' text-anchor='middle' fill='var(--red)'>直徑</text><text x='175' y='60' font-size='15' fill='var(--ink)'>圓周長</text><text x='175' y='85' font-size='15' fill='var(--ink)'>＝ 直徑 × 3.14</text><text x='175' y='110' font-size='15' fill='var(--ink)'>＝ 半徑 × 2 × 3.14</text><text x='175' y='140' font-size='13' fill='var(--mute)'>繞一圈大約 3.14 個直徑</text></svg>",
      figcap: "圓周長是直徑的 3.14 倍",
      points: ["圓周率是圓周長 ÷ 直徑，大約 <b>3.14</b>（考試照題目規定用 3.14）。", "<b>圓周長＝直徑 × 3.14</b>；只給半徑時先 × 2 變直徑。", "知道圓周長求直徑：<b>直徑＝圓周長 ÷ 3.14</b>。", "輪子滾 1 圈，前進的距離就是輪子的圓周長。"],
      mnemonic: "直徑乘三一四，一圈繞到底。",
      trap: "題目給半徑卻直接乘 3.14，忘了先乘 2。",
      joke: "3.14 後面其實還有無限多位數字，它們排隊排到宇宙盡頭，還好老師只要你記前三個。"
    },
    {
      topic: "扇形周長",
      hook: "扇形就像一片披薩，邊邊有彎彎的餅皮（弧），還有兩條切刀痕（半徑）。",
      fig: "<svg viewBox='0 0 340 180' xmlns='http://www.w3.org/2000/svg'><path d='M30,160 L170,160 A140,140 0 0 0 100,38.8 Z' fill='var(--yellowsoft)' stroke='none'/><path d='M170,160 A140,140 0 0 0 100,38.8' fill='none' stroke='var(--red)' stroke-width='4'/><line x1='30' y1='160' x2='170' y2='160' stroke='var(--blue)' stroke-width='4'/><line x1='30' y1='160' x2='100' y2='38.8' stroke='var(--blue)' stroke-width='4'/><text x='150' y='85' font-size='14' fill='var(--red)'>弧長</text><text x='85' y='176' font-size='14' fill='var(--blue)'>半徑</text><text x='35' y='100' font-size='14' fill='var(--blue)'>半徑</text><text x='200' y='70' font-size='14' fill='var(--ink)'>扇形周長</text><text x='200' y='95' font-size='14' fill='var(--ink)'>＝ 弧長 ＋ 2 個半徑</text><text x='200' y='125' font-size='14' fill='var(--ink)'>弧長 ＝ 圓周長</text><text x='200' y='148' font-size='14' fill='var(--ink)'>× 圓心角 ÷ 360</text></svg>",
      figcap: "紅色的弧加上兩條藍色的半徑，才是一整圈周長",
      points: ["<b>弧長＝圓周長 × 圓心角 ÷ 360</b>。", "<b>扇形周長＝弧長＋半徑 × 2</b>。", "半圓：圓周長 ÷ 2 ＋ 直徑；四分之一圓：圓周長 ÷ 4 ＋ 半徑 × 2。"],
      mnemonic: "彎彎的弧，加上兩條直直的腿。",
      trap: "只算弧長就交卷，把兩條半徑忘在家裡。",
      joke: "扇形如果沒有兩條半徑，就只剩一根彎彎的香蕉，不能叫扇形了。"
    },
    {
      topic: "圓面積",
      hook: "把圓切成很多小片再排一排，會變成一個長方形！數學家真的很愛切東西。",
      fig: "<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg'><circle cx='80' cy='85' r='62' fill='var(--greensoft)' stroke='var(--green)' stroke-width='3'/><line x1='80' y1='85' x2='142' y2='85' stroke='var(--red)' stroke-width='3'/><text x='111' y='78' font-size='14' text-anchor='middle' fill='var(--red)'>半徑</text><text x='160' y='60' font-size='15' fill='var(--ink)'>圓面積</text><text x='160' y='85' font-size='15' fill='var(--ink)'>＝ 半徑 × 半徑 × 3.14</text><text x='160' y='120' font-size='13' fill='var(--mute)'>切開排好，像一個長方形：</text><text x='160' y='142' font-size='13' fill='var(--mute)'>長＝半圓周，寬＝半徑</text></svg>",
      figcap: "圓面積用半徑算，不是用直徑",
      points: ["<b>圓面積＝半徑 × 半徑 × 3.14</b>。", "題目給直徑，要先 ÷ 2 變成半徑。", "半徑變 2 倍，面積變 2 × 2 ＝ <b>4 倍</b>。", "面積單位是平方公分、平方公尺。"],
      mnemonic: "半徑自己乘自己，再請 3.14 來幫忙。",
      trap: "把「半徑 × 2 × 3.14」（周長）和「半徑 × 半徑 × 3.14」（面積）搞混。",
      joke: "周長和面積長得很像，但一個是圍籬笆、一個是鋪草皮，請不要叫園丁拿籬笆去鋪地。"
    },
    {
      topic: "扇形面積",
      hook: "披薩切 8 片，你拿 1 片，就是拿到整個披薩的 1/8，扇形面積就是這個道理。",
      fig: "<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg'><circle cx='85' cy='85' r='65' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><path d='M85,85 L150,85 A65,65 0 0 0 85,20 Z' fill='var(--yellow)' stroke='var(--ink)' stroke-width='2'/><line x1='85' y1='85' x2='20' y2='85' stroke='var(--line)' stroke-width='2'/><line x1='85' y1='85' x2='85' y2='150' stroke='var(--line)' stroke-width='2'/><text x='100' y='75' font-size='13' fill='var(--ink)'>90°</text><text x='170' y='55' font-size='15' fill='var(--ink)'>扇形面積</text><text x='170' y='80' font-size='15' fill='var(--ink)'>＝ 圓面積 × 圓心角 ÷ 360</text><text x='170' y='115' font-size='14' fill='var(--mute)'>90° 是 360° 的 1/4</text><text x='170' y='138' font-size='14' fill='var(--mute)'>所以面積也是 1/4</text></svg>",
      figcap: "圓心角占 360° 的幾分之幾，面積就占幾分之幾",
      points: ["<b>扇形面積＝圓面積 × 圓心角 ÷ 360</b>。", "常見：180° 是 1/2、90° 是 1/4、120° 是 1/3、60° 是 1/6、45° 是 1/8。", "平分成 n 片，一片的圓心角是 360 ÷ n 度。"],
      trap: "扇形面積不用加半徑！加半徑是周長才做的事。",
      joke: "如果你切披薩時把半徑也加進面積，那你吃到的應該是披薩加兩根筷子。"
    },
    {
      topic: "複合圖形面積",
      hook: "甜甜圈的面積怎麼算？很簡單：先算一整個大餅，再把中間的洞吃掉。",
      fig: "<svg viewBox='0 0 340 140' xmlns='http://www.w3.org/2000/svg'><circle cx='55' cy='65' r='45' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><text x='118' y='72' font-size='22' text-anchor='middle' fill='var(--ink)'>−</text><circle cx='170' cy='65' r='27' fill='var(--paper)' stroke='var(--blue)' stroke-width='2'/><text x='222' y='72' font-size='22' text-anchor='middle' fill='var(--ink)'>＝</text><circle cx='285' cy='65' r='45' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><circle cx='285' cy='65' r='27' fill='var(--paper)' stroke='var(--blue)' stroke-width='2'/><text x='55' y='130' font-size='14' text-anchor='middle' fill='var(--ink)'>大圓</text><text x='170' y='130' font-size='14' text-anchor='middle' fill='var(--ink)'>小圓</text><text x='285' y='130' font-size='14' text-anchor='middle' fill='var(--ink)'>環形</text></svg>",
      figcap: "大的減小的，就是要求的部分",
      points: ["環形（甜甜圈）面積＝<b>大圓面積 − 小圓面積</b>。", "正方形裡挖掉最大的圓：圓的直徑＝正方形邊長。", "可以先合併：(大半徑×大半徑 − 小半徑×小半徑) × 3.14。"],
      trap: "不能先把半徑相減再算！(5 − 3) × (5 − 3) × 3.14 是錯的。",
      joke: "甜甜圈的洞沒有熱量，所以算面積時當然要減掉，這是老師的減肥數學。"
    },
    {
      topic: "速率",
      hook: "速率就是「每一個單位時間走多遠」，蝸牛和高鐵都有自己的速率，只是差很多。",
      fig: "<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg'><path d='M95,20 L170,150 L20,150 Z' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='2'/><line x1='55' y1='95' x2='135' y2='95' stroke='var(--ink)' stroke-width='2'/><line x1='95' y1='95' x2='95' y2='150' stroke='var(--ink)' stroke-width='2'/><text x='95' y='80' font-size='15' text-anchor='middle' fill='var(--red)'>距離</text><text x='70' y='130' font-size='14' text-anchor='middle' fill='var(--blue)'>速率</text><text x='120' y='130' font-size='14' text-anchor='middle' fill='var(--green)'>時間</text><text x='190' y='55' font-size='14' fill='var(--ink)'>距離 ＝ 速率 × 時間</text><text x='190' y='85' font-size='14' fill='var(--ink)'>速率 ＝ 距離 ÷ 時間</text><text x='190' y='115' font-size='14' fill='var(--ink)'>時間 ＝ 距離 ÷ 速率</text><text x='190' y='145' font-size='13' fill='var(--mute)'>遮住要求的，看剩下的</text></svg>",
      figcap: "速率三角形：遮住要求的那一格",
      points: ["秒速：每秒走多遠；分速：每分鐘；時速：每小時。", "<b>距離＝速率 × 時間</b>；<b>速率＝距離 ÷ 時間</b>；<b>時間＝距離 ÷ 速率</b>。", "時間要和速率的單位配合：時速配小時、分速配分鐘。", "比快慢要先換成同一種速率再比。"],
      mnemonic: "距離在樓上，速率時間住樓下。",
      trap: "分速配上「小時」直接乘，答案會差 60 倍。",
      joke: "如果有人說他走路時速 60 公里，請他把這個祕密教給老師，老師就不用每天塞車了。"
    },
    {
      topic: "速率單位換算",
      hook: "時速、分速、秒速是三兄弟，長得不一樣，其實可以變來變去。",
      fig: "<svg viewBox='0 0 340 150' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='40' width='80' height='40' rx='8' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><rect x='130' y='40' width='80' height='40' rx='8' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/><rect x='250' y='40' width='80' height='40' rx='8' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='2'/><text x='50' y='66' font-size='16' text-anchor='middle' fill='var(--ink)'>時速</text><text x='170' y='66' font-size='16' text-anchor='middle' fill='var(--ink)'>分速</text><text x='290' y='66' font-size='16' text-anchor='middle' fill='var(--ink)'>秒速</text><line x1='92' y1='52' x2='120' y2='52' stroke='var(--red)' stroke-width='2'/><polygon points='127,52 119,48 119,56' fill='var(--red)'/><line x1='212' y1='52' x2='240' y2='52' stroke='var(--red)' stroke-width='2'/><polygon points='247,52 239,48 239,56' fill='var(--red)'/><text x='110' y='36' font-size='13' text-anchor='middle' fill='var(--red)'>÷60</text><text x='230' y='36' font-size='13' text-anchor='middle' fill='var(--red)'>÷60</text><line x1='98' y1='70' x2='126' y2='70' stroke='var(--blue)' stroke-width='2'/><polygon points='91,70 99,66 99,74' fill='var(--blue)'/><line x1='218' y1='70' x2='246' y2='70' stroke='var(--blue)' stroke-width='2'/><polygon points='211,70 219,66 219,74' fill='var(--blue)'/><text x='110' y='98' font-size='13' text-anchor='middle' fill='var(--blue)'>×60</text><text x='230' y='98' font-size='13' text-anchor='middle' fill='var(--blue)'>×60</text><text x='170' y='130' font-size='14' text-anchor='middle' fill='var(--ink)'>1 公里 ＝ 1000 公尺</text></svg>",
      figcap: "往右（時間變短）÷ 60，往左（時間變長）× 60",
      points: ["時速 → 分速：<b>÷ 60</b>；分速 → 秒速：<b>÷ 60</b>。", "反過來就 <b>× 60</b>。", "公里換公尺 × 1000，公尺換公里 ÷ 1000。", "例：時速 72 公里 ＝ 分速 1.2 公里 ＝ 分速 1200 公尺 ＝ 秒速 20 公尺。"],
      trap: "只換時間忘了換長度單位（公里、公尺），或反過來。",
      joke: "時間越短走得越少，這很合理；如果 1 秒走得比 1 小時還多，那你可能是閃電俠。"
    },
    {
      topic: "放大圖與縮圖",
      hook: "放大圖就像用手機把照片拉大，人物變大但不會變胖變瘦，因為長和寬一起放大。",
      fig: "<svg viewBox='0 0 340 160' xmlns='http://www.w3.org/2000/svg'><g stroke='var(--line)' stroke-width='1'><line x1='10' y1='20' x2='330' y2='20'/><line x1='10' y1='50' x2='330' y2='50'/><line x1='10' y1='80' x2='330' y2='80'/><line x1='10' y1='110' x2='330' y2='110'/><line x1='10' y1='140' x2='330' y2='140'/><line x1='10' y1='20' x2='10' y2='140'/><line x1='40' y1='20' x2='40' y2='140'/><line x1='70' y1='20' x2='70' y2='140'/><line x1='100' y1='20' x2='100' y2='140'/><line x1='130' y1='20' x2='130' y2='140'/><line x1='160' y1='20' x2='160' y2='140'/><line x1='190' y1='20' x2='190' y2='140'/><line x1='220' y1='20' x2='220' y2='140'/><line x1='250' y1='20' x2='250' y2='140'/><line x1='280' y1='20' x2='280' y2='140'/><line x1='310' y1='20' x2='310' y2='140'/></g><path d='M40,140 L100,140 L40,80 Z' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='3'/><path d='M160,140 L280,140 L160,20 Z' fill='var(--greensoft)' stroke='var(--green)' stroke-width='3'/><text x='60' y='70' font-size='14' fill='var(--ink)'>原圖</text><text x='215' y='60' font-size='14' fill='var(--ink)'>2 倍放大圖</text></svg>",
      figcap: "每一條邊都變 2 倍，角度一樣大",
      points: ["放大圖、縮圖：<b>對應邊成比例</b>（都乘或都除同一個數），<b>對應角相等</b>。", "判斷方法：算每組對應邊的倍數，倍數都一樣才是。", "在方格紙上畫圖：每一段格數都乘（或除）同一個倍數。"],
      mnemonic: "邊一起變，角不變。",
      trap: "長方形的長加 2、寬也加 2，不一定是放大圖！要「乘」同一個數，不是「加」同一個數。",
      joke: "如果長放大、寬沒放大，照片裡的你就會變成麵條人，媽媽一定不想把它貼在冰箱上。"
    },
    {
      topic: "比例尺",
      hook: "地圖把整個高雄縮成一張紙，比例尺就是告訴你「縮了多少倍」的說明書。",
      fig: "<svg viewBox='0 0 340 160' xmlns='http://www.w3.org/2000/svg'><text x='20' y='30' font-size='15' fill='var(--ink)'>比例尺 1 : 1000 的意思：</text><text x='20' y='58' font-size='14' fill='var(--blue)'>圖上 1 公分 ＝ 實際 1000 公分 ＝ 10 公尺</text><line x1='20' y1='100' x2='220' y2='100' stroke='var(--ink)' stroke-width='3'/><line x1='20' y1='92' x2='20' y2='108' stroke='var(--ink)' stroke-width='2'/><line x1='120' y1='92' x2='120' y2='108' stroke='var(--ink)' stroke-width='2'/><line x1='220' y1='92' x2='220' y2='108' stroke='var(--ink)' stroke-width='2'/><text x='20' y='128' font-size='13' text-anchor='middle' fill='var(--ink)'>0</text><text x='120' y='128' font-size='13' text-anchor='middle' fill='var(--ink)'>10</text><text x='220' y='128' font-size='13' text-anchor='middle' fill='var(--ink)'>20 公尺</text><text x='240' y='105' font-size='13' fill='var(--mute)'>線段比例尺</text><text x='20' y='152' font-size='13' fill='var(--mute)'>實際距離 ＝ 圖上距離 × 比例尺的倍數</text></svg>",
      figcap: "數字比例尺和線段比例尺說的是同一件事",
      points: ["比例尺 1 : 1000 表示圖上 1 公分代表實際 <b>1000 公分</b>。", "<b>實際距離＝圖上距離 × 1000</b>；<b>圖上距離＝實際距離 ÷ 1000</b>。", "1 公里 ＝ 1000 公尺 ＝ 100000 公分，換算時先統一成公分。", "線段比例尺：先看一小段代表多遠，再數有幾段。"],
      trap: "算出來的是「公分」，題目問公里卻忘了 ÷ 100000。",
      joke: "如果比例尺是 1 : 1，那張地圖就跟高雄一樣大，摺起來大概要塞滿整個太平洋。"
    }
  ],
  questions: [
    // 一、是非題
    {
      section: "一、是非題（每題 2 分，共 10 分）",
      type: "tf", points: 2, topic: "圓周長", level: "易",
      stem: "圓周長可以用「半徑 × 2 × 3.14」來計算。",
      answer: true,
      explain: "直徑＝半徑 × 2，圓周長＝直徑 × 3.14，所以也等於半徑 × 2 × 3.14。"
    },
    {
      type: "tf", points: 2, topic: "扇形周長", level: "易",
      stem: "扇形的周長就是它的弧長。",
      answer: false,
      explain: "扇形周長＝弧長＋2 個半徑，不能只算彎彎的弧。"
    },
    {
      type: "tf", points: 2, topic: "速率", level: "易",
      stem: "「時速 60 公里」表示每分鐘可以走 60 公里。",
      answer: false,
      explain: "時速是「每小時」走多遠。時速 60 公里是每小時走 60 公里，換成分速是 60 ÷ 60 ＝ 1 公里。"
    },
    {
      type: "tf", points: 2, topic: "放大圖與縮圖", level: "易",
      stem: "把一個三角形畫成 2 倍的放大圖，放大圖每一個角的度數都和原來的三角形相同。",
      answer: true,
      explain: "放大圖、縮圖的對應邊成比例，對應角相等，所以角度不會改變。"
    },
    {
      type: "tf", points: 2, topic: "圓面積", level: "中",
      stem: "一個圓的半徑變成原來的 2 倍，它的面積也會變成原來的 2 倍。",
      answer: false,
      explain: "圓面積＝半徑 × 半徑 × 3.14。半徑變 2 倍，面積變 2 × 2 ＝ 4 倍。例如半徑 1 時面積 3.14，半徑 2 時面積 12.56，是 4 倍。"
    },
    // 二、選擇題
    {
      section: "二、選擇題（每題 3 分，共 36 分）",
      type: "single", points: 3, topic: "圓周長", level: "易",
      stem: "一個圓的直徑是 10 公分，它的圓周長是多少公分？（圓周率用 3.14）",
      options: ["15.7 公分", "31.4 公分", "62.8 公分", "78.5 公分"],
      answer: 1,
      explain: "圓周長＝直徑 × 3.14 ＝ 10 × 3.14 ＝ 31.4（公分）。"
    },
    {
      type: "single", points: 3, topic: "圓周長", level: "易",
      stem: "小晴在愛河邊騎腳踏車，車輪的直徑是 60 公分。車輪滾動 1 圈，腳踏車會前進多少公分？（圓周率用 3.14）",
      options: ["94.2 公分", "120 公分", "376.8 公分", "188.4 公分"],
      answer: 3,
      explain: "車輪滾 1 圈前進的距離＝車輪的圓周長＝60 × 3.14 ＝ 188.4（公分）。"
    },
    {
      type: "single", points: 3, topic: "扇形周長", level: "中",
      stem: "下圖是半徑 6 公分的四分之一圓。它的周長是多少公分？（圓周率用 3.14）",
      fig: "<svg viewBox='0 0 220 180' xmlns='http://www.w3.org/2000/svg'><path d='M40,160 L170,160 A130,130 0 0 0 40,30 Z' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='2'/><path d='M40,145 L55,145 L55,160' fill='none' stroke='var(--ink)' stroke-width='1.5'/><text x='105' y='177' font-size='14' text-anchor='middle' fill='var(--ink)'>6 公分</text></svg>",
      options: ["21.42 公分", "9.42 公分", "15.42 公分", "28.26 公分"],
      answer: 0,
      explain: "弧長＝6 × 2 × 3.14 ÷ 4 ＝ 9.42；周長＝弧長＋2 個半徑＝9.42 ＋ 6 ＋ 6 ＝ 21.42（公分）。"
    },
    {
      type: "single", points: 3, topic: "扇形周長", level: "中",
      stem: "一個半圓形的直徑是 20 公分，這個半圓形的周長是多少公分？（圓周率用 3.14）",
      options: ["51.4 公分", "31.4 公分", "41.4 公分", "62.8 公分"],
      answer: 0,
      explain: "半圓的弧長＝20 × 3.14 ÷ 2 ＝ 31.4；周長＝弧長＋直徑＝31.4 ＋ 20 ＝ 51.4（公分）。"
    },
    {
      type: "single", points: 3, topic: "圓面積", level: "易",
      stem: "一個圓的半徑是 5 公分，它的面積是多少平方公分？（圓周率用 3.14）",
      options: ["31.4 平方公分", "15.7 平方公分", "78.5 平方公分", "314 平方公分"],
      answer: 2,
      explain: "圓面積＝半徑 × 半徑 × 3.14 ＝ 5 × 5 × 3.14 ＝ 78.5（平方公分）。"
    },
    {
      type: "single", points: 3, topic: "扇形面積", level: "中",
      stem: "一個扇形的半徑是 3 公分，圓心角是 120 度。這個扇形的面積是多少平方公分？（圓周率用 3.14）",
      options: ["28.26 平方公分", "3.14 平方公分", "18.84 平方公分", "9.42 平方公分"],
      answer: 3,
      explain: "120 度是 360 度的 1/3。扇形面積＝3 × 3 × 3.14 × 120 ÷ 360 ＝ 28.26 ÷ 3 ＝ 9.42（平方公分）。"
    },
    {
      type: "single", points: 3, topic: "複合圖形面積", level: "難",
      stem: "下圖是一個環形（像甜甜圈），大圓半徑 5 公分，小圓半徑 3 公分，兩個圓的圓心相同。著色部分的面積是多少平方公分？（圓周率用 3.14）",
      fig: "<svg viewBox='0 0 220 200' xmlns='http://www.w3.org/2000/svg'><circle cx='100' cy='100' r='85' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='2'/><circle cx='100' cy='100' r='51' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><circle cx='100' cy='100' r='3' fill='var(--ink)'/><line x1='100' y1='100' x2='185' y2='100' stroke='var(--red)' stroke-width='2'/><line x1='100' y1='100' x2='100' y2='49' stroke='var(--blue)' stroke-width='2'/><text x='146' y='116' font-size='13' text-anchor='end' fill='var(--red)'>5 公分</text><text x='96' y='80' font-size='13' text-anchor='end' fill='var(--blue)'>3 公分</text></svg>",
      options: ["12.56 平方公分", "50.24 平方公分", "78.5 平方公分", "28.26 平方公分"],
      answer: 1,
      explain: "大圓面積 5 × 5 × 3.14 ＝ 78.5；小圓面積 3 × 3 × 3.14 ＝ 28.26；著色部分＝78.5 − 28.26 ＝ 50.24（平方公分）。不能先算 5 − 3 ＝ 2 再求面積。"
    },
    {
      type: "single", points: 3, topic: "速率", level: "中",
      stem: "下面哪一個速率最快？",
      options: ["分速 1000 公尺", "時速 50 公里", "秒速 20 公尺", "分速 1.1 公里"],
      answer: 2,
      explain: "都換成時速：分速 1000 公尺＝時速 60 公里；時速 50 公里；秒速 20 公尺 → 分速 1200 公尺 → 時速 72 公里；分速 1.1 公里＝時速 66 公里。秒速 20 公尺最快。"
    },
    {
      type: "single", points: 3, topic: "速率", level: "易",
      stem: "阿哲騎腳踏車，3 小時一共騎了 36 公里。他平均的時速是多少？",
      options: ["時速 12 公里", "時速 33 公里", "時速 108 公里", "時速 39 公里"],
      answer: 0,
      explain: "速率＝距離 ÷ 時間＝36 ÷ 3 ＝ 12，時速 12 公里。"
    },
    {
      type: "single", points: 3, topic: "速率單位換算", level: "中",
      stem: "一輛汽車的時速是 72 公里，換成秒速是多少？",
      options: ["秒速 1.2 公尺", "秒速 200 公尺", "秒速 20 公尺", "秒速 1200 公尺"],
      answer: 2,
      explain: "時速 72 公里＝72000 公尺 ÷ 60 ＝ 分速 1200 公尺；1200 ÷ 60 ＝ 秒速 20 公尺。"
    },
    {
      type: "single", points: 3, topic: "放大圖與縮圖", level: "易",
      stem: "一個長方形長 6 公分、寬 4 公分。下面哪一個長方形是它的縮圖？",
      options: ["長 3 公分、寬 1 公分", "長 4 公分、寬 2 公分", "長 3 公分、寬 2 公分", "長 5 公分、寬 3 公分"],
      answer: 2,
      explain: "縮圖的長和寬要除以同一個數。6 ÷ 2 ＝ 3、4 ÷ 2 ＝ 2，長寬都縮成 1/2，所以是長 3、寬 2。其他選項長和寬縮小的倍數不一樣。"
    },
    {
      type: "single", points: 3, topic: "比例尺", level: "中",
      stem: "一張地圖的比例尺是 1：50000。地圖上量得小安家到外婆家的距離是 4 公分，實際距離是多少公里？",
      options: ["0.2 公里", "2 公里", "20 公里", "200 公里"],
      answer: 1,
      explain: "實際距離＝4 × 50000 ＝ 200000（公分）＝ 2000 公尺 ＝ 2 公里。"
    },
    // 三、填充題
    {
      section: "三、填充題（每題 3 分，共 30 分）",
      type: "fill", points: 3, topic: "圓周長", level: "易",
      stem: "一個圓形杯墊的圓周長是 43.96 公分，它的直徑是幾公分？（圓周率用 3.14）",
      answer: ["14"], unit: "公分",
      explain: "直徑＝圓周長 ÷ 3.14 ＝ 43.96 ÷ 3.14 ＝ 14（公分）。"
    },
    {
      type: "fill", points: 3, topic: "扇形周長", level: "難",
      stem: "下圖扇形的半徑是 9 公分，圓心角是 60 度。這個扇形的周長是幾公分？（圓周率用 3.14）",
      fig: "<svg viewBox='0 0 220 180' xmlns='http://www.w3.org/2000/svg'><path d='M30,160 L170,160 A140,140 0 0 0 100,38.8 Z' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='2'/><path d='M60,160 A30,30 0 0 0 45,134' fill='none' stroke='var(--ink)' stroke-width='1.5'/><text x='66' y='150' font-size='13' fill='var(--ink)'>60°</text><text x='100' y='177' font-size='14' text-anchor='middle' fill='var(--ink)'>9 公分</text></svg>",
      answer: ["27.42"], unit: "公分",
      explain: "弧長＝9 × 2 × 3.14 × 60 ÷ 360 ＝ 56.52 ÷ 6 ＝ 9.42；周長＝9.42 ＋ 9 ＋ 9 ＝ 27.42（公分）。"
    },
    {
      type: "fill", points: 3, topic: "圓面積", level: "易",
      stem: "蓮池潭邊有一個圓形花圃，直徑是 8 公尺。這個花圃的面積是幾平方公尺？（圓周率用 3.14）",
      answer: ["50.24"], unit: "平方公尺",
      explain: "半徑＝8 ÷ 2 ＝ 4；面積＝4 × 4 × 3.14 ＝ 50.24（平方公尺）。"
    },
    {
      type: "fill", points: 3, topic: "扇形面積", level: "易",
      stem: "一個四分之一圓的半徑是 10 公分，它的面積是幾平方公分？（圓周率用 3.14）",
      answer: ["78.5|78.50"], unit: "平方公分",
      explain: "四分之一圓面積＝10 × 10 × 3.14 ÷ 4 ＝ 314 ÷ 4 ＝ 78.5（平方公分）。"
    },
    {
      type: "fill", points: 3, topic: "複合圖形面積", level: "難",
      stem: "下圖是邊長 10 公分的正方形，裡面畫了一個最大的圓。著色部分（正方形裡、圓外面）的面積是幾平方公分？（圓周率用 3.14）",
      fig: "<svg viewBox='0 0 220 210' xmlns='http://www.w3.org/2000/svg'><rect x='30' y='20' width='160' height='160' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='2'/><circle cx='110' cy='100' r='80' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><text x='110' y='200' font-size='14' text-anchor='middle' fill='var(--ink)'>10 公分</text></svg>",
      answer: ["21.5|21.50"], unit: "平方公分",
      explain: "圓的直徑＝正方形邊長 10，半徑 5。正方形面積 10 × 10 ＝ 100；圓面積 5 × 5 × 3.14 ＝ 78.5；著色部分＝100 − 78.5 ＝ 21.5（平方公分）。"
    },
    {
      type: "fill", points: 3, topic: "速率", level: "易",
      stem: "小安走路的分速是 60 公尺，他走了 25 分鐘，一共走了幾公尺？",
      answer: ["1500"], unit: "公尺",
      explain: "距離＝速率 × 時間＝60 × 25 ＝ 1500（公尺）。"
    },
    {
      type: "fill", points: 3, topic: "速率", level: "易",
      stem: "遊覽車以時速 80 公里行駛，要開 280 公里，需要幾小時？（用小數表示）",
      answer: ["3.5|3.50|7/2|3又1/2|3 1/2"], unit: "小時",
      explain: "時間＝距離 ÷ 速率＝280 ÷ 80 ＝ 3.5（小時），也就是 3 小時 30 分鐘。"
    },
    {
      type: "fill", points: 3, topic: "速率單位換算", level: "中",
      stem: "時速 54 公里等於分速幾公尺？",
      answer: ["900|九百|分速900|每分鐘900"], unit: "公尺",
      explain: "54 公里＝54000 公尺，1 小時＝60 分鐘。54000 ÷ 60 ＝ 900，分速 900 公尺。"
    },
    {
      type: "fill", points: 3, topic: "放大圖與縮圖", level: "易",
      stem: "一個三角形的三邊長分別是 3 公分、4 公分、5 公分。把它畫成 3 倍的放大圖，放大圖最長的邊是幾公分？",
      answer: ["15"], unit: "公分",
      explain: "放大圖每一邊都乘 3，最長邊 5 × 3 ＝ 15（公分）。"
    },
    {
      type: "fill", points: 3, topic: "比例尺", level: "中",
      stem: "佑佑家到學校的實際距離是 3 公里。在比例尺 1：20000 的地圖上，這段距離要畫幾公分？",
      answer: ["15"], unit: "公分",
      explain: "3 公里＝300000 公分；圖上距離＝300000 ÷ 20000 ＝ 15（公分）。"
    },
    // 四、計算題
    {
      section: "四、計算題（每題 5 分，共 20 分；有兩格的題目每格 2.5 分）",
      type: "calc", points: 5, topic: "圓周長", level: "難",
      stem: "下圖是操場跑道的示意圖（圖不依比例）：兩端是直徑 40 公尺的半圓，中間兩段直線各長 80 公尺。沿著跑道跑一圈是幾公尺？（圓周率用 3.14）",
      fig: "<svg viewBox='0 0 320 170' xmlns='http://www.w3.org/2000/svg'><path d='M90,30 L230,30 A55,55 0 0 1 230,140 L90,140 A55,55 0 0 1 90,30 Z' fill='var(--greensoft)' stroke='var(--ink)' stroke-width='3'/><line x1='230' y1='30' x2='230' y2='140' stroke='var(--red)' stroke-width='1.5' stroke-dasharray='5,4'/><text x='160' y='22' font-size='14' text-anchor='middle' fill='var(--ink)'>80 公尺</text><text x='160' y='160' font-size='14' text-anchor='middle' fill='var(--ink)'>80 公尺</text><text x='222' y='90' font-size='13' text-anchor='end' fill='var(--red)'>40 公尺</text></svg>",
      answer: ["285.6|285.60"], unit: "公尺",
      explain: "兩個半圓合起來是一個直徑 40 公尺的圓：40 × 3.14 ＝ 125.6；兩段直線 80 × 2 ＝ 160；一圈＝125.6 ＋ 160 ＝ 285.6（公尺）。"
    },
    {
      type: "calc", points: 5, topic: "扇形面積", level: "中",
      stem: "一個直徑 30 公分的圓形披薩，平均切成 8 片。請算出其中一片的面積和周長。（圓周率用 3.14，答案四捨五入到小數第一位）",
      blanks: ["一片的面積（平方公分）", "一片的周長（公分）"],
      answer: ["88.3|88.3平方公分", "41.8|41.8公分"],
      explain: "半徑 15。整個披薩面積 15 × 15 × 3.14 ＝ 706.5，一片 706.5 ÷ 8 ＝ 88.3125 ≈ 88.3（平方公分）。圓周長 30 × 3.14 ＝ 94.2，一片的弧長 94.2 ÷ 8 ＝ 11.775，周長＝11.775 ＋ 15 ＋ 15 ＝ 41.775 ≈ 41.8（公分）。"
    },
    {
      type: "calc", points: 5, topic: "速率", level: "中",
      stem: "阿哲從家騎腳踏車到蓮池潭，分速 250 公尺，騎了 24 分鐘到達。回家時走同一條路，用了 30 分鐘。(1) 家到蓮池潭的距離是幾公里？(2) 回家時的平均時速是幾公里？",
      blanks: ["(1) 距離（公里）", "(2) 回家的時速（公里）"],
      answer: ["6", "12"],
      explain: "(1) 250 × 24 ＝ 6000 公尺 ＝ 6 公里。(2) 30 分鐘＝0.5 小時，6 ÷ 0.5 ＝ 12，時速 12 公里。"
    },
    {
      type: "calc", points: 5, topic: "比例尺", level: "難",
      stem: "下面是一張地圖上的線段比例尺，圖上每一小段長 2 公分，代表實際 1 公里。(1) 地圖上量得兩地相距 7 公分，實際距離是幾公里？(2) 這個比例尺寫成數字比例尺是 1：多少？",
      fig: "<svg viewBox='0 0 300 80' xmlns='http://www.w3.org/2000/svg'><line x1='30' y1='35' x2='250' y2='35' stroke='var(--ink)' stroke-width='3'/><line x1='30' y1='25' x2='30' y2='45' stroke='var(--ink)' stroke-width='2'/><line x1='140' y1='25' x2='140' y2='45' stroke='var(--ink)' stroke-width='2'/><line x1='250' y1='25' x2='250' y2='45' stroke='var(--ink)' stroke-width='2'/><text x='30' y='65' font-size='13' text-anchor='middle' fill='var(--ink)'>0</text><text x='140' y='65' font-size='13' text-anchor='middle' fill='var(--ink)'>1</text><text x='250' y='65' font-size='13' text-anchor='middle' fill='var(--ink)'>2 公里</text><text x='85' y='22' font-size='13' text-anchor='middle' fill='var(--blue)'>2 公分</text></svg>",
      blanks: ["(1) 實際距離（公里）", "(2) 1：（　）"],
      answer: ["3.5|3.50|7/2|3又1/2|3 1/2", "50000|1:50000|1：50000"],
      explain: "(1) 每 2 公分代表 1 公里，7 ÷ 2 ＝ 3.5，實際 3.5 公里。(2) 1 公里＝100000 公分，圖上 2 公分代表 100000 公分，所以 1 公分代表 100000 ÷ 2 ＝ 50000 公分，比例尺是 1：50000。"
    },
    // 五、問答題
    {
      section: "五、問答題（4 分）",
      type: "open", points: 4, topic: "放大圖與縮圖", level: "中",
      stem: "小晴有一張長 12 公分、寬 8 公分的照片，她想印成長 18 公分、寬 15 公分的大照片。印出來的大照片是原來照片的放大圖嗎？請說明你的理由。",
      rubric: ["答出「不是」放大圖（1 分）", "算出長放大 18 ÷ 12 ＝ 1.5 倍（1 分）", "算出寬放大 15 ÷ 8 ＝ 1.875 倍（1 分）", "說明長和寬放大的倍數不同，所以不是放大圖（1 分）"],
      sample: "不是。長從 12 變 18，放大 18 ÷ 12 ＝ 1.5 倍；寬從 8 變 15，放大 15 ÷ 8 ＝ 1.875 倍。放大圖的每一邊要放大相同的倍數，這張長和寬放大的倍數不一樣，所以不是放大圖。（如果要放大 1.5 倍，寬應該是 8 × 1.5 ＝ 12 公分。）",
      step: 1
    }
  ]
};
