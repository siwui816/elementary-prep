# 四年級自然 第三、四、五份模擬卷＋舊卷填代號題 獨立審題紀錄

審查日期：2026-12-20。只審查，沒有修改資料檔。

## 比對結果（先遮答案作答，再比對）
| | 第三份 | 第四份 | 第五份 | 舊卷與單元小考改成 code 的題 |
|---|---|---|---|---|
| 一致 | 34/34 | 34/34 | 34/34 | 38/38（第一份 10、第二份 10、單元小考 18） |
| 總分 | 100 | 100 | 100 | 題數、題號、配分、topic 和改之前相同 |

沒有答案錯誤，也沒有多解。38 題的 `was` 用程式和 git 上原本的 `answer` 比對，全部原封不動；問答題都是 `["open"]`；非填充題沒有被動到。

## 一定要改
| 題號 | 類別 | 理由 | 建議改成 |
|---|---|---|---|
| 第四份第 32 題 | 圖文不符 | 題幹說「左、右兩條電線的尾端」，但是甲圖兩條電線的尾端都在左邊，一上一下 | 題幹最後一句改「哪些把燈泡接在<b>兩條電線的尾端</b>，燈泡也<b>不會亮</b>？」（答案、圖不變） |

## 因為「不要重複」要換的題
| 題號 | 理由 | 建議 |
|---|---|---|
| 第五份第 31 題 | 和第二份第 34 題都是「一條路上只要有一個絕緣體就不亮」。實際作答只是把四樣東西分成金屬、非金屬，和第三份第 31 題、第一份第 34 題相同；同一份第 19 題的表又已經提示「金屬會亮」 | 換成下面的替換題 A |
| 第五份第 33 題 | 和第四份第 22 題是同一個觀念（一個不亮，看其他的亮不亮），又和單元小考「電路的連接方式」第 3、14 題、第二份第 27 題的判斷相同。第四份第 22 題考「怎麼設計測試」，比較靈活，保留它 | 換成下面的替換題 B |
| 第五份第 23 題 | 和第二份第 35 題幾乎相同：正解乙的圖就是第二份的丙圖，甲圖也一樣，都只問「哪個是串聯」 | 圖、選項、答案（B）不變，換題幹和詳解，見 C。第 33 題換掉後，這份卷也還保留「轉下一個燈泡」的觀念 |

## 建議順手改的圖（答案不變）
| 題號 | 理由 | 建議 |
|---|---|---|
| 第三份第 28 題 | 用座標算，乙的影子只有 8.6，比三角錐底部的半寬 11 短，整個影子藏在自己的底下，地上看不到影子 | `fig` 的 `M84 170 L95 142 L106 170 Z` 改 `M104 170 L115 142 L126 170 Z`；乙字的 `x='95' y='191'` 改 `x='115' y='191'`。影子長 13.5，仍然最短 |
| 第三份第 30 題 | 題目說手電筒不亮，燈泡卻塗成亮著的黃色（和其他題的亮燈同色） | 燈泡 `r='17' fill='var(--yellow)'` 改 `r='17' fill='var(--yellowsoft)'` |

## 替換題的確切內容
已經在暫存的複本放進第五份，`check.js` 沒有錯誤，也沒有相似警告；圖已轉成 PNG 看過。

### A. 第五份第 31 題（通路與斷路，中，4 分）
```json
{
  "type": "code",
  "points": 4,
  "level": "中",
  "topic": "通路與斷路",
  "multi": true,
  "wide": true,
  "stem": "小安做了一個「鐵環過彎」遊戲，電路如下圖。玩的人拿著鐵環，沿著彎曲的鐵絲慢慢移動，燈泡亮了就輸了。下面五種情形，哪些燈泡會亮？哪些不會亮？",
  "fig": "<svg viewBox='0 0 350 215' width='350' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><path d='M30 110 V185 H85' fill='none' stroke='var(--ink)' stroke-width='2.2' stroke-linejoin='round'/><path d='M135 185 H232' fill='none' stroke='var(--ink)' stroke-width='2.2' stroke-linejoin='round'/><path d='M268 185 H325 V40 H128 V60' fill='none' stroke='var(--ink)' stroke-width='2.2' stroke-linejoin='round'/><path d='M30 110 C45 50 75 50 95 90 S140 135 165 95 S215 60 235 120' fill='none' stroke='var(--mute)' stroke-width='3.5'/><circle cx='30' cy='110' r='3.4' fill='var(--ink)'/><circle cx='235' cy='120' r='3.4' fill='var(--ink)'/><path d='M222 89 C227 97 231 107 235 120' fill='none' stroke='var(--green)' stroke-width='9'/><circle cx='128' cy='122' r='15' fill='none' stroke='var(--blue)' stroke-width='3'/><path d='M128 104 V60' stroke='var(--ink)' stroke-width='7' stroke-linecap='round'/><rect x='85' y='176' width='46' height='18' rx='2' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.4'/><rect x='131' y='182' width='4' height='6' fill='var(--line)' stroke='var(--ink)' stroke-width='1'/><text x='94' y='190' font-size='14' fill='var(--blue)' text-anchor='middle' font-weight='700'>−</text><text x='122' y='190' font-size='14' fill='var(--red)' text-anchor='middle' font-weight='700'>+</text><circle cx='250' cy='166' r='12' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.4'/><path d='M246 170 L248 162 L250 167 L252 162 L254 170' fill='none' stroke='var(--mute)' stroke-width='1.2'/><rect x='244' y='177' width='12' height='6' fill='var(--line)' stroke='var(--ink)' stroke-width='1'/><rect x='232' y='182' width='36' height='7' rx='2' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.2'/><circle cx='232' cy='185' r='3.4' fill='var(--ink)'/><circle cx='268' cy='185' r='3.4' fill='var(--ink)'/><text x='62' y='38' font-size='14' fill='var(--ink)' text-anchor='middle'>彎曲的鐵絲</text><text x='100' y='143' font-size='14' fill='var(--ink)' text-anchor='middle'>鐵環</text><text x='270' y='120' font-size='14' fill='var(--ink)' text-anchor='middle'>包著膠帶</text></svg>",
  "bank": [
    "鐵環沒有碰到鐵絲",
    "鐵環碰到鐵絲最高的地方",
    "鐵環碰到包著膠帶的地方",
    "鐵環碰到鐵絲最低的地方",
    "鐵環碰到鐵絲，但是電池被拿走了"
  ],
  "blanks": [
    "燈泡會亮",
    "燈泡不會亮"
  ],
  "answer": [
    "乙丁",
    "甲丙戊"
  ],
  "explain": "鐵環和鐵絲都是金屬，碰在一起（乙、丁）就接成通路，燈泡會亮，和碰到哪個高度沒有關係。甲沒有碰到，電路有缺口；丙隔著膠帶，膠帶不容易導電；戊沒有電池，所以燈泡都不會亮。"
}
```

### B. 第五份第 33 題（燈泡的串聯與並聯，難，4 分）
電路走法：電池 − 接①、＋接④。②③相接是兩燈串聯；①③相接只經過右燈；②④相接只經過左燈。
```json
{
  "type": "code",
  "points": 4,
  "level": "難",
  "topic": "燈泡的串聯與並聯",
  "stem": "下圖的電路還沒有接好，①、②、③、④ 是燈座的金屬接點，電池和燈泡都是好的。佑佑<b>只再加一條電線</b>，把電線的兩端接在下面的兩個接點，結果會怎樣？",
  "fig": "<svg viewBox='0 0 340 190' width='340' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><path d='M92 70 H40 V150 H145' fill='none' stroke='var(--ink)' stroke-width='2.2' stroke-linejoin='round'/><path d='M195 150 H300 V70 H248' fill='none' stroke='var(--ink)' stroke-width='2.2' stroke-linejoin='round'/><circle cx='110' cy='51' r='12' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.4'/><path d='M106 55 L108 47 L110 52 L112 47 L114 55' fill='none' stroke='var(--mute)' stroke-width='1.2'/><rect x='104' y='62' width='12' height='6' fill='var(--line)' stroke='var(--ink)' stroke-width='1'/><rect x='92' y='67' width='36' height='7' rx='2' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.2'/><circle cx='230' cy='51' r='12' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.4'/><path d='M226 55 L228 47 L230 52 L232 47 L234 55' fill='none' stroke='var(--mute)' stroke-width='1.2'/><rect x='224' y='62' width='12' height='6' fill='var(--line)' stroke='var(--ink)' stroke-width='1'/><rect x='212' y='67' width='36' height='7' rx='2' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.2'/><circle cx='92' cy='70' r='3.4' fill='var(--ink)'/><circle cx='128' cy='70' r='3.4' fill='var(--ink)'/><circle cx='212' cy='70' r='3.4' fill='var(--ink)'/><circle cx='248' cy='70' r='3.4' fill='var(--ink)'/><rect x='145' y='141' width='46' height='18' rx='2' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.4'/><rect x='191' y='147' width='4' height='6' fill='var(--line)' stroke='var(--ink)' stroke-width='1'/><text x='154' y='155' font-size='14' fill='var(--blue)' text-anchor='middle' font-weight='700'>−</text><text x='182' y='155' font-size='14' fill='var(--red)' text-anchor='middle' font-weight='700'>+</text><text x='110' y='30' font-size='14' fill='var(--ink)' text-anchor='middle'>左燈</text><text x='230' y='30' font-size='14' fill='var(--ink)' text-anchor='middle'>右燈</text><text x='84' y='92' font-size='16' fill='var(--ink)' text-anchor='middle' font-weight='700'>①</text><text x='132' y='92' font-size='16' fill='var(--ink)' text-anchor='middle' font-weight='700'>②</text><text x='208' y='92' font-size='16' fill='var(--ink)' text-anchor='middle' font-weight='700'>③</text><text x='256' y='92' font-size='16' fill='var(--ink)' text-anchor='middle' font-weight='700'>④</text></svg>",
  "bank": [
    "只有左燈亮",
    "兩個燈都不亮",
    "只有右燈亮",
    "兩個燈都亮"
  ],
  "blanks": [
    "接在 ② 和 ③",
    "接在 ① 和 ③",
    "接在 ② 和 ④"
  ],
  "answer": [
    "丁",
    "丙",
    "甲"
  ],
  "explain": "接②和③：電會經過左燈和右燈，兩個燈串聯，都會亮（丁）。接①和③：電不經過左燈，只經過右燈，所以只有右燈亮（丙）。接②和④：電只經過左燈，所以只有左燈亮（甲）。注意不可以把①和④接在一起，電沒有經過燈泡，電線和電池會發燙，很危險。"
}
```

### C. 第五份第 23 題
- 題幹：下圖四個電路都有一顆電池和兩個燈泡，全部都亮著。如果每個電路都轉下一個燈泡，哪一個電路剩下的燈泡<b>也會熄滅</b>？
- 詳解：用手指沿著電線走：甲、丙、丁的兩個燈泡各有一條路接到電池，是並聯，轉下一個，另一個還會亮。乙只有一條路，兩個燈泡是串聯，轉下一個，電路就斷了，另一個也會熄滅。

## 指定判斷的項目
| 項目 | 判斷 | 依據 |
|---|---|---|
| 第三份第 26 題 賈法尼與伏打 | 正確，**保留**。不算冷門 | [屏東縣 115 學年度康軒四上自然計畫](https://www.cp.ptc.edu.tw/storage/134698/134698_115_B-06_4A.pdf)的學習目標就寫「知道伏打與賈法尼各自的理論與伏打電池的發電裝置」。史實見[化學教育期刊文章](https://chemed.chemistry.org.tw/wp-content/uploads/2026/06/跟著科學史的脈絡做電化學活動～從賈法尼的青蛙到微型鋅銅電池_編輯_20260610_Final.pdf)、[APS](https://www.aps.org/apsnews/2006/03/this-month-in-physics-history)。題幹已經說明兩人的想法，不用死背 |
| 第五份第 26 題 檸檬電池 | 正確，**保留**。檸檬汁和鹽水都是夾在兩種金屬中間、讓電通過的液體 | 計畫沒有寫檸檬，但題幹交代了伏打電池的構造，是由課本內容推論；也沒有用到「電解質」這類詞 |
| 第三份第 34 題 冰箱留空隙 | 正確，**保留** | [TVBS 轉述台電省電方法](https://health.tvbs.com.tw/life/333639)：背面和左右兩側各留 10 公分以上。沒有找到台電原始頁面；[Samsung 台灣](https://www.samsung.com/tw/support/home-appliances/when-the-refrigerator-is-placed-what-is-the-recommended-distance-from-the-wall)也要求和牆面保持距離 |
| 第四份第 24 題 行動電源膨脹 | 正確，**保留**。是生活安全題，用常識就能判斷 | 消防局、環境部的提醒：膨脹、異常發燙要立刻停用（[TVBS](https://news.tvbs.com.tw/life/3073625)、[NOWnews](https://www.nownews.com/news/6859780)；看的是搜尋摘要，沒有逐篇讀原文） |
| 第四份第 31 題／第二份第 33 題 | **不用換**。第二份用燈座，考「線頭接哪裡才不會短路」；第四份沒有燈座，考燈泡的兩個接點和電池的兩極，而且要填電線的兩端 | |
| 第五份第 31 題／第二份第 34 題 | **要換**（替換題 A） | |
| 第四份第 22 題／第五份第 33 題 | **換第五份第 33 題**（替換題 B） | |

## 圖的驗證
- 第三、四、五份和 38 題的每一張圖都轉成 PNG 看過：沒有重疊、壓線、超出邊界，也沒有直接寫出答案。
- 電路圖：用程式從 SVG 座標找出每條電線的端點，確認接到電池兩極和燈座兩接點，再判斷接法；開關題另外看圖確認缺口。
  - 第三份 31：只有一個缺口。32：甲一顆、乙三顆串聯、丙正極對正極、丁兩顆並聯。33：甲、丁燈泡並聯，乙、丙燈泡串聯；乙、丁用兩顆串聯的電池。
  - 第四份 31：已接的線是燈泡底部接正極。32：甲、丙串聯，乙正極對正極，丁並聯。33：①在共用的路上，②控制紅燈，③控制藍燈。
  - 第五份 23：只有乙串聯。31：四樣東西、電池、燈泡都在同一條路上。
  - 舊題：第二份 33、34、35，單元小考「讓燈泡發亮」13、14，「電路的連接方式」13、14、15，「用電觀念」15，全部和答案一致。
- 反射：第三份 29，①號光反射後在丙的高度是 x＝310.0（丙 310），②號是 245.0（乙 245），入射角＝反射角。單元小考「光的特性」14 的潛望鏡兩面鏡子都是 45 度，方向正確。第三份 16 的數據符合反射角度（牆距離約 20 公分時是 55、24、11.5 公分）。
- 影子：
  - 第三份 14 只有甲的視線被屏風擋住；28 影長乙 8.6、丁 25.8、甲 44.2、丙 63.4。
  - 第四份 14 樹葉影子在 x＝226–294，野餐墊乙（241–279）整塊在裡面；29 ①到 x＝210（乙）、②到 x＝330（丁）。
  - 第一份 30 影子在 y＝47–126，只有乙（62）在裡面；單元小考「聲與光的應用」15 由影子兩端反推，燈在丙。

## 看過、決定保留的相近題
- 第三份 27 和單元小考「聲音的產生和傳播」第 7 題都判斷固體、液體、氣體；前者是六種情形分類，後者是三種對應。
- 第五份 29 和第三份 17 都分辨反射和影子；情境不同，第五份要全部分類。
- 第四份 32 和單元小考「電路的連接方式」13 都看電池接法；第四份甲圖把電池上下並排，要看正負極才分得出來，陷阱不同。
- 除了第五份 19 提示 31（換題後就沒有這個問題），沒有看到前面題目洩漏後面答案。
