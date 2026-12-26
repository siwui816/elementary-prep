# 審題紀錄：data/g5-english.js（五年級英語 第一份卷＋重點卡）

範圍依據：`docs/textbook-toc-g5.md` 康軒 Wonder World 5 的 Unit 3 A Fun Day、Unit 4 My Favorite Subject、Review 2，加上 Chinese New Year 單字。規則依據：`docs/REVIEW_BRIEF.md`，以及 `docs/G5_BRIEF.md` 的「正確性」和「共同規則」。

## 審題方式
- 先用 node 印出題目，不印 answer／explain，自己作答 39 題。作答完才印出答案比對。
- 題目和重點卡的 16 張圖：用 node 執行資料檔（先載入 `art/en-art.js`）產生 SVG 字串，CSS 變數換成 `app.css` 的淺色值，再用 `qlmanage` 轉 PNG 逐張看過（暫存檔在 `/private/tmp/claude-501/s/875970650936/scratchpad/review/g5-english/png/`）。
- 用 node 驗算月曆：2026-12-17 是星期四，月曆上 6、13、20 日在星期日欄，12、19、26 日在星期六欄，都正確。
- 執行 `node tools/check.js data/g5-english.js`：沒有錯誤，也沒有相似警告。39 題，總分 100；選擇題正解 A5／B4／C5／D5；是非題 ○2 ✕3。

## 自己作答與 answer 比對
**39 題全部一致。** 詳解和答案相符，選項代號都沒寫錯。
- 填代號題 16、17、18、23 的每一格都只有一個正確代號。用不到的選項（16 題的 science、English；17 題的 my、their；18 題的戊 rice cake）都能明確排除。
- 拼字題 24–31 都有 `say`，題目給的字母數和底線數都對（Wednesday 9、Saturday 8、science 7、music 5、subject 7、lucky 5、snow 4、glue 4）。
- 句型重組 32–34：answer 已經收了 What is／What's、Art is her favorite subject. 這些合理寫法。
- 閱讀短文的文法和拼字都正確。35–39 題都能在文章裡找到唯一依據，38 題的推論（星期四有她最喜歡的音樂課）也成立。

## 檢查重點
- **英文文法和拼字**：題目、選項、短文、重點卡和圖上的英文都逐句看過，沒有錯誤。Yes, it is.（不縮寫）、No, it isn't. It's …、on＋星期、所有格的用法都正確。
- **say 欄位**：拼字題都有 `say`，內容就是要拼的字或句子，拼法正確。10、36、38、39 題寫 `say: ""`，不念題目，這幾題不需要聽。
- **字母拼讀例字**（依字典音標）：
  - 長母音 o：hole、home、nose、boat、coat、road、snow、row、slow 都念 /oʊ/；hot、box、top 是短母音。
  - u_e 念 [ju]：cube、cute、mule（/mjuːl/）。
  - u_e 念 [u]：June、rule、flute。
  - ue／ui 念 [u]：blue、glue、true、fruit、juice。
  - ow 念 /aʊ/ 的反例：cow、how。
  - 都符合規則。
- **文化事實**（上網查證）：
  - 美國感恩節是 11 月的第四個星期四：美國法典 5 U.S.C. §6103(a) 寫明「Thanksgiving Day, the fourth Thursday in November」（https://www.law.cornell.edu/uscode/text/5/6103 ；另見美國國家檔案館 https://prologue.blogs.archives.gov/2023/11/20/thanksgiving-as-a-federal-holiday/ ）。
  - 挪威的母親節（morsdag）在二月的第二個星期日（https://www.timeanddate.com/holidays/norway/mothers-day 、https://www.officeholidays.com/holidays/norway/mothers-day ）。
  - 重點卡寫「挪威的母親節在二月」，正確。
- **圖**：16 張圖的文字都沒有重疊、沒有壓線、沒有超出邊框，圖和題目一致，也不會洩漏答案（39 題的文氏圖中間只畫「?」）。重點卡「科目單字」圖裡，social studies 兩行字和下面的「社會」靠得很近，但沒有重疊，所以沒改。

## 修改清單
沒有修改。沒有找到明確的錯，所以 `data/g5-english.js` 沒有改動。

## 請老師確認
1. **第 20 題、重點卡〈Phonics：o_e / oa / ow〉的 row**：row 當「一排」或「划船」時念 /roʊ/，符合長母音 o；當「吵架」時念 /raʊ/（Wiktionary：https://en.wiktionary.org/wiki/row ）。第 20 題的其他選項 top、sun、map 都明確不是長母音 o，所以答案仍然唯一。課本也用 row 當 ow 的例字，因此沒有改。如果擔心學生混淆，可以把 row 換成 slow 或 low。
2. **重點卡〈Chinese New Year〉「橘」和「吉」音近**：國語念 jú 和 jí，只是音近，不是同音。這是常見的吉祥說法，重點卡寫的是「音近」，不算錯，提出來請老師留意。
3. **重點卡〈閱讀測驗〉的文氏圖**：兩邊只寫 Monday、Friday，沒說明是哪一天做什麼。內容沒有錯，但如果要讓學生看得更清楚，可以改成「art on Monday」這類寫法。
