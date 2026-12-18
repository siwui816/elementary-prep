# 第二輪交叉驗證：data/g4-chinese.js（四上國語，翰林第 7 冊第 7–12 課＋統整活動三、四）

驗證日期：2026-12-18

## 驗證方式
用 node 印出 43 題，先不看 answer／explain／sample／rubric，自己作答。全部做完後才印出答案逐題比對，再讀詳解、重點卡（含 SVG 內文字）、tips。字音、部首、詞語、成語、標點都用 curl 直接查教育部《國語辭典簡編本》（以下簡稱「簡編」），有需要再查《重編國語辭典修訂本》（以下簡稱「重編」）。網址列在下面。`node tools/check.js` 結果：43 題、總分 100，選擇題正解 A5／B4／C5／D6，是非題 ○3／✕3，格式檢查通過。

## 比對結果
**43 題全部一致**（第 1–42 題我的答案和檔案答案相同；第 43 題是問答題，sample 和 rubric 都合理）。沒有發現答案錯、多解或事實錯。

逐題查證重點：
| 題 | 查證內容 | 結果 | 來源 |
|---|---|---|---|
| 1 | 麵 ㄇㄧㄢˋ，麥部；麵包 | 對 | https://dict.concised.moe.edu.tw/dictView.jsp?ID=4697 ／ https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E9%BA%B5%E5%8C%85 |
| 2 | 平凡 ㄆㄧㄥˊ ㄈㄢˊ（凡在簡編是丶部，詳解沒有寫部首，不影響） | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E5%B9%B3%E5%87%A1 ／ https://dict.concised.moe.edu.tw/dictView.jsp?ID=5517 |
| 3 | 折 ㄓㄜˊ，手部 | 對 | https://dict.concised.moe.edu.tw/dictView.jsp?ID=29495 |
| 4 | 團結 ㄊㄨㄢˊ ㄐㄧㄝˊ | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E5%9C%98%E7%B5%90 |
| 5 | 熱帶 ㄖㄜˋ ㄉㄞˋ；熱是火部；雨林（簡編有收「雨林」） | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E7%86%B1%E5%B8%B6 ／ https://dict.concised.moe.edu.tw/dictView.jsp?ID=35919 ／ https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E9%9B%A8%E6%9E%97 |
| 6 | 保護 ㄅㄠˇ ㄏㄨˋ；護是言部 | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E4%BF%9D%E8%AD%B7 ／ https://dict.concised.moe.edu.tw/dictView.jsp?ID=20010 |
| 7 | 寧靜 ㄋㄧㄥˊ ㄐㄧㄥˋ；寧是宀部 | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E5%AF%A7%E9%9D%9C ／ https://dict.concised.moe.edu.tw/dictView.jsp?ID=12893 |
| 8 | 音樂 ㄧㄣ ㄩㄝˋ | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E9%9F%B3%E6%A8%82 |
| 9 | 垃、圾都是土部 | 對 | https://dict.concised.moe.edu.tw/dictView.jsp?ID=13229 ／ https://dict.concised.moe.edu.tw/dictView.jsp?ID=38756 |
| 10 | 海龜 | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E6%B5%B7%E9%BE%9C |
| 11 | 誠實；誠是言部 | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E8%AA%A0%E5%AF%A6 ／ https://dict.concised.moe.edu.tw/dictView.jsp?ID=32356 |
| 12 | 道理；理是玉部 | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E9%81%93%E7%90%86 ／ https://dict.concised.moe.edu.tw/dictView.jsp?ID=14021 |
| 13 | 烤是火部 | 對 | https://dict.concised.moe.edu.tw/dictView.jsp?ID=18285 |
| 14 | 大俠、俠客、俠義、武俠、俠士：簡編都有收 | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E5%A4%A7%E4%BF%A0 （俠客 %E4%BF%A0%E5%AE%A2、俠義 %E4%BF%A0%E7%BE%A9、武俠 %E6%AD%A6%E4%BF%A0、俠士 %E4%BF%A0%E5%A3%AB，網址格式相同） |
| 15 | 海洋、洋裝、洋蔥、太平洋、大西洋：簡編有收。**洋流：簡編沒收，重編有收** | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E6%B5%B7%E6%B4%8B ／ https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E6%B4%8B%E6%B5%81 |
| 16 | 安靜、寧靜、平靜、冷靜、靜止、動靜：簡編都有收 | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E5%AE%89%E9%9D%9C （其他詞網址格式相同） |
| 19 | 倒敘：簡編的解釋是「先交代事情的結局或某些情節，再回頭鋪敘過程」 | 對（題目描述的是倒敘，所以答 ✕） | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E5%80%92%E6%95%98 |
| 21、33 | 招領：簡編的解釋是「招人認領」 | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E6%8B%9B%E9%A0%98 |
| 23 | 礁 ㄐㄧㄠ（簡編、重編都只收這一個音）；珊瑚礁 ㄕㄢ ㄏㄨˊ ㄐㄧㄠ | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E7%A4%81 ／ https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E7%A4%81 |
| 24 | 樂器 ㄩㄝˋ；快樂、樂園、樂意都讀 ㄌㄜˋ | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E6%A8%82%E5%99%A8 ／ …%E5%BF%AB%E6%A8%82 ／ …%E6%A8%82%E5%9C%92 ／ …%E6%A8%82%E6%84%8F |
| 25 | 折騰 ㄓㄜ ㄊㄥˊ（簡編）／ㄓㄜ ˙ㄊㄥ（重編），兩本的「折」都讀一聲；曲折、打折、折斷都讀 ㄓㄜˊ | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E6%8A%98%E9%A8%B0 ／ https://dict.revised.moe.edu.tw/search.jsp?md=1&word=%E6%8A%98%E9%A8%B0 ／ https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E6%9B%B2%E6%8A%98 ／ …%E6%89%93%E6%8A%98 ／ …%E6%8A%98%E6%96%B7 |
| 26、27 | 麵是麥部，箭是竹部 | 對 | https://dict.concised.moe.edu.tw/dictView.jsp?ID=4697 ／ https://dict.concised.moe.edu.tw/dictView.jsp?ID=23105 |
| 28 | 平凡：簡編的解釋是「平常、不出色」，反義詞列了偉大；普通 | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E5%B9%B3%E5%87%A1 |
| 29 | 如願以償＝理想得以實現；如影隨形＝緊緊跟隨；如雷貫耳＝名氣很大；如魚得水＝到了能盡情發揮所長的地方。詳解的說法都和辭典相符 | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E5%A6%82%E9%A1%98%E4%BB%A5%E5%84%9F （如影隨形 %E5%A6%82%E5%BD%B1%E9%9A%A8%E5%BD%A2、如雷貫耳 %E5%A6%82%E9%9B%B7%E8%B2%AB%E8%80%B3、如魚得水 %E5%A6%82%E9%AD%9A%E5%BE%97%E6%B0%B4） |
| 35 | 破折號：簡編的解釋是「表示語意的轉變、聲音的延續，或補充說明」；刪節號表示語句未完或省略 | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E7%A0%B4%E6%8A%98%E8%99%9F ／ https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E5%88%AA%E7%AF%80%E8%99%9F |
| 37 | 譬喻（簡編：借彼喻此的修辭法）；「海浪唱歌」是擬人 | 對 | https://dict.concised.moe.edu.tw/search.jsp?md=1&word=%E8%AD%AC%E5%96%BB |
| 38、重點卡 7 | 海水溫度太高時，共生藻離開珊瑚，珊瑚就白化 | 對 | https://oceanservice.noaa.gov/facts/coral_bleach.html |
| 40、閱讀文章 | 海龜常把塑膠袋誤認成水母 | 對（NOAA Fisheries 有這樣寫；近年研究認為氣味等因素也有影響，但以四年級文章來說沒有問題） | https://www.fisheries.noaa.gov/feature-story/what-can-you-do-help-sea-turtles |

其他題目（17、18、20、22、30、31、32、34、36、39、41、42）都是課文理解或閱讀理解。我逐一檢查過，每題的正解都唯一，其他選項都能明確排除，是非題也沒有模稜兩可的地方。

## 重點卡
11 張卡的文字和 SVG 內文字都核對過，字音、部首、修辭、標點說法都和上表的辭典結果一致。只有兩個小問題（不改也不算錯）：

1. **卡 4（第 8 課）mnemonic「俠＝人＋夾：人在別人身邊『夾』著扶一把」**／小問題。「俠」是形聲字（人部，「夾」表聲，簡編列人部，見 https://dict.concised.moe.edu.tw/dictView.jsp?ID=26540 ）。這句是幫助記憶的聯想，不是字源。建議改最少：開頭加「記憶法：」，或改成「俠是人部，右邊的夾表示讀音」。
2. **卡 2（詞語運用）trap「『靜好』『洋美』都不是常用詞語」**／小問題。「靜好」簡編、重編都沒收，這句話本身沒錯。但「歲月靜好」是很常見的說法，學生或家長可能會覺得奇怪。建議把「靜好」換成明顯不是詞的例子，例如「靜吃」。

## 沒把握、需要老師對照課本的項目
- 第 29 題、卡 3：toc 寫第 7 課有「如」開頭的四字詞語，但課本實際收哪幾個（如影隨形、如雷貫耳、如魚得水是不是課本裡的詞）我無法核對課本。
- 第 35 題、卡 8：第 11 課〈美食島〉課本講的破折號用法，是不是包含「聲音拉長」。辭典支持這個用法，但不確定課本是怎麼教的。
- 第 25 題：「折騰」可能不是課本詞語，但讀音依兩本辭典都正確；對四上學生來說難度偏高，不過題目已經標「難」。
- 第 32 題、卡 5：題目說劇本的「舞臺說明」寫在括號裡，這是一般劇本的慣例，請核對翰林第 9 課課本是不是也這樣排版。
