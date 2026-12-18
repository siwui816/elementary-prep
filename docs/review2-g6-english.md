# 第二輪交叉驗證：data/g6-english.js（六上英語，何嘉仁 Super Fun 7）

驗證日期：2026-12-18

## 驗證方式
用 node 印出 45 題，不印 answer／explain，先逐題自己作答（文法、拼字、可數不可數、a/an/some/any、發音規則逐題判斷唯一解）；讀 Q11、Q39/Q40 SVG 座標（Q11 四顆蘋果 cx=60/130/200/270；菜單 hamburger 60、sandwich 45、a glass of milk 25、a bottle of juice 30、apple 15，Q40 與 Q39 用同一張圖）；算錢題用 node 驗算（2×45+25=115；200−(60+3×15)=95；80+45=125）；拼字填充用正規表示式確認答案符合題目給的字母格（b__、c__n、cl__d、m__k、e___、j__ce、v_g_t_bles、t_m_t___ 全部吻合）。全部作答完才比對答案。`node tools/check.js` 通過：45 題、總分 100、選擇正解 A7/B9/C5/D6、無連續 3 題同位置、是非 ○3✕2 無規律交替。

## 比對結果
**45 題全部與我的獨立作答一致**，每題答案唯一、其他選項可明確排除，沒有發現答案錯、多解或漏收寫法。

只有以下「小問題」（詳解措辭，不影響答案）：

| 題號 | 發現 | 檔案目前內容 | 理由與來源 | 建議（改最少） |
|---|---|---|---|---|
| Q21 | 詳解把「字尾 o 加 es」講成通則 | 「字尾是 x、ch、o 的字，複數要加 es」 | 字尾 o 不一定加 es，例如 piano→pianos、photo→photos、zoo→zoos（Cambridge Grammar: https://dictionary.cambridge.org/grammar/british-grammar/nouns-singular-and-plural ）。本題答案 boxes 不受影響。 | 改成「字尾是 x、ch 的字複數加 es；tomato、potato 也要加 es」 |
| Q30 | 同上 | 「番茄是 tomato，字尾是 o，複數要加 es」 | 同上 | 改成「tomato 的複數要加 es：tomatoes（potato 也一樣）」 |
| Q29 | 「唸起來是三拍」說得太絕對 | 「唸起來是三拍，拼字時可以拆成 ve-ge-ta-bles 四塊來記」 | 三音節 /ˈvedʒ.tə.bəl/ 是最常見唸法，但 Merriam-Webster 也收四音節 ˈve-jə-tə-bəl（https://www.merriam-webster.com/dictionary/vegetable ；Cambridge https://dictionary.cambridge.org/dictionary/english/vegetable ）。不影響答案。 | 改成「常唸成三拍」即可（可不改） |
| Q45 | 詳解說市集賣蔬菜水果，漏了雞蛋 | 「市集賣的是蔬菜水果」 | 文章中 Mr. Lin 是農夫、賣雞蛋（Ten eggs are 80 dollars）。D「only meat」仍明確錯，答案不受影響。 | 改成「市集賣新鮮蔬果和雞蛋，不是只賣肉」（可不改） |
| Q39 | 題幹 How much is it? 問兩個三明治加一杯牛奶的總額，口語可接受；若要更嚴謹可改 | 「How much is it?」 | 購物時問總價說 How much is it? 常見，不算錯。 | 可不改；或改「How much does he pay?」 |

其餘逐題確認重點：
- Q1–Q5 是非：○✕✕○○ 正確（How many milk 錯、tomatos 錯）。
- Q6–Q10 字母拼讀：candy、cry、toy、how、noise 為唯一不同／相同者；fly/sky/why/cry 單音節 y=/aɪ/，candy/puppy/happy/sunny y=/i/；cloud/brown/mouth/mouse/how 皆 /aʊ/，noise /ɔɪ/。
- Q12 sandwiches、Q15 any、Q16 bowl、Q17 milk、Q18 is、Q19 two glasses of juice、Q21 boxes、Q22 an / some：皆唯一。
- Q31–Q35 對話：干擾項（Yes, I can.／It's on the table.／You're welcome.／Two hamburgers 非飲料）皆明確錯。
- Q36–Q38 重組：只能排成 How much is the cake? / How many eggs do you need? / I would like a bowl of soup.，answer 已含有無句號兩種（比對時本來就會去句尾標點）。
- Q39 115、Q40 95、Q44 125，程式驗算正確；unit dollars 已設定。
- Q41–Q45 閱讀：答案皆可在文章中直接找到依據。

## 重點卡問題
9 張卡（字尾 y、oi/oy、ou/ow、可數複數、不可數量詞、How many/much、some/any、購物、健康飲食）文字與 SVG 都看過，內容正確、圖文一致（N8 的 45×2+25=115 與 Q39 菜單一致）。小問題：

| 卡 | 發現 | 目前內容 | 理由 | 建議 |
|---|---|---|---|---|
| N4 可數食物與複數 | 圖的第三列把「o 結尾加 es」寫成通則 | `o 結尾加 es　tomato → tomatoes` | 同 Q21（pianos、photos 例外）。口訣已寫「番茄馬鈴薯」是對的。 | 列名改成「tomato, potato 加 es」 |
| N9 健康飲食 | trap 寫「唸起來只有三拍」 | 「vegetables 很長（唸起來只有三拍：VEG-ta-bles）」 | 同 Q29，四拍唸法字典也收。 | 「只有三拍」改「常唸成三拍」（可不改） |
| N2 oi/oy | 「oi 多半在字的中間」舉例含 oil（oi 在字首） | 「oi 多半在字的中間：coin、oil、noise、point」 | 規則本意是「oi 不在字尾」，oil 放在「中間」例子裡略不精確。 | 改成「oi 多半在字首或字中（不在字尾）」（可不改） |

## 沒把握、需要老師對照課本的項目
1. **範圍**：textbook-toc 第 10 節信心度只有【中】，Lesson 3/4 的實際句型單字只來自範本式課程計畫。卷中 some/any（Q4、Q15、Q22、Q33、N7）、There is/There are（Q3、Q11、Q18）、a/an 是否為 Super Fun 7 Lesson 3–4 的教學重點，請對照課本目錄頁；若課本沒教，屬舊冊或延伸內容，程度上仍適合六年級。
2. 課本用的量詞是否包含 a piece of bread、a cup of tea（N5），以及 bread 是否列為不可數名詞，請對照課本單字表。
3. 發音標示用 /aɪ/ /i/ /ɔɪ/ /aʊ/ /o/（KK 音標寫法），請確認與課本 Phonics 頁一致。
