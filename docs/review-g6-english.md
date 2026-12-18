# 審題紀錄：g6-english（六上英語，何嘉仁 Super Fun 7）

## 審題方式
用 node 印出題目（不印 answer／explain），先自己作答 45 題，再印出答案逐題比對；看菜單算錢與閱讀測驗的金額用 node 驗算（45×2＋25＝115；200－(60＋15×3)＝95；80＋45＝125）。對照 `docs/textbook-toc.md` 第 10 節檢查範圍，讀 `app.js` 的 `norm()` 確認填充比對規則（去全部空白、轉小寫、全形標點轉半形、去掉句尾的 `。.?!`）。重點卡 9 張逐張看內容與 SVG 座標，用字型量測文字寬度檢查有沒有超出圖框。最後跑 `node tools/check.js`，沒有錯誤。

## 自己作答與 answer 比對
45 題全部一致。

- 是非 1–5：○✕✕○○
- 拼讀 6–10：C A D A B（考的是 -y 兩種發音、oi/oy、ou/ow，與 toc 的 Phonics Fun 3–5 相符，沒有出現 ar/or、ir/ur 等期中範圍）
- 選擇 11–22：B D D C B A D B B C A D（第 11 題圖上 4 顆蘋果，與選項一致）
- 拼字 23–30：boy、coin、cloud、milk、eggs、juice、vegetables、tomatoes（底線格數都和單字長度一致）
- 對話 31–35：B A C B A
- 重組 36–38：How much is the cake? ／ How many eggs do you need? ／ I would like a bowl of soup.（給的字詞只能排出這一種句子；answer 有含句尾標點與不含兩種，加上網站本來就會去掉句尾 ?／.，大小寫與空白也不影響）
- 菜單 39–40：115、95（程式驗算正確，answer 也接受英文數字寫法）
- 閱讀 41–45：B D A C B

文法逐題檢查：可數／不可數（milk、juice、rice、bread、soup 不可數；egg、apple、tomato、sandwich 可數）、複數拼法（tomatoes、sandwiches、peaches、boxes）、a／an／some／any（第 22 題 an apple＋some bread；第 15、33 題否定句用 any；第 4 題一般問句用 any），每題都只有一個選項說得通，干擾選項都明確錯誤。

## 修改清單
| 題號 | 問題 | 怎麼修 |
|---|---|---|
| 27 | 題目整句是 I need three e _ _ _，學生可能連 three 一起打進答案框 | answer 加上 `three eggs`（`eggs|three eggs`） |
| 30 | 題目是 two t _ m _ t _ _ _，學生可能連 two 一起打 | answer 加上 `two tomatoes`（`tomatoes|two tomatoes`） |
| 重點卡「可數食物與複數」圖 | 右欄例字從 x=150、字級 15 開始，「peach → peaches, box → boxes」量測約到 x=364，超出 340 寬的畫面而被切掉（apple 那行也貼到邊） | 右欄 4 行改成 x=135、font-size=13，最長一行約到 x=325，在框內 |

修改後跑 `node tools/check.js data/g6-english.js`，沒有錯誤（選擇正解 A7／B9／C5／D6，是非 ○3✕2）。

## 請老師確認
| 題號 | 疑點 | 建議 |
|---|---|---|
| 4、15、22、33；重點卡「some / any」 | toc 第 10 節列的 Lesson 3、4 句型只有 How many … do you need?、I would like …、How much is it? 和量詞，沒有寫到 some／any 的比較。這 4 題文法都對，但不確定課本有沒有教 any 用在問句、否定句 | 請對照課本 Lesson 3、4 的句型頁；沒教的話，可以把這幾題換成量詞或 How many／How much 題 |
| 全卷單字 | toc 這一冊的可信度是【中】，Lesson 3、4 的單字只來自範本式課程計畫。卷中用到的 pizza、hot dog、sandwich、hamburger、noodles、soup、tea、onion、thirsty、healthy，以及 Can I help you?、Would you like …?、Here's your … 等說法，都是常見的國小單字，但沒有對照到課本單字表 | 請看課本單字表；超出的字可以換掉，或保留當閱讀情境字 |
| 6、7、23–25；拼讀重點卡 | 題目內容（-y、oi/oy、ou/ow）和 toc 的 Phonics Fun 3–5 對得上，但 toc 只列了 cry、jelly、coin、boy、cloud、mouse、cow 幾個例字。題目另外用了 fly、sky、why、candy、puppy、happy、sunny、toy、noise、brown、mouth、how | 這些都是規則字，發音判斷沒問題；只請確認課本的例字是否大致相同 |
| 29；重點卡「Topic 2 健康飲食」trap | 詳解和重點卡寫「vegetables 分成 ve-ge-ta-bles 四段來記」。用來記拼字沒問題，但實際唸法一般是三個音節（veg-ta-bles），孩子可能誤以為要唸成四個音節 | 可改成「拼字時分成 ve-ge-ta-bles 四段記」，或加註「唸的時候中間的 e 幾乎不發音」 |

## 主持人補充（審題後）
- 第 29 題詳解與重點卡的 vegetables：已改成「唸起來三拍，拼字時拆成四塊記」，此項不必再請老師確認。

## 第三位專家仲裁
仲裁日期：2026-12-18。逐項重新打開 data 檔查看；另外把 9 張重點卡的發音／拼字規則逐條檢查，凡是寫成絕對的都改成「通常／常」並舉例外。改完跑 `node tools/check.js data/g6-english.js` 沒有錯誤（選擇 A7/B9/C5/D6，是非 ○3✕2），也用 app.js 的 `norm()`／`blankRes()` 確認每題 answer 的每一種寫法都判為正確。

| 項目 | 第一輪 | 第二輪 | 裁決 | 怎麼改（或不改的理由） | 來源 |
|---|---|---|---|---|---|
| 第 21 題詳解「字尾是 x、ch、o 的字，複數要加 es」 | 沒提 | o 不一定加 es | **成立** | 改成「x、ch 加 es；tomato 也要加 es（但不是每個 o 結尾的字都加 es，像 piano → pianos）」。答案 boxes 不變 | [Cambridge Grammar：nouns singular and plural](https://dictionary.cambridge.org/grammar/british-grammar/nouns-singular-and-plural) |
| 第 30 題詳解「字尾是 o，複數要加 es」 | 沒提 | 同上 | **成立** | 改成「tomato 的複數要加 es（potato 也一樣）；不是每個 o 結尾的字都加 es，像 piano → pianos」 | 同上 |
| 重點卡 4 圖「o 結尾加 es」 | 只調過字級位置 | 寫成通則 | **成立** | 圖中列名改成「有些 o 加 es」（字數比原本少，不會超框）；trap 補「piano → pianos、photo → photos」 | 同上 |
| 第 29 題詳解、重點卡 9「唸起來（只有）三拍」 | 主持人改成三拍 | 四音節唸法字典也收 | **成立** | 改成「常唸成三拍」 | [Merriam-Webster vegetable](https://www.merriam-webster.com/dictionary/vegetable)、[Cambridge vegetable](https://dictionary.cambridge.org/dictionary/english/vegetable) |
| 重點卡 2「oi 多半在字的中間」舉 oil | 沒提 | oil 的 oi 在字首 | **成立** | 文字改成「oi 多半在字首或字中（不在字尾）」；圖中「通常在字中間」改成「不在字尾」 | 拼字規則本意是 oi 不出現在字尾 |
| 重點卡 1 字尾 y 規則寫成絕對 | 沒提 | 沒提 | **成立（仲裁時發現）** | figcap 和兩條 points 加「通常」，再加一條「也有例外：July、butterfly 不只一個音節，字尾 y 卻唸 /aɪ/」 | Cambridge Dictionary：July /dʒʊˈlaɪ/、butterfly /ˈbʌt.ə.flaɪ/ |
| 重點卡 3「ou 唸 /aʊ/」寫成絕對 | 沒提 | 沒提 | **成立（仲裁時發現）** | figcap 改「ou、ow 常唸 /aʊ/」，points 改「ou 常唸」「ow 也常唸」（ow 唸 /o/ 的例外原本 trap 已寫） | soup、you 的 ou 不唸 /aʊ/ |
| 重點卡 7「母音開頭用 an」 | 沒提 | 沒提 | **小修（仲裁時發現）** | 改成「開頭是母音的『音』用 an」，避免和 hour、uniform 這類字衝突 | a/an 依發音決定 |
| 第 45 題詳解漏了雞蛋 | 沒提 | 可不改 | **成立** | 改成「市集賣新鮮蔬果和雞蛋，不是只賣肉」 | 文章 Ten eggs are 80 dollars |
| 第 39 題「How much is it?」 | 沒提 | 口語可接受，可不改 | **不成立** | 不改：購物情境用 How much is it? 問總價是常見且正確的說法，也和課本句型一致 | — |
| 其他題目答案 | 全對 | 全對 | 兩輪一致，維持 | 不改 | 見前兩輪紀錄 |

### 仍請老師確認
- 第 4、15、22、33 題與重點卡 7（some／any）、第 3、11、18 題（There is／There are）：Super Fun 7 Lesson 3–4 有沒有教。
- 全卷單字與量詞（a piece of bread、a cup of tea、bread 不可數）：對照課本單字表。
- 發音符號 /aɪ/ /i/ /ɔɪ/ /aʊ/ /o/ 是否和課本 Phonics 頁的寫法一致。
