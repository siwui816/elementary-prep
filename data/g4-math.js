// 四年級數學（康軒版第 7 冊）期末考模擬卷：第 6–10 單元
(window.BANK = window.BANK || {})["g4-math"] = {
 "grade": 4,
 "id": "math",
 "name": "數學",
 "book": "康軒版 第 7 冊（四上）",
 "paperTitle": "期末考模擬卷",
 "scope": "第 6–10 單元：三角形、小數、整數四則計算、分數、統計圖",
 "lessons": [
  {
   "no": "第 6 單元",
   "title": "三角形"
  },
  {
   "no": "第 7 單元",
   "title": "小數"
  },
  {
   "no": "第 8 單元",
   "title": "整數四則計算"
  },
  {
   "no": "第 9 單元",
   "title": "分數",
   "note": "真分數、假分數、帶分數互換、比大小、同分母加減"
  },
  {
   "no": "第 10 單元",
   "title": "統計圖"
  }
 ],
 "minutes": 40,
 "tips": [
  "小數加減：寫直式一定要把小數點對齊，位數不夠就補 0。",
  "四則計算先圈出括號和乘除，排好順序再動筆。",
  "分數題寫完答案，檢查分母有沒有被你偷偷改掉。",
  "統計圖題先看標題、單位和「每一格代表多少」，再找數字。"
 ],
 "notes": [
  {
   "topic": "三角形的分類",
   "hook": "三角形家族開會，大家都說自己最特別，其實只要數「幾條邊一樣長」就能點名。",
   "fig": "<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg'>\n<polygon points='20,120 100,120 60,51' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='2'/>\n<text x='60' y='145' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>正三角形</text><text x='60' y='162' font-size='13' fill='var(--mute)' text-anchor='middle'>三邊一樣長</text>\n<polygon points='130,120 210,120 170,30' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='2'/>\n<path d='M147 72 l8 4 M193 72 l-8 4' stroke='var(--red)' stroke-width='2'/>\n<text x='170' y='145' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>等腰三角形</text><text x='170' y='162' font-size='13' fill='var(--mute)' text-anchor='middle'>兩邊一樣長</text>\n<polygon points='240,120 320,120 240,55' fill='var(--greensoft)' stroke='var(--ink)' stroke-width='2'/>\n<path d='M240 108 h12 v12' fill='none' stroke='var(--red)' stroke-width='2'/>\n<text x='280' y='145' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>直角三角形</text><text x='280' y='162' font-size='13' fill='var(--mute)' text-anchor='middle'>有一個直角</text>\n<text x='170' y='18' font-size='14' fill='var(--blue)' text-anchor='middle' font-weight='bold'>三角形大家族</text>\n</svg>",
   "figcap": "按「邊」分：正三角形、等腰三角形；按「角」分：直角三角形（還有銳角、鈍角三角形）",
   "points": [
    "<b>正三角形</b>：3 條邊一樣長，3 個角也一樣大。",
    "<b>等腰三角形</b>：有 2 條邊一樣長，這 2 條邊夾的角叫頂角，另外 2 個角（底角）一樣大。",
    "三條邊都一樣長的正三角形，也符合「至少兩邊一樣長」。"
   ],
   "mnemonic": "三邊同長叫「正」，兩邊同長叫「等腰」。",
   "trap": "不要用「看起來」判斷，一定要看題目給的邊長或角度。",
   "joke": "等腰三角形的兩條腰一樣長，所以牠穿褲子從來不會一邊長一邊短。"
  },
  {
   "topic": "三角形的分類",
   "hook": "換個角度看三角形：數一數有沒有直角或鈍角。",
   "fig": "<svg viewBox='0 0 340 150' xmlns='http://www.w3.org/2000/svg'>\n<rect x='8' y='10' width='100' height='130' rx='10' fill='var(--greensoft)'/>\n<text x='58' y='34' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>銳角三角形</text><text x='58' y='120' font-size='13' fill='var(--ink)' text-anchor='middle'>3 個銳角</text>\n<polygon points='30,95 90,95 60,50' fill='none' stroke='var(--ink)' stroke-width='2'/>\n<rect x='120' y='10' width='100' height='130' rx='10' fill='var(--yellowsoft)'/>\n<text x='170' y='34' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>直角三角形</text><text x='170' y='120' font-size='13' fill='var(--ink)' text-anchor='middle'>1 個直角</text>\n<polygon points='140,95 200,95 140,50' fill='none' stroke='var(--ink)' stroke-width='2'/><path d='M140 85 h10 v10' fill='none' stroke='var(--red)' stroke-width='2'/>\n<rect x='232' y='10' width='100' height='130' rx='10' fill='var(--bluesoft)'/>\n<text x='282' y='34' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>鈍角三角形</text><text x='282' y='120' font-size='13' fill='var(--ink)' text-anchor='middle'>1 個鈍角</text>\n<polygon points='242,95 322,95 262,65' fill='none' stroke='var(--ink)' stroke-width='2'/>\n</svg>",
   "figcap": "按「角」分：銳角、直角、鈍角三角形",
   "points": [
    "<b>銳角三角形</b>：3 個角都是銳角（小於 90 度）。",
    "<b>直角三角形</b>：有 1 個直角。",
    "<b>鈍角三角形</b>：有 1 個鈍角（大於 90 度）。",
    "兩邊一樣長又有直角的，叫<b>等腰直角三角形</b>。"
   ],
   "mnemonic": "找到一個直角就叫直，找到一個鈍角就叫鈍，全都小小才叫銳。",
   "trap": "三角形不可能有 2 個直角或 2 個鈍角，選項看到「兩個直角」直接打叉。",
   "joke": "鈍角三角形最懶，張開大大的手臂說：「我只要一個鈍角就夠躺了。」"
  },
  {
   "topic": "畫三角形與全等",
   "hook": "全等就像雙胞胎印章，蓋出來疊在一起一模一樣。",
   "fig": "<svg viewBox='0 0 340 150' xmlns='http://www.w3.org/2000/svg'>\n<polygon points='20,110 130,110 50,40' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/>\n<polygon points='200,110 310,110 230,40' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2' stroke-dasharray='6 4'/>\n<path d='M140 75 h50' stroke='var(--red)' stroke-width='2'/><path d='M182 69 l8 6 l-8 6' fill='none' stroke='var(--red)' stroke-width='2'/>\n<text x='165' y='62' font-size='13' fill='var(--red)' text-anchor='middle'>疊上去</text>\n<text x='170' y='138' font-size='13' fill='var(--ink)' text-anchor='middle'>完全疊合 = 全等：對應邊一樣長、對應角一樣大</text>\n<text x='75' y='28' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>甲</text><text x='255' y='28' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>乙</text>\n</svg>",
   "figcap": "可以完全疊合的兩個圖形叫全等",
   "points": [
    "兩個圖形可以<b>完全疊合</b>，就叫全等圖形。",
    "全等圖形的<b>對應邊一樣長、對應角一樣大</b>，周長也一樣。",
    "畫三角形：用尺畫一條邊，再用量角器量角度，最後連線。",
    "翻面、轉方向還是可以全等，找對應點要看「誰疊到誰」。"
   ],
   "mnemonic": "疊得剛剛好，邊角都對好。",
   "trap": "找對應邊時要看對應的頂點字母，不是看位置在左邊還右邊。",
   "joke": "全等三角形去拍證件照，攝影師說：「你們不用拍兩張，影印就好。」"
  },
  {
   "topic": "二位小數與位值",
   "hook": "小數點是一道門，門右邊住著十分位和百分位兩兄弟。",
   "fig": "<svg viewBox='0 0 340 140' xmlns='http://www.w3.org/2000/svg'>\n<rect x='20' y='20' width='70' height='36' rx='6' fill='var(--bluesoft)' stroke='var(--line)'/><text x='55' y='44' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>個位</text><rect x='98' y='20' width='70' height='36' rx='6' fill='var(--paper)' stroke='var(--line)'/><text x='133' y='44' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>．</text><rect x='176' y='20' width='70' height='36' rx='6' fill='var(--bluesoft)' stroke='var(--line)'/><text x='211' y='44' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>十分位</text><rect x='254' y='20' width='70' height='36' rx='6' fill='var(--bluesoft)' stroke='var(--line)'/><text x='289' y='44' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>百分位</text>\n<text x='55' y='92' font-size='26' fill='var(--red)' text-anchor='middle' font-weight='bold'>3</text><text x='133' y='92' font-size='26' fill='var(--ink)' text-anchor='middle' font-weight='bold'>．</text><text x='211' y='92' font-size='26' fill='var(--red)' text-anchor='middle' font-weight='bold'>8</text><text x='289' y='92' font-size='26' fill='var(--red)' text-anchor='middle' font-weight='bold'>5</text>\n<text x='55' y='122' font-size='13' fill='var(--mute)' text-anchor='middle'>3 個 1</text><text x='133' y='122' font-size='13' fill='var(--mute)' text-anchor='middle'></text><text x='211' y='122' font-size='13' fill='var(--mute)' text-anchor='middle'>8 個 0.1</text><text x='289' y='122' font-size='13' fill='var(--mute)' text-anchor='middle'>5 個 0.01</text>\n</svg>",
   "figcap": "3.85 = 3 個 1 + 8 個 0.1 + 5 個 0.01",
   "points": [
    "小數點右邊第一位是<b>十分位</b>（0.1），第二位是<b>百分位</b>（0.01）。",
    "10 個 0.01 = 0.1，10 個 0.1 = 1。",
    "0.47 = 47 個 0.01；5.07 = 507 個 0.01。"
   ],
   "mnemonic": "十分一毛，百分一分（0.1 像一毛錢，0.01 像一分錢）。",
   "trap": "5.07 的十分位是 0，是 507 個 0.01，不是 57 個！",
   "joke": "百分位常抱怨：「我站得最遠，大家都說我最小。」"
  },
  {
   "topic": "小數比大小與單位",
   "hook": "公尺和公分換來換去，其實就是搬小數點的家。",
   "fig": "<svg viewBox='0 0 340 150' xmlns='http://www.w3.org/2000/svg'>\n<text x='170' y='22' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>1 公尺 = 100 公分</text>\n<rect x='20' y='40' width='300' height='22' fill='var(--paper)' stroke='var(--ink)' stroke-width='1.5'/>\n<rect x='20' y='40' width='105' height='22' fill='var(--yellow)'/>\n<text x='20' y='82' font-size='13' fill='var(--ink)' text-anchor='middle'>0</text><text x='320' y='82' font-size='13' fill='var(--ink)' text-anchor='middle'>1 公尺</text><text x='125' y='82' font-size='13' fill='var(--red)' text-anchor='middle'>0.35 公尺</text>\n<text x='170' y='112' font-size='15' fill='var(--blue)' text-anchor='middle' font-weight='bold'>35 公分 = 0.35 公尺</text>\n<text x='170' y='136' font-size='13' fill='var(--ink)' text-anchor='middle'>比大小：先比個位，再比十分位，再比百分位</text>\n</svg>",
   "figcap": "1 公分 = 0.01 公尺",
   "points": [
    "1 公尺 = 100 公分，所以 <b>1 公分 = 0.01 公尺</b>。",
    "35 公分 = 0.35 公尺；2 公尺 5 公分 = 2.05 公尺。",
    "比大小：從最左邊（最高位）開始一位一位比。",
    "小數末尾的 0 可以拿掉：0.50 = 0.5。"
   ],
   "trap": "2 公尺 5 公分寫成 2.5 是錯的，2.5 公尺是 2 公尺 50 公分。",
   "joke": "0.5 跟 0.50 吵架誰比較大，裁判說：「你們只差一件 0 外套，體重一樣啦！」"
  },
  {
   "topic": "小數加減",
   "hook": "小數加減只有一個天條：小數點排排站，不能歪！",
   "fig": "<svg viewBox='0 0 340 160' xmlns='http://www.w3.org/2000/svg'>\n<text x='120' y='40' font-size='22' fill='var(--ink)' text-anchor='end' font-family='monospace'>6.47</text>\n<text x='120' y='70' font-size='22' fill='var(--ink)' text-anchor='end' font-family='monospace'>2.85</text>\n<text x='40' y='70' font-size='22' fill='var(--ink)' text-anchor='middle'>+</text>\n<line x1='30' y1='80' x2='126' y2='80' stroke='var(--ink)' stroke-width='2'/>\n<text x='120' y='108' font-size='22' fill='var(--red)' text-anchor='end' font-family='monospace'>9.32</text>\n<line x1='92' y1='20' x2='92' y2='115' stroke='var(--blue)' stroke-width='1.5' stroke-dasharray='4 3'/>\n<text x='240' y='40' font-size='15' fill='var(--blue)' text-anchor='middle' font-weight='bold'>小數點要對齊！</text>\n<text x='240' y='70' font-size='13' fill='var(--ink)' text-anchor='middle'>從最右邊開始算</text>\n<text x='240' y='95' font-size='13' fill='var(--ink)' text-anchor='middle'>滿十要進位</text>\n<text x='240' y='120' font-size='13' fill='var(--ink)' text-anchor='middle'>答案的小數點也對齊</text>\n<text x='170' y='150' font-size='13' fill='var(--mute)' text-anchor='middle'>10.3 − 4.76：先把 10.3 想成 10.30</text>\n</svg>",
   "figcap": "直式小數加減，小數點要對齊",
   "points": [
    "直式計算時<b>小數點對齊</b>，就是同一位對齊。",
    "位數不一樣多時，在後面補 0：10.3 → 10.30。",
    "和整數一樣，滿十進位、不夠減就借位。",
    "答案的小數點也要對齊點下來。"
   ],
   "mnemonic": "點對點，位對位，補個零，不吃虧。",
   "trap": "10.3 − 4.76 不可以把 3 和 6 對齊，要先補成 10.30。",
   "joke": "小數點是隊伍的班長，班長站歪，全班答案都歪。"
  },
  {
   "topic": "計算順序",
   "hook": "算式裡的符號也要排隊，誰先誰後有規矩。",
   "fig": "<svg viewBox='0 0 340 150' xmlns='http://www.w3.org/2000/svg'>\n<rect x='10' y='30' width='90' height='60' rx='10' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2'/>\n<text x='55' y='58' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>1 括號</text><text x='55' y='78' font-size='14' fill='var(--ink)' text-anchor='middle'>( )</text>\n<rect x='125' y='30' width='90' height='60' rx='10' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/>\n<text x='170' y='58' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>2 乘、除</text><text x='170' y='78' font-size='14' fill='var(--ink)' text-anchor='middle'>× ÷</text>\n<rect x='240' y='30' width='90' height='60' rx='10' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/>\n<text x='285' y='58' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>3 加、減</text><text x='285' y='78' font-size='14' fill='var(--ink)' text-anchor='middle'>+ −</text>\n<path d='M102 60 h18 M217 60 h18' stroke='var(--ink)' stroke-width='2'/>\n<text x='170' y='18' font-size='14' fill='var(--red)' text-anchor='middle' font-weight='bold'>計算順序排隊</text>\n<text x='170' y='120' font-size='13' fill='var(--ink)' text-anchor='middle'>只有乘除（或只有加減）：從左算到右</text>\n<text x='170' y='140' font-size='13' fill='var(--blue)' text-anchor='middle'>48 − 6 × 5 = 48 − 30 = 18</text>\n</svg>",
   "figcap": "括號 → 乘除 → 加減",
   "points": [
    "有括號，<b>先算括號</b>。",
    "有加減又有乘除，<b>先乘除、後加減</b>。",
    "只有乘除或只有加減，<b>從左算到右</b>。",
    "150 − 36 ÷ 4 × 3 = 150 − 9 × 3 = 150 − 27 = 123。"
   ],
   "mnemonic": "括號插隊第一名，乘除第二，加減最後。",
   "trap": "60 − 20 ÷ 4 不可以先算 60 − 20，答案是 55 不是 10。",
   "joke": "加減一直排最後，牠說沒關係，反正最後出場的都是主角。"
  },
  {
   "topic": "併式應用題",
   "hook": "兩步驟的應用題，可以把兩個算式「合體」成一個。",
   "fig": "<svg viewBox='0 0 340 150' xmlns='http://www.w3.org/2000/svg'>\n<rect x='10' y='20' width='140' height='40' rx='8' fill='var(--bluesoft)'/><text x='80' y='45' font-size='14' fill='var(--ink)' text-anchor='middle'>35 × 4 = 140</text>\n<rect x='10' y='72' width='140' height='40' rx='8' fill='var(--bluesoft)'/><text x='80' y='97' font-size='14' fill='var(--ink)' text-anchor='middle'>200 − 140 = 60</text>\n<path d='M158 66 h30' stroke='var(--ink)' stroke-width='2'/><path d='M182 60 l8 6 l-8 6' fill='none' stroke='var(--ink)' stroke-width='2'/>\n<rect x='196' y='42' width='136' height='48' rx='8' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2'/><text x='264' y='72' font-size='15' fill='var(--ink)' text-anchor='middle' font-weight='bold'>200 − 35 × 4</text>\n<text x='170' y='136' font-size='14' fill='var(--blue)' text-anchor='middle' font-weight='bold'>兩個步驟，併成一個算式</text>\n</svg>",
   "figcap": "把兩個步驟併成一個算式",
   "points": [
    "先想清楚：要先算哪一步？",
    "想先算的部分如果是加減，又要接著乘除，就要<b>加括號</b>。",
    "例：(28 + 17) × 3 是先算一組多少錢，再算 3 組。",
    "列好式子再照計算順序算一次檢查。"
   ],
   "trap": "200 − 28 + 17 × 3 和 200 − (28 + 17) × 3 意思完全不同，括號不能省。",
   "joke": "括號就像 VIP 通行證，拿到的人可以先進場。"
  },
  {
   "topic": "真分數、假分數、帶分數",
   "hook": "假分數和帶分數可以變身，分母像身分證號碼，永遠不改。",
   "fig": "<svg viewBox='0 0 340 160' xmlns='http://www.w3.org/2000/svg'>\n<text x='170' y='22' font-size='14' fill='var(--blue)' text-anchor='middle' font-weight='bold'>假分數 和 帶分數 互換</text>\n<rect x='10' y='36' width='150' height='54' rx='8' fill='var(--bluesoft)'/>\n<text x='85' y='58' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>17/5 → 帶分數</text><text x='85' y='80' font-size='13' fill='var(--ink)' text-anchor='middle'>17 ÷ 5 = 3 餘 2</text>\n<rect x='180' y='36' width='150' height='54' rx='8' fill='var(--greensoft)'/>\n<text x='255' y='58' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>3又2/5 → 假分數</text><text x='255' y='80' font-size='13' fill='var(--ink)' text-anchor='middle'>3 × 5 + 2 = 17</text>\n<text x='85' y='114' font-size='14' fill='var(--red)' text-anchor='middle'>答：3又2/5</text><text x='255' y='114' font-size='14' fill='var(--red)' text-anchor='middle'>答：17/5</text>\n<text x='170' y='146' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>分母不變！只動整數和分子</text>\n</svg>",
   "figcap": "假分數、帶分數互換",
   "points": [
    "<b>真分數</b>分子比分母小（3/4）；<b>假分數</b>分子大於或等於分母（5/4、7/7）；<b>帶分數</b>是整數加真分數（1又1/4）。",
    "假分數 → 帶分數：<b>分子 ÷ 分母</b>，商是整數，餘數是新分子。",
    "帶分數 → 假分數：<b>整數 × 分母 + 分子</b>，當新分子。",
    "分母一直不變。"
   ],
   "mnemonic": "假變帶，用除法；帶變假，乘了再加。",
   "trap": "7/7 是假分數不是真分數；4又3/7 化假分數是 4 × 7 + 3 = 31，不是 4 + 3 = 7。",
   "joke": "帶分數出門一定帶整數，就像小安出門一定帶水壺。"
  },
  {
   "topic": "分數比大小與加減",
   "hook": "同分母的分數好相處，分母一樣就像穿同一款制服。",
   "fig": "<svg viewBox='0 0 340 140' xmlns='http://www.w3.org/2000/svg'>\n<rect x='20' y='30' width='36' height='34' fill='var(--blue)' stroke='var(--ink)' stroke-width='1.2'/><rect x='56' y='30' width='36' height='34' fill='var(--blue)' stroke='var(--ink)' stroke-width='1.2'/><rect x='92' y='30' width='36' height='34' fill='var(--blue)' stroke='var(--ink)' stroke-width='1.2'/><rect x='128' y='30' width='36' height='34' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.2'/><rect x='164' y='30' width='36' height='34' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.2'/><rect x='200' y='30' width='36' height='34' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.2'/><rect x='236' y='30' width='36' height='34' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.2'/><rect x='272' y='30' width='36' height='34' fill='var(--paper)' stroke='var(--ink)' stroke-width='1.2'/>\n<text x='74' y='20' font-size='14' fill='var(--blue)' text-anchor='middle' font-weight='bold'>3/8</text><text x='200' y='20' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>4/8</text>\n<text x='170' y='92' font-size='16' fill='var(--red)' text-anchor='middle' font-weight='bold'>3/8 + 4/8 = 7/8</text>\n<text x='170' y='120' font-size='13' fill='var(--ink)' text-anchor='middle'>分母不動（一塊多大沒變），分子相加減</text>\n</svg>",
   "figcap": "同分母分數相加，分母不變",
   "points": [
    "分母相同，<b>分子越大，分數越大</b>。",
    "比大小時，帶分數可以先化成假分數再比。",
    "同分母相加減：<b>分母不變，分子相加減</b>。",
    "帶分數減真分數：整數不動，分數部分相減，例如 2又5/7 − 3/7 = 2又2/7；也可以先化成假分數再減。"
   ],
   "mnemonic": "分母當地基不動，分子上樓加減。",
   "trap": "3/8 + 4/8 不是 7/16，分母不可以相加！",
   "joke": "如果分母也相加，披薩會越切越小，大家都吃不飽。"
  },
  {
   "topic": "長條圖與表格",
   "hook": "看長條圖就像看大家比身高，先找尺（刻度）在哪裡。",
   "fig": "<svg viewBox='0 0 340 230' xmlns='http://www.w3.org/2000/svg'><text x='170' y='20' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>長條圖：先看標題和刻度</text><text x='42' y='30' font-size='13' fill='var(--mute)' text-anchor='end'>(個)</text><line x1='48' y1='190' x2='324' y2='190' stroke='var(--line)' stroke-width='1'/><text x='42' y='195' font-size='13' fill='var(--ink)' text-anchor='end'>0</text><line x1='48' y1='160' x2='324' y2='160' stroke='var(--line)' stroke-width='1'/><text x='42' y='165' font-size='13' fill='var(--ink)' text-anchor='end'>10</text><line x1='48' y1='130' x2='324' y2='130' stroke='var(--line)' stroke-width='1'/><text x='42' y='135' font-size='13' fill='var(--ink)' text-anchor='end'>20</text><line x1='48' y1='100' x2='324' y2='100' stroke='var(--line)' stroke-width='1'/><text x='42' y='105' font-size='13' fill='var(--ink)' text-anchor='end'>30</text><line x1='48' y1='70' x2='324' y2='70' stroke='var(--line)' stroke-width='1'/><text x='42' y='75' font-size='13' fill='var(--ink)' text-anchor='end'>40</text><line x1='48' y1='40' x2='324' y2='40' stroke='var(--line)' stroke-width='1'/><text x='42' y='45' font-size='13' fill='var(--ink)' text-anchor='end'>50</text><rect x='71' y='100' width='46' height='90' fill='var(--blue)'/><text x='94' y='210' font-size='14' fill='var(--ink)' text-anchor='middle'>甲</text><rect x='163' y='55' width='46' height='135' fill='var(--blue)'/><text x='186' y='210' font-size='14' fill='var(--ink)' text-anchor='middle'>乙</text><rect x='255' y='145' width='46' height='45' fill='var(--blue)'/><text x='278' y='210' font-size='14' fill='var(--ink)' text-anchor='middle'>丙</text><line x1='48' y1='36' x2='48' y2='190' stroke='var(--ink)' stroke-width='1.5'/><line x1='48' y1='190' x2='324' y2='190' stroke='var(--ink)' stroke-width='1.5'/></svg>",
   "figcap": "先看標題、單位和每格代表多少",
   "points": [
    "先看<b>標題、單位</b>，再看<b>每一格代表多少</b>。",
    "長條越高，數量越多；可以算出相差多少。",
    "畫長條圖：數量 ÷ 每格代表的數 = 要畫幾格。",
    "表格可以整理資料，再畫成長條圖。"
   ],
   "trap": "每格不一定是 1，常常是 2、5、10，要先看清楚！",
   "joke": "長條圖裡最矮的那一條說：「我不是矮，是低調。」"
  },
  {
   "topic": "折線圖",
   "hook": "折線圖像雲霄飛車，看線往上衝還是往下滑，就知道怎麼變化。",
   "fig": "<svg viewBox='0 0 340 246' xmlns='http://www.w3.org/2000/svg'><text x='170' y='20' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>折線圖：看線往上還往下</text><text x='42' y='30' font-size='13' fill='var(--mute)' text-anchor='end'>(度)</text><line x1='48' y1='190' x2='326' y2='190' stroke='var(--line)' stroke-width='1'/><text x='42' y='195' font-size='13' fill='var(--ink)' text-anchor='end'>0</text><line x1='48' y1='165' x2='326' y2='165' stroke='var(--line)' stroke-width='1'/><text x='42' y='170' font-size='13' fill='var(--ink)' text-anchor='end'>8</text><line x1='48' y1='115' x2='326' y2='115' stroke='var(--line)' stroke-width='1'/><text x='42' y='120' font-size='13' fill='var(--ink)' text-anchor='end'>12</text><line x1='48' y1='65' x2='326' y2='65' stroke='var(--line)' stroke-width='1'/><text x='42' y='70' font-size='13' fill='var(--ink)' text-anchor='end'>16</text><polyline points='62,140 124.225,90 186.45,40 248.67499999999998,65 310.9,115' fill='none' stroke='var(--red)' stroke-width='2.5'/><circle cx='62' cy='140' r='4' fill='var(--red)'/><text x='62' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>一</text><circle cx='124.225' cy='90' r='4' fill='var(--red)'/><text x='124.225' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>二</text><circle cx='186.45' cy='40' r='4' fill='var(--red)'/><text x='186.45' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>三</text><circle cx='248.67499999999998' cy='65' r='4' fill='var(--red)'/><text x='248.67499999999998' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>四</text><circle cx='310.9' cy='115' r='4' fill='var(--red)'/><text x='310.9' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>五</text><line x1='48' y1='36' x2='48' y2='190' stroke='var(--ink)' stroke-width='1.5'/><line x1='48' y1='190' x2='326' y2='190' stroke='var(--ink)' stroke-width='1.5'/><path d='M42 182 l12 -4 M42 176 l12 -4' stroke='var(--ink)' stroke-width='1.5'/><text x='320' y='228' font-size='13' fill='var(--mute)' text-anchor='end'>(月)</text></svg>",
   "figcap": "折線圖看出「變化」和「趨勢」",
   "points": [
    "折線圖適合看<b>隨時間變化</b>的資料，例如氣溫、身高。",
    "線往上是增加，往下是減少，<b>越陡變化越大</b>。",
    "縱軸有「≈」折線符號，表示中間省略了一段刻度。",
    "兩點相差多少：用後面的數減前面的數。"
   ],
   "mnemonic": "上坡變多，下坡變少，越陡變越快。",
   "trap": "看到省略符號時，0 上面那一格不是只差一格的數，中間省略了一段，要看清楚每條刻度寫的數字。",
   "joke": "折線圖坐上雲霄飛車，最怕的不是往下，是遇到省略符號突然跳站。"
  }
 ],
 "questions": [
  {
   "type": "tf",
   "points": 2,
   "stem": "正三角形的三個角一樣大，都是銳角，所以正三角形也是銳角三角形。",
   "answer": true,
   "topic": "三角形的分類",
   "level": "中",
   "explain": "正三角形的三個角都是 60 度，60 度比 90 度小，是銳角。三個角都是銳角的三角形就是銳角三角形。",
   "section": "一、是非題（每題 2 分，共 12 分）"
  },
  {
   "type": "tf",
   "points": 2,
   "stem": "一個三角形裡面可以有兩個直角。",
   "answer": false,
   "topic": "三角形的分類",
   "level": "易",
   "explain": "如果有兩個直角，這兩個直角另外的邊都會直直往同一邊立起來，永遠碰不到一起，圍不成三角形。三角形最多只能有 1 個直角。"
  },
  {
   "type": "tf",
   "points": 2,
   "stem": "0.50 比 0.5 大，因為 50 比 5 大。",
   "answer": false,
   "topic": "小數比大小與單位",
   "level": "易",
   "explain": "0.50 是 50 個 0.01，0.5 是 5 個 0.1，也就是 50 個 0.01，兩個一樣大。小數末尾的 0 可以拿掉，大小不變。"
  },
  {
   "type": "tf",
   "points": 2,
   "stem": "計算 48 − 6 × 5 時，要先算 6 × 5，再用 48 去減。",
   "answer": true,
   "topic": "計算順序",
   "level": "易",
   "explain": "先乘除、後加減：48 − 6 × 5 = 48 − 30 = 18。"
  },
  {
   "type": "tf",
   "points": 2,
   "stem": "<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>7</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>7</span></span> 的分子比分母小，所以它是真分數。",
   "answer": false,
   "topic": "真分數、假分數、帶分數",
   "level": "易",
   "explain": "7/7 的分子和分母一樣大，等於 1。分子大於或等於分母的分數是假分數，所以 7/7 是假分數。"
  },
  {
   "type": "tf",
   "points": 2,
   "stem": "想看出一盆豆苗每天長高的變化情形，用折線圖比較清楚。",
   "answer": true,
   "topic": "折線圖",
   "level": "易",
   "explain": "折線圖的線往上、往下，可以一眼看出數量隨著時間怎麼變化，很適合記錄每天長高的情形。"
  },
  {
   "type": "single",
   "points": 2,
   "stem": "一個三角形的三個角分別是 30 度、50 度、100 度，它是哪一種三角形？",
   "options": [
    "銳角三角形",
    "鈍角三角形",
    "直角三角形",
    "正三角形"
   ],
   "answer": 1,
   "topic": "三角形的分類",
   "level": "易",
   "explain": "100 度比 90 度大，是鈍角。有一個鈍角的三角形就是鈍角三角形。",
   "section": "二、選擇題（每題 2 分，共 24 分）"
  },
  {
   "type": "single",
   "points": 2,
   "stem": "下面關於三角形的說法，哪一個正確？",
   "options": [
    "正三角形只有兩條邊一樣長",
    "直角三角形有兩個直角",
    "等腰三角形至少有兩條邊一樣長",
    "鈍角三角形的三個角都是鈍角"
   ],
   "answer": 2,
   "topic": "三角形的分類",
   "level": "中",
   "explain": "(A) 正三角形三條邊都一樣長；(B) 直角三角形只有 1 個直角；(D) 鈍角三角形只有 1 個鈍角。只有 (C) 對。"
  },
  {
   "type": "single",
   "points": 2,
   "stem": "三角形 ABC 和三角形 DEF 全等，A 對應 D、B 對應 E、C 對應 F。邊 EF 是幾公分？",
   "options": [
    "5 公分",
    "6 公分",
    "7 公分",
    "18 公分"
   ],
   "answer": 2,
   "topic": "畫三角形與全等",
   "level": "中",
   "explain": "B 對應 E、C 對應 F，所以邊 EF 對應邊 BC。全等圖形的對應邊一樣長，BC = 7 公分，所以 EF = 7 公分。",
   "fig": "<svg viewBox='0 0 350 160' xmlns='http://www.w3.org/2000/svg'>\n<polygon points='20,130 150,130 60,40' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/>\n<text x='12' y='148' font-size='14' fill='var(--ink)' text-anchor='middle'>B</text><text x='156' y='148' font-size='14' fill='var(--ink)' text-anchor='middle'>C</text><text x='60' y='32' font-size='14' fill='var(--ink)' text-anchor='middle'>A</text>\n<text x='28' y='85' font-size='14' fill='var(--ink)' text-anchor='end'>5</text><text x='85' y='148' font-size='14' fill='var(--ink)' text-anchor='middle'>7</text><text x='115' y='80' font-size='14' fill='var(--ink)' text-anchor='middle'>6</text>\n<polygon points='200,130 330,130 240,40' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/>\n<text x='194' y='148' font-size='14' fill='var(--ink)' text-anchor='middle'>E</text><text x='336' y='148' font-size='14' fill='var(--ink)' text-anchor='middle'>F</text><text x='240' y='32' font-size='14' fill='var(--ink)' text-anchor='middle'>D</text>\n<text x='265' y='148' font-size='14' fill='var(--red)' text-anchor='middle' font-weight='bold'>?</text>\n</svg>"
  },
  {
   "type": "single",
   "points": 2,
   "stem": "0.47 是幾個 0.01？",
   "options": [
    "47 個",
    "4.7 個",
    "470 個",
    "0.47 個"
   ],
   "answer": 0,
   "topic": "二位小數與位值",
   "level": "易",
   "explain": "0.47 = 4 個 0.1 和 7 個 0.01 = 40 個 0.01 + 7 個 0.01 = 47 個 0.01。"
  },
  {
   "type": "single",
   "points": 2,
   "stem": "3.85 的「8」在哪一位？表示多少？",
   "options": [
    "個位，表示 8",
    "十分位，表示 0.8",
    "百分位，表示 0.08",
    "十分位，表示 0.08"
   ],
   "answer": 1,
   "topic": "二位小數與位值",
   "level": "易",
   "explain": "小數點右邊第一位是十分位，所以 8 在十分位，表示 8 個 0.1，就是 0.8。"
  },
  {
   "type": "single",
   "points": 2,
   "stem": "下面哪一個數最大？",
   "options": [
    "0.9",
    "0.98",
    "0.89",
    "0.09"
   ],
   "answer": 1,
   "topic": "小數比大小與單位",
   "level": "中",
   "explain": "先比個位都是 0；再比十分位：0.9 和 0.98 都是 9，比 0.89 和 0.09 大；最後比百分位：0.98 的百分位是 8，0.9（= 0.90）的百分位是 0，所以 0.98 最大。"
  },
  {
   "type": "single",
   "points": 2,
   "stem": "2 公尺 5 公分是幾公尺？",
   "options": [
    "2.05 公尺",
    "2.5 公尺",
    "20.5 公尺",
    "205 公尺"
   ],
   "answer": 0,
   "topic": "小數比大小與單位",
   "level": "易",
   "explain": "1 公分 = 0.01 公尺，5 公分 = 0.05 公尺。2 公尺 5 公分 = 2 + 0.05 = 2.05 公尺。小心：2.5 公尺是 2 公尺 50 公分。"
  },
  {
   "type": "single",
   "points": 2,
   "stem": "下面哪一個算式的答案最大？",
   "options": [
    "20 + 4 × 5",
    "(20 + 4) × 5",
    "20 × 4 + 5",
    "20 × (4 + 5)"
   ],
   "answer": 3,
   "topic": "計算順序",
   "level": "中",
   "explain": "(A) 20 + 20 = 40；(B) 24 × 5 = 120；(C) 80 + 5 = 85；(D) 20 × 9 = 180。最大的是 (D)。"
  },
  {
   "type": "single",
   "points": 2,
   "stem": "小安買了 3 盒鉛筆，每盒 12 枝，送給同學 10 枝後，還剩下幾枝？哪一個算式正確？",
   "options": [
    "3 × 12 − 10",
    "3 × (12 − 10)",
    "12 − 10 × 3",
    "(3 + 12) − 10"
   ],
   "answer": 0,
   "topic": "併式應用題",
   "level": "易",
   "explain": "先算全部有幾枝：3 × 12 = 36，再減去送掉的 10 枝。併成一個算式：3 × 12 − 10 = 36 − 10 = 26（枝）。"
  },
  {
   "type": "single",
   "points": 2,
   "stem": "下面哪一個是帶分數？",
   "options": [
    "<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>5</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>3</span></span>",
    "<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>3</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>5</span></span>",
    "<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>8</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>8</span></span>",
    "2<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>1</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>4</span></span>"
   ],
   "answer": 3,
   "topic": "真分數、假分數、帶分數",
   "level": "易",
   "explain": "帶分數是「整數 + 真分數」寫在一起的數，2又1/4 就是 2 和 1/4 合起來。5/3、8/8 是假分數，3/5 是真分數。"
  },
  {
   "type": "single",
   "points": 2,
   "stem": "下面哪一個數最大？",
   "options": [
    "<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>7</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>9</span></span>",
    "1<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>2</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>9</span></span>",
    "<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>13</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>9</span></span>",
    "<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>11</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>9</span></span>"
   ],
   "answer": 2,
   "topic": "分數比大小與加減",
   "level": "中",
   "explain": "全部化成假分數比：1又2/9 = 11/9。分母都是 9，分子越大越大：13 > 11 = 11 > 7，所以 13/9 最大。"
  },
  {
   "type": "single",
   "points": 2,
   "stem": "看長條圖，乙班比丙班多回收幾個寶特瓶？",
   "options": [
    "15 個",
    "20 個",
    "25 個",
    "30 個"
   ],
   "answer": 3,
   "topic": "長條圖與表格",
   "level": "中",
   "explain": "每一格代表 5 個。乙班 50 個，丙班 20 個，50 − 20 = 30（個）。",
   "fig": "<svg viewBox='0 0 340 230' xmlns='http://www.w3.org/2000/svg'><text x='170' y='20' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>四年級各班回收寶特瓶</text><text x='42' y='30' font-size='13' fill='var(--mute)' text-anchor='end'>(個)</text><line x1='48' y1='190' x2='324' y2='190' stroke='var(--line)' stroke-width='1'/><text x='42' y='195' font-size='13' fill='var(--ink)' text-anchor='end'>0</text><line x1='48' y1='176.36363636363637' x2='324' y2='176.36363636363637' stroke='var(--line)' stroke-width='1'/><line x1='48' y1='162.72727272727272' x2='324' y2='162.72727272727272' stroke='var(--line)' stroke-width='1'/><text x='42' y='167.72727272727272' font-size='13' fill='var(--ink)' text-anchor='end'>10</text><line x1='48' y1='149.0909090909091' x2='324' y2='149.0909090909091' stroke='var(--line)' stroke-width='1'/><line x1='48' y1='135.45454545454544' x2='324' y2='135.45454545454544' stroke='var(--line)' stroke-width='1'/><text x='42' y='140.45454545454544' font-size='13' fill='var(--ink)' text-anchor='end'>20</text><line x1='48' y1='121.81818181818183' x2='324' y2='121.81818181818183' stroke='var(--line)' stroke-width='1'/><line x1='48' y1='108.18181818181819' x2='324' y2='108.18181818181819' stroke='var(--line)' stroke-width='1'/><text x='42' y='113.18181818181819' font-size='13' fill='var(--ink)' text-anchor='end'>30</text><line x1='48' y1='94.54545454545455' x2='324' y2='94.54545454545455' stroke='var(--line)' stroke-width='1'/><line x1='48' y1='80.9090909090909' x2='324' y2='80.9090909090909' stroke='var(--line)' stroke-width='1'/><text x='42' y='85.9090909090909' font-size='13' fill='var(--ink)' text-anchor='end'>40</text><line x1='48' y1='67.27272727272727' x2='324' y2='67.27272727272727' stroke='var(--line)' stroke-width='1'/><line x1='48' y1='53.636363636363654' x2='324' y2='53.636363636363654' stroke='var(--line)' stroke-width='1'/><text x='42' y='58.636363636363654' font-size='13' fill='var(--ink)' text-anchor='end'>50</text><line x1='48' y1='40' x2='324' y2='40' stroke='var(--line)' stroke-width='1'/><rect x='65.25' y='94.54545454545455' width='34.5' height='95.45454545454545' fill='var(--green)'/><text x='82.5' y='210' font-size='14' fill='var(--ink)' text-anchor='middle'>甲班</text><rect x='134.25' y='53.636363636363654' width='34.5' height='136.36363636363635' fill='var(--green)'/><text x='151.5' y='210' font-size='14' fill='var(--ink)' text-anchor='middle'>乙班</text><rect x='203.25' y='135.45454545454544' width='34.5' height='54.54545454545456' fill='var(--green)'/><text x='220.5' y='210' font-size='14' fill='var(--ink)' text-anchor='middle'>丙班</text><rect x='272.25' y='67.27272727272727' width='34.5' height='122.72727272727273' fill='var(--green)'/><text x='289.5' y='210' font-size='14' fill='var(--ink)' text-anchor='middle'>丁班</text><line x1='48' y1='36' x2='48' y2='190' stroke='var(--ink)' stroke-width='1.5'/><line x1='48' y1='190' x2='324' y2='190' stroke='var(--ink)' stroke-width='1.5'/></svg>"
  },
  {
   "type": "fill",
   "points": 2,
   "stem": "一個等腰三角形，兩條一樣長的邊各是 8 公分，第三邊是 5 公分，這個三角形的周長是多少公分？",
   "answer": [
    "21|二十一"
   ],
   "topic": "三角形的分類",
   "level": "易",
   "explain": "周長是三條邊加起來：8 + 8 + 5 = 21（公分）。",
   "unit": "公分",
   "section": "三、填充題（每題 2 分，共 20 分）"
  },
  {
   "type": "fill",
   "points": 2,
   "stem": "兩個全等的三角形，其中一個的周長是 24 公分，另一個的周長是多少公分？",
   "answer": [
    "24|二十四"
   ],
   "topic": "畫三角形與全等",
   "level": "易",
   "explain": "全等的圖形形狀、大小完全一樣，三條邊都一樣長，所以周長也一樣是 24 公分。",
   "unit": "公分"
  },
  {
   "type": "fill",
   "points": 2,
   "stem": "3 個 1、6 個 0.1 和 2 個 0.01 合起來是多少？",
   "answer": [
    "3.62"
   ],
   "topic": "二位小數與位值",
   "level": "易",
   "explain": "3 個 1 是 3，6 個 0.1 是 0.6，2 個 0.01 是 0.02。3 + 0.6 + 0.02 = 3.62。"
  },
  {
   "type": "fill",
   "points": 2,
   "stem": "5.07 是幾個 0.01？",
   "answer": [
    "507"
   ],
   "topic": "二位小數與位值",
   "level": "中",
   "explain": "5 = 500 個 0.01，0.07 = 7 個 0.01，合起來 507 個 0.01。小心十分位是 0，不是 57 個！",
   "unit": "個"
  },
  {
   "type": "fill",
   "points": 2,
   "stem": "佑佑的直笛長 36 公分。36 公分是幾公尺？",
   "answer": [
    "0.36|.36"
   ],
   "topic": "小數比大小與單位",
   "level": "易",
   "explain": "1 公尺 = 100 公分，1 公分 = 0.01 公尺。36 公分 = 36 個 0.01 公尺 = 0.36 公尺。",
   "unit": "公尺"
  },
  {
   "type": "fill",
   "points": 2,
   "stem": "比 4.2 少 0.35 的數是多少？",
   "answer": [
    "3.85"
   ],
   "topic": "小數加減",
   "level": "中",
   "explain": "「比 4.2 少 0.35」用減法：4.20 − 0.35 = 3.85。把 4.2 寫成 4.20，小數點對齊再減。"
  },
  {
   "type": "fill",
   "points": 2,
   "stem": "72 ÷ (6 + 3) = ？",
   "answer": [
    "8|八"
   ],
   "topic": "計算順序",
   "level": "易",
   "explain": "有括號先算括號：6 + 3 = 9，72 ÷ 9 = 8。"
  },
  {
   "type": "fill",
   "points": 2,
   "stem": "把假分數 <span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>17</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>5</span></span> 化成帶分數。（分數請寫成 3/5 這樣；帶分數寫成 2又1/3 這樣）",
   "answer": [
    "3又2/5|3又5分之2"
   ],
   "topic": "真分數、假分數、帶分數",
   "level": "易",
   "explain": "17 ÷ 5 = 3 餘 2，商 3 是整數部分，餘數 2 是分子，分母還是 5，所以是 3又2/5。"
  },
  {
   "type": "fill",
   "points": 2,
   "stem": "把帶分數 4<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>3</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>7</span></span> 化成假分數。（分數請寫成 3/5 這樣；帶分數寫成 2又1/3 這樣）",
   "answer": [
    "31/7|7分之31"
   ],
   "topic": "真分數、假分數、帶分數",
   "level": "中",
   "explain": "4 個整數等於 4 × 7 = 28 個 1/7，再加 3 個 1/7，共 31 個 1/7，就是 31/7。"
  },
  {
   "type": "fill",
   "points": 2,
   "stem": "<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>3</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>8</span></span> + <span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>4</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>8</span></span> = ？（分數請寫成 3/5 這樣；帶分數寫成 2又1/3 這樣）",
   "answer": [
    "7/8|8分之7"
   ],
   "topic": "分數比大小與加減",
   "level": "易",
   "explain": "分母一樣，分母不動，分子相加：3 + 4 = 7，答案 7/8。"
  },
  {
   "type": "calc",
   "points": 3,
   "stem": "用直式計算：6.47 + 2.85 = ？",
   "answer": [
    "9.32"
   ],
   "topic": "小數加減",
   "level": "易",
   "explain": "小數點對齊：百分位 7 + 5 = 12，寫 2 進 1；十分位 4 + 8 + 1 = 13，寫 3 進 1；個位 6 + 2 + 1 = 9。答案 9.32。",
   "section": "四、計算題（每題 3 分，共 24 分）"
  },
  {
   "type": "calc",
   "points": 3,
   "stem": "用直式計算：10.3 − 4.76 = ？",
   "answer": [
    "5.54"
   ],
   "topic": "小數加減",
   "level": "中",
   "explain": "把 10.3 寫成 10.30，小數點對齊再減：10.30 − 4.76 = 5.54。百分位 0 不夠減要向十分位借 1。"
  },
  {
   "type": "calc",
   "points": 3,
   "stem": "150 − 36 ÷ 4 × 3 = ？",
   "answer": [
    "123"
   ],
   "topic": "計算順序",
   "level": "中",
   "explain": "先乘除（從左到右）：36 ÷ 4 = 9，9 × 3 = 27；再減：150 − 27 = 123。"
  },
  {
   "type": "calc",
   "points": 3,
   "stem": "(125 − 45) × 4 ÷ 8 = ？",
   "answer": [
    "40"
   ],
   "topic": "計算順序",
   "level": "中",
   "explain": "先算括號：125 − 45 = 80；再從左到右乘除：80 × 4 = 320，320 ÷ 8 = 40。"
  },
  {
   "type": "calc",
   "points": 3,
   "stem": "1<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>5</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>9</span></span> + <span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>7</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>9</span></span> = ？（分數請寫成 3/5 這樣；帶分數寫成 2又1/3 這樣）",
   "answer": [
    "2又3/9|21/9|2又9分之3|9分之21|2又1/3|7/3"
   ],
   "topic": "分數比大小與加減",
   "level": "中",
   "explain": "1又5/9 = 14/9。14/9 + 7/9 = 21/9。21 ÷ 9 = 2 餘 3，所以 21/9 = 2又3/9。寫假分數或帶分數都可以。"
  },
  {
   "type": "calc",
   "points": 3,
   "stem": "2<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>5</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>7</span></span> − <span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>3</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>7</span></span> = ？（分數請寫成 3/5 這樣；帶分數寫成 2又1/3 這樣）",
   "answer": [
    "2又2/7|16/7|2又7分之2|7分之16"
   ],
   "topic": "分數比大小與加減",
   "level": "中",
   "explain": "分母一樣是 7，整數 2 不動，分數部分 5/7 − 3/7 = 2/7，所以答案是 2又2/7。也可以先化成假分數：2又5/7 = 19/7，19/7 − 3/7 = 16/7 = 2又2/7。"
  },
  {
   "type": "calc",
   "points": 3,
   "stem": "佑佑去旗津玩，買了 4 支烤魷魚，每支 35 元，付了 200 元，應該找回多少元？（請先列成一個算式再算）",
   "answer": [
    "60|六十"
   ],
   "topic": "併式應用題",
   "level": "易",
   "explain": "一個算式：200 − 35 × 4 = 200 − 140 = 60（元）。先乘後減，不用加括號。",
   "unit": "元"
  },
  {
   "type": "calc",
   "points": 3,
   "stem": "麵包店的肉鬆麵包一個 28 元，菠蘿麵包一個 17 元。小晴兩種麵包各買 3 個，付了 200 元，應該找回多少元？（請先列成一個算式再算）",
   "answer": [
    "65|六十五"
   ],
   "topic": "併式應用題",
   "level": "難",
   "explain": "一組（各一個）是 28 + 17 = 45 元，買 3 組：一個算式 200 − (28 + 17) × 3 = 200 − 45 × 3 = 200 − 135 = 65（元）。要先加再乘，所以要加括號。",
   "unit": "元"
  },
  {
   "type": "fill",
   "points": 4,
   "stem": "看長條圖回答問題。",
   "fig": "<svg viewBox='0 0 340 230' xmlns='http://www.w3.org/2000/svg'><text x='170' y='20' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>小晴班上最喜歡的水果</text><text x='42' y='30' font-size='13' fill='var(--mute)' text-anchor='end'>(人)</text><line x1='48' y1='190' x2='324' y2='190' stroke='var(--line)' stroke-width='1'/><text x='42' y='195' font-size='13' fill='var(--ink)' text-anchor='end'>0</text><line x1='48' y1='168.57142857142858' x2='324' y2='168.57142857142858' stroke='var(--line)' stroke-width='1'/><text x='42' y='173.57142857142858' font-size='13' fill='var(--ink)' text-anchor='end'>2</text><line x1='48' y1='147.14285714285714' x2='324' y2='147.14285714285714' stroke='var(--line)' stroke-width='1'/><text x='42' y='152.14285714285714' font-size='13' fill='var(--ink)' text-anchor='end'>4</text><line x1='48' y1='125.71428571428572' x2='324' y2='125.71428571428572' stroke='var(--line)' stroke-width='1'/><text x='42' y='130.71428571428572' font-size='13' fill='var(--ink)' text-anchor='end'>6</text><line x1='48' y1='104.28571428571429' x2='324' y2='104.28571428571429' stroke='var(--line)' stroke-width='1'/><text x='42' y='109.28571428571429' font-size='13' fill='var(--ink)' text-anchor='end'>8</text><line x1='48' y1='82.85714285714286' x2='324' y2='82.85714285714286' stroke='var(--line)' stroke-width='1'/><text x='42' y='87.85714285714286' font-size='13' fill='var(--ink)' text-anchor='end'>10</text><line x1='48' y1='61.428571428571445' x2='324' y2='61.428571428571445' stroke='var(--line)' stroke-width='1'/><text x='42' y='66.42857142857144' font-size='13' fill='var(--ink)' text-anchor='end'>12</text><line x1='48' y1='40' x2='324' y2='40' stroke='var(--line)' stroke-width='1'/><text x='42' y='45' font-size='13' fill='var(--ink)' text-anchor='end'>14</text><rect x='65.25' y='61.428571428571445' width='34.5' height='128.57142857142856' fill='var(--blue)'/><text x='82.5' y='210' font-size='14' fill='var(--ink)' text-anchor='middle'>芒果</text><rect x='134.25' y='115' width='34.5' height='75' fill='var(--blue)'/><text x='151.5' y='210' font-size='14' fill='var(--ink)' text-anchor='middle'>香蕉</text><rect x='203.25' y='93.57142857142857' width='34.5' height='96.42857142857143' fill='var(--blue)'/><text x='220.5' y='210' font-size='14' fill='var(--ink)' text-anchor='middle'>蓮霧</text><rect x='272.25' y='147.14285714285714' width='34.5' height='42.85714285714286' fill='var(--blue)'/><text x='289.5' y='210' font-size='14' fill='var(--ink)' text-anchor='middle'>鳳梨</text><line x1='48' y1='36' x2='48' y2='190' stroke='var(--ink)' stroke-width='1.5'/><line x1='48' y1='190' x2='324' y2='190' stroke='var(--ink)' stroke-width='1.5'/></svg>",
   "blanks": [
    "(1) 縱軸每一格代表幾人？",
    "(2) 最喜歡蓮霧的有幾人？",
    "(3) 最喜歡芒果的比最喜歡鳳梨的多幾人？",
    "(4) 這個班一共有幾人？（每人只選一種）"
   ],
   "answer": [
    "2|二",
    "9|九",
    "8|八",
    "32|三十二"
   ],
   "unit": "人",
   "topic": "長條圖與表格",
   "level": "易",
   "explain": "縱軸 0、2、4、6……每格 2 人。芒果 12 人、香蕉 7 人、蓮霧 9 人（在 8 和 10 中間）、鳳梨 4 人。(3) 12 − 4 = 8。(4) 12 + 7 + 9 + 4 = 32。",
   "section": "五、統計圖題（每題 4 分，共 16 分）"
  },
  {
   "type": "fill",
   "points": 4,
   "stem": "四年級要投票決定校外教學的地點，結果如下表。阿哲要把它畫成長條圖。<table style='border-collapse:collapse;margin:6px 0' border='1' cellpadding='6'><tr><th>地點</th><th>愛河</th><th>旗津</th><th>蓮池潭</th><th>駁二</th></tr><tr><th>票數（票）</th><td>25</td><td>40</td><td>15</td><td>30</td></tr></table>",
   "blanks": [
    "(1) 如果每一格代表 5 票，旗津的長條要畫幾格？",
    "(2) 蓮池潭的長條要畫幾格？",
    "(3) 票數最多的地點比最少的多幾票？",
    "(4) 一共有幾票？"
   ],
   "answer": [
    "8|八|8格|八格",
    "3|三|3格|三格",
    "25|25票",
    "110|110票"
   ],
   "topic": "長條圖與表格",
   "level": "中",
   "explain": "(1) 40 ÷ 5 = 8 格。(2) 15 ÷ 5 = 3 格。(3) 最多旗津 40 票、最少蓮池潭 15 票：40 − 15 = 25 票。(4) 25 + 40 + 15 + 30 = 110 票。"
  },
  {
   "type": "fill",
   "points": 4,
   "stem": "小安每天量一次豆苗的高度，畫成下面的折線圖。",
   "fig": "<svg viewBox='0 0 340 246' xmlns='http://www.w3.org/2000/svg'><text x='170' y='20' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>豆苗的高度</text><text x='42' y='30' font-size='13' fill='var(--mute)' text-anchor='end'>(公分)</text><line x1='48' y1='190' x2='326' y2='190' stroke='var(--line)' stroke-width='1'/><text x='42' y='195' font-size='13' fill='var(--ink)' text-anchor='end'>0</text><line x1='48' y1='168.57142857142858' x2='326' y2='168.57142857142858' stroke='var(--line)' stroke-width='1'/><text x='42' y='173.57142857142858' font-size='13' fill='var(--ink)' text-anchor='end'>2</text><line x1='48' y1='147.14285714285714' x2='326' y2='147.14285714285714' stroke='var(--line)' stroke-width='1'/><text x='42' y='152.14285714285714' font-size='13' fill='var(--ink)' text-anchor='end'>4</text><line x1='48' y1='125.71428571428572' x2='326' y2='125.71428571428572' stroke='var(--line)' stroke-width='1'/><text x='42' y='130.71428571428572' font-size='13' fill='var(--ink)' text-anchor='end'>6</text><line x1='48' y1='104.28571428571429' x2='326' y2='104.28571428571429' stroke='var(--line)' stroke-width='1'/><text x='42' y='109.28571428571429' font-size='13' fill='var(--ink)' text-anchor='end'>8</text><line x1='48' y1='82.85714285714286' x2='326' y2='82.85714285714286' stroke='var(--line)' stroke-width='1'/><text x='42' y='87.85714285714286' font-size='13' fill='var(--ink)' text-anchor='end'>10</text><line x1='48' y1='61.428571428571445' x2='326' y2='61.428571428571445' stroke='var(--line)' stroke-width='1'/><text x='42' y='66.42857142857144' font-size='13' fill='var(--ink)' text-anchor='end'>12</text><line x1='48' y1='40' x2='326' y2='40' stroke='var(--line)' stroke-width='1'/><text x='42' y='45' font-size='13' fill='var(--ink)' text-anchor='end'>14</text><polyline points='62,168.57142857142858 111.78,157.85714285714286 161.56,136.42857142857144 211.33999999999997,104.28571428571429 261.12,61.428571428571445 310.9,50.71428571428572' fill='none' stroke='var(--red)' stroke-width='2.5'/><circle cx='62' cy='168.57142857142858' r='4' fill='var(--red)'/><text x='62' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>1</text><circle cx='111.78' cy='157.85714285714286' r='4' fill='var(--red)'/><text x='111.78' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>2</text><circle cx='161.56' cy='136.42857142857144' r='4' fill='var(--red)'/><text x='161.56' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>3</text><circle cx='211.33999999999997' cy='104.28571428571429' r='4' fill='var(--red)'/><text x='211.33999999999997' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>4</text><circle cx='261.12' cy='61.428571428571445' r='4' fill='var(--red)'/><text x='261.12' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>5</text><circle cx='310.9' cy='50.71428571428572' r='4' fill='var(--red)'/><text x='310.9' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>6</text><line x1='48' y1='36' x2='48' y2='190' stroke='var(--ink)' stroke-width='1.5'/><line x1='48' y1='190' x2='326' y2='190' stroke='var(--ink)' stroke-width='1.5'/><text x='320' y='228' font-size='13' fill='var(--mute)' text-anchor='end'>(第幾天)</text></svg>",
   "blanks": [
    "(1) 第 4 天豆苗高幾公分？",
    "(2) 第 2 天到第 3 天長高了幾公分？",
    "(3) 第幾天到下一天長高最多？（填天數）",
    "(4) 第 6 天比第 1 天高幾公分？"
   ],
   "answer": [
    "8|8公分",
    "2|2公分",
    "4|四|第4天|第四天|第4天到第5天|第四天到第五天",
    "11|11公分"
   ],
   "topic": "折線圖",
   "level": "難",
   "explain": "高度依序是 2、3、5、8、12、13 公分。(2) 5 − 3 = 2。(3) 每天長高 1、2、3、4、1 公分，第 4 天到第 5 天長 4 公分最多，這段線也最陡。(4) 13 − 2 = 11。"
  },
  {
   "type": "fill",
   "points": 4,
   "stem": "看折線圖回答問題（縱軸的折線符號表示省略了 0 到 20 度）。",
   "fig": "<svg viewBox='0 0 340 246' xmlns='http://www.w3.org/2000/svg'><text x='170' y='20' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>高雄某一天的氣溫</text><text x='42' y='30' font-size='13' fill='var(--mute)' text-anchor='end'>(度)</text><line x1='48' y1='190' x2='326' y2='190' stroke='var(--line)' stroke-width='1'/><text x='42' y='195' font-size='13' fill='var(--ink)' text-anchor='end'>0</text><line x1='48' y1='165' x2='326' y2='165' stroke='var(--line)' stroke-width='1'/><text x='42' y='170' font-size='13' fill='var(--ink)' text-anchor='end'>20</text><line x1='48' y1='140' x2='326' y2='140' stroke='var(--line)' stroke-width='1'/><text x='42' y='145' font-size='13' fill='var(--ink)' text-anchor='end'>22</text><line x1='48' y1='115' x2='326' y2='115' stroke='var(--line)' stroke-width='1'/><text x='42' y='120' font-size='13' fill='var(--ink)' text-anchor='end'>24</text><line x1='48' y1='90' x2='326' y2='90' stroke='var(--line)' stroke-width='1'/><text x='42' y='95' font-size='13' fill='var(--ink)' text-anchor='end'>26</text><line x1='48' y1='65' x2='326' y2='65' stroke='var(--line)' stroke-width='1'/><text x='42' y='70' font-size='13' fill='var(--ink)' text-anchor='end'>28</text><line x1='48' y1='40' x2='326' y2='40' stroke='var(--line)' stroke-width='1'/><text x='42' y='45' font-size='13' fill='var(--ink)' text-anchor='end'>30</text><polyline points='62,140 124.225,102.5 186.45,40 248.67499999999998,52.5 310.9,90' fill='none' stroke='var(--red)' stroke-width='2.5'/><circle cx='62' cy='140' r='4' fill='var(--red)'/><text x='62' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>6時</text><circle cx='124.225' cy='102.5' r='4' fill='var(--red)'/><text x='124.225' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>9時</text><circle cx='186.45' cy='40' r='4' fill='var(--red)'/><text x='186.45' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>12時</text><circle cx='248.67499999999998' cy='52.5' r='4' fill='var(--red)'/><text x='248.67499999999998' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>15時</text><circle cx='310.9' cy='90' r='4' fill='var(--red)'/><text x='310.9' y='210' font-size='13' fill='var(--ink)' text-anchor='middle'>18時</text><line x1='48' y1='36' x2='48' y2='190' stroke='var(--ink)' stroke-width='1.5'/><line x1='48' y1='190' x2='326' y2='190' stroke='var(--ink)' stroke-width='1.5'/><path d='M42 182 l12 -4 M42 176 l12 -4' stroke='var(--ink)' stroke-width='1.5'/><text x='320' y='228' font-size='13' fill='var(--mute)' text-anchor='end'>(時間)</text></svg>",
   "blanks": [
    "(1) 這一天幾時的氣溫最高？",
    "(2) 最高氣溫比最低氣溫高幾度？",
    "(3) 9 時到 12 時，氣溫上升幾度？",
    "(4) 15 時到 18 時，氣溫下降幾度？"
   ],
   "answer": [
    "12|12時|十二|12點|十二時|十二點",
    "8|八|8度",
    "5|五|5度",
    "3|三|3度"
   ],
   "topic": "折線圖",
   "level": "中",
   "explain": "氣溫依序是 22、25、30、29、26 度。(1) 12 時 30 度最高。(2) 最低 6 時 22 度：30 − 22 = 8。(3) 30 − 25 = 5。(4) 29 − 26 = 3。"
  },
  {
   "type": "open",
   "points": 4,
   "section": "六、問答題（共 4 分）",
   "stem": "阿哲計算 60 − 20 ÷ 4，他這樣寫：60 − 20 ÷ 4 = 40 ÷ 4 = 10。他哪裡算錯了？請說明原因，並寫出正確的算法和答案。",
   "rubric": [
    "說出錯誤：阿哲先算了減法（2 分）",
    "說明要先乘除後加減，並寫出 60 − 5 = 55（2 分）"
   ],
   "sample": "阿哲先算 60 − 20，順序錯了。算式裡有減法也有除法，要先算除法：20 ÷ 4 = 5，再算 60 − 5 = 55，正確答案是 55。",
   "step": 2,
   "topic": "計算順序",
   "level": "難"
  }
 ]
};
