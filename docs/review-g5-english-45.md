# 審題紀錄：五年級英語 第四份、第五份模擬卷

檔案：`data/sets/g5-english-4.js`、`data/sets/g5-english-5.js`
範圍：康軒 Wonder World 5 的 Unit 3、Unit 4、Review 2，加上 Chinese New Year 單字。
規則：`docs/G5_REVIEW_BRIEF.md`、`docs/G5_BRIEF.md`、`docs/SETS345_BRIEF.md`。

## 審題方式
- 先用 node 印出題目，不印 answer／explain，兩份共 78 題全部自己作答。作答完才印出答案比對。
- 6 張圖（第四份的 Nora 卡片、文氏圖；第五份的科目調查圖、星期卡片）：用 node 執行資料檔（先載入 `art/en-art.js`）取得 SVG，CSS 變數換成 `app.css` 的淺色值，再用 `qlmanage` 轉成 PNG 逐張看過。暫存檔在 `/private/tmp/claude-501/s/875970650936/scratchpad/g5rev/english-45/png/`。
  - 字都沒有重疊、壓線或出界。圖和題目一致：PE 那一排 7 點最多，Kay 的卡片寫 Saturday（文章寫 Sunday）。圖也沒有洩漏答案。
- 寫程式檢查洩漏：每一題拼字題的答案字，有沒有出現在同一份卷其他題的題目、選項、代號選項、圖或短文裡。
- 和第一份、第二份、第三份、單元小考比對重複：`node tools/check.js` 的相似警告，第四份 35 條、第五份 30 條，逐條印出兩題對照。第三份每一題也都人工和這兩份對照過。
- 拼讀例字的發音用 Wiktionary 查了音標（Cambridge 擋自動讀取）。
- 修改後重跑 `node tools/check.js`：兩份都沒有錯誤。選擇題正解位置分布沒有變：第四份 A5／B5／C5／D4，第五份 A4／B5／C5／D5。

## 自己作答與 answer 比對
**78 題全部一致**，詳解都和答案相符。
- 填代號題（第四份 16–18、22；第五份 16–19）每一格都只有一個正確代號。用不到的選項都能明確排除，例如第四份 17 題 ① 不能填 Our，因為 Ivy 喜歡的是音樂。
- 句型重組題已經收了合理的另一種排法，例如：
  - 第四份 33 題：Ms. Chen is her English teacher.
  - 第四份 34 題：Is your favorite subject math?
  - 第五份 32 題：Today it's Wednesday.
  - 第五份 34 題：Math is not my favorite subject.
- 拼字題原本就都有 `say`，修改後的題目也都有。
- 推論題：第四份 37 題（明天打掃客廳＝星期六，所以今天是星期五）、第五份 38 題，都能在文章裡找到唯一依據。

## 拼讀例字的音標
資料來源都是 Wiktionary，網址為 https://en.wiktionary.org/wiki/ 加上單字。
- 念 [ju]：
  - mule /mjuːl/
  - cute /kjuːt/
  - huge /hjuːdʒ/（新出的題）
- 念 [u]：
  - rule /ruːl/
  - Luke /luːk/
  - suit：現代英、美音是 /suːt/、/sut/。/sjuːt/ 標為舊式英音（dated）。題目寫 suit 的 ui 念 [u]，正確。
- 長母音 o：
  - mole /moʊl/（是會挖洞的小型哺乳動物）
  - coat /koʊt/
- 分類結果：
  - 第四份 22、23 題，第五份 19、21、22、23 題的分類和說法都正確。
  - 第五份 19 題的 cow 念 /aʊ/，歸在「不是念長母音 o」，正確。

## 修改清單
| 題號 | 問題 | 怎麼改 |
|---|---|---|
| 第四份第 24 題 | 和其他卷重複：拼 Tuesday（T＋6 個空格）。第二份第 24 題、單元 u3 第 15 題都考 Tuesday，u3 的空格寫法完全一樣 | 改成 `A m _ l _ lives in a hole.`（鼴鼠，課本 o_e 例字），答案 mole，`say` 念整句 |
| 第四份第 27 題 | 可以照抄：第 1、10、12、34、38 題和短文都有 math。也和第二份第 27 題（m _ _ h）重複 | 改成 `Mr. Lee is our s _ _ _ _ l studies teacher.`，答案 social（也收 social studies）。單元 u4 考的是 studies，這題考 social，不重複 |
| 第四份第 28 題 | 和第三份第 28 題的句子幾乎一樣：第三份是「Tom and Sam are brothers. Their favorite subject is PE.」，這題是「Ben is my brother. His favorite subject is PE.」 | 改成 `That's my grandpa. H _ _ favorite day is Saturday.`，答案還是 His |
| 第五份第 29 題 | 可以照抄：第 17 題的代號選項有 Her，第 10、35 題的選項也有 her／Her | 改成拼字 `巨大的：h _ g _`（u_e 念 [ju]），答案 huge。同一份第 31 題 rule 的 u_e 念 [u]，兩題剛好對照 |
| 第五份第 30 題 | 和第三份第 20 題重複：第三份要選 g _ _ t 的 oa，這題拼 goat 的 oa，考的字和拼法都一樣 | 改成 `Uncle Joe has a big b _ _ t.`，答案 boat。boat 在別份只出現在第二份的數數題，沒有當拼字考過 |
| 第五份第 20 題 | 和第三份第 19 題重複：第三份是 hop 加 e 變 hope、o 的發音怎麼變，這題是 not 加 e 變 note，只換了字。選項也幾乎相同 | 改成「road 和 rose 的長母音 o，拼法和念法是怎樣？」，正解「拼法不同，念法一樣」，位置還是 (A)。和第 22 題的 Luke／mule（拼法一樣、念法不同）剛好對照 |
| 第五份第 7 題 | 情境和第三份第 7 題一樣，都是「星期二和星期四／星期一和星期三學鋼琴」 | 把「學鋼琴」改成「上游泳課」，題目和詳解一起改，答案不變 |

兩份都沒有答案錯、多解或事實錯。以上都是重複或可以照抄的問題。

## 請老師確認
1. **第四份第 29 題的春聯 spring c _ _ plet，和第三份第 29 題的 spr _ _ g couplet**：考同一個詞，挖的字不同。過年的六個詞在各卷都考過了，沒有別的字可以換，所以沒有改。如果老師認為算重複，可以換成其他單元的字。
2. **第五份第 28 題的舞獅 lion d _ _ c e，和第二份第 29 題的 l _ _ n dance**：情形和第 1 條相同，也沒有改。
3. **第四份第 6 題，和第三份第 6 題同一個觀念**：第四份是「星期一到五上學，哪一天不用上學」，第三份是「週末是哪兩天」。問法和選項不同，所以保留。
4. **第五份第 2 題，和第三份第 12 題同一個觀念**：第五份是 Ms. Lee… His class is fun. 判斷對錯，第三份是 Mr. Chen 選 His，都靠 Mr.／Ms. 判斷男女。題型不同、性別相反，所以保留。
5. **第四份第 16 題，年糕用 brown and sticky 描述**：第三份第 18 題（甜甜黏黏）和第五份第 5 題（Rice cake is sticky.）也考年糕黏黏的。三題都是「年糕＝黏」的知識，但題型不同。
6. **第四份 Nora 卡片的「弟弟 Leo 的最愛」**：卡片沒寫是最愛哪一種東西。圖示是球，第 2 題問的是科目，答案 ✕ 不受影響。如果要更清楚，可以改成「弟弟 Leo 最喜歡的科目」。
7. **第五份第 29 題 huge、第四份第 24 題 mole 不在課本單字表**：都照拼讀規則就能拼出來。mole 是課本 o_e 的例字（見 `docs/textbook-toc-g5.md`），huge 是常見的 u_e [ju] 字，題目都附了中文。
