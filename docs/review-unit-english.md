# 英語單元小考審題紀錄（data/units/g4-english.js、g6-english.js）

## 驗證方式
- 用 node 印題幹、短文、選項，不印 answer／explain／say；120 題全部自己作答、存檔後，才用程式和答案比對。
- 23 題附圖用 Chrome 轉成圖片看過（不是逐一讀座標）。
- 發音查 https://api.dictionaryapi.dev/ ，mouse、juice 查 https://en.wiktionary.org/ 。
- 拼字題的底線數、已給字母的位置都核對過。`node tools/check.js` 沒有錯誤；「相似」警告逐條看過。

## 比對結果：120／120 一致
| 單元 | 一致 | 單元 | 一致 |
|---|---|---|---|
| g4 u3 | 15／15 | g6 p5 | 10／10 |
| g4 u4 | 15／15 | g6 t2 | 15／15 |
| g4 r2 | 15／15 | g6 l3 | 15／15 |
| g6 p3 | 10／10 | g6 l4 | 15／15 |
| g6 p4 | 10／10 | | |

沒有答案錯、拼字錯、圖文不符。有 1 題有第二個說得通的答案（見必改）。

## 必改（1 題）
### g6 l4 第 7 題：兩個答案都說得通
- 目前：`Would you like ______ juice?`，選項 a／an／many／some，答案 some；詳解說 juice「不能用 a、an 或 many」。
- 理由：口語點飲料會說 Would you like a juice?（一杯果汁）。Wiktionary 把 juice 的「一份果汁飲料」列為可數：https://en.wiktionary.org/wiki/juice
- 改法：選項 A 的 `a` 改成 `two`；詳解最後改成「juice 這裡不加 s，不能用 two、an 或 many。」答案位置不變。

## 建議改
### g4 u3 第 15 題：按「聽句子」會念出答案
- 目前：`say: "Is this your eraser? Yes, it is."`，要填的正好是 it is。這題考回答句，不是拼字題。
- 改法：`say: "Is this your eraser?"`。
- 另外：第一份第 10 題也考 Yes, it is（選擇題），考點相同、題型不同，可以保留。第一份第 32 題的 say 也有一樣的情形。

### g6 l3 第 1 題：答案被同一份第 12 題洩漏
- 目前：第 1 題判斷 `I need two sandwich.`；第 12 題題幹寫了 `Ben makes sandwiches.`、`four sandwiches`。
- 改法：第 1 題改成 `I need two tomato.`，詳解改成「tomato 的複數加 es：two tomatoes。」同一份沒有出現 tomatoes 這個字。

### 可改可不改
- **g4 u3 第 13、14 題，u4 第 13、14 題**：book、pencil、desk、chair 在同一份別題的題幹或選項已經拼出來。這些字本單元必考，換題也很難避開。
- **同樣四題**：第一份第 25、27、28、29 題考過同樣的字，提示不同。可接受。
- **g6 l3 第 7 題**：`We need five ______.`（peaches）和第二份第 1 題 `We need five peaches for the party.` 幾乎同一句。可把 five 改成 six，詳解一起改；考的字還是一樣。

## 各項檢查
| 項目 | 結果 |
|---|---|
| 發音 | 畫線題答案都唯一。many 是 /ˈmɛni/，butterfly 是 /aɪ/，soup 是 /u/，都正確 |
| dog（r2 第 8 題） | 美式有 /dɔɡ/、/dɑɡ/ 兩種，但都不是 nose 的 /oʊ/；詳解只說「不是長母音」，不用換字 |
| 聽題目 | 除了 u3 第 15 題，沒有不該念出的答案；拼字題念整個字是網站原本的設計 |
| 填充寫法 | 沒有漏收合理寫法；重組題沒有其他合理排列 |
| 後面單元的內容 | 句型、發音規則都沒有超前；食物單字見下方 |
| 重複 | 沒有和兩份模擬卷整題重複 |
| topic | 都合適。a／an 的題目放「some / any」，和重點卡、模擬卷的分法相同 |

## 請老師對照課本
- **g6 t2**：peach、onion、carrot、rice、meat、market 是不是 Topic 2 就教過？如果 peach、onion 在 Lesson 3、rice 在 Lesson 4 才教，只勾 Topic 2 的小朋友會考到還沒教的單字（第 4、5、14 題）。
- **g6 l3、l4**：食物單字和 How many … do you need?、I would like … 是否和課本一致。Super Fun 7 的範圍表可信度只有【中】。
- **g6 p3–p5**：butterfly、soy、noise、joy、soup 是否為課本例字。

## 沒能查證
- 沒有課本，上面的單字表無法核對。
- 沒有實際聽瀏覽器念出來的聲音，只看了 say 和念題的程式。
- boy、my 在查到的字典資料只有非美式或弱讀音標，依一般美式發音 /bɔɪ/、/maɪ/ 判斷。
