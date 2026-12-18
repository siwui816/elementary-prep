# 段考練習站（國小版）— 資料格式

每個年級每一科一個檔案：`data/g<年級>-<科目id>.js`，例如 `data/g4-math.js`。
科目 id：`chinese`（國語）、`math`、`science`（自然）、`social`、`english`。

```js
(window.BANK = window.BANK || {})["g4-math"] = {
  grade: 4, id: "math", name: "數學",
  book: "康軒版 第 7 冊（四上）",
  paperTitle: "期末考模擬卷",
  scope: "第 6–10 單元",                  // 一句話範圍（顯示在開考畫面、考試資訊）
  lessons: [ { no: "第 6 單元", title: "整數四則", note: "（選填）" } ],
  minutes: 40,
  tips: ["讀書小撇步，2–4 條"],
  notes: [ {                              // 重點卡 8–12 張，每張都要有 fig（SVG 圖解）
    topic: "單元名（要跟題目 topic 對得上）",
    hook: "好笑的開場白", fig: "<svg …>", figcap: "圖說",
    points: ["重點，可用 <b>粗體</b>"], mnemonic: "口訣（可省略）",
    trap: "小心陷阱", joke: "老師碎碎念"
  } ],
  passages: { p1: { title: "閱讀下面的文章，回答第 21–23 題", html: "<p>…</p>" } },
  questions: [ … ]                        // 順序就是題號；配分加總必須是 100
};
```

## 題目格式

共用欄位：`section`（大題標題，只寫在該大題第一題，如 `"一、是非題（每題 2 分，共 10 分）"`）、`type`、`points`、`stem`、`fig`（選填）、`passage`（選填）、`topic`、`level`（易／中／難）、`explain`（詳解）。

| type | 作答 | answer | 其他欄位 |
|---|---|---|---|
| `tf` 是非 | ○／✕ | `true`（○）或 `false`（✕） | |
| `single` 選擇（預設） | 固定 4 個選項 | 正解索引，0 = (A) | `options`；`wide: true` 選項一行一個 |
| `fill` 填充 | 文字框 | 字串陣列，一格一個；多種寫法用 `|` 分隔，如 `["3/4|0.75"]` | `blanks` 每格標籤；`unit` 單位；`mustHave`（造詞用）每格必含的字，例如 `["晴"]`：學生寫的詞不在答案裡、但含這個字，就請學生查字典後自評 |
| `calc` 計算 | 算式框（不計分）＋答案框 | 同 fill | `unit` |
| `open` 問答 | 大框，交卷後自評 | 不用 | `rubric` 評分標準陣列、`sample` 參考答案、`step` 自評間隔 |

有好幾格的填充、計算題：對幾格給幾格的分數。

比對答案時會先：去掉所有空白、全形數字轉半形、去掉千分位逗號、彎引號轉直引號、去掉結尾的 。.?!、英文轉小寫。所以 answer 不必列大小寫或句尾標點的變化，但縮寫（it's／it is）、國字與數字（8／八）、小數與分數等不同寫法要用 `|` 列出。

## 寫作規則
- 繁體中文、台灣用語、國小該年級用詞；句子短、字淺，符合 108 課綱與該版本該冊的範圍。
- **題目全部原創**：不可照抄課本、習作、出版社評量卷或坊間評量的原題（換情境、換數字、換句子自己寫）。
- 國字注音：注音用 `<span class='zy'>ㄉㄚˊ</span>` 標示；空格用 `<span class='blank'>　</span>`。
- 每題答案要自己再解一次；計算用程式驗算；**正解唯一**。
- 正解位置：選擇題不能連續 3 題同一個位置，也不能出現「每 4 題 ABCD 各一」的規律；是非題 ○✕ 不要規律交替。
- SVG 顏色只用 CSS 變數（`var(--ink) var(--mute) var(--red) var(--blue) var(--bluesoft) var(--green) var(--greensoft) var(--yellow) var(--yellowsoft) var(--bg) var(--paper) var(--line)`），屬性用單引號。
- 不放真人照片、不畫真人、不寫學生真名（人物用小安、小晴、阿哲這類虛構名字）。
- 不用 emoji。幽默但不嘲笑任何人。
- 檢查：`node tools/check.js data/g4-math.js`

- `say`（英語選填）：「聽單字／聽句子」要念的內容；拼字題一定要寫。沒寫就自動念題目和選項裡的英文與數字。
- 題目提到「畫線」時，字母要用 `<u>` 包起來；圖在題目下面，所以寫「下圖」。
