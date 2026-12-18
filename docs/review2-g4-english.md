# 第二輪交叉驗證：g4-english（康軒 Wonder World 3，Unit 3、4、Review 2）

## 驗證方式
用 node 印出題目（不印 answer／explain），41 題先自己作答，看圖題逐一讀 SVG 座標判斷物品位置與時鐘指針，再印答案逐題比對；之後檢查詳解、填充可接受寫法、10 張重點卡的文字與 SVG。`node tools/check.js` 通過（41 題、100 分、選擇正解 A5 B8 C6 D5、是非 ○2✕3，無連續 3 題同位置、無 ABCD 規律）。

## SVG 座標核對（第 1–5 題共用圖）
- 書桌：桌面 y=92–104、x=20–170，桌腳到地板 y=182。
- 鉛筆：y=80–89、x=60–132 → 在桌面上方（與桌面有 3px 空隙，見下方小問題）。Q1 ○ 正確。
- 書：y=150–180、x=70–120 → 在桌面下方、地板上，是 under the desk。Q2 ✕ 正確。
- 椅子：椅面 y=122–132、x=215–305；椅背 x=297–305；前腳 x=218–226。
- 盒子：x=230–285、y=86–122，底邊剛好在椅面 y=122 → 在椅子上。Q5 ✕ 正確。
- 尺：x=245–257、y=58–108，下段被盒子（後畫、白底）蓋住 → 插在盒子裡。Q4 ○ 正確。
- 橡皮擦：x=240–274、y=164–180，在椅面下、兩支椅腳之間 → under the chair。Q3 ✕ 正確。
- Q17 時鐘：時針由 (80,65) 指向 (107,72.2)，dx=27、dy=7.2，偏離 3 點方向 atan(7.2/27)≈15°，正是 3 和 4 中間；分針指向正下方 6 → 3:30，three thirty。正確。
- 重點卡 8 時鐘：時針 (70,70)→(77,43)，偏離 12 點 ≈14.5°（12 和 1 中間），分針指 6 → 12:30，與 figcap「twelve thirty」一致。

## 比對結果
**41 題全部一致**（我的作答與檔案答案相同，詳解也與答案一致，沒有發現答案錯、多解或漏收寫法）。

逐項確認的重點：
- Q10「Yes, it's.」不成立：英文縮寫 it's 不能放在子句最後，肯定簡答必須是 Yes, it is.（來源：Cambridge Grammar — Contractions https://dictionary.cambridge.org/grammar/british-grammar/contractions ）。
- Q11／Q32：No, it's not. 與課本句型一致（toc 第 5 節）；Q32 限 3 個字母，只收 not 合理。
- Q18 forty 拼字（無 u）：https://dictionary.cambridge.org/dictionary/english/forty
- Q20–24 發音：hot/box 短 o；nose/home/rose 長 o（o_e）；cube/cute 長 u（u_e）；cup/bus/sun/duck 短 u；只有 rose–nose 同音。均符合字典音標（例 https://dictionary.cambridge.org/dictionary/english/cube ）。
- Q25–30 拼字：answer 同時收完整字（pencil）與去掉開頭提示字母的部分（encil），兩種作答方式都會對，OK。
- Q33–36 重組：網站會去結尾問號、轉小寫、彎引號轉直引號、去空白；Q34／Q35 另收 Where is／It is，沒問題。
- 閱讀 Q37–41：各題答案都能在文章直接找到，干擾選項（under the desk、eight thirty）都可依文章明確排除。

### 小問題（不影響答案，可改可不改）
| 題號／位置 | 發現 | 檔案目前內容 | 理由 | 建議（改最少） |
|---|---|---|---|---|
| Q1–Q5 共用圖 | 鉛筆浮在桌面上方 3px | pencil rect `y='80' height='9'`（底 y=89），桌面 y=92 | 放大看會像飄在空中；對 on 判斷沒影響 | 改 `y='83'`，箭頭 polygon 改 `120,83 132,87.5 120,92` |
| 閱讀 p1 | 兩人躲同一張桌 | "Amy and Ben get under the desk." | 語法沒錯，但兩人各有座位，較自然是 their desks；不影響任何題目 | 可改 "get under their desks."（Q39 詳解的 under the desk 也要一起改成 under their desks，或保留原句不動） |
| 重點卡 1 mnemonic | 「鉛筆比原子筆長」不是事實 | 鉛筆比原子筆長，所以 pencil 比 pen 多三個字母。 | 字母數（6 vs 3）正確，但前提「鉛筆比較長」不一定成立 | 可改「pencil 就是 pen 後面再加 cil，多三個字母。」 |
| 重點卡 5 points | ch 的注音比擬不精準 | chair 的 ch 唸起來像「去」 | /tʃ/ 較接近ㄑ或ㄔ的子音，「去」帶ㄩ韻母，四年級可能照唸 | 可改「像ㄑ的聲音」或「像『七』開頭的聲音」 |

## 重點卡
10 張卡文字與圖都核對過：文具 6 字、an eraser、Is this your …? 兩種回答、in/on/under 三圖（球在盒內 cy=82 於 50–100 內；球底 60 貼盒頂；球在桌面 y=50 下方）、Where's/It's、desk/chair/box、hop→hope、not→note、rob→robe、cut→cute、cub→cube、tub→tube、teen/ty、四種天氣、閱讀三步驟，皆正確。地震演練「趴下、掩護、穩住」與國家防災宣導一致。除上表兩點外無問題。

## 沒把握、需要老師對照課本的項目
1. 自然發音例字（hop/hope、rob/robe、tub/tube、mule、rose、home 等）是否都在課本 Review 2／Unit 3–4 的字表中；以及課本是 o/o_e、u/u_e 都考，還是只有其中一組。
2. Q18 forty、重點卡 9 的 fourteen/fifty：Wonder World 3 Get Ready 只列 16–20；20–50 的「幾十」是否在本冊或前一冊學過，請對照課本。
3. Q19 天氣字 sunny/windy/rainy/cloudy 是否都是 Unit 1 The Big Wind 的單字。
4. 課本 Unit 3 文具字是否正好是 book, eraser, marker, pen, pencil, ruler（題目依 toc 這六個字出題）。
