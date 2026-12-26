# 審題紀錄：五年級英語單元小考 data/units/g5-english.js（u3、u4、r2）

範圍：康軒 Wonder World 5，Unit 3 A Fun Day、Unit 4 My Favorite Subject、Review 2。

## 審題方式
- 用 node 印出 45 題，不印 answer、explain，先自己作答，做完才對答案。
- 用 node 執行資料檔取得 6 張圖（TEAR、CHORES、TWO、TABLE、VENN、LION），把 CSS 變數換成 app.css 的顏色，再用 qlmanage 轉成 PNG 親眼看：數據和題目一致，字沒有重疊或超出邊界，也沒有洩漏答案。日曆改成 12/31 星期四以後重新看過（`cal 12 2026` 確認 12/31 是星期四）。
- 重複比對：第一份 data/g5-english.js（39 題）和 data/sets/g5-english-2…5.js（各 39 題，code 題的 bank 也看了）逐題比對意思，再逐條看 check.js 的相似警告。
- 確認 u3 沒用到 Unit 4 的科目單字、his/her/所有格句型。
- 檢查同一份裡會不會洩漏答案：拼字題的答案字不能出現在同一份其他題的題幹或選項裡（用程式掃過）。拼字題都有 `say`。
- 拼讀例字查 Wiktionary 音標：rule /ruːl/ https://en.wiktionary.org/wiki/rule ；June 美式 /dʒun/（英式另有少見的 /dʒjuːn/）https://en.wiktionary.org/wiki/June ；cube /kjuːb/ https://en.wiktionary.org/wiki/cube ；cute /kjuːt/ https://en.wiktionary.org/wiki/cute ；mule /mjuːl/ https://en.wiktionary.org/wiki/mule ；juice /dʒuːs/ https://en.wiktionary.org/wiki/juice ；fruit /fruːt/ https://en.wiktionary.org/wiki/fruit ；true /truː/ https://en.wiktionary.org/wiki/true ；snow /snoʊ/ https://en.wiktionary.org/wiki/snow ；cow /kaʊ/ https://en.wiktionary.org/wiki/cow ；soap /soʊp/ https://en.wiktionary.org/wiki/soap 。o_e、oa 這些長母音 o 的字（hole、mole、rope、goat、coat、boat、slow、grow、nose）都是常見字，念 /oʊ/；hot、rock、box、top、sock、dog 是短母音。題目的發音判斷都和字典一致。

## 自己作答和答案的比對
45 題我自己的答案全部和標準答案一致，沒有答案錯或多解的題目。

## 修改清單（都是和其他卷重複、同一份裡洩漏答案或是非題有疑義；沒有答案錯）
| 單元／題 | 問題 | 怎麼改 |
|---|---|---|
| u3 第 15 題 | 看日曆拼 Tuesday，和第 4 份第 24 題（星期二 T______）一模一樣，第 2 份第 24 題也拼 Tuesday；而且第 7 題題幹就印著 Tuesday，等於洩漏拼法 | 日曆改成 2026/12/31 星期四，改拼 Thursday（T _ _ _ _ _ _ _，8 個字母） |
| u3 第 1 題 | 配合日曆修改；原本的題型（看日曆說 Wednesday，判斷錯）和第一份第 2 題很像 | B 改說 It's Tuesday.，改考 Tuesday／Thursday 的混淆（答案仍是 ✕） |
| u3 第 5、6、7 題 | 題目或選項有 Thursday，會洩漏第 15 題的拼法 | 第 5、7 題選項的 Thursday 換成 Sunday；第 6 題改問「Wednesday 是星期幾？」（正解位置不變） |
| u3 第 12 題 | 句子 We clean the bedroom on Sunday. 和第 2 份第 34 題重組句 We clean our bedroom on Sunday. 幾乎一樣；第 8 題又寫出了「星期日」，等於提示 | 改成 We clean the bathroom on Saturday.，選項跟著改（正解仍是 D） |
| u3 第 14 題 | 「路：r _ _ d（共 4 個字母，母音念長母音 o）」和第 2 份第 30 題一字不差 | 改成「肥皂：s _ _ p」（soap，oa） |
| u4 第 1 題 | 看圖：女生最喜歡自然，問 What's her favorite subject?，和第一份第 13 題（Lily 最喜歡 science，問 her）幾乎同一題 | 改成老師指著 Ken 問 his，Mia 回答 Her favorite subject is music.，考 his／her 用錯（答案仍是 ✕） |
| u4 第 4 題 | 例句附了中文「你最喜歡的科目是美勞」，洩漏第 10 題；另外 you→your 會洩漏改過的第 9 題 | 改成「they 的所有格是 their，例如：Their favorite subject is art.」（○） |
| u4 第 9 題 | 「Mia and I like PE. ___ favorite subject is PE.」→ Our，和第 5 份第 17 題④（My sister and I love music. ④ favorite subject…）同一句型，第 5 份第 12 題、第 2 份第 18 題也考 X and I → our | 改成林老師對小安說「You and Tom like PE. ___ favorite subject is PE.」→ Your（正解仍是 D） |
| u4 第 10 題 | 「What's your favorite subject? 是什麼意思」和第 5 份第 11 題（中文翻英文）是同一句反過來考 | 改成「My favorite subject is math. 是什麼意思？」（正解仍是 B） |
| u4 第 15 題 | 拼 Chinese，第 2 份第 26 題已經拼過 | 改拼 English（Eng _ _ _ _）；第 8 題 B 原本說 His favorite subject is English.，會洩漏拼法，改成 art |
| r2 第 4 題 | 「snow 最後面的 w 要發音」有疑義：ow 是一組字母一起發音，w 其實帶出 [ʊ] 的滑音，說它「不發音」有爭議 | 改成「boat 的 oa 和 snow 的 ow，發音不一樣。」（✕，兩個都是長母音 o） |
| r2 第 5 題 | 看舞獅圖選 lion dance，和第一份第 15 題（廟口舞獅）幾乎同一題，舞獅在其他卷已經考了 6 次 | 整題重出：My mom ___ the living room on Sunday.（cleans，主詞是第三人稱單數要加 s，第 1、2 單元教過 he／she likes、needs）；拿掉舞獅圖和用不到的 LION、NEWYEAR 程式 |

改完以後 `node tools/check.js data/units/g5-english.js` 沒有錯誤；三個單元各 15 題、100 分，選擇題正解分布 u3、u4 是 A2B2C2D2，r2 是 A2B2C3D1（沒改），是非題各 ○2✕2。剩下的相似警告都看過了，是同一個單元句型自然會重複的用詞，不是同一題：例如 u3 第 8 題和第 5 份第 1 題都有 Yes, it is，但一題是選擇四組對話、一題是是非題。

## 請老師確認
1. u4 第 9 題（改過）：You and Tom → Your（你們的）。英文文法正確，但課本的所有格表可能只教 your＝「你的」，複數的用法對五年級來說比較難（已經標「難」）。如果課本沒有提到，請改回簡單的題目。
2. r2 第 14 題「六月：J _ n _」：月份不是 Wonder World 5 的單字，這題是當作 u_e 念 [u] 的拼讀例字來考，題目已經附中文。如果課本的例字沒有 June，請換成課本的例字。
3. r2 的範圍：目錄寫 Culture & Festivals（Chinese New Year）是第 20–21 週，和 Review 2（第 19 週）是分開的；r2 把過年單字併進來，標題也有寫出來，各校可能不一樣。
4. 拼讀例字 soap（肥皂，u3 第 14 題改過）、mole、mule 不一定是課本的例字（課本列 hole、mole、boat、goat、row、snow），但都符合 oa、o_e、u_e 的規則，題目也附了中文。
