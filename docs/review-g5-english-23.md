# 審題紀錄：data/sets/g5-english-2.js、data/sets/g5-english-3.js（五年級英語 第二、三份）

範圍：康軒 Wonder World 5 Unit 3、Unit 4、Review 2，加上 Chinese New Year 單字。依 `docs/G5_REVIEW_BRIEF.md` 審。

## 審題方式
- 用 node 載入 `art/en-art.js` 和資料檔，逐題自己作答（兩份各 39 題），作答完才和 answer／explain 比對。
- 圖：第二份 5 張（課表兩張、2027 年 1 月月曆、家事表、過年六格圖），第三份 5 張（行事曆、美勞用品、Jack 課表、2026 年 12 月月曆、文氏圖）。CSS 變數換成 `app.css` 的淺色值，用 qlmanage 轉 PNG 逐張看過。字都沒有重疊、壓線或出界，圖和題目一致，也沒有洩漏答案。家事表改過以後重新轉圖看過。
- 月曆用 node 驗算：2027-01-14 是星期四（1 月 10 日是星期日）。2026-12-01 是星期二，3 日是星期四，12 日是星期六，21 日是星期一，25 日是星期五，31 日是星期四。兩張月曆的欄位都正確。
- 拼字題：每題都有 `say`，念的是要拼的字或含這個字的句子，拼法正確。另外用程式檢查拼字題「前面」的題目（題目、選項、bank、blanks、圖上的字）有沒有出現要拼的字。
- 和第一份、第四份、第五份、單元小考比對：`node tools/check.js` 的相似警告逐條看過，也列出各卷拼字題的單字一起比對。
- `node tools/check.js` 兩個檔都沒有錯誤。

## 自己作答與 answer 比對
**兩份共 78 題，答案全部一致。** 答案和詳解都沒有錯，正解都唯一。主要的問題在拼字題：前面的題目會讓學生直接抄到答案。
- 拼讀例字的發音依字典音標確認：soap、nose、slow、goat、boat、snow、road、coat、hope 念 /oʊ/；top、hop 念短母音。juice、true、rule、blue、fruit、glue、clue、June、flute 念 /uː/；cute、cube 念 /juː/；bus、sun、nut、cup 念 /ʌ/。都符合題目的規則。查證：coat https://en.wiktionary.org/wiki/coat （/koʊt/）、clue https://en.wiktionary.org/wiki/clue （/kluː/）、cube https://en.wiktionary.org/wiki/cube （/kjuːb/）、flute https://en.wiktionary.org/wiki/flute （/fluːt/）。Cambridge 字典擋自動讀取，沒有查到。
- 英文文法、拼字逐句看過，沒有錯誤。

## 修改清單
### 拼字題答案被前面的題目洩漏（重出拼字題，或改前面的題目）
**第二份**
| 題 | 問題 | 怎麼改 |
|---|---|---|
| 24 Tuesday | 第 6–9 題的選項都有 Tuesday，第 8 題還寫著「Tuesday 星期二」 | 改拼 Saturday（「Friday 的後一天：Sa _ _ _ _ _ _」）。第 1–23 題已經沒有 Saturday |
| 25 Monday | 第 2、7、8、9、13 題都有 Monday | 改拼 Sunday（Is it Saturday today? No, it isn't. It's S _ _ _ _ _.） |
| 8 | 選項有 Sunday、Saturday，會洩漏第 24、25 題 | 選項 C、D 改成「Monday 星期三、Wednesday 星期一」「Friday 星期一、Monday 星期五」，正解仍是 (A) |
| 10 | 對話是 Is it Sunday today?，會洩漏第 25 題 | 對話改成 Is it Friday today? / No, it isn't. It's Thursday.；選項改成今天是星期五／四／三、明天是星期四，正解仍是 (B) |
| 13 | 選項有 Saturday、Sunday | 家事表裡 Dad 打掃的日子從星期六改成星期五；選項改成 Dad, on Friday.（正解，仍是 C）和 Dad, on Thursday. |
| 26 Chinese、27 math | 第 11 題的選項有 Chinese、math，第 12 題有 Is Chinese her…，第 18 題有 You like math… | 第 11 題選項改成 music／art／science／PE；第 12 題 (D) 改成 Is art her favorite subject?；第 18 題丁改成 You like social studies. Your favorite subject is social studies.（仍然是用對了）。拼字題不動 |
| 28 favorite | 第 12、16、18 題都有 favorite，沒辦法避開 | 改拼 living（Mom cleans the l _ v _ n g room on Monday.），topic 改成 on + 星期與家事，和家事表「星期一 Mom 客廳」一致 |
| 29 lion | 第 17 題寫著 The lion dance is fun. | 第 17 題第一格改成 Listen! The firecrackers are loud.，答案改成丁（鞭炮），乙（舞獅）變成用不到 |

**第三份**
| 題 | 問題 | 怎麼改 |
|---|---|---|
| 24 today | 第 1、8、9 題都有 today | 改拼 bedroom（I clean my b _ d r _ _ m on Sunday.），topic 改成 on + 星期與家事 |
| 25 Wednesday | 第 16 題的 bank 有 Wednesday | 第 16 題的 bank 拿掉 Wednesday，剩 6 天，答案代號改成丁、己、乙、戊（日期對應的星期不變） |
| 26 music、27 science | music 出現在第 2、9、10、17 題，science 出現在第 9、10、11 題；而且這兩個字和第一份拼的字重複 | 改拼 English（We sing ABC songs in E _ g l _ s h class.）和 social（We learn about Taiwan in s _ c _ _ l studies class.） |
| 1 | 題目有 English，會洩漏第 26 題 | 改成「Mia drinks bubble tea today.」，答案改成 ✕（喝珍珠奶茶在星期五）。是非答案變成 ✕✕○○✕ |
| 12 | 題目有 social studies | 改成 …favorite subject is art.，正解仍是 His |
| 14 | 選項 (D) 是 She has English class. | 改成 She has music class.（星期四），正解仍是 (C) |
| 28 Their | 第 13 題的正解就是 Their | 改拼 Our（Ben and I are in the same class. O _ _ teacher is Mr. Ho.）；第 13 題的選項 Our 改成 Her，詳解跟著改 |
| 29 spring | 第 18 題的 bank 有 spring couplet | 第 18 題的 bank 拿掉 spring couplet，第一格改成「很多人圍著看，獅子跟著鑼鼓跳來跳去」（lion dance）；用不到的選項從兩個變成一個；答案改成丙、戊、乙、甲 |
| 31 true | 第 22 題的 bank 有「tr＿（真的）」，第 23 題的選項有 glue – true | 第 22 題的 bank 拿掉 tr＿，答案改成 ue：乙丙戊、ui：甲丁；第 23 題 (D) 改成 glue – blue，正解仍是 (C) |

### 和其他卷重複
- 第二份第 30 題「馬路：r _ _ d」和單元小考 u3 第 14 題「路：r _ _ d」的字和題型都一樣（相似度 87%），改拼 coat（外套：c _ _ t，oa 念長母音 o）。

改完以後重新檢查：兩份的拼字答案都不再出現在前面的題目裡。check.js 沒有錯誤，正解位置的規律也合格。

## 請老師確認
1. **同一個單字在不同卷都考拼字**：星期只有七個字，各卷一定會重複。第二份新拼的 Saturday 第一份也拼過，Sunday 第四份也拼過，Chinese 單元小考 u4 也拼過。題目的寫法都不一樣，所以沒有改。
2. **拼字題後面的題目和閱讀短文仍然會出現要拼的字**：例如第二份閱讀短文有 Chinese、math，第三份第 38 題有 Wednesday、true。這次依指示只處理拼字題「前面」的題目。如果要整份卷都看不到要拼的字，閱讀短文要大改。
3. **第二份第 16 題**：「Oh, look! That's your sister, Amy.」的逗號，可能被讀成在叫 Amy。從上下文看得出 Amy 是 Ken 的妹妹，答案不受影響，所以沒有改。
4. **第三份第 16 題**：bank 少了 Wednesday（只列 6 天），學生可能覺得奇怪。這樣改是為了不洩漏第 25 題。也可以改成保留 7 天，改拼其他字。
