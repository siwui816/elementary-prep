# 第二份模擬卷審題紀錄：社會（四、六年級）

審題日期：2026-12-19。檔案：`data/sets/g4-social-2.js`、`data/sets/g6-social-2.js`（未修改）。

## 驗證方式
用 node 印出不含答案、詳解、範例、評分標準的題目先作答，存檔後才印答案比對。SVG 轉成圖片用眼睛看過，月曆與發電量另外核算。法規以全國法規資料庫 2026-12-19 的頁面為準；其他事實查政府網站，查不到的在下面註明。`tools/check.js` 兩份都沒有錯誤。

## 比對結果
- 四年級：有標準答案的 44 題，44 題一致；第 45 題問答的評分標準（2＋3＋3＝8）與參考答案合理。
- 六年級：有標準答案的 44 題，44 題一致；第 45 題問答的評分標準（1＋2＋2＋1＋2＝8）與參考答案合理。
- 沒有答案錯、沒有選擇題多解、沒有超出範圍。

## 建議修改
### 六年級
| 題號 | 類型 | 發現 | 建議的最小修改 |
|---|---|---|---|
| 38 | 題意不清 | 題幹「審查政府怎麼花錢」容易和立法院審查預算混淆（憲法第 63 條：立法院議決預算案）；第一份第 21 題正好寫立法院「審查政府預算」。監察院的是審計權（審計法第 2 條：監督預算之執行、審核財務收支、審定決算）。靠「違法失職」仍可判斷是監察院，所以答案沒有錯 | 「審查政府怎麼花錢」改成「查核政府花掉的錢有沒有問題」 |
| 37 | 和第一份近似重複 | 第一份第 37 題是「依法律納稅、依法律服兵役，以及受＿教育」，這題是同一句話換一個空格，而且第一份題幹直接寫出本題答案「兵役」 | 題幹換成情境，例如「憲法規定人民有一項義務：符合條件的國民，要依照法律接受軍事訓練、保衛國家。這項義務是依法律服＿」，答案不變 |
| 39 | 漏收寫法（小） | 第 40 題收了重複後字的「個人資料」，第 39 題卻沒收同類寫法 | 第 1 格加 `水力發電`；第 2 格加 `太陽能|光能` |
| 40 | 漏收寫法（小） | 「淩」通「凌」，學生可能寫「霸淩」 | 第 2 格加 `霸淩|網路霸凌` |

### 四年級
| 題號 | 類型 | 發現 | 建議的最小修改 |
|---|---|---|---|
| 29 | 題幹洩漏答案（小） | 題幹已寫「祈求打獵平安、收穫多」，答案就是「狩獵」，不用懂祭典也能選。事實正確 | 刪去「祈求打獵平安、收穫多」，改成「年長的族人也會教男孩射箭」（文化部資料有這一項） |
| 33 | 收了不完整的寫法（小） | answer 收了「土地」，這不是神明的稱呼 | 刪去 `土地` |
| 38 | 漏收寫法（小） | 「上墳」「清明掃墓」也合理 | 加 `上墳|清明掃墓` |

## 指定要特別注意的題目
- **四 18**：正確且唯一。臺史博：街屋多為面寬窄、進深長，常兼店鋪和住家；臺大藝術史論文：狹長分割可取得較多沿街戶數。題目問「對做生意的好處」，沒有說這是唯一原因，寫法妥當。「面寬窄」的成因另有建築傳統等說法，不必改。
- **四 26**：正確。「前後」「大約」寫法保留了日期變動；元宵也吃湯圓，但「白天最短」可以排除。冬至的日期與晝夜長短是天文常識，沒有另外查網頁。
- **四 28**：正確。內政部全國宗教資訊網：放水燈是普度前招引水中孤魂的儀式，放河燈又稱「照冥」，光照冥路以利孤魂前來。題目寫「依照民間習俗」，沒有當成事實宣稱。
- **四 29**：事實正確（原民會：射耳祭主要祈求狩獵豐收，也祈求農作豐收）；只有題幹洩漏答案的小問題。
- **六 18**：正確。憲法第 16 條請願、訴願、訴訟之權，通常歸類為受益權；其他三個選項都能排除。「受益權」是學理分類，不是條文用語。
- **六 27**：正確。著作權法第 26-1 條：著作人專有公開傳輸的權利；買光碟不等於取得著作權。
- **六 30**：正確。IAEA：地震與海嘯造成放射性物質外釋，超過 10 萬人撤離。B、C、D 都不是核能的特性。
- **六 32**：正確。農業部門資料列出基因流布、害蟲抗性、土壤微生物等生態疑慮，並說長期影響還不清楚；其他三個選項都是好處。
- **六 34**：正確。WHO：改變可能傳給後代，並有安全與倫理風險。

## 圖與數據
- 四 31：月曆 1 日在星期六，星期日是 2、9、16、23、30 日，第二個星期日是 5 月 9 日，正確。沒有缺日或重複。
- 四 44：丙卡中秋節寫農曆九月初九，只有這張錯；其他三張與條例第 5 條相符。
- 六 16：憲法＞法律＞命令，與憲法第 171、172 條相符。
- 六 41–44：春 65、夏 60、秋 80、冬 80 萬度；冬天風力最多、夏天總量最少、春夏不到 70，都正確。第 44 題 B 剛好相反、D 夏天風力只有 15，都能排除。
- 三張圖的字沒有壓線或超出邊界。

## 和第一份的重複
只有六年級第 37 題算近似重複。其他同概念題都換了問法或情境；四年級第 44 題同樣考節慶日期，但從「找同是十五日」改成「找錯誤」，可以保留。所有題目單獨看都看得懂（題組需搭配資料，網站會一起顯示）。

## 事實查證來源
### 節日（四 8、9、30、31、32、40、44）
《紀念日及節日實施條例》第 3–6 條 https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020095
- 開國紀念日 1/1、國慶日 10/10（放假）；元宵、端午、中元、中秋、重陽用農曆；除夕是農曆十二月末日；兒童節 4/4、勞動節 5/1（放假）、母親節五月第二個星期日、父親節 8/8、教師節 9/28（放假）。兩份卷都沒有寫到是否放假，所以沒有過時的放假敘述。
- 「元旦」「旦」（旦：日、天）：https://dict.concised.moe.edu.tw/dictView.jsp?ID=44704 、 https://dict.concised.moe.edu.tw/dictView.jsp?ID=7961

### 神明、習俗、祭典、老街
- 關聖帝君（商人的財神）https://religion.moi.gov.tw/Knowledge/Content?ci=2&cid=286 ；文昌帝君 cid=244；土地公（福德正神、伯公）cid=278；保生大帝（醫藥神）cid=258；放水燈 cid=152（同一網址換 cid）
- 艾草、菖蒲：https://kmweb.moa.gov.tw/theme_data.php?theme=news&sub_theme=variety&id=54767 、 https://magazine.ncfta.gov.tw/onlinearticle_140_572.html
- 元宵：天燈、鹽水蜂炮 https://www.taiwan.net.tw/m1.aspx?sNo=0001020
- 換工：教育部臺灣台語常用詞辭典「相換工」https://sutian.moe.edu.tw/zh-hant/su/28194/ ；客語「交工」https://hakkadict.moe.edu.tw/static/resource/%E8%A9%9E%E5%BD%99/110_%E8%A9%9E%E5%88%86_011_%E4%BA%A4%E5%B7%A5.pdf
- 布農族射耳祭：原民會 https://www.cip.gov.tw/zh-tw/tribe/grid-list/F39C8394699DD2D6D0636733C6861689/info.html?cumid=D0636733C6861689 ；https://tcmb.culture.tw/zh-tw/subject/4880
- 布農族木刻畫曆（四 23）：https://tcmb.culture.tw/zh-tw/detail?id=270469&indexCode=Culture_Object 。另有資料說刻板的祭事曆是近代才出現，題目寫「有些布農族人」，可以保留。
- 九份：約 1890 年發現金脈，聚集三、四千戶 https://taiwan.net.tw/m1.aspx?sNo=0001091&id=290
- 街屋：https://the.nmth.gov.tw/nmth/zh-tw/Item/Detail/bb1e59e9-450f-4e7e-8145-c8dc0a2f43fe ；https://arthistory.ntu.edu.tw/stu/stu04/r1-Ho.pdf

### 憲法、政府、法律
- 憲法（7、10、11、16、17、19–21、23、62、63、80、90、171、172 條）https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0000001
- 增修條文第 2 條（總統直選）、第 3 條（行政院院長由總統任命；立委質詢權）、第 7 條（監察院）https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0000002
- 總統選舉權年滿 20 歲（六 17）：總統副總統選舉罷免法第 11 條 https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020053&flno=11
- 直轄市議會議決預算（六 24）：地方制度法第 35 條 https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0040003&flno=35
- 審計法第 2 條（六 38）https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=U0010001&flno=2
- 亂丟垃圾（六 12）：廢棄物清理法第 27、50 條 https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=O0050001&flno=50
- 隔離（六 20）：傳染病防治法第 44、48 條 https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=L0050001&flno=44
- 同工同酬（六 19）：性別平等工作法第 10 條 https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=N0030014&flno=10
- 消費申訴（六 15）：消費者保護法第 43 條 https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0170001&flno=43
- 著作權（六 27）：著作權法第 26-1 條 https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0070017&flno=26-1
- 個資（六 14、40）：個人資料保護法第 2 條 https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0050021&flno=2
- 新藥查驗登記（六 33）：藥事法第 39 條 https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=L0030001&flno=39
- 霸凌定義（六 40）：校園霸凌防制準則 https://edu.law.moe.gov.tw/LawContent.aspx?id=GL000683

### 能源與生物科技
- 能源進口：110 年進口依存度 97.44%，天然氣 99% 進口（六 8）https://www.moeaea.gov.tw/ECW_WEBPAGE/FlipBook/2021EnergyStaHandBook/download/2021EnergyStaHandBook.pdf
- 水庫影響河川環境（六 9）http://epaper.wra.gov.tw/Article_Detail.aspx?s=A72C02AF61C61399
- 清水地熱（六 29）https://www.geothermal-taiwan.org.tw/News/Show?id=2793
- 福島（六 30）：IAEA 總幹事報告 https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1710-ReportByTheDG-Web.pdf
- 基改作物（六 32）：https://www.tari.gov.tw/df_ufiles/GMO/%E7%AC%AC%E4%B8%89%E7%AB%A0.pdf 、 https://www.moa.gov.tw/ws.php?id=2501513
- 胚胎基因編輯（六 34）：WHO https://www.who.int/health-topics/human-genome-editing

## 查證的限制
- 節日、憲法、各法條、宗教資訊網、原民會、觀光署九份頁是直接開網頁讀條文或內文；端午、街屋、木刻畫曆、能源、水庫、地熱、福島、基改、WHO 幾項是讀搜尋結果摘錄，沒有逐頁讀原文。
- 疫苗原理（六 10）、廟宇發放物資（四 16）、春耕夏耘秋收冬藏（四 22）等屬一般常識，沒有另外查網頁。

## 需要老師對照課本的項目
- 六 18：課本是否把「訴訟」歸在受益權（通行的分類是）。
- 四 26、28：冬至、放水燈是否在課本或老師補充範圍內；題幹提示已足夠作答。
