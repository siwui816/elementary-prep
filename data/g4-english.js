(function () {
  // 插圖在 art/en-figs-g4.js：pencil 在 desk 上、book 在 desk 下、box 在 chair 上、ruler 在 box 裡、eraser 在 chair 下；時鐘 3:30
  var F = window.FIGS.g4en, SCENE = F.scene, CLOCK330 = F.clock330;

  (window.BANK = window.BANK || {})["g4-english"] = {
    grade: 4, id: "english", name: "英語",
    book: "康軒版 Wonder World 3（第 3 冊，四上）",
    paperTitle: "期末考模擬卷",
    scope: "Unit 3 Be Honest、Unit 4 Earthquake Drill、Review 2（含少量數字、時間、天氣複習）",
    lessons: [
      { no: "Unit 3", title: "Be Honest", note: "文具單字、Is this your …?" },
      { no: "Unit 4", title: "Earthquake Drill", note: "in / on / under、Where's …?" },
      { no: "Review 2", title: "複習", note: "o / o_e、u / u_e 發音；混考數字、時間、天氣" }
    ],
    minutes: 40,
    tips: [
      "每天把 6 個文具字和 desk、chair、box 大聲唸 3 次再拼 1 次，拼字題就穩了。",
      "in、on、under 用手和鉛筆盒比一比：放裡面、放上面、放下面，邊做邊說。",
      "回答 Is this your …? 只有兩種：Yes, it is. 和 No, it's not.，背起來不要自己發明。",
      "看到字尾有不發音的 e，前面的母音就「說自己的名字」：hop 變 hope、cub 變 cube。"
    ],
    notes: [
      {
        topic: "文具單字",
        hook: "鉛筆盒裡住了六個英文朋友，期末考它們全都會來點名！",
        fig: F.notes[0],
        figcap: "六個文具字：pencil、pen、eraser、ruler、book、marker",
        points: [
          "<b>pencil</b> 鉛筆、<b>pen</b> 原子筆，差一個 <b>cil</b>。",
          "<b>eraser</b> 橡皮擦（erase = 擦掉）、<b>ruler</b> 尺、<b>marker</b> 麥克筆、<b>book</b> 書。",
          "說「一支…」用 <b>a</b>：a pen、a book；但 eraser 開頭是母音，要說 <b>an eraser</b>。"
        ],
        mnemonic: "pencil 就是 pen 後面再加 cil，多三個字母。",
        trap: "ruler 不是 rular；eraser 結尾是 -er，不是 -or。",
        joke: "橡皮擦每天都在 erase 別人的錯誤，自己卻越來越小，真是最偉大的文具。"
      },
      {
        topic: "Is this your …?",
        hook: "撿到東西不要偷偷收進書包，要大聲問：Is this your …?",
        fig: F.notes[1],
        figcap: "問句用 Is 開頭，回答只有兩種",
        points: [
          "問「這是你的…嗎？」：<b>Is this your</b> pencil?",
          "是：<b>Yes, it is.</b>　不是：<b>No, it's not.</b>",
          "it's = it is。但 Yes 後面要寫完整的 <b>it is</b>，不能只寫 Yes, it's."
        ],
        mnemonic: "Yes 要說完整，No 可以縮短。",
        trap: "問句開頭是 Is，不是 Are 也不是 It；回答不能用 Yes, I am.（問的是東西，不是你）。",
        joke: "如果你撿到一百元問同學 Is this your money?，全班可能都會說 Yes, it is.，所以要交給老師。"
      },
      {
        topic: "位置 in / on / under",
        hook: "地震演練時，躲在桌子 under，不是躲在桌子 on！",
        fig: F.notes[2],
        figcap: "紅球在盒子裡、盒子上、桌子下",
        points: [
          "<b>in</b> 在…裡面：in the box",
          "<b>on</b> 在…上面（碰到表面）：on the desk",
          "<b>under</b> 在…下面：under the chair"
        ],
        mnemonic: "in 進去、on 坐上去、under 鑽下去。",
        trap: "位置字後面記得加 the：under <b>the</b> desk，不要寫 under desk。",
        joke: "貓咪最愛 in the box，小狗最愛 under the desk，老師最愛學生 on time。"
      },
      {
        topic: "Where's …?",
        hook: "東西找不到？先別哭，用英文問：Where's my eraser?",
        fig: F.notes[3],
        figcap: "問「在哪裡」，答「它在…」",
        points: [
          "問：<b>Where's</b> the book?（書在哪裡？）",
          "答：<b>It's</b> on the desk.（它在書桌上。）",
          "回答時用 <b>It's</b> 代替前面說過的東西，不用再說一次 the book。"
        ],
        mnemonic: "Where 問地方，答案一定有 in / on / under。",
        trap: "Where's 是問「在哪裡」，What's 是問「是什麼」，別搞混。",
        joke: "媽媽最常說的英文：Where's your homework? 你最怕的回答：It's under the bed."
      },
      {
        topic: "教室物品 desk / chair / box",
        hook: "Unit 4 新朋友：書桌、椅子、盒子，地震演練時它們都很重要！",
        fig: F.notes[4],
        figcap: "desk、chair、box",
        points: [
          "<b>desk</b> 書桌、<b>chair</b> 椅子、<b>box</b> 盒子。",
          "chair 的 <b>ch</b> 唸起來像注音「ㄑ」的聲音；desk 結尾是 <b>sk</b>。",
          "它們常跟 in / on / under 一起考：The cat is under the desk."
        ],
        mnemonic: "椅子 chair 有 air（空氣），坐上去很舒服。",
        trap: "box 只有三個字母，不要寫成 boxs 或 bax。",
        joke: "地震演練口訣：趴下、掩護、穩住。英文課再加一句：Get under the desk!"
      },
      {
        topic: "發音 o 和 o_e",
        hook: "字尾加一個不發音的 e，就像魔法棒一揮，o 就開始說自己的名字！",
        fig: F.notes[5],
        figcap: "加上魔法 e，o 從短音變長音",
        points: [
          "短母音 o：像 <b>box、hot、dog</b> 的 o，嘴巴張大。",
          "長母音 o_e：像 <b>nose、rose、home</b>，o 唸成字母 O 的名字。",
          "結尾的 e <b>不發音</b>，它只負責施魔法。"
        ],
        mnemonic: "魔法 e 不出聲，前面的母音說名字。",
        trap: "hop（跳）和 hope（希望）差一個 e，意思完全不同！",
        joke: "e 是全班最低調的同學：站在最後面、一句話都不說，卻讓前面的人變身。"
      },
      {
        topic: "發音 u 和 u_e",
        hook: "u 也會變身：cub 小熊加上 e，變成 cube 方塊！",
        fig: F.notes[6],
        figcap: "加上魔法 e，u 從短音變長音",
        points: [
          "短母音 u：像 <b>cup、bus、sun、duck</b> 的 u，短短的「ㄚ」。",
          "長母音 u_e：像 <b>cute、cube、mule</b>，u 唸成字母 U 的名字。",
          "看到 u + 一個子音 + e，就是長母音。"
        ],
        mnemonic: "cut 剪一刀，加 e 變 cute 很可愛。",
        trap: "duck、bus 沒有魔法 e，所以是短母音，不要唸成長音。",
        joke: "cut 的人很兇，加一個 e 就變 cute，所以多帶一個 e 出門，人緣會變好。"
      },
      {
        topic: "複習：時間",
        hook: "老師問 What time is it? 不是要你看手機，是要你用英文報時！",
        fig: F.notes[7],
        figcap: "12:30 = twelve thirty",
        points: [
          "問時間：<b>What time is it?</b>",
          "整點：It's <b>ten o'clock</b>.（10:00）",
          "半點：It's <b>three thirty</b>.（3:30）先說「幾點」，再說「幾分」。"
        ],
        mnemonic: "先時後分，像排隊一樣：three 先，thirty 後。",
        trap: "3:30 是 three thirty，不是 thirty three（33）也不是 three thirteen（3:13）。",
        joke: "早上 seven o'clock 要起床，可是棉被說：It's not time yet."
      },
      {
        topic: "複習：數字與天氣",
        hook: "teen 和 ty 是雙胞胎，長得像但差很多，一個是十幾，一個是幾十！",
        fig: F.notes[8],
        figcap: "上：teen 和 ty；下：四種天氣",
        points: [
          "fourteen 14、<b>forty 40</b>（不是 fourty）；fifteen 15、fifty 50。",
          "twenty 20、thirty 30、forty 40、fifty 50。",
          "問天氣：<b>How's the weather?</b> 答：It's <b>sunny / cloudy / rainy / windy</b>."
        ],
        mnemonic: "teen 拉長音像在撒嬌，是十幾；ty 短短的，是幾十。",
        trap: "forty 的拼法沒有 u！four 有 u，forty 沒有。",
        joke: "高雄的天氣大部分時候是 It's sunny and hot，冬天偶爾才 It's a little cold."
      },
      {
        topic: "閱讀測驗",
        hook: "英文短文不用每個字都懂，像偵探一樣抓關鍵字就好！",
        fig: F.notes[9],
        figcap: "閱讀三步驟：看題目、圈關鍵字、回文章找答案",
        points: [
          "先看題目在問 <b>誰（Who）</b>、<b>哪裡（Where）</b>、<b>幾點（What time）</b>。",
          "回到文章找同樣的字，答案通常就在旁邊。",
          "Yes, it is. 表示「是」；No, it's not. 表示「不是」，看清楚是誰說的。"
        ],
        mnemonic: "先看題，再找字，最後才下筆。",
        trap: "不要只看到熟悉的單字就選，要看那句話是 Yes 還是 No。",
        joke: "閱讀測驗就像找遙控器：先想它可能在 under the sofa，再去那裡找。"
      }
    ],
    passages: {
      p1: {
        title: "閱讀下面的對話，回答第 37–41 題",
        html: "<p>It's Monday. It's eight thirty. Amy finds a pen and an eraser on the floor.</p>" +
          "<p><b>Amy:</b> Ben, is this your eraser?<br><b>Ben:</b> No, it's not. My eraser is blue.<br>" +
          "<b>Amy:</b> Is this your pen?<br><b>Ben:</b> Yes, it is. Thank you, Amy!<br>" +
          "<b>Amy:</b> Where's your ruler, Ben?<br><b>Ben:</b> Oh! It's under my chair.<br>" +
          "<b>Teacher:</b> Good job, Amy. You are honest.</p>" +
          "<p>Now it's ten o'clock. It's an earthquake drill! Amy and Ben get under the desk.</p>" +
          "<p class='mute'>（finds 找到；floor 地板；honest 誠實的）</p>"
      }
    },
    questions: [
      // 一、是非題
      { section: "一、看圖是非題：圖和句子相符打○，不相符打✕（每題 2 分，共 10 分）",
        type: "tf", points: 2, fig: SCENE, stem: "The pencil is on the desk.", answer: true,
        topic: "位置 in / on / under", level: "易", explain: "圖中鉛筆（pencil）放在書桌（desk）上面，on 是「在…上面」，所以對。" },
      { type: "tf", points: 2, fig: SCENE, stem: "The book is on the desk.", answer: false,
        topic: "位置 in / on / under", level: "易", explain: "書（book）在書桌的「下面」，要說 under the desk，不是 on。" },
      { type: "tf", points: 2, fig: SCENE, stem: "The eraser is in the box.", answer: false,
        topic: "位置 in / on / under", level: "易", explain: "橡皮擦（eraser）在椅子下面（under the chair），盒子裡的是尺（ruler）。" },
      { type: "tf", points: 2, fig: SCENE, stem: "The ruler is in the box.", answer: true,
        topic: "位置 in / on / under", level: "易", explain: "尺（ruler）插在盒子（box）裡面，in 是「在…裡面」，所以對。" },
      { type: "tf", points: 2, fig: SCENE, stem: "The box is under the chair.", answer: false,
        topic: "位置 in / on / under", level: "中", explain: "盒子（box）放在椅子的「上面」，要說 on the chair；在椅子下面的是橡皮擦。" },

      // 二、選擇題
      { section: "二、選擇題：字彙與句型（每題 2 分，共 28 分）",
        type: "single", points: 2, stem: "「橡皮擦」的英文是哪一個？",
        options: ["pen", "eraser", "ruler", "marker"], answer: 1,
        topic: "文具單字", level: "易", explain: "eraser 是橡皮擦；pen 原子筆、ruler 尺、marker 麥克筆。" },
      { type: "single", points: 2, stem: "小安拿起一支麥克筆說：「It's a <span class='blank'>　</span>.」",
        options: ["pencil", "book", "marker", "pen"], answer: 2,
        topic: "文具單字", level: "易", explain: "麥克筆的英文是 marker。" },
      { type: "single", points: 2, stem: "下面哪一個字和其他三個「不是同一類」？",
        options: ["pencil", "pen", "eraser", "desk"], answer: 3,
        topic: "教室物品 desk / chair / box", level: "易", explain: "pencil、pen、eraser 都是文具，desk 是書桌（家具），所以 desk 不同類。" },
      { type: "single", points: 2, stem: "「under」是什麼意思？",
        options: ["在…裡面", "在…上面", "在…下面", "在…旁邊"], answer: 2,
        topic: "位置 in / on / under", level: "易", explain: "under 在…下面；in 在…裡面；on 在…上面。" },
      { type: "single", points: 2, stem: "A：Is this your pencil?<br>B：Yes, <span class='blank'>　</span>.（這是 B 的鉛筆）",
        options: ["it's", "it is", "I am", "is it"], answer: 1,
        topic: "Is this your …?", level: "中", explain: "肯定回答是 Yes, it is.。it's 不能放在句子最後；問的是東西，不能回答 I am。" },
      { type: "single", points: 2, stem: "A：Is this your book?<br>B：No, <span class='blank'>　</span>.（這不是 B 的書）",
        options: ["it is", "I'm not", "this is", "it's not"], answer: 3,
        topic: "Is this your …?", level: "易", explain: "否定回答是 No, it's not.（不，它不是。）" },
      { type: "single", points: 2, stem: "小晴找不到她的尺，她想問「尺在哪裡？」，應該怎麼說？",
        options: ["What's this?", "Where's the ruler?", "Is it a ruler?", "How's the weather?"], answer: 1,
        topic: "Where's …?", level: "易", explain: "問「在哪裡」用 Where's（Where is），所以是 Where's the ruler?" },
      { type: "single", points: 2, stem: "A：Where's the marker?<br>B：It's <span class='blank'>　</span> the box.（麥克筆在盒子裡面）",
        options: ["on", "under", "in", "at"], answer: 2,
        topic: "位置 in / on / under", level: "易", explain: "在盒子「裡面」用 in：in the box。" },
      { type: "single", points: 2, stem: "佑佑在地上撿到一支原子筆，想問阿哲是不是他的，佑佑應該說：",
        options: ["Is this your pen?", "Where's the pen?", "What's this?", "It's a pen."], answer: 0,
        topic: "Is this your …?", level: "中", explain: "問「這是你的…嗎？」用 Is this your pen?。Where's 是問在哪裡，What's this 是問這是什麼。" },
      { type: "single", points: 2, stem: "A：<span class='blank'>　</span><br>B：It's on the desk.",
        options: ["Is this your book?", "What time is it?", "Where's the book?", "How's the weather?"], answer: 2,
        topic: "Where's …?", level: "難", explain: "B 回答「它在書桌上」，是在說位置，所以 A 問的是 Where's the book?（書在哪裡？）" },
      { type: "single", points: 2, stem: "<span class='blank'>　</span> this your eraser?",
        options: ["Are", "Is", "It", "Where"], answer: 1,
        topic: "Is this your …?", level: "中", explain: "this（這個）是一個東西，問句用 Is 開頭：Is this your eraser?" },
      { type: "single", points: 2, fig: CLOCK330, stem: "看時鐘回答：What time is it?<br>It's <span class='blank'>　</span>.",
        options: ["three thirteen", "thirty three", "thirteen thirty", "three thirty"], answer: 3,
        topic: "複習：時間", level: "中", explain: "短針在 3 和 4 中間、長針指 6，是 3:30，先說幾點再說幾分：three thirty。" },
      { type: "single", points: 2, stem: "「forty」是哪一個數字？",
        options: ["14", "40", "4", "44"], answer: 1,
        topic: "複習：數字與天氣", level: "中", explain: "-ty 是「幾十」，forty = 40；14 是 fourteen。" },
      { type: "single", points: 2, stem: "A：How's the weather?<br>B：It's <span class='blank'>　</span>.（外面在下雨）",
        options: ["sunny", "windy", "rainy", "cloudy"], answer: 2,
        topic: "複習：數字與天氣", level: "易", explain: "下雨是 rainy；sunny 晴天、windy 颳風、cloudy 多雲。" },

      // 三、自然發音
      { section: "三、自然發音（每題 2 分，共 10 分）",
        type: "single", points: 2, stem: "哪一個字的 o 是「短母音」，和 box 的 o 一樣？",
        options: ["hot", "nose", "home", "rose"], answer: 0,
        topic: "發音 o 和 o_e", level: "易", explain: "hot 沒有魔法 e，o 是短母音，和 box 一樣；nose、home、rose 結尾有 e，o 是長母音。" },
      { type: "single", points: 2, stem: "哪一個字的 u 是「長母音」，和 cute 的 u 一樣？",
        options: ["cup", "cube", "bus", "sun"], answer: 1,
        topic: "發音 u 和 u_e", level: "易", explain: "cube 是 u + b + e，有魔法 e，u 唸長母音；cup、bus、sun 都是短母音。" },
      { type: "single", points: 2, stem: "哪一組的兩個字，母音的發音一樣？",
        options: ["hop – hope", "not – note", "cut – cute", "rose – nose"], answer: 3,
        topic: "發音 o 和 o_e", level: "中", explain: "rose 和 nose 都是 o_e，都唸長母音 o。其他三組都是一個短音、一個長音。" },
      { type: "single", points: 2, stem: "hop 的字尾加上 e 變成 hope，o 的發音會怎樣？",
        options: ["不會改變", "變成長母音，唸字母 O 的名字", "變成 u 的聲音", "變成不發音"], answer: 1,
        topic: "發音 o 和 o_e", level: "中", explain: "魔法 e 不發音，但會讓前面的 o 變成長母音，唸成字母 O 的名字。" },
      { type: "single", points: 2, stem: "哪一個字的 u，發音和其他三個不一樣？",
        options: ["sun", "duck", "cute", "cup"], answer: 2,
        topic: "發音 u 和 u_e", level: "難", explain: "cute 有魔法 e，u 唸長母音；sun、duck、cup 都是短母音 u。" },

      // 四、拼字
      { section: "四、拼字：看中文，寫出完整的英文單字（每題 2 分，共 16 分）",
        type: "fill", points: 2, stem: "鉛筆：<span class='spell'>p <span class='blank'>　</span></span>（開頭是 p，共 6 個字母）", answer: ["pencil|encil"], say: "pencil",
        topic: "文具單字", level: "易", explain: "鉛筆 pencil：p-e-n-c-i-l，比 pen 多了 cil。" },
      { type: "fill", points: 2, stem: "尺：<span class='spell'>r <span class='blank'>　</span></span>（開頭是 r，共 5 個字母）", answer: ["ruler|uler"], say: "ruler",
        topic: "文具單字", level: "易", explain: "尺 ruler：r-u-l-e-r，結尾是 -er。" },
      { type: "fill", points: 2, stem: "書：<span class='spell'>b <span class='blank'>　</span></span>（開頭是 b，共 4 個字母）", answer: ["book|ook"], say: "book",
        topic: "文具單字", level: "易", explain: "書 book：b-o-o-k，中間有兩個 o。" },
      { type: "fill", points: 2, stem: "椅子：<span class='spell'>ch <span class='blank'>　</span></span>（開頭是 ch，共 5 個字母）", answer: ["chair|air"], say: "chair",
        topic: "教室物品 desk / chair / box", level: "易", explain: "椅子 chair：c-h-a-i-r，ch + air。" },
      { type: "fill", points: 2, stem: "書桌：<span class='spell'>d <span class='blank'>　</span></span>（開頭是 d，共 4 個字母）", answer: ["desk|esk"], say: "desk",
        topic: "教室物品 desk / chair / box", level: "易", explain: "書桌 desk：d-e-s-k，結尾是 sk。" },
      { type: "fill", points: 2, stem: "盒子：<span class='spell'>b <span class='blank'>　</span></span>（開頭是 b，共 3 個字母）", answer: ["box|ox"], say: "box",
        topic: "教室物品 desk / chair / box", level: "易", explain: "盒子 box：b-o-x，o 是短母音。" },
      { type: "fill", points: 2, stem: "The cat is <span class='blank'>　</span> the desk.（貓在書桌「下面」，開頭是 u）", answer: ["under"], say: "The cat is under the desk.",
        topic: "位置 in / on / under", level: "中", explain: "在…下面是 under：u-n-d-e-r。" },
      { type: "fill", points: 2, stem: "A：Is this your eraser?<br>B：No, it's <span class='blank'>　</span>.（不是 B 的，3 個字母）", answer: ["not"], say: "Is this your eraser? No, it's not.",
        topic: "Is this your …?", level: "中", explain: "否定回答 No, it's not.，not 是「不是」。" },

      // 五、句型重組
      { section: "五、句型重組：把字詞排成正確的句子，寫在框內（每題 4 分，共 16 分）",
        type: "fill", points: 4, stem: "ruler ／ this ／ Is ／ your ／ ?",
        answer: ["Is this your ruler?|Is this your ruler"],
        topic: "Is this your …?", level: "中", explain: "問「這是你的尺嗎？」：Is this your ruler?（Is 開頭，大寫 I）" },
      { type: "fill", points: 4, stem: "marker ／ Where's ／ the ／ ?",
        answer: ["Where's the marker?|Where's the marker|Where’s the marker?|Where’s the marker|Where is the marker?|Where is the marker"],
        topic: "Where's …?", level: "易", explain: "問「麥克筆在哪裡？」：Where's the marker?" },
      { type: "fill", points: 4, stem: "the ／ It's ／ chair ／ under ／ .",
        answer: ["It's under the chair.|It’s under the chair.|It is under the chair."],
        topic: "Where's …?", level: "中", explain: "「它在椅子下面。」：It's under the chair.　位置字 under 後面接 the chair。" },
      { type: "fill", points: 4, stem: "is ／ time ／ What ／ it ／ ?",
        answer: ["What time is it?|What time is it"],
        topic: "複習：時間", level: "難", explain: "問「現在幾點？」：What time is it?　What time 要放在一起，後面是 is it。" },

      // 六、閱讀測驗
      { section: "六、閱讀測驗（每題 4 分，共 20 分）",
        type: "single", points: 4, passage: "p1", say: "", stem: "Amy 撿到的橡皮擦是 Ben 的嗎？",
        options: ["不是", "是", "文章沒有說", "Ben 沒有回答"], answer: 0,
        topic: "閱讀測驗", level: "易", explain: "Amy 問 Is this your eraser?，Ben 回答 No, it's not.，所以不是 Ben 的。" },
      { type: "single", points: 4, passage: "p1", say: "", stem: "Amy 撿到的原子筆（pen）是誰的？",
        options: ["Ben 的", "Amy 的", "老師的", "文章沒有說"], answer: 0,
        topic: "閱讀測驗", level: "易", explain: "Amy 問 Is this your pen?，Ben 回答 Yes, it is.，所以是 Ben 的。" },
      { type: "single", points: 4, passage: "p1", stem: "Where's Ben's ruler?",
        options: ["It's in the box.", "It's on the desk.", "It's under the desk.", "It's under the chair."], answer: 3,
        topic: "閱讀測驗", level: "中", explain: "Ben 說 It's under my chair.，所以尺在椅子下面。under the desk 是後來地震演練時 Amy 和 Ben 躲的地方。" },
      { type: "single", points: 4, passage: "p1", stem: "地震演練（earthquake drill）是幾點？",
        options: ["eight thirty", "ten o'clock", "ten thirty", "twelve o'clock"], answer: 1,
        topic: "閱讀測驗", level: "中", explain: "文章說 Now it's ten o'clock. It's an earthquake drill!，所以是十點。eight thirty 是 Amy 撿到東西的時間。" },
      { type: "single", points: 4, passage: "p1", say: "", stem: "老師說 Amy 很 honest（誠實），最可能是因為 Amy：",
        options: ["撿到東西會問是誰的，要還給主人", "很會拼英文單字", "地震演練時躲到桌子下", "每天八點半就到學校"], answer: 0, wide: true,
        topic: "閱讀測驗", level: "難", explain: "Amy 撿到筆和橡皮擦，沒有自己留下來，而是一個一個問是不是 Ben 的，這就是誠實。" }
    ]
  };
})();
