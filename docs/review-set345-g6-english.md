# 獨立審題：六年級英語第三、四、五份（2026-12-20）

做法：遮住答案作答 126 題 → 看完全部圖（含選項小圖）→ 再比對答案與詳解。計算題逐題驗算。

**結果：第三份 42／42、第四份 42／42、第五份 42／42，126 題答案全部一致，詳解也和答案一致。** 沒有答案錯誤。`tools/check.js` 三份都沒有錯誤，只有相似度警告，已逐條看過。

## 要改的題

### 第四份第 7 題／重複
和第一份第 7 題（cry、puppy、happy、sunny，選不同的）是同一題：四個字有兩個相同（puppy、happy），答案都是「唯一的單音節字」。
**改成**（答案仍是 A）：
- stem：`唸唸看：Wh<u>y</u> is the lad<u>y</u> so bus<u>y</u> and hungr<u>y</u>?<br>哪一個畫線部分的發音和其他三個<b>不同</b>？`
- say：`Why is the lady so busy and hungry?`
- options：`Wh<u>y</u>`、`lad<u>y</u>`、`bus<u>y</u>`、`hungr<u>y</u>`
- explain：`Why 只有一個音節，y 唸 /aɪ/；lady、busy、hungry 都有兩個音節，y 唸 /i/。`

### 第四份第 28 題／重複
和第一份第 33 題（Do you have any oranges? Sorry, we don't have any.）情境與正解句幾乎一樣，都是客人要買水果蔬菜、店員說沒有了；單元 l4 第 8 題也考同一句。
**改成**（答案仍是 C）：
- stem：`（番茄都賣完了，店裡只剩紅蘿蔔。）<br>Nina: I'd like some tomatoes, please.<br>Clerk: I'm sorry. ______`
- options：`We have some tomatoes.`、`I don't like tomatoes.`、`We only have some carrots today.`、`They're on the table.`
- explain：`番茄賣完了，只剩紅蘿蔔，所以店員說 We only have some carrots today.（今天只有一些紅蘿蔔）。肯定句用 some。`

### 第四份第 35 題／漏收寫法
已收 `In the bottle there is some milk.`，但加逗號的寫法會被判錯（比對時不會去掉逗號；第五份第 35 題兩種都有收）。
**answer 改成**：`["There is some milk in the bottle.|In the bottle there is some milk.|In the bottle, there is some milk."]`

### 第五份第 6、10 題／「聽題目」念錯
題目裡的 /aɪ/、/aʊ/ 會被抓出一個「a」，按「聽題目」時先念出多餘的 a。第三份第 7 題有寫 say，不受影響。單元小考 p3 第 3、7 題和 p5 第 5 題的題目也有音標，問題相同。
**建議改 `app.js` 的 `enRuns` 一處，全部一起解決**：把
`lone && /^(a|I)$/.test(t)` 改成 `lone && /^(a|I)$/.test(t) && !/[ɪʊ]/.test(s[en] || '')`
若不改程式，就在題目加 say：第 6 題 `say: "dry, my, story, fly"`；第 10 題 `say: "mouse, slow, out. house, down, loud. cow, soup, now. yellow, round, how."`

### 第五份第 19 題／多解
Ben 付 100 找 20，花了 80 元：可以是披薩（丙），也可以是熱狗＋三明治（35＋45＝80）。題目沒說他只買一樣。
**Ben 那一句改成**：`Ben: I buy one thing. I pay（付） 100 dollars and get 20 dollars back.`

### 第五份第 31 題／重複
和第三份第 32 題同一種考法：前面缺一句、後面回答 Yes, please.，答案都是 Would you like some ＋飲料？第四份第 30 題也是從回答倒推 Would you like …?。三份各留一題太像，建議改這一題。
**改成**（答案仍是 C）：
- stem：`A: I'm going to the store. Do we need anything?（我們需要買什麼嗎？）<br>B: Yes. ______ Please buy two bottles.`
- options：`We have a lot of milk.`、`There aren't any eggs.`、`We don't have any milk.`、`I don't like milk.`
- explain：`B 請 A 買兩瓶，表示家裡沒有了，而且是用瓶子裝的東西，所以是 We don't have any milk. 蛋不用瓶子裝。否定句用 any。`

### 第五份第 36 題／重複
和第三份第 37 題同一種算法：看「一組幾個多少錢」的海報，其中一種買兩組，再加另一種（10 根香蕉＋2 顆蘋果／10 顆蛋＋6 顆桃子）。
**改成**（圖不變）：
- stem：`看下圖的超市傳單。Grandma has 200 dollars. She wants to buy two boxes of cookies and a bottle of milk. How much more money does she need?（還差多少錢？）`
- answer：`["25|twenty-five|twenty five"]`（90 × 2 ＋ 45 ＝ 225；225 － 200 ＝ 25）
- explain：`餅乾一盒 90 元，兩盒是 90 × 2 = 180 元；180 + 45 = 225 元；225 − 200 = 25，還差 25（dollars）。`

### 第五份閱讀短文／用字（小問題）
第三段 `save` 沒有加中文，第四份第 37 題的 save 卻有加。
**改成**：`so we can save（省下） some money`

## 相近但可以保留（給出題老師參考）

| 題 | 相近的題 | 保留理由 |
|---|---|---|
| 第五份第 13 題 | 第一份第 33 題、單元 l4 第 8 題 | 同樣是「沒有」用 any，但要先讀冰箱裡有什麼才能作答 |
| 第三份第 19 題 | 單元 l4 第 9 題 | 都是點餐對話順序，這題改成選句填空，還要算找錢 |
| 第三份第 12 題、第五份第 32 題 | 彼此 | 都是 How much 問句選數量回答，第五份多考容器（bowl／bottle） |
| 第三份第 14 題 | 第二份第 5 題、單元 l3 第 9 題 | 都考 a／an，這題是找錯 |
| 第五份第 15 題 | 第二份第 2 題、單元 l4 第 5 題 | 都考 two bowls of soup，這題要看圖對整份餐點 |
| 第三份第 34 題 | 第二份第 37 題 | 都是 How much ＋飲料＋do 的重組，主詞和動詞不同 |
| 第四份第 31 題、第五份第 30 題 | 彼此 | 都是錢不夠，一題問客人、一題問店員 |
| 第五份閱讀 | 第一份閱讀、單元 t2 | 都談母雞的生活環境，這是本冊主題；故事和問法不同 |

## 加審項目
1. **發音**：所有例字查過 [Free Dictionary API](https://dictionaryapi.dev/)；那裡缺資料或只列方言音的 mouse、my、boy、low、crown 再查 [Wiktionary](https://en.wiktionary.org/)（例 https://en.wiktionary.org/wiki/crown ）。分組全部正確：字尾 y 的 /aɪ/ 與 /i/、oi/oy 的 /ɔɪ/、ou/ow 的 /aʊ/；例外字 slow、window、snow、low、yellow 是 /oʊ/，soup 是 /u/，bowl 是 /oʊ/。
2. **聽題目**：用 `app.js` 的 `enRuns` 列出每一題沒寫 say 時會念的文字（以程式模擬，沒有實際開瀏覽器聽）。除第五份第 6、10 題多念一個 a，其他正常，沒有直接念出答案的題；重組題只照題目打散的順序念單字。發音選擇題念選項就能聽出差別，和前兩份的做法相同，不算問題。三份的 24 題拼字題 say 都是正確的完整單字或句子，同一份卷的其他題也沒有出現要拼的字。
3. **重組題 9 題**：第四份第 35 題、第五份第 35 題各有第二種合理語序，答案都已收（只差上面說的逗號）。其他 7 題只有一種自然語序。
4. **單字難度**：沒有明顯超出。較難的字（hens、cages、fresh、pick、total 等）大多有中文提示，只建議補 save。`textbook-toc.md` 這一冊信心度是「中」，也沒有單字表，所以不能保證每個字都在課本裡。
5. **圖**：18 張題目圖、16 張選項小圖都看過。數量、價錢和題目一致，字沒有重疊、壓線或超出邊界，代號清楚，沒有洩漏答案。
