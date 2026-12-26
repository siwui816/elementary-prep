// 五年級數學（翰林版第 9 冊）期末考模擬卷：第 6–10 單元
(window.BANK = window.BANK || {})["g5-math"] = {
 "grade": 5,
 "id": "math",
 "name": "數學",
 "book": "翰林版 第 9 冊（五上）",
 "paperTitle": "期末考模擬卷",
 "scope": "第 6–10 單元：整數四則運算、擴約分與加減、面積、乘以幾分之一、扇形",
 "lessons": [
  { "no": "第 6 單元", "title": "整數四則運算", "note": "併式、分配律、連除、平均" },
  { "no": "第 7 單元", "title": "擴、約分與加減", "note": "擴分、約分、通分、異分母分數加減" },
  { "no": "第 8 單元", "title": "面積", "note": "平行四邊形、三角形、梯形的面積" },
  { "no": "第 9 單元", "title": "乘以幾分之一", "note": "整數相除用分數表示、整數乘以單位分數" },
  { "no": "第 10 單元", "title": "扇形", "note": "認識扇形、圓心角、幾分之幾圓" }
 ],
 "minutes": 40,
 "tips": [
  "四則計算先圈出括號和乘除，排好順序再動筆；看到 99、101、25、125 想想能不能湊整。",
  "異分母分數加減一定先通分；答案最後檢查能不能再約分。",
  "面積題先找「底」和跟它垂直的「高」，三角形、梯形別忘了 ÷ 2。",
  "扇形題記住一整圈是 360 度：幾分之幾圓＝圓心角 ÷ 360。"
 ],
 "notes": [
  {
   "topic": "計算順序與併式",
   "hook": "算式也有排隊規矩：括號是 VIP，乘除第二，加減乖乖排最後。",
   "fig": "<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='12' width='96' height='44' rx='8' fill='var(--yellowsoft)' stroke='var(--ink)'/><text x='56' y='40' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='bold'>① 括號</text><rect x='122' y='12' width='96' height='44' rx='8' fill='var(--bluesoft)' stroke='var(--ink)'/><text x='170' y='40' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='bold'>② 乘、除</text><rect x='236' y='12' width='96' height='44' rx='8' fill='var(--greensoft)' stroke='var(--ink)'/><text x='284' y='40' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='bold'>③ 加、減</text><path d='M106 34 h12 M114 30 l4 4 l-4 4 M220 34 h12 M228 30 l4 4 l-4 4' fill='none' stroke='var(--red)' stroke-width='2'/><text x='30' y='90' font-size='15' fill='var(--ink)'>400 − (45 − 5) × 8</text><text x='30' y='116' font-size='15' fill='var(--ink)'>＝ 400 − 40 × 8</text><text x='30' y='142' font-size='15' fill='var(--ink)'>＝ 400 − 320 ＝ 80</text><text x='200' y='104' font-size='13' fill='var(--mute)'>每瓶 45 元，</text><text x='200' y='122' font-size='13' fill='var(--mute)'>每瓶便宜 5 元，</text><text x='200' y='140' font-size='13' fill='var(--mute)'>買 8 瓶付 400 元</text></svg>",
   "figcap": "「每瓶便宜 5 元」要先算，所以 45 − 5 一定要加括號",
   "points": [
    "有括號先算括號；沒有括號時<b>先乘除、後加減</b>；同一級的由左往右算。",
    "三步驟的問題可以寫成<b>一個算式（併式）</b>，再一步一步算出答案。",
    "想先算的部分是加減、後面又要乘除，就要<b>加括號</b>，例如「每瓶便宜 5 元，買 8 瓶」寫成 (45 − 5) × 8。",
    "括號裡是乘除、括號外是加減時，括號可以省略：例如 400 − (40 × 8) 寫成 400 − 40 × 8 答案不變。但 480 ÷ (8 ÷ 2) 的括號不能省。"
   ],
   "mnemonic": "括號老大先，乘除排第二，加減在最後。",
   "trap": "400 − 45 − 5 × 8 少了括號，變成先算 5 × 8，意思就完全不一樣了。",
   "joke": "括號就像便當店的「插隊券」，沒拿到券的加減法只能排到最後面。"
  },
  {
   "topic": "分配律",
   "hook": "分配律是計算界的「湊整魔法」：看到 99、101，先別急著硬乘。",
   "fig": "<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg'><rect x='50' y='20' width='115' height='60' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='2'/><rect x='165' y='20' width='135' height='60' fill='var(--greensoft)' stroke='var(--ink)' stroke-width='2'/><text x='107' y='56' font-size='14' text-anchor='middle' fill='var(--ink)'>25 × 46</text><text x='232' y='56' font-size='14' text-anchor='middle' fill='var(--ink)'>25 × 54</text><text x='40' y='55' font-size='14' text-anchor='end' fill='var(--red)'>25</text><text x='107' y='100' font-size='14' text-anchor='middle' fill='var(--ink)'>46</text><text x='232' y='100' font-size='14' text-anchor='middle' fill='var(--ink)'>54</text><path d='M50 108 v6 h250 v-6' fill='none' stroke='var(--red)' stroke-width='2'/><text x='175' y='132' font-size='14' text-anchor='middle' fill='var(--red)'>46 ＋ 54 ＝ 100</text><text x='170' y='160' font-size='15' text-anchor='middle' fill='var(--ink)' font-weight='bold'>25 × 46 ＋ 25 × 54 ＝ 25 × 100 ＝ 2500</text></svg>",
   "figcap": "兩塊長方形的寬都是 25，合起來的長是 46 ＋ 54 ＝ 100",
   "points": [
    "<b>a × b ＋ a × c ＝ a × (b ＋ c)</b>；<b>a × b − a × c ＝ a × (b − c)</b>。",
    "例：50 × 99 ＋ 50 ＝ 50 × 99 ＋ 50 × 1 ＝ 50 × 100 ＝ 5000。",
    "拆數湊整：<b>101 ＝ 100 ＋ 1</b>，23 × 101 ＝ 23 × 100 ＋ 23 × 1 ＝ 2323；<b>99 ＝ 100 − 1</b>，23 × 99 ＝ 2300 − 23 ＝ 2277。",
    "1001 ＝ 1000 ＋ 1 也一樣好用：58 × 1001 ＝ 58000 ＋ 58 ＝ 58058。"
   ],
   "mnemonic": "相同的數抓出來，剩下的放進括號裡。",
   "trap": "23 × 101 不是 23 × 100 ＋ 1！多出來的是「1 個 23」，要加 23。",
   "joke": "分配律就像把 25 個同學分兩邊排隊，不管怎麼排，人數一個都沒少。"
  },
  {
   "topic": "連除與平均",
   "hook": "平均就是「以多補少」：高的分一點給矮的，大家一樣高。",
   "fig": "<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='130' x2='270' y2='130' stroke='var(--ink)' stroke-width='2'/><rect x='30' y='74' width='32' height='56' fill='var(--bluesoft)' stroke='var(--blue)'/><rect x='78' y='32' width='32' height='98' fill='var(--bluesoft)' stroke='var(--blue)'/><rect x='126' y='60' width='32' height='70' fill='var(--bluesoft)' stroke='var(--blue)'/><rect x='174' y='18' width='32' height='112' fill='var(--bluesoft)' stroke='var(--blue)'/><rect x='222' y='46' width='32' height='84' fill='var(--bluesoft)' stroke='var(--blue)'/><text x='46' y='124' font-size='13' text-anchor='middle' fill='var(--ink)'>4</text><text x='94' y='124' font-size='13' text-anchor='middle' fill='var(--ink)'>7</text><text x='142' y='124' font-size='13' text-anchor='middle' fill='var(--ink)'>5</text><text x='190' y='124' font-size='13' text-anchor='middle' fill='var(--ink)'>8</text><text x='238' y='124' font-size='13' text-anchor='middle' fill='var(--ink)'>6</text><line x1='20' y1='46' x2='272' y2='46' stroke='var(--red)' stroke-width='2' stroke-dasharray='6 4'/><text x='278' y='51' font-size='14' fill='var(--red)'>平均 6</text><text x='170' y='158' font-size='14' text-anchor='middle' fill='var(--ink)'>(4 ＋ 7 ＋ 5 ＋ 8 ＋ 6) ÷ 5 ＝ 30 ÷ 5 ＝ 6</text></svg>",
   "figcap": "紅色虛線以上的部分剛好可以補滿虛線以下的空缺",
   "points": [
    "<b>平均＝總量 ÷ 個數</b>；不管有幾個數，都是先加起來再除以個數。",
    "知道平均和個數，可以反推總量：<b>總量＝平均 × 個數</b>。",
    "連除：<b>a ÷ b ÷ c ＝ a ÷ (b × c)</b>，例如 1500 ÷ 4 ÷ 25 ＝ 1500 ÷ 100 ＝ 15。",
    "平均不一定等於其中某一個數，但一定<b>介於最大數和最小數之間</b>（每個數都一樣時，平均就是那個數）。"
   ],
   "mnemonic": "先加總、再平分；連除兩次，等於除以兩數的積。",
   "trap": "a ÷ b ÷ c 不等於 a ÷ (b ÷ c)！括號裡要變成「乘」。",
   "joke": "全班平均身高 140 公分，不代表每個人都 140 公分，老師也不會因此變矮。"
  },
  {
   "topic": "擴分與約分",
   "hook": "分數也會「變裝」：換了衣服（分子、分母），身材（大小）還是一樣。",
   "fig": "<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg'><text x='40' y='36' font-size='15' text-anchor='middle' fill='var(--ink)'>1/2</text><rect x='70' y='18' width='120' height='26' fill='var(--yellow)' stroke='var(--ink)'/><rect x='190' y='18' width='120' height='26' fill='var(--paper)' stroke='var(--ink)'/><text x='40' y='78' font-size='15' text-anchor='middle' fill='var(--ink)'>2/4</text><rect x='70' y='60' width='60' height='26' fill='var(--yellow)' stroke='var(--ink)'/><rect x='130' y='60' width='60' height='26' fill='var(--yellow)' stroke='var(--ink)'/><rect x='190' y='60' width='60' height='26' fill='var(--paper)' stroke='var(--ink)'/><rect x='250' y='60' width='60' height='26' fill='var(--paper)' stroke='var(--ink)'/><text x='40' y='120' font-size='15' text-anchor='middle' fill='var(--ink)'>4/8</text><rect x='70' y='102' width='30' height='26' fill='var(--yellow)' stroke='var(--ink)'/><rect x='100' y='102' width='30' height='26' fill='var(--yellow)' stroke='var(--ink)'/><rect x='130' y='102' width='30' height='26' fill='var(--yellow)' stroke='var(--ink)'/><rect x='160' y='102' width='30' height='26' fill='var(--yellow)' stroke='var(--ink)'/><rect x='190' y='102' width='30' height='26' fill='var(--paper)' stroke='var(--ink)'/><rect x='220' y='102' width='30' height='26' fill='var(--paper)' stroke='var(--ink)'/><rect x='250' y='102' width='30' height='26' fill='var(--paper)' stroke='var(--ink)'/><rect x='280' y='102' width='30' height='26' fill='var(--paper)' stroke='var(--ink)'/><text x='170' y='158' font-size='14' text-anchor='middle' fill='var(--red)'>塗色的長度都一樣：1/2 ＝ 2/4 ＝ 4/8</text></svg>",
   "figcap": "往下是擴分（分子、分母同乘 2），往上是約分（同除以 2）",
   "points": [
    "<b>擴分</b>：分子和分母同時乘以同一個數（0 除外）；<b>約分</b>：分子和分母同時除以它們的公因數。",
    "擴分、約分後得到的分數和原來<b>一樣大</b>，叫做等值分數。",
    "分子和分母的公因數只有 1，就是<b>最簡分數</b>；用<b>最大公因數</b>約分，一次就約到最簡。例：18/24 用 6 約分得 3/4。",
    "帶分數擴分或約分時，<b>整數部分不變</b>，只動分數部分：2又6/8 ＝ 2又3/4。"
   ],
   "mnemonic": "上下同乘是擴分，上下同除是約分，只能乘除不能加減。",
   "trap": "分子、分母同時「加」或「減」同一個數，大小會改變，不是擴分也不是約分。",
   "joke": "4/8 約分成 1/2，就像把 8 片小披薩換成 2 塊大的，吃到的一樣多，只是比較好拿。"
  },
  {
   "topic": "通分與比大小",
   "hook": "分母不同的分數比大小，像一個用公分、一個用公尺在比身高，先換成同一種單位再說。",
   "fig": "<svg viewBox='0 0 340 150' xmlns='http://www.w3.org/2000/svg'><text x='8' y='38' font-size='15' fill='var(--ink)'>2/3＝8/12</text><text x='8' y='88' font-size='15' fill='var(--ink)'>3/4＝9/12</text><g stroke='var(--ink)'><rect x='110' y='20' width='18' height='26' fill='var(--blue)'/><rect x='128' y='20' width='18' height='26' fill='var(--blue)'/><rect x='146' y='20' width='18' height='26' fill='var(--blue)'/><rect x='164' y='20' width='18' height='26' fill='var(--blue)'/><rect x='182' y='20' width='18' height='26' fill='var(--blue)'/><rect x='200' y='20' width='18' height='26' fill='var(--blue)'/><rect x='218' y='20' width='18' height='26' fill='var(--blue)'/><rect x='236' y='20' width='18' height='26' fill='var(--blue)'/><rect x='254' y='20' width='18' height='26' fill='var(--paper)'/><rect x='272' y='20' width='18' height='26' fill='var(--paper)'/><rect x='290' y='20' width='18' height='26' fill='var(--paper)'/><rect x='308' y='20' width='18' height='26' fill='var(--paper)'/><rect x='110' y='70' width='18' height='26' fill='var(--green)'/><rect x='128' y='70' width='18' height='26' fill='var(--green)'/><rect x='146' y='70' width='18' height='26' fill='var(--green)'/><rect x='164' y='70' width='18' height='26' fill='var(--green)'/><rect x='182' y='70' width='18' height='26' fill='var(--green)'/><rect x='200' y='70' width='18' height='26' fill='var(--green)'/><rect x='218' y='70' width='18' height='26' fill='var(--green)'/><rect x='236' y='70' width='18' height='26' fill='var(--green)'/><rect x='254' y='70' width='18' height='26' fill='var(--green)'/><rect x='272' y='70' width='18' height='26' fill='var(--paper)'/><rect x='290' y='70' width='18' height='26' fill='var(--paper)'/><rect x='308' y='70' width='18' height='26' fill='var(--paper)'/></g><text x='170' y='132' font-size='14' text-anchor='middle' fill='var(--red)'>9/12 ＞ 8/12，所以 3/4 ＞ 2/3</text></svg>",
   "figcap": "3 和 4 的最小公倍數是 12，兩個分數都換成十二分之幾再比",
   "points": [
    "<b>通分</b>：找兩個分母的<b>公倍數</b>當共同分母，用<b>最小公倍數</b>最簡便。",
    "例：5/6 和 3/8 通分，6 和 8 的最小公倍數是 24：5/6 ＝ 20/24，3/8 ＝ 9/24。",
    "通分後分母相同，<b>分子大的分數比較大</b>。",
    "分子相同時，<b>分母越小，分數越大</b>（同一個東西分的份數越少，每份越大）。"
   ],
   "mnemonic": "分母不同先通分，分母一樣比分子。",
   "trap": "不能只看分母或分子的大小就下結論，例如 2/3 和 3/4，要通分後才知道誰大。",
   "joke": "分數吵架誰比較大？通分就是請它們穿上同一號的制服，再站出來比。"
  },
  {
   "topic": "異分母分數加減",
   "hook": "分母不同的分數不能直接加，就像 1 顆蘋果加 1 根香蕉不會等於 2 顆蘋果。",
   "fig": "<svg viewBox='0 0 340 160' xmlns='http://www.w3.org/2000/svg'><text x='8' y='36' font-size='15' fill='var(--ink)'>1/2＝3/6</text><text x='8' y='80' font-size='15' fill='var(--ink)'>1/3＝2/6</text><text x='8' y='124' font-size='15' fill='var(--ink)' font-weight='bold'>合起來</text><g stroke='var(--ink)'><rect x='110' y='18' width='36' height='26' fill='var(--blue)'/><rect x='146' y='18' width='36' height='26' fill='var(--blue)'/><rect x='182' y='18' width='36' height='26' fill='var(--blue)'/><rect x='218' y='18' width='36' height='26' fill='var(--paper)'/><rect x='254' y='18' width='36' height='26' fill='var(--paper)'/><rect x='290' y='18' width='36' height='26' fill='var(--paper)'/><rect x='110' y='62' width='36' height='26' fill='var(--green)'/><rect x='146' y='62' width='36' height='26' fill='var(--green)'/><rect x='182' y='62' width='36' height='26' fill='var(--paper)'/><rect x='218' y='62' width='36' height='26' fill='var(--paper)'/><rect x='254' y='62' width='36' height='26' fill='var(--paper)'/><rect x='290' y='62' width='36' height='26' fill='var(--paper)'/><rect x='110' y='106' width='36' height='26' fill='var(--blue)'/><rect x='146' y='106' width='36' height='26' fill='var(--blue)'/><rect x='182' y='106' width='36' height='26' fill='var(--blue)'/><rect x='218' y='106' width='36' height='26' fill='var(--green)'/><rect x='254' y='106' width='36' height='26' fill='var(--green)'/><rect x='290' y='106' width='36' height='26' fill='var(--paper)'/></g><text x='170' y='154' font-size='14' text-anchor='middle' fill='var(--red)'>1/2 ＋ 1/3 ＝ 3/6 ＋ 2/6 ＝ 5/6</text></svg>",
   "figcap": "先通分成六分之幾，格子一樣大，才能數一數加起來",
   "points": [
    "異分母分數加減：<b>先通分，再把分子相加減，分母不變</b>。",
    "算完要檢查能不能<b>約分成最簡分數</b>；假分數可以化成帶分數。",
    "帶分數加減：<b>整數和整數算、分數和分數算</b>，分數部分滿 1（等於或大於 1）就進位。",
    "分數部分不夠減，就從整數<b>借 1</b> 化成分數：5又1/3 − 2又3/4 ＝ 5又4/12 − 2又9/12 ＝ 4又16/12 − 2又9/12 ＝ 2又7/12。"
   ],
   "mnemonic": "先通分、再加減，最後記得約一約。",
   "trap": "1/2 ＋ 1/3 不是 2/5！分母不能相加。",
   "joke": "把分母加起來的同學，就像把兩家披薩店的店名加在一起，只會得到一家奇怪的新店。"
  },
  {
   "topic": "平行四邊形與三角形面積",
   "hook": "平行四邊形剪一刀、移過去，就變成長方形；三角形找個雙胞胎，就拼成平行四邊形。",
   "fig": "<svg viewBox='0 0 340 160' xmlns='http://www.w3.org/2000/svg'><polygon points='20,110 130,110 160,40 50,40' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='2'/><polygon points='20,110 50,110 50,40' fill='var(--yellow)' stroke='var(--ink)'/><line x1='50' y1='40' x2='50' y2='110' stroke='var(--red)' stroke-width='2' stroke-dasharray='5 3'/><polygon points='130,110 160,110 160,40' fill='none' stroke='var(--mute)' stroke-dasharray='4 3'/><path d='M38 96 Q95 70 146 96' fill='none' stroke='var(--red)' stroke-width='1.5'/><path d='M140 90 l7 6 l-9 2' fill='none' stroke='var(--red)' stroke-width='1.5'/><text x='90' y='134' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='bold'>底 × 高</text><polygon points='190,110 300,110 330,40 220,40' fill='var(--paper)' stroke='var(--ink)' stroke-width='2' stroke-dasharray='5 3'/><polygon points='190,110 300,110 330,40' fill='var(--greensoft)' stroke='var(--ink)' stroke-width='2'/><text x='260' y='134' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='bold'>底 × 高 ÷ 2</text><text x='170' y='156' font-size='13' text-anchor='middle' fill='var(--mute)'>高要和底垂直（紅色虛線）</text></svg>",
   "figcap": "左：黃色三角形移到右邊變成長方形；右：兩個一樣的三角形拼成平行四邊形",
   "points": [
    "<b>平行四邊形面積＝底 × 高</b>。",
    "<b>三角形面積＝底 × 高 ÷ 2</b>（是同底同高平行四邊形的一半）。",
    "<b>高一定要和底垂直</b>；鈍角三角形的高可能畫在圖形外面。斜斜的邊不是高。",
    "反推：平行四邊形的高＝面積 ÷ 底；三角形的高＝面積 × 2 ÷ 底。"
   ],
   "mnemonic": "平行四邊底乘高，三角形再除以 2。",
   "trap": "題目常常同時給斜邊和高，斜邊是用來騙人的，算面積要用和底垂直的高。",
   "joke": "三角形抱怨：「為什麼我的面積永遠只有一半？」老師說：「因為你的雙胞胎在隔壁。」"
  },
  {
   "topic": "梯形面積",
   "hook": "梯形自己不好算，找一個一模一樣的梯形倒過來拼，馬上變成平行四邊形。",
   "fig": "<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg'><polygon points='20,110 160,110 120,40 60,40' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='2'/><polygon points='160,110 220,110 260,40 120,40' fill='var(--greensoft)' stroke='var(--ink)' stroke-width='2'/><text x='90' y='33' font-size='13' text-anchor='middle' fill='var(--ink)'>上底</text><text x='90' y='128' font-size='13' text-anchor='middle' fill='var(--ink)'>下底</text><text x='190' y='128' font-size='13' text-anchor='middle' fill='var(--ink)'>上底</text><text x='190' y='33' font-size='13' text-anchor='middle' fill='var(--ink)'>下底</text><path d='M20 136 v6 h200 v-6' fill='none' stroke='var(--red)' stroke-width='2'/><text x='120' y='160' font-size='14' text-anchor='middle' fill='var(--red)'>新的底＝上底＋下底</text><line x1='290' y1='40' x2='290' y2='110' stroke='var(--ink)' stroke-dasharray='4 3'/><text x='298' y='80' font-size='13' fill='var(--ink)'>高</text></svg>",
   "figcap": "兩個一樣的梯形拼成平行四邊形，所以梯形面積是它的一半",
   "points": [
    "<b>梯形面積＝(上底＋下底) × 高 ÷ 2</b>。",
    "上底和下底是梯形中<b>互相平行</b>的那一組對邊；高是兩條底之間的垂直距離。",
    "反推高：<b>高＝面積 × 2 ÷ (上底＋下底)</b>。",
    "例：上底 5、下底 9、高 4 的梯形，面積＝(5 ＋ 9) × 4 ÷ 2 ＝ 28。"
   ],
   "mnemonic": "上底加下底，乘高除以二。",
   "trap": "最常忘記 ÷ 2；還有括號不能省，要先算上底＋下底。",
   "joke": "梯形說它只有一半的努力就能得到全部的掌聲，老師說：「那是因為公式幫你除以 2。」"
  },
  {
   "topic": "面積的變化與應用",
   "hook": "三角形可以長得歪七扭八，只要底一樣、高一樣，面積就一樣大。",
   "fig": "<svg viewBox='0 0 340 160' xmlns='http://www.w3.org/2000/svg'><line x1='10' y1='40' x2='330' y2='40' stroke='var(--mute)' stroke-dasharray='6 4'/><line x1='10' y1='120' x2='330' y2='120' stroke='var(--ink)' stroke-width='2'/><polygon points='20,120 90,120 55,40' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='2'/><polygon points='120,120 190,120 120,40' fill='var(--greensoft)' stroke='var(--ink)' stroke-width='2'/><polygon points='220,120 290,120 320,40' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='2'/><text x='55' y='138' font-size='13' text-anchor='middle' fill='var(--ink)'>底 7</text><text x='155' y='138' font-size='13' text-anchor='middle' fill='var(--ink)'>底 7</text><text x='255' y='138' font-size='13' text-anchor='middle' fill='var(--ink)'>底 7</text><text x='170' y='26' font-size='13' text-anchor='middle' fill='var(--mute)'>兩條線平行，高都一樣</text><text x='170' y='156' font-size='14' text-anchor='middle' fill='var(--red)'>三個三角形面積一樣大</text></svg>",
   "figcap": "頂點在同一條平行線上、底一樣長的三角形，面積都相等",
   "points": [
    "<b>高不變，底變成幾倍，面積就變成幾倍</b>；底不變，高變成幾倍，面積也變成幾倍（平行四邊形、三角形都一樣）。",
    "<b>等底等高</b>的三角形面積一樣大，形狀可以不同；平行四邊形也是。",
    "不規則的圖形可以用<b>切割</b>（分成幾塊再相加）、<b>扣除</b>（大的減掉挖空的）、<b>平移</b>（移一移拼成好算的形狀）來求面積。",
    "梯形畫一條對角線，會分成兩個高一樣的三角形，底分別是上底和下底。"
   ],
   "mnemonic": "底高不變面積不變，一個變幾倍，面積跟著變幾倍。",
   "trap": "底和高<b>都</b>變成 2 倍時，面積是 2 × 2 ＝ 4 倍，不是 2 倍。",
   "joke": "三角形再怎麼歪頭、斜躺，只要底和高沒變，面積就不會偷偷變胖。"
  },
  {
   "topic": "乘以幾分之一",
   "hook": "乘以 1/4 不會變大，反而是「分成 4 份拿 1 份」，乘法也有變小的時候！",
   "fig": "<svg viewBox='0 0 340 150' xmlns='http://www.w3.org/2000/svg'><rect x='14' y='14' width='72' height='40' rx='8' fill='var(--yellowsoft)' stroke='var(--red)' stroke-width='2'/><rect x='94' y='14' width='72' height='40' rx='8' fill='none' stroke='var(--mute)'/><rect x='174' y='14' width='72' height='40' rx='8' fill='none' stroke='var(--mute)'/><rect x='254' y='14' width='72' height='40' rx='8' fill='none' stroke='var(--mute)'/><g fill='var(--blue)'><circle cx='30' cy='34' r='8'/><circle cx='50' cy='34' r='8'/><circle cx='70' cy='34' r='8'/><circle cx='110' cy='34' r='8'/><circle cx='130' cy='34' r='8'/><circle cx='150' cy='34' r='8'/><circle cx='190' cy='34' r='8'/><circle cx='210' cy='34' r='8'/><circle cx='230' cy='34' r='8'/><circle cx='270' cy='34' r='8'/><circle cx='290' cy='34' r='8'/><circle cx='310' cy='34' r='8'/></g><text x='170' y='86' font-size='15' text-anchor='middle' fill='var(--ink)' font-weight='bold'>12 × 1/4 ＝ 12 ÷ 4 ＝ 3</text><text x='170' y='112' font-size='14' text-anchor='middle' fill='var(--ink)'>3 ÷ 4 ＝ 3/4（被除數當分子，除數當分母）</text><text x='170' y='138' font-size='13' text-anchor='middle' fill='var(--mute)'>12 顆平分成 4 份，1 份是 3 顆</text></svg>",
   "figcap": "12 的 1/4，就是把 12 平分成 4 份，取其中 1 份",
   "points": [
    "整數相除的結果可以用分數表示：<b>a ÷ b ＝ a/b</b>。例：3 張餅平分給 4 人，每人 3 ÷ 4 ＝ 3/4 張；7 ÷ 3 ＝ 7/3 ＝ 2又1/3。",
    "<b>整數 × 1/分母 ＝ 整數 ÷ 分母 ＝ 整數/分母</b>，例如 8 × 1/4 ＝ 2、5 × 1/3 ＝ 5/3。",
    "<b>× 1/2 和 ÷ 2 的結果一樣</b>；× 1/n 和 ÷ n 的結果一樣。",
    "「一條 30 公尺的繩子用了 1/5」，用了 30 × 1/5 ＝ 6 公尺。"
   ],
   "mnemonic": "乘以幾分之一，就是除以幾。",
   "trap": "3 ÷ 4 要寫成 3/4，不是 4/3；被除數在上面（分子），除數在下面（分母）。",
   "joke": "披薩 × 1/8 不是變出 8 個披薩，是你只分到 1 片，請節哀。"
  },
  {
   "topic": "認識扇形",
   "hook": "扇形就是從圓心切下來的一塊披薩：尖尖的地方一定要在圓心！",
   "fig": "<svg viewBox='0 0 340 160' xmlns='http://www.w3.org/2000/svg'><circle cx='100' cy='90' r='62' fill='none' stroke='var(--mute)' stroke-dasharray='5 4'/><path d='M100,90 L159.9,74 A62,62 0 0 0 73.8,33.8 Z' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='2'/><path d='M117.4,85.3 A18,18 0 0 0 92.4,73.7' fill='none' stroke='var(--red)' stroke-width='2'/><circle cx='100' cy='90' r='3' fill='var(--ink)'/><text x='100' y='112' font-size='13' text-anchor='middle' fill='var(--ink)'>圓心</text><text x='138' y='98' font-size='13' fill='var(--blue)'>半徑</text><text x='134' y='22' font-size='13' fill='var(--blue)'>弧</text><text x='102' y='66' font-size='13' fill='var(--red)'>圓心角</text><text x='190' y='50' font-size='14' fill='var(--ink)' font-weight='bold'>扇形＝</text><text x='190' y='74' font-size='14' fill='var(--ink)'>2 條半徑</text><text x='190' y='98' font-size='14' fill='var(--ink)'>＋ 1 段圓周上的弧</text><text x='190' y='126' font-size='13' fill='var(--mute)'>頂點在圓心</text></svg>",
   "figcap": "扇形是由圓心、兩條半徑和一段弧圍成的圖形",
   "points": [
    "<b>扇形</b>：由圓心、<b>兩條半徑</b>和一段<b>弧</b>圍成，是圓的一部分。",
    "判斷是不是扇形：頂點是不是<b>圓心</b>？兩邊是不是<b>半徑</b>（一樣長）？彎彎的邊是不是<b>圓周上的弧</b>？三個都對才是。",
    "兩條半徑所夾的角叫<b>圓心角</b>，用量角器量：中心對準圓心，0 度線對齊一條半徑。",
    "<b>半圓也是扇形</b>，圓心角是 180 度；圓錐的側面攤開也是扇形。"
   ],
   "mnemonic": "圓心當頂點，半徑當兩邊，再加一段弧。",
   "trap": "兩條半徑加一條直線圍成的是三角形；頂點不在圓心的也不是扇形。",
   "joke": "扇形說：「我跟三角形不一樣，我的屁股是圓的。」"
  },
  {
   "topic": "圓心角與幾分之幾圓",
   "hook": "一整個圓繞一圈是 360 度，切成幾塊一樣大，每塊就是 360 除以幾。",
   "fig": "<svg viewBox='0 0 340 140' xmlns='http://www.w3.org/2000/svg'><g stroke='var(--ink)' stroke-width='1.5'><circle cx='45' cy='55' r='28' fill='var(--paper)'/><path d='M45,55 L45,27 A28,28 0 0 1 45,83 Z' fill='var(--yellow)'/><circle cx='128' cy='55' r='28' fill='var(--paper)'/><path d='M128,55 L128,27 A28,28 0 0 1 156,55 Z' fill='var(--yellow)'/><circle cx='211' cy='55' r='28' fill='var(--paper)'/><path d='M211,55 L211,27 A28,28 0 0 1 235.2,41 Z' fill='var(--yellow)'/><circle cx='294' cy='55' r='28' fill='var(--paper)'/><path d='M294,55 L294,27 A28,28 0 0 1 308,30.8 Z' fill='var(--yellow)'/></g><g font-size='14' text-anchor='middle' fill='var(--ink)'><text x='45' y='106'>180°</text><text x='128' y='106'>90°</text><text x='211' y='106'>60°</text><text x='294' y='106'>30°</text></g><g font-size='14' text-anchor='middle' fill='var(--red)'><text x='45' y='128'>1/2 圓</text><text x='128' y='128'>1/4 圓</text><text x='211' y='128'>1/6 圓</text><text x='294' y='128'>1/12 圓</text></g></svg>",
   "figcap": "黃色扇形的圓心角和它是幾分之幾圓",
   "points": [
    "一個圓的圓心角是 <b>360 度</b>；圓心角 1 度的扇形是 <b>1/360 圓</b>。",
    "<b>幾分之幾圓＝圓心角 ÷ 360</b>，寫成分數再約分。例：72 度 → 72/360 ＝ 1/5 圓。",
    "反過來：1/n 圓的圓心角是 <b>360 ÷ n</b> 度；例如 2/5 圓，先算 360 ÷ 5 ＝ 72，再 72 × 2 ＝ 144 度。",
    "把一個圓從圓心平分成 n 塊，每塊圓心角是 360 ÷ n 度。"
   ],
   "mnemonic": "一圈三百六，切幾塊就除以幾。",
   "trap": "說「幾分之幾圓」只看圓心角；但比扇形大小時，半徑也有關係：圓心角一樣，半徑大的扇形比較大。",
   "joke": "360 度的披薩被你一口氣吃光，那叫「1 圓」，不叫「1 片」。"
  }
 ],
 "questions": [
  {
   "section": "一、是非題（每題 2 分，共 12 分）",
   "type": "tf",
   "points": 2,
   "topic": "分配律",
   "level": "易",
   "stem": "計算 36 × 99 時，可以算成 36 × 100 − 36。",
   "answer": true,
   "explain": "99 ＝ 100 − 1，所以 36 × 99 ＝ 36 × 100 − 36 × 1 ＝ 3600 − 36 ＝ 3564。"
  },
  {
   "type": "tf",
   "points": 2,
   "topic": "擴分與約分",
   "level": "易",
   "stem": "把 2/3 的分子和分母都加上 2，變成 4/5，分數的大小不變。",
   "answer": false,
   "explain": "擴分要分子、分母同時「乘」同一個數，不是「加」。通分比較：2/3 ＝ 10/15，4/5 ＝ 12/15，兩個不一樣大。"
  },
  {
   "type": "tf",
   "points": 2,
   "topic": "平行四邊形與三角形面積",
   "level": "易",
   "stem": "底和高都相同的平行四邊形和三角形，面積一樣大。",
   "answer": false,
   "explain": "平行四邊形面積＝底 × 高，三角形面積＝底 × 高 ÷ 2。底和高相同時，三角形的面積只有平行四邊形的一半。"
  },
  {
   "type": "tf",
   "points": 2,
   "topic": "認識扇形",
   "level": "易",
   "stem": "半圓也是一種扇形，它的圓心角是 180 度。",
   "answer": true,
   "explain": "半圓由圓心、兩條半徑（合起來是一條直徑）和半個圓周的弧圍成，所以是扇形；兩條半徑成一直線，圓心角是 180 度。"
  },
  {
   "type": "tf",
   "points": 2,
   "topic": "乘以幾分之一",
   "level": "易",
   "stem": "15 × 1/3 的答案和 15 ÷ 3 的答案一樣。",
   "answer": true,
   "explain": "乘以 1/3 就是平分成 3 份取 1 份：15 × 1/3 ＝ 15/3 ＝ 5，15 ÷ 3 ＝ 5，答案一樣。"
  },
  {
   "type": "tf",
   "points": 2,
   "topic": "連除與平均",
   "level": "中",
   "stem": "480 ÷ 8 ÷ 2 的答案和 480 ÷ (8 ÷ 2) 的答案一樣。",
   "answer": false,
   "explain": "480 ÷ 8 ÷ 2 ＝ 60 ÷ 2 ＝ 30，等於 480 ÷ (8 × 2)。480 ÷ (8 ÷ 2) ＝ 480 ÷ 4 ＝ 120。答案不一樣。"
  },
  {
   "section": "二、選擇題（每題 3 分，共 30 分）",
   "type": "single",
   "points": 3,
   "topic": "計算順序與併式",
   "level": "易",
   "stem": "一個便當原價 85 元，今天每個便當便宜 10 元。阿哲買了 6 個便當，付 500 元，應該找回多少元？下面哪一個算式正確？",
   "options": [
    "500 − 85 − 10 × 6",
    "500 − (85 − 10) × 6",
    "500 − 85 × 6 − 10",
    "(500 − 85 − 10) × 6"
   ],
   "answer": 1,
   "explain": "每個便當要先算便宜後的價錢 85 − 10 ＝ 75 元，所以要加括號：500 − (85 − 10) × 6 ＝ 500 − 75 × 6 ＝ 500 − 450 ＝ 50（元）。"
  },
  {
   "type": "single",
   "points": 3,
   "topic": "分配律",
   "level": "易",
   "stem": "下面哪一個算式的答案和 47 × 101 一樣？",
   "options": [
    "47 × 100 ＋ 1",
    "47 × 10 ＋ 47",
    "47 × 100 − 47",
    "47 × 100 ＋ 47"
   ],
   "answer": 3,
   "explain": "101 ＝ 100 ＋ 1，47 × 101 ＝ 47 × 100 ＋ 47 × 1 ＝ 4700 ＋ 47 ＝ 4747。(A) 4701、(B) 517、(C) 4653 都不對。"
  },
  {
   "type": "single",
   "points": 3,
   "topic": "擴分與約分",
   "level": "易",
   "stem": "下面哪一個分數和 3/4 一樣大？",
   "options": [
    "15/20",
    "6/9",
    "9/16",
    "12/15"
   ],
   "answer": 0,
   "explain": "3/4 的分子、分母同乘 5 得 15/20。6/9 約分是 2/3，12/15 約分是 4/5，9/16 的分母 16 是 4 的 4 倍，分子要 12 才和 3/4 一樣大。"
  },
  {
   "type": "single",
   "points": 3,
   "topic": "通分與比大小",
   "level": "中",
   "stem": "下面哪一個分數最大？",
   "options": [
    "5/8",
    "7/12",
    "3/4",
    "2/3"
   ],
   "answer": 2,
   "explain": "8、12、4、3 的最小公倍數是 24：5/8 ＝ 15/24，7/12 ＝ 14/24，3/4 ＝ 18/24，2/3 ＝ 16/24。18/24 最大，所以 3/4 最大。"
  },
  {
   "type": "single",
   "points": 3,
   "topic": "異分母分數加減",
   "level": "易",
   "stem": "小晴喝了 1/3 瓶果汁，弟弟喝了 1/4 瓶，兩人一共喝了幾瓶？",
   "options": [
    "7/12 瓶",
    "2/7 瓶",
    "1/12 瓶",
    "5/12 瓶"
   ],
   "answer": 0,
   "explain": "先通分：1/3 ＋ 1/4 ＝ 4/12 ＋ 3/12 ＝ 7/12（瓶）。分母不能相加，所以不是 2/7。"
  },
  {
   "type": "single",
   "points": 3,
   "topic": "梯形面積",
   "level": "易",
   "stem": "下圖梯形的上底是 6 公分，下底是 10 公分，高是 5 公分。它的面積是多少？",
   "fig": "<svg viewBox='0 0 300 170' xmlns='http://www.w3.org/2000/svg'><polygon points='50,135 250,135 210,35 90,35' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='2'/><line x1='90' y1='35' x2='90' y2='135' stroke='var(--red)' stroke-width='2' stroke-dasharray='6 4'/><path d='M90 123 h12 v12' fill='none' stroke='var(--red)' stroke-width='1.5'/><text x='150' y='26' font-size='14' text-anchor='middle' fill='var(--ink)'>6 公分</text><text x='150' y='158' font-size='14' text-anchor='middle' fill='var(--ink)'>10 公分</text><text x='97' y='90' font-size='14' fill='var(--red)'>5 公分</text></svg>",
   "options": [
    "80 平方公分",
    "40 平方公分",
    "30 平方公分",
    "150 平方公分"
   ],
   "answer": 1,
   "explain": "梯形面積＝(上底＋下底) × 高 ÷ 2 ＝ (6 ＋ 10) × 5 ÷ 2 ＝ 16 × 5 ÷ 2 ＝ 40（平方公分）。忘了 ÷ 2 會得到 80。"
  },
  {
   "type": "single",
   "points": 3,
   "topic": "面積的變化與應用",
   "level": "中",
   "stem": "一個三角形的底不變，高變成原來的 3 倍，它的面積會怎樣？",
   "options": [
    "面積不變",
    "變成原來的 6 倍",
    "變成原來的 9 倍",
    "變成原來的 3 倍"
   ],
   "answer": 3,
   "explain": "三角形面積＝底 × 高 ÷ 2。底不變、高變成 3 倍，底 × 高就變成 3 倍，面積也變成原來的 3 倍。例如底 4、高 2，面積 4；高變 6，面積 12，是 3 倍。"
  },
  {
   "type": "single",
   "points": 3,
   "topic": "乘以幾分之一",
   "level": "中",
   "stem": "把 5 公升的果汁平分倒進 8 個杯子，每杯有幾公升？",
   "options": [
    "5/8 公升",
    "8/5 公升",
    "1又3/5 公升",
    "3/8 公升"
   ],
   "answer": 0,
   "explain": "平分用除法：5 ÷ 8 ＝ 5/8（公升）。被除數 5 當分子、除數 8 當分母。8/5 和 1又3/5 是 8 ÷ 5 的結果，比 1 公升還多，不合理。"
  },
  {
   "type": "single",
   "points": 3,
   "topic": "認識扇形",
   "level": "中",
   "stem": "下圖的虛線是圓，黑點是圓心。哪一個有顏色的圖形是扇形？",
   "fig": "<svg viewBox='0 0 340 125' xmlns='http://www.w3.org/2000/svg'><g fill='none' stroke='var(--mute)' stroke-dasharray='4 3'><circle cx='45' cy='52' r='32'/><circle cx='128' cy='52' r='32'/><circle cx='211' cy='52' r='32'/><circle cx='294' cy='52' r='32'/></g><g fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='2'><path d='M75.1,41.1 A32,32 0 0 0 29,24.3 Z'/><path d='M128,66 L158.1,41.1 A32,32 0 0 0 112,24.3 Z'/><path d='M211,52 L241.1,41.1 A32,32 0 0 0 195,24.3 Z'/><path d='M294,52 L324.1,41.1 L278,24.3 Z'/></g><g fill='var(--ink)'><circle cx='45' cy='52' r='3'/><circle cx='128' cy='52' r='3'/><circle cx='211' cy='52' r='3'/><circle cx='294' cy='52' r='3'/></g><g font-size='15' text-anchor='middle' fill='var(--ink)' font-weight='bold'><text x='45' y='112'>甲</text><text x='128' y='112'>乙</text><text x='211' y='112'>丙</text><text x='294' y='112'>丁</text></g></svg>",
   "options": [
    "甲",
    "乙",
    "丙",
    "丁"
   ],
   "answer": 2,
   "explain": "扇形要由圓心、兩條半徑和一段弧圍成。甲只有一條直線和一段弧，沒有半徑；乙的尖角不在圓心；丁有兩條半徑，但第三邊是直線，是三角形。只有丙符合。"
  },
  {
   "type": "single",
   "points": 3,
   "topic": "圓心角與幾分之幾圓",
   "level": "易",
   "stem": "圓心角是 120 度的扇形，是幾分之幾圓？",
   "options": [
    "1/4 圓",
    "1/3 圓",
    "1/6 圓",
    "1/12 圓"
   ],
   "answer": 1,
   "explain": "幾分之幾圓＝圓心角 ÷ 360 ＝ 120/360 ＝ 1/3，所以是 1/3 圓。"
  },
  {
   "section": "三、填充題（每題 3 分，共 24 分）",
   "type": "fill",
   "points": 3,
   "topic": "連除與平均",
   "level": "易",
   "stem": "阿哲星期一到星期五每天跳繩的次數是 120、135、110、145、140 次。他平均每天跳幾次？",
   "answer": [
    "130|一百三十"
   ],
   "unit": "次",
   "explain": "總次數 120 ＋ 135 ＋ 110 ＋ 145 ＋ 140 ＝ 650（次），平均 650 ÷ 5 ＝ 130（次）。"
  },
  {
   "type": "fill",
   "points": 3,
   "topic": "擴分與約分",
   "level": "易",
   "stem": "把 36/48 約分成最簡分數是多少？",
   "answer": [
    "3/4|4分之3"
   ],
   "explain": "36 和 48 的最大公因數是 12，分子、分母同除以 12：36/48 ＝ 3/4。"
  },
  {
   "type": "fill",
   "points": 3,
   "topic": "通分與比大小",
   "level": "易",
   "stem": "把 5/6 和 4/9 通分成分母最小的分數。",
   "blanks": [
    "5/6 ＝",
    "4/9 ＝"
   ],
   "answer": [
    "15/18|18分之15",
    "8/18|18分之8"
   ],
   "explain": "6 和 9 的最小公倍數是 18。5/6 的分子、分母同乘 3 得 15/18；4/9 的分子、分母同乘 2 得 8/18。"
  },
  {
   "type": "fill",
   "points": 3,
   "topic": "異分母分數加減",
   "level": "難",
   "stem": "一條緞帶長 2又1/2 公尺，小安剪下 3/4 公尺做蝴蝶結，還剩下幾公尺？（用最簡分數表示）",
   "answer": [
    "1又3/4|7/4|1又4分之3|4分之7"
   ],
   "unit": "公尺",
   "explain": "2又1/2 − 3/4 ＝ 2又2/4 − 3/4。2/4 不夠減 3/4，從 2 借 1：1又6/4 − 3/4 ＝ 1又3/4（公尺）。也可以化成假分數：10/4 − 3/4 ＝ 7/4 ＝ 1又3/4。"
  },
  {
   "type": "fill",
   "points": 3,
   "topic": "平行四邊形與三角形面積",
   "level": "中",
   "stem": "下圖平行四邊形的底是 8 公分，斜邊是 6 公分，紅色虛線是高 5 公分。它的面積是多少平方公分？",
   "fig": "<svg viewBox='0 0 320 165' xmlns='http://www.w3.org/2000/svg'><polygon points='40,130 200,130 266.3,30 106.3,30' fill='var(--greensoft)' stroke='var(--ink)' stroke-width='2'/><line x1='106.3' y1='30' x2='106.3' y2='130' stroke='var(--red)' stroke-width='2' stroke-dasharray='6 4'/><path d='M106.3 118 h12 v12' fill='none' stroke='var(--red)' stroke-width='1.5'/><text x='120' y='152' font-size='14' text-anchor='middle' fill='var(--ink)'>8 公分</text><text x='242' y='88' font-size='14' fill='var(--ink)'>6 公分</text><text x='114' y='84' font-size='14' fill='var(--red)'>5 公分</text></svg>",
   "answer": [
    "40|四十"
   ],
   "unit": "平方公分",
   "explain": "平行四邊形面積＝底 × 高 ＝ 8 × 5 ＝ 40（平方公分）。6 公分是斜邊，不是高，不能拿來算。"
  },
  {
   "type": "fill",
   "points": 3,
   "topic": "梯形面積",
   "level": "難",
   "stem": "一個梯形的面積是 60 平方公分，上底 7 公分，下底 13 公分。這個梯形的高是幾公分？",
   "answer": [
    "6|六"
   ],
   "unit": "公分",
   "explain": "梯形面積＝(上底＋下底) × 高 ÷ 2，所以高＝面積 × 2 ÷ (上底＋下底) ＝ 60 × 2 ÷ (7 ＋ 13) ＝ 120 ÷ 20 ＝ 6（公分）。驗算：(7 ＋ 13) × 6 ÷ 2 ＝ 60。"
  },
  {
   "type": "fill",
   "points": 3,
   "topic": "圓心角與幾分之幾圓",
   "level": "易",
   "stem": "把一個圓形蛋糕從圓心平分切成 8 塊，每一塊是圓心角幾度的扇形？",
   "answer": [
    "45|四十五"
   ],
   "unit": "度",
   "explain": "整個圓的圓心角是 360 度，平分成 8 塊：360 ÷ 8 ＝ 45（度）。"
  },
  {
   "type": "fill",
   "points": 3,
   "topic": "圓心角與幾分之幾圓",
   "level": "中",
   "stem": "一個 3/4 圓的扇形，圓心角是幾度？",
   "answer": [
    "270|二百七十|兩百七十"
   ],
   "unit": "度",
   "explain": "1/4 圓的圓心角是 360 ÷ 4 ＝ 90 度，3/4 圓是 3 個 1/4 圓：90 × 3 ＝ 270（度）。"
  },
  {
   "section": "四、計算題（每題 3 分，共 18 分）",
   "type": "calc",
   "points": 3,
   "topic": "計算順序與併式",
   "level": "易",
   "stem": "480 − 24 × (15 − 7) ÷ 6 ＝？",
   "answer": [
    "448"
   ],
   "explain": "先算括號 15 − 7 ＝ 8；再由左往右算乘除 24 × 8 ＝ 192，192 ÷ 6 ＝ 32；最後 480 − 32 ＝ 448。"
  },
  {
   "type": "calc",
   "points": 3,
   "topic": "連除與平均",
   "level": "中",
   "stem": "用簡便的方法計算：4200 ÷ 25 ÷ 4 ＝？",
   "answer": [
    "42"
   ],
   "explain": "連除兩個數，等於除以這兩個數的積：4200 ÷ 25 ÷ 4 ＝ 4200 ÷ (25 × 4) ＝ 4200 ÷ 100 ＝ 42。"
  },
  {
   "type": "calc",
   "points": 3,
   "topic": "分配律",
   "level": "易",
   "stem": "用簡便的方法計算：64 × 98 ＋ 64 × 2 ＝？",
   "answer": [
    "6400"
   ],
   "explain": "兩項都有 64，用分配律：64 × 98 ＋ 64 × 2 ＝ 64 × (98 ＋ 2) ＝ 64 × 100 ＝ 6400。"
  },
  {
   "type": "calc",
   "points": 3,
   "topic": "異分母分數加減",
   "level": "中",
   "stem": "5/6 ＋ 3/8 ＝？（用最簡分數表示）",
   "answer": [
    "1又5/24|29/24|1又24分之5|24分之29"
   ],
   "explain": "6 和 8 的最小公倍數是 24：5/6 ＋ 3/8 ＝ 20/24 ＋ 9/24 ＝ 29/24 ＝ 1又5/24。"
  },
  {
   "type": "calc",
   "points": 3,
   "topic": "異分母分數加減",
   "level": "難",
   "stem": "4又1/6 − 2又3/4 ＝？（用最簡分數表示）",
   "answer": [
    "1又5/12|17/12|1又12分之5|12分之17"
   ],
   "explain": "通分（分母 12）：4又2/12 − 2又9/12。2/12 不夠減 9/12，從 4 借 1：3又14/12 − 2又9/12 ＝ 1又5/12。也可以化成假分數：50/12 − 33/12 ＝ 17/12 ＝ 1又5/12。"
  },
  {
   "type": "calc",
   "points": 3,
   "topic": "乘以幾分之一",
   "level": "易",
   "stem": "20 × 1/6 ＝？（用最簡分數表示）",
   "answer": [
    "3又1/3|10/3|3又3分之1|3分之10"
   ],
   "explain": "20 × 1/6 ＝ 20 ÷ 6 ＝ 20/6，分子、分母同除以 2 約分成 10/3 ＝ 3又1/3。"
  },
  {
   "section": "五、應用題（每題 4 分，共 12 分；每格 2 分）",
   "type": "calc",
   "points": 4,
   "topic": "面積的變化與應用",
   "level": "難",
   "stem": "下圖是一個梯形，上底 8 公分、下底 14 公分、高 6 公分。畫一條對角線把它分成兩個三角形，塗色的是其中一個。請算出：(1) 整個梯形的面積；(2) 沒有塗色的三角形面積。",
   "fig": "<svg viewBox='0 0 320 170' xmlns='http://www.w3.org/2000/svg'><polygon points='40,135 264,135 208,39 80,39' fill='none' stroke='var(--ink)' stroke-width='2'/><polygon points='40,135 264,135 208,39' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='2'/><line x1='80' y1='39' x2='80' y2='135' stroke='var(--red)' stroke-width='2' stroke-dasharray='6 4'/><path d='M80 123 h12 v12' fill='none' stroke='var(--red)' stroke-width='1.5'/><text x='144' y='30' font-size='14' text-anchor='middle' fill='var(--ink)'>8 公分</text><text x='152' y='158' font-size='14' text-anchor='middle' fill='var(--ink)'>14 公分</text><text x='86' y='80' font-size='14' fill='var(--red)'>6 公分</text></svg>",
   "blanks": [
    "(1) 梯形的面積（平方公分）",
    "(2) 沒有塗色的三角形面積（平方公分）"
   ],
   "answer": [
    "66|66平方公分",
    "24|24平方公分"
   ],
   "explain": "(1) (8 ＋ 14) × 6 ÷ 2 ＝ 22 × 6 ÷ 2 ＝ 66（平方公分）。(2) 沒有塗色的三角形，底是上底 8 公分，高也是 6 公分：8 × 6 ÷ 2 ＝ 24（平方公分）。也可以用扣除的：塗色的三角形 14 × 6 ÷ 2 ＝ 42，66 − 42 ＝ 24。"
  },
  {
   "type": "calc",
   "points": 4,
   "topic": "圓心角與幾分之幾圓",
   "level": "中",
   "stem": "下圖的圓從圓心被分成甲、乙、丙三個扇形，甲的圓心角是 90 度，丙的圓心角是 120 度。請算出：(1) 乙的圓心角是幾度？(2) 乙是幾分之幾圓？（用最簡分數表示）",
   "fig": "<svg viewBox='0 0 240 170' xmlns='http://www.w3.org/2000/svg'><g stroke='var(--ink)' stroke-width='2'><path d='M110,85 L110,25 A60,60 0 0 1 170,85 Z' fill='var(--bluesoft)'/><path d='M110,85 L170,85 A60,60 0 0 1 80,137 Z' fill='var(--greensoft)'/><path d='M110,85 L80,137 A60,60 0 0 1 110,25 Z' fill='var(--yellowsoft)'/></g><path d='M110 75 h10 v10' fill='none' stroke='var(--red)' stroke-width='1.5'/><circle cx='110' cy='85' r='3' fill='var(--ink)'/><g font-size='15' text-anchor='middle' fill='var(--ink)' font-weight='bold'><text x='142' y='56'>甲</text><text x='132' y='116'>丙</text><text x='74' y='76'>乙</text></g><g font-size='13' text-anchor='middle' fill='var(--red)'><text x='142' y='73'>90°</text><text x='132' y='132'>120°</text><text x='74' y='93'>？</text></g></svg>",
   "blanks": [
    "(1) 乙的圓心角（度）",
    "(2) 乙是幾分之幾圓"
   ],
   "answer": [
    "150|150度|一百五十",
    "5/12|12分之5|5/12圓"
   ],
   "explain": "(1) 一個圓是 360 度：360 − 90 − 120 ＝ 150（度）。(2) 150/360，分子、分母同除以 30 得 5/12，所以乙是 5/12 圓。"
  },
  {
   "type": "calc",
   "points": 4,
   "topic": "乘以幾分之一",
   "level": "中",
   "stem": "一捲彩帶長 45 公尺。小晴先用了全長的 1/5，剩下的彩帶再用掉 1/3。請算出：(1) 小晴先用了幾公尺？(2) 剩下的彩帶再用掉幾公尺？",
   "blanks": [
    "(1) 先用了（公尺）",
    "(2) 再用掉（公尺）"
   ],
   "answer": [
    "9|九|9公尺",
    "12|十二|12公尺"
   ],
   "explain": "(1) 45 × 1/5 ＝ 45 ÷ 5 ＝ 9（公尺）。(2) 剩下 45 − 9 ＝ 36（公尺），再用掉 36 × 1/3 ＝ 36 ÷ 3 ＝ 12（公尺）。注意第二次是「剩下的」1/3，不是全長 45 公尺的 1/3。"
  },
  {
   "section": "六、問答題（共 4 分）",
   "type": "open",
   "points": 4,
   "topic": "平行四邊形與三角形面積",
   "level": "中",
   "stem": "佑佑說：「兩個面積一樣大的平行四邊形，底一定一樣長。」佑佑說得對嗎？請舉一個例子說明你的想法。",
   "rubric": [
    "判斷佑佑說得「不對」（1 分）",
    "舉出兩個面積相同、底不同的平行四邊形，並寫出底和高（2 分）",
    "用「面積＝底 × 高」算出兩個面積相等，說明高不同時底也可以不同（1 分）"
   ],
   "sample": "不對。例如一個平行四邊形底 6 公分、高 4 公分，面積 6 × 4 ＝ 24 平方公分；另一個底 8 公分、高 3 公分，面積 8 × 3 ＝ 24 平方公分。兩個面積一樣大，底卻不一樣長，因為面積＝底 × 高，高不同時，底也可以不同。",
   "step": 1
  }
 ]
};
