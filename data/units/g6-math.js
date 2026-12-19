// 六年級數學 單元小考（康軒第 11 冊，第 6–9 單元）
(window.UNITS = window.UNITS || []).push({
 "grade": 6,
 "subject": "math",
 "key": "u6",
 "no": "第 6 單元",
 "title": "圓周長與扇形周長",
 "scope": "圓周率、圓周長、扇形的弧長與周長",
 "minutes": 20,
 "passages": {},
 "questions": [
  {
   "section": "一、是非題（每題 5 分，共 10 分）",
   "type": "tf",
   "points": 5,
   "stem": "圓的直徑變成原來的 3 倍，圓周長也會變成原來的 3 倍。",
   "answer": true,
   "topic": "圓周長",
   "level": "易",
   "explain": "圓周長＝直徑 × 3.14。例如直徑 10 公分，圓周長 31.4 公分；直徑 30 公分，圓周長 94.2 公分，剛好是 3 倍。"
  },
  {
   "type": "tf",
   "points": 5,
   "stem": "把一個圓形紙片剪成兩個半圓形，兩個半圓形的周長加起來，剛好等於原來的圓周長。",
   "answer": false,
   "topic": "扇形周長",
   "level": "中",
   "explain": "每個半圓形的周長除了弧，還要加上一條直徑，所以兩個半圓形的周長加起來，會比原來的圓周長多 2 條直徑。"
  },
  {
   "section": "二、選擇題（每題 7 分，共 42 分）",
   "type": "single",
   "points": 7,
   "stem": "「圓周率」是用下面哪一個算式算出來的？",
   "options": [
    "圓周長 ÷ 直徑",
    "直徑 ÷ 圓周長",
    "圓周長 ÷ 半徑",
    "圓周長 × 直徑"
   ],
   "answer": 0,
   "topic": "圓周長",
   "level": "易",
   "explain": "圓周長是直徑的幾倍，就是圓周率。圓周率＝圓周長 ÷ 直徑，大約是 3.14。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "下圖扇形的圓心角是 120 度。這個扇形的弧長，是同一個圓的圓周長的幾分之幾？",
   "fig": "<svg viewBox='0 0 240 180' xmlns='http://www.w3.org/2000/svg'><circle cx='120' cy='90' r='78' fill='none' stroke='var(--line)' stroke-width='1.5'/><path d='M120 90 L187.55 51 A78 78 0 0 0 52.45 51 Z' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><path d='M133.86 82 A16 16 0 0 0 106.14 82' fill='none' stroke='var(--ink)' stroke-width='1.5'/><text x='120' y='63.04' font-size='14' fill='var(--ink)' text-anchor='middle'>120°</text></svg>",
   "options": [
    "<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>1</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>4</span></span>",
    "<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>1</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>3</span></span>",
    "<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>2</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>3</span></span>",
    "<span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>1</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>6</span></span>"
   ],
   "answer": 1,
   "topic": "扇形周長",
   "level": "易",
   "explain": "整個圓是 360 度，120 ÷ 360 ＝ 1/3，所以弧長是圓周長的 1/3。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "下圖是邊長 8 公分的正方形，裡面畫了一個最大的圓。這個圓的圓周長是多少公分？（圓周率用 3.14）",
   "fig": "<svg viewBox='0 0 240 176' xmlns='http://www.w3.org/2000/svg'><rect x='50' y='10' width='130' height='130' fill='var(--bg)' stroke='var(--ink)' stroke-width='2'/><circle cx='115' cy='75' r='65' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><text x='115' y='163.04' font-size='14' fill='var(--ink)' text-anchor='middle'>8 公分</text></svg>",
   "options": [
    "12.56 公分",
    "25.12 公分",
    "50.24 公分",
    "32 公分"
   ],
   "answer": 1,
   "topic": "圓周長",
   "level": "中",
   "explain": "正方形裡最大的圓，直徑和正方形的邊長一樣，是 8 公分。圓周長＝8 × 3.14 ＝ 25.12（公分）。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "一個輪子的直徑是 50 公分，直直向前滾動，一共前進 31.4 公尺。輪子滾了幾圈？（圓周率用 3.14）",
   "options": [
    "2 圈",
    "10 圈",
    "40 圈",
    "20 圈"
   ],
   "answer": 3,
   "topic": "圓周長",
   "level": "中",
   "explain": "滾 1 圈前進 50 × 3.14 ＝ 157（公分）。31.4 公尺＝3140 公分，3140 ÷ 157 ＝ 20（圈）。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "一個四分之一圓的弧長是 15.7 公分，它的半徑是多少公分？（圓周率用 3.14）",
   "options": [
    "5 公分",
    "20 公分",
    "10 公分",
    "2.5 公分"
   ],
   "answer": 2,
   "topic": "扇形周長",
   "level": "難",
   "explain": "弧長是圓周長的 1/4，圓周長＝15.7 × 4 ＝ 62.8（公分）。直徑＝62.8 ÷ 3.14 ＝ 20，半徑＝20 ÷ 2 ＝ 10（公分）。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "下圖時鐘的分針長 15 公分，從數字 12 走到數字 4，針尖走過的路線長多少公分？（圓周率用 3.14）",
   "fig": "<svg viewBox='0 0 240 192' xmlns='http://www.w3.org/2000/svg'><circle cx='120' cy='96' r='86' fill='var(--bg)' stroke='var(--ink)' stroke-width='2'/><text x='157.5' y='35.73' font-size='13' fill='var(--ink)' text-anchor='middle'>1</text><text x='184.95' y='63.18' font-size='13' fill='var(--ink)' text-anchor='middle'>2</text><text x='195' y='100.68' font-size='13' fill='var(--ink)' text-anchor='middle'>3</text><text x='184.95' y='138.18' font-size='13' fill='var(--ink)' text-anchor='middle'>4</text><text x='157.5' y='165.63' font-size='13' fill='var(--ink)' text-anchor='middle'>5</text><text x='120' y='175.68' font-size='13' fill='var(--ink)' text-anchor='middle'>6</text><text x='82.5' y='165.63' font-size='13' fill='var(--ink)' text-anchor='middle'>7</text><text x='55.05' y='138.18' font-size='13' fill='var(--ink)' text-anchor='middle'>8</text><text x='45' y='100.68' font-size='13' fill='var(--ink)' text-anchor='middle'>9</text><text x='55.05' y='63.18' font-size='13' fill='var(--ink)' text-anchor='middle'>10</text><text x='82.5' y='35.73' font-size='13' fill='var(--ink)' text-anchor='middle'>11</text><text x='120' y='25.68' font-size='13' fill='var(--ink)' text-anchor='middle'>12</text><line x1='120' y1='96' x2='120' y2='34' stroke='var(--mute)' stroke-width='2' stroke-dasharray='5 4'/><line x1='120' y1='96' x2='173.69' y2='127' stroke='var(--blue)' stroke-width='3'/><path d='M173.69 127 A62 62 0 0 0 120 34' fill='none' stroke='var(--red)' stroke-width='2.5'/><circle cx='120' cy='96' r='3' fill='var(--ink)' stroke='var(--ink)' stroke-width='1'/></svg>",
   "options": [
    "31.4 公分",
    "94.2 公分",
    "15.7 公分",
    "61.4 公分"
   ],
   "answer": 0,
   "topic": "扇形周長",
   "level": "中",
   "explain": "從 12 走到 4，轉了 4 大格，每大格 30 度，共 120 度，是一圈的 1/3。針尖走的是弧長：15 × 2 × 3.14 ÷ 3 ＝ 31.4（公分）。題目只問針尖走的路線，不用加半徑。"
  },
  {
   "section": "三、填充與計算題（每題 8 分，共 48 分）",
   "type": "fill",
   "points": 8,
   "stem": "一個圓的半徑是 3.5 公分，它的圓周長是幾公分？（圓周率用 3.14）",
   "unit": "公分",
   "answer": [
    "21.98"
   ],
   "topic": "圓周長",
   "level": "易",
   "explain": "圓周長＝半徑 × 2 × 3.14 ＝ 3.5 × 2 × 3.14 ＝ 7 × 3.14 ＝ 21.98（公分）。"
  },
  {
   "type": "fill",
   "points": 8,
   "stem": "下圖是直徑 12 公分的半圓形。（圓周率用 3.14）",
   "blanks": [
    "(1) 弧長是幾公分？",
    "(2) 半圓形的周長是幾公分？"
   ],
   "fig": "<svg viewBox='0 0 260 130' xmlns='http://www.w3.org/2000/svg'><path d='M130 96 L212 96 A82 82 0 0 0 48 96 Z' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><text x='130' y='120.04' font-size='14' fill='var(--ink)' text-anchor='middle'>12 公分</text></svg>",
   "answer": [
    "18.84|18.84公分",
    "30.84|30.84公分"
   ],
   "topic": "扇形周長",
   "level": "易",
   "explain": "(1) 弧長是圓周長的一半：12 × 3.14 ÷ 2 ＝ 18.84（公分）。(2) 周長＝弧長＋直徑＝18.84 ＋ 12 ＝ 30.84（公分）。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "下圖扇形的半徑是 12 公分，圓心角是 150 度。這個扇形的周長是幾公分？（圓周率用 3.14）",
   "unit": "公分",
   "fig": "<svg viewBox='0 0 260 140' xmlns='http://www.w3.org/2000/svg'><path d='M140 106 L230 106 A90 90 0 0 0 62.06 61 Z' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><path d='M158 106 A18 18 0 0 0 124.41 97' fill='none' stroke='var(--ink)' stroke-width='1.5'/><text x='150' y='79.04' font-size='14' fill='var(--ink)' text-anchor='middle'>150°</text><text x='185' y='129.04' font-size='14' fill='var(--ink)' text-anchor='middle'>12 公分</text></svg>",
   "answer": [
    "55.4"
   ],
   "topic": "扇形周長",
   "level": "中",
   "explain": "弧長＝12 × 2 × 3.14 × 150 ÷ 360 ＝ 31.4；周長＝弧長＋2 個半徑＝31.4 ＋ 12 ＋ 12 ＝ 55.4（公分）。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "用繩子繞一棵大樹的樹幹一圈，剛好用了 1.57 公尺。把樹幹的切面看成圓形，樹幹的直徑是幾公分？（圓周率用 3.14）",
   "unit": "公分",
   "answer": [
    "50|五十"
   ],
   "topic": "圓周長",
   "level": "中",
   "explain": "1.57 公尺＝157 公分。直徑＝圓周長 ÷ 3.14 ＝ 157 ÷ 3.14 ＝ 50（公分）。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "一個圓形花圃的直徑是 30 公尺，沿著花圃的邊，每隔 3.14 公尺種一棵小樹，剛好種滿一圈。一共種了幾棵？（圓周率用 3.14）",
   "unit": "棵",
   "answer": [
    "30|三十"
   ],
   "topic": "圓周長",
   "level": "中",
   "explain": "花圃一圈＝30 × 3.14 ＝ 94.2（公尺）。繞一圈種樹，棵數和間隔數一樣多：94.2 ÷ 3.14 ＝ 30（棵）。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "下圖是邊長 10 公分的正方形，裡面畫了兩個四分之一圓的弧，圍成一片著色的葉子形。葉子形的周長是幾公分？（圓周率用 3.14）",
   "unit": "公分",
   "fig": "<svg viewBox='0 0 240 176' xmlns='http://www.w3.org/2000/svg'><rect x='55' y='10' width='130' height='130' fill='var(--bg)' stroke='var(--ink)' stroke-width='2'/><path d='M55 10 A130 130 0 0 1 185 140 A130 130 0 0 1 55 10 Z' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/><text x='120' y='163.04' font-size='14' fill='var(--ink)' text-anchor='middle'>10 公分</text></svg>",
   "answer": [
    "31.4"
   ],
   "topic": "扇形周長",
   "level": "難",
   "explain": "葉子形的周長是兩條弧長，每條弧都是半徑 10 公分的圓的 1/4：10 × 2 × 3.14 ÷ 4 ＝ 15.7，15.7 × 2 ＝ 31.4（公分）。"
  }
 ]
}, {
 "grade": 6,
 "subject": "math",
 "key": "u7",
 "no": "第 7 單元",
 "title": "圓面積與扇形面積",
 "scope": "圓面積、扇形面積與複合圖形的面積",
 "minutes": 20,
 "passages": {},
 "questions": [
  {
   "section": "一、是非題（每題 5 分，共 10 分）",
   "type": "tf",
   "points": 5,
   "stem": "把圓平均切成很多片小扇形，再拼成近似長方形，這個長方形的長大約等於整個圓周長。",
   "answer": false,
   "topic": "圓面積",
   "level": "中",
   "explain": "小扇形一半朝上、一半朝下排，所以長方形的長大約是圓周長的一半，寬大約是半徑。"
  },
  {
   "type": "tf",
   "points": 5,
   "stem": "同一個圓裡，圓心角 180 度的扇形面積，是圓心角 90 度的扇形面積的 2 倍。",
   "answer": true,
   "topic": "扇形面積",
   "level": "易",
   "explain": "180 度是整個圓的 1/2，90 度是整個圓的 1/4。1/2 是 1/4 的 2 倍，所以面積也是 2 倍。"
  },
  {
   "section": "二、選擇題（每題 7 分，共 42 分）",
   "type": "single",
   "points": 7,
   "stem": "一個圓的圓周長是 25.12 公分，它的面積是多少平方公分？（圓周率用 3.14）",
   "options": [
    "12.56 平方公分",
    "200.96 平方公分",
    "100.48 平方公分",
    "50.24 平方公分"
   ],
   "answer": 3,
   "topic": "圓面積",
   "level": "中",
   "explain": "直徑＝25.12 ÷ 3.14 ＝ 8，半徑＝8 ÷ 2 ＝ 4。面積＝4 × 4 × 3.14 ＝ 50.24（平方公分）。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "下圖著色的扇形，半徑是 3 公分，圓心角是 240 度。它的面積是多少平方公分？（圓周率用 3.14）",
   "fig": "<svg viewBox='0 0 240 172' xmlns='http://www.w3.org/2000/svg'><circle cx='120' cy='86' r='74' fill='none' stroke='var(--line)' stroke-width='1.5'/><path d='M120 86 L184.09 123 A74 74 0 1 0 55.91 123 Z' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><path d='M133.86 94 A16 16 0 1 0 106.14 94' fill='none' stroke='var(--ink)' stroke-width='1.5'/><text x='120' y='57.04' font-size='14' fill='var(--ink)' text-anchor='middle'>240°</text><text x='136.04' y='129.18' font-size='13' fill='var(--ink)' text-anchor='middle'>3 公分</text></svg>",
   "options": [
    "18.84 平方公分",
    "9.42 平方公分",
    "28.26 平方公分",
    "12.56 平方公分"
   ],
   "answer": 0,
   "topic": "扇形面積",
   "level": "中",
   "explain": "240 ÷ 360 ＝ 2/3。扇形面積＝3 × 3 × 3.14 × 2/3 ＝ 28.26 × 2/3 ＝ 18.84（平方公分）。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "同一家店的披薩一樣厚。下面兩種買法，哪一種吃到的披薩面積比較大？<br>甲：1 個直徑 30 公分的大披薩<br>乙：2 個直徑 20 公分的小披薩（圓周率用 3.14）",
   "options": [
    "乙比較大",
    "兩種一樣大",
    "甲比較大",
    "無法比較"
   ],
   "answer": 2,
   "topic": "圓面積",
   "level": "中",
   "explain": "甲：半徑 15 公分，15 × 15 × 3.14 ＝ 706.5（平方公分）。乙：半徑 10 公分，10 × 10 × 3.14 × 2 ＝ 628（平方公分）。甲比較大。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "下圖是邊長 8 公分的正方形，四個角各剪掉一個半徑 4 公分的四分之一圓。剩下的著色部分面積是多少平方公分？（圓周率用 3.14）",
   "fig": "<svg viewBox='0 0 240 176' xmlns='http://www.w3.org/2000/svg'><rect x='55' y='10' width='130' height='130' fill='none' stroke='var(--mute)' stroke-width='1.5'/><path d='M120 10 A65 65 0 0 0 185 75 A65 65 0 0 0 120 140 A65 65 0 0 0 55 75 A65 65 0 0 0 120 10 Z' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2'/><text x='120' y='163.04' font-size='14' fill='var(--ink)' text-anchor='middle'>8 公分</text></svg>",
   "options": [
    "50.24 平方公分",
    "13.76 平方公分",
    "51.44 平方公分",
    "38.88 平方公分"
   ],
   "answer": 1,
   "topic": "複合圖形面積",
   "level": "中",
   "explain": "四個四分之一圓剛好合成一個半徑 4 公分的圓：4 × 4 × 3.14 ＝ 50.24。著色部分＝8 × 8 − 50.24 ＝ 64 − 50.24 ＝ 13.76（平方公分）。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "一個圓的面積是 28.26 平方公分，它的半徑是多少公分？（圓周率用 3.14）",
   "options": [
    "3 公分",
    "9 公分",
    "4.5 公分",
    "6 公分"
   ],
   "answer": 0,
   "topic": "圓面積",
   "level": "中",
   "explain": "半徑 × 半徑＝28.26 ÷ 3.14 ＝ 9，3 × 3 ＝ 9，所以半徑是 3 公分。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "草地上有一個自動灑水器，最遠可以噴到 20 公尺，它會在 90 度的範圍內來回轉動。灑水器最多可以噴到多大的草地？（圓周率用 3.14）",
   "options": [
    "1256 平方公尺",
    "31.4 平方公尺",
    "628 平方公尺",
    "314 平方公尺"
   ],
   "answer": 3,
   "topic": "扇形面積",
   "level": "易",
   "explain": "噴到的範圍是半徑 20 公尺、圓心角 90 度的扇形：20 × 20 × 3.14 × 90 ÷ 360 ＝ 1256 ÷ 4 ＝ 314（平方公尺）。"
  },
  {
   "section": "三、填充與計算題（每題 8 分，共 48 分）",
   "type": "fill",
   "points": 8,
   "stem": "一個圓形桌面的半徑是 9 分公尺，桌面的面積是幾平方分公尺？（圓周率用 3.14）",
   "unit": "平方分公尺",
   "answer": [
    "254.34"
   ],
   "topic": "圓面積",
   "level": "易",
   "explain": "圓面積＝半徑 × 半徑 × 3.14 ＝ 9 × 9 × 3.14 ＝ 254.34（平方分公尺）。"
  },
  {
   "type": "fill",
   "points": 8,
   "stem": "下圖扇形的半徑是 10 公分，圓心角是 108 度。這個扇形的面積是幾平方公分？（圓周率用 3.14）",
   "unit": "平方公分",
   "fig": "<svg viewBox='0 0 260 136' xmlns='http://www.w3.org/2000/svg'><path d='M160 108 L187.81 22.4 A90 90 0 0 0 70 108 Z' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/><path d='M165.56 90.88 A18 18 0 0 0 142 108' fill='none' stroke='var(--ink)' stroke-width='1.5'/><text x='137' y='81.04' font-size='14' fill='var(--ink)' text-anchor='middle'>108°</text><text x='115' y='130.04' font-size='14' fill='var(--ink)' text-anchor='middle'>10 公分</text></svg>",
   "answer": [
    "94.2"
   ],
   "topic": "扇形面積",
   "level": "易",
   "explain": "扇形面積＝10 × 10 × 3.14 × 108 ÷ 360 ＝ 314 × 108 ÷ 360 ＝ 94.2（平方公分）。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "一個扇形的半徑是 6 公分，圓心角是 60 度。（圓周率用 3.14）",
   "blanks": [
    "(1) 面積是幾平方公分？",
    "(2) 周長是幾公分？"
   ],
   "answer": [
    "18.84|18.84平方公分",
    "18.28|18.28公分"
   ],
   "topic": "扇形面積",
   "level": "中",
   "explain": "60 度是 360 度的 1/6。(1) 面積＝6 × 6 × 3.14 ÷ 6 ＝ 18.84（平方公分）。(2) 弧長＝6 × 2 × 3.14 ÷ 6 ＝ 6.28，周長＝6.28 ＋ 6 ＋ 6 ＝ 18.28（公分）。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "下圖是一個半徑 8 公尺的圓形水池，水池外圍有一圈 2 公尺寬的步道。步道的面積是幾平方公尺？（圓周率用 3.14）",
   "unit": "平方公尺",
   "fig": "<svg viewBox='0 0 330 180' xmlns='http://www.w3.org/2000/svg'><circle cx='110' cy='90' r='80' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2'/><circle cx='110' cy='90' r='64' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><circle cx='110' cy='90' r='2.5' fill='var(--ink)' stroke='var(--ink)' stroke-width='1'/><line x1='110' y1='90' x2='174' y2='90' stroke='var(--ink)' stroke-width='2'/><text x='138' y='80.68' font-size='13' fill='var(--ink)' text-anchor='middle'>8 公尺</text><text x='90' y='125.04' font-size='14' fill='var(--ink)' text-anchor='middle'>水池</text><line x1='174' y1='90' x2='190' y2='90' stroke='var(--red)' stroke-width='3'/><line x1='184' y1='86' x2='212' y2='62' stroke='var(--mute)' stroke-width='1'/><text x='216' y='58.68' font-size='13' fill='var(--ink)' text-anchor='start'>步道寬 2 公尺</text></svg>",
   "answer": [
    "113.04"
   ],
   "topic": "複合圖形面積",
   "level": "中",
   "explain": "步道外緣的圓，半徑是 8 ＋ 2 ＝ 10（公尺）。10 × 10 × 3.14 − 8 × 8 × 3.14 ＝ 314 − 200.96 ＝ 113.04（平方公尺）。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "下圖是教堂的窗戶，上面是半圓形，下面是長 12 分公尺、寬 10 分公尺的長方形。整扇窗戶的面積是幾平方分公尺？（圓周率用 3.14）",
   "unit": "平方分公尺",
   "fig": "<svg viewBox='0 0 270 224' xmlns='http://www.w3.org/2000/svg'><path d='M70 70 A50 50 0 0 1 170 70 L170 190 L70 190 Z' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><line x1='70' y1='70' x2='170' y2='70' stroke='var(--blue)' stroke-width='1.5' stroke-dasharray='5 4'/><text x='120' y='212.04' font-size='14' fill='var(--ink)' text-anchor='middle'>10 分公尺</text><text x='180' y='135.04' font-size='14' fill='var(--ink)' text-anchor='start'>12 分公尺</text></svg>",
   "answer": [
    "159.25"
   ],
   "topic": "複合圖形面積",
   "level": "中",
   "explain": "半圓的直徑是 10 分公尺，半徑 5 分公尺：5 × 5 × 3.14 ÷ 2 ＝ 39.25。長方形：12 × 10 ＝ 120。合起來 39.25 ＋ 120 ＝ 159.25（平方分公尺）。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "下圖的羊舍是長方形，長 6 公尺、寬 5 公尺。一隻羊用 4 公尺長的繩子綁在羊舍外面的牆角，羊進不去羊舍。羊最多可以在幾平方公尺的草地上吃草？（不計羊的身長）（圓周率用 3.14）",
   "unit": "平方公尺",
   "fig": "<svg viewBox='0 0 290 196' xmlns='http://www.w3.org/2000/svg'><path d='M120 84 L192 84 A72 72 0 1 0 120 156 Z' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/><rect x='120' y='84' width='108' height='90' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='2'/><circle cx='120' cy='84' r='4' fill='var(--red)' stroke='var(--red)' stroke-width='1'/><line x1='120' y1='84' x2='69.09' y2='33.09' stroke='var(--ink)' stroke-width='2' stroke-dasharray='5 4'/><text x='116' y='50.68' font-size='13' fill='var(--ink)' text-anchor='middle'>4 公尺</text><text x='174' y='134.04' font-size='14' fill='var(--ink)' text-anchor='middle'>羊舍</text><text x='86' y='110.68' font-size='13' fill='var(--ink)' text-anchor='middle'>草地</text><text x='234' y='133.68' font-size='13' fill='var(--ink)' text-anchor='start'>5 公尺</text></svg>",
   "answer": [
    "37.68"
   ],
   "topic": "扇形面積",
   "level": "難",
   "explain": "羊能走的範圍是半徑 4 公尺的圓，扣掉羊舍占的 90 度，剩下圓心角 360 − 90 ＝ 270（度）。4 × 4 × 3.14 × 270 ÷ 360 ＝ 50.24 × 3/4 ＝ 37.68（平方公尺）。繩子比兩面牆都短，不會繞過別的牆角。"
  }
 ]
}, {
 "grade": 6,
 "subject": "math",
 "key": "u8",
 "no": "第 8 單元",
 "title": "認識速率",
 "scope": "速率的意義、距離與時間的計算、時速分速秒速的換算",
 "minutes": 20,
 "passages": {},
 "questions": [
  {
   "section": "一、是非題（每題 5 分，共 10 分）",
   "type": "tf",
   "points": 5,
   "stem": "小安 10 分鐘走 600 公尺，阿哲 12 分鐘也走 600 公尺，所以阿哲的平均速率比較快。",
   "answer": false,
   "topic": "速率",
   "level": "易",
   "explain": "距離一樣時，時間少的比較快。小安分速 60 公尺，阿哲分速 50 公尺，小安比較快。"
  },
  {
   "type": "tf",
   "points": 5,
   "stem": "秒速 5 公尺和分速 300 公尺一樣快。",
   "answer": true,
   "topic": "速率單位換算",
   "level": "易",
   "explain": "1 分鐘有 60 秒，5 × 60 ＝ 300，秒速 5 公尺就是分速 300 公尺。"
  },
  {
   "section": "二、選擇題（每題 7 分，共 42 分）",
   "type": "single",
   "points": 7,
   "stem": "一列火車以平均時速 90 公里行駛 40 分鐘，一共行駛多少公里？",
   "options": [
    "36 公里",
    "3600 公里",
    "60 公里",
    "135 公里"
   ],
   "answer": 2,
   "topic": "速率",
   "level": "中",
   "explain": "40 分鐘＝40 ÷ 60 ＝ 2/3 小時，90 × 2/3 ＝ 60（公里）。也可以先換成分速 1.5 公里，1.5 × 40 ＝ 60（公里）。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "叔叔騎機車從甲地經過乙地到丙地，路程和時間如下圖。他從甲地到乙地的平均時速是多少公里？",
   "fig": "<svg viewBox='0 0 340 100' xmlns='http://www.w3.org/2000/svg'><line x1='34' y1='50' x2='306' y2='50' stroke='var(--mute)' stroke-width='4'/><circle cx='34' cy='50' r='6' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.5'/><text x='34' y='30' font-size='14' fill='var(--ink)' text-anchor='middle'>甲地</text><circle cx='143' cy='50' r='6' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.5'/><text x='143' y='30' font-size='14' fill='var(--ink)' text-anchor='middle'>乙地</text><circle cx='306' cy='50' r='6' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.5'/><text x='306' y='30' font-size='14' fill='var(--ink)' text-anchor='middle'>丙地</text><text x='88.5' y='74' font-size='13' fill='var(--ink)' text-anchor='middle'>12 公里</text><text x='88.5' y='92' font-size='13' fill='var(--ink)' text-anchor='middle'>20 分鐘</text><text x='224.5' y='74' font-size='13' fill='var(--ink)' text-anchor='middle'>18 公里</text><text x='224.5' y='92' font-size='13' fill='var(--ink)' text-anchor='middle'>30 分鐘</text></svg>",
   "options": [
    "36 公里",
    "30 公里",
    "18 公里",
    "0.6 公里"
   ],
   "answer": 0,
   "topic": "速率",
   "level": "中",
   "explain": "甲地到乙地是 12 公里，花了 20 分鐘。平均分速 12 ÷ 20 ＝ 0.6（公里），0.6 × 60 ＝ 36，平均時速 36 公里。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "聲音在空氣中的秒速大約是 340 公尺。小晴看到閃電後，過了 3 秒才聽到雷聲。打雷的地方離小晴大約多少公尺？（光傳過來的時間很短，不用計算）",
   "options": [
    "113 公尺",
    "343 公尺",
    "680 公尺",
    "1020 公尺"
   ],
   "answer": 3,
   "topic": "速率",
   "level": "易",
   "explain": "距離＝速率 × 時間＝340 × 3 ＝ 1020（公尺）。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "下面哪一個速率和時速 36 公里一樣快？",
   "options": [
    "分速 36 公尺",
    "分速 360 公尺",
    "秒速 10 公尺",
    "秒速 36 公尺"
   ],
   "answer": 2,
   "topic": "速率單位換算",
   "level": "中",
   "explain": "時速 36 公里＝時速 36000 公尺，36000 ÷ 60 ＝ 600，是分速 600 公尺；600 ÷ 60 ＝ 10，是秒速 10 公尺。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "下圖是小晴從家裡走到書店的過程，縱軸表示她離開家走了多遠。出發後 0 到 10 分鐘，她的平均分速是多少公尺？",
   "fig": "<svg viewBox='0 0 340 256' xmlns='http://www.w3.org/2000/svg'><text x='180' y='20' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='bold'>小晴走的距離</text><text x='46' y='30' font-size='13' fill='var(--mute)' text-anchor='end'>(公尺)</text><line x1='52' y1='204' x2='326' y2='204' stroke='var(--line)' stroke-width='1'/><text x='46' y='209' font-size='13' fill='var(--ink)' text-anchor='end'>0</text><line x1='52' y1='177.33' x2='326' y2='177.33' stroke='var(--line)' stroke-width='1'/><text x='46' y='182.33' font-size='13' fill='var(--ink)' text-anchor='end'>200</text><line x1='52' y1='150.67' x2='326' y2='150.67' stroke='var(--line)' stroke-width='1'/><text x='46' y='155.67' font-size='13' fill='var(--ink)' text-anchor='end'>400</text><line x1='52' y1='124' x2='326' y2='124' stroke='var(--line)' stroke-width='1'/><text x='46' y='129' font-size='13' fill='var(--ink)' text-anchor='end'>600</text><line x1='52' y1='97.33' x2='326' y2='97.33' stroke='var(--line)' stroke-width='1'/><text x='46' y='102.33' font-size='13' fill='var(--ink)' text-anchor='end'>800</text><line x1='52' y1='70.67' x2='326' y2='70.67' stroke='var(--line)' stroke-width='1'/><text x='46' y='75.67' font-size='13' fill='var(--ink)' text-anchor='end'>1000</text><line x1='52' y1='44' x2='326' y2='44' stroke='var(--line)' stroke-width='1'/><text x='46' y='49' font-size='13' fill='var(--ink)' text-anchor='end'>1200</text><polyline points='70,204 129.5,150.67 189,97.33 248.5,97.33 308,44' fill='none' stroke='var(--blue)' stroke-width='2.5'/><circle cx='70' cy='204' r='4' fill='var(--blue)'/><text x='70' y='224' font-size='13' fill='var(--ink)' text-anchor='middle'>0</text><circle cx='129.5' cy='150.67' r='4' fill='var(--blue)'/><text x='129.5' y='224' font-size='13' fill='var(--ink)' text-anchor='middle'>5</text><circle cx='189' cy='97.33' r='4' fill='var(--blue)'/><text x='189' y='224' font-size='13' fill='var(--ink)' text-anchor='middle'>10</text><circle cx='248.5' cy='97.33' r='4' fill='var(--blue)'/><text x='248.5' y='224' font-size='13' fill='var(--ink)' text-anchor='middle'>15</text><circle cx='308' cy='44' r='4' fill='var(--blue)'/><text x='308' y='224' font-size='13' fill='var(--ink)' text-anchor='middle'>20</text><line x1='52' y1='40' x2='52' y2='204' stroke='var(--ink)' stroke-width='1.5'/><line x1='52' y1='204' x2='326' y2='204' stroke='var(--ink)' stroke-width='1.5'/><text x='326' y='246' font-size='13' fill='var(--mute)' text-anchor='end'>(分鐘)</text></svg>",
   "options": [
    "60 公尺",
    "80 公尺",
    "160 公尺",
    "800 公尺"
   ],
   "answer": 1,
   "topic": "速率",
   "level": "中",
   "explain": "第 10 分鐘時走了 800 公尺，800 ÷ 10 ＝ 80，平均分速 80 公尺。10 到 15 分鐘的線是平的，表示她停下來休息。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "甲車 3 小時行駛 210 公里，乙車 4 小時行駛 260 公里。比較兩車的平均速率，哪一個說法正確？",
   "wide": true,
   "options": [
    "乙車比較快，每小時多行駛 5 公里",
    "甲車比較快，每小時多行駛 5 公里",
    "乙車比較快，每小時多行駛 50 公里",
    "兩車一樣快"
   ],
   "answer": 1,
   "topic": "速率",
   "level": "易",
   "explain": "甲車時速 210 ÷ 3 ＝ 70（公里），乙車時速 260 ÷ 4 ＝ 65（公里）。甲車比較快，每小時多行駛 70 − 65 ＝ 5（公里）。"
  },
  {
   "section": "三、填充與計算題（每題 8 分，共 48 分）",
   "type": "fill",
   "points": 8,
   "stem": "時速 108 公里等於秒速幾公尺？",
   "unit": "公尺",
   "answer": [
    "30|三十|秒速30|每秒30"
   ],
   "topic": "速率單位換算",
   "level": "易",
   "explain": "108 公里＝108000 公尺，1 小時＝3600 秒，108000 ÷ 3600 ＝ 30，秒速 30 公尺。"
  },
  {
   "type": "fill",
   "points": 8,
   "stem": "一條環湖步道長 4.5 公里。爺爺以平均分速 90 公尺走完一圈，要花幾分鐘？",
   "unit": "分鐘",
   "answer": [
    "50|五十|50分|五十分"
   ],
   "topic": "速率",
   "level": "中",
   "explain": "4.5 公里＝4500 公尺，時間＝距離 ÷ 速率＝4500 ÷ 90 ＝ 50（分鐘）。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "遊覽車上午出發和到達的時刻如下圖，一共行駛 120 公里。",
   "blanks": [
    "(1) 行駛了幾小時？（用小數表示）",
    "(2) 平均時速是幾公里？"
   ],
   "fig": "<svg viewBox='0 0 340 156' xmlns='http://www.w3.org/2000/svg'><circle cx='90' cy='62' r='54' fill='var(--bg)' stroke='var(--ink)' stroke-width='2'/><line x1='90' y1='8' x2='90' y2='13' stroke='var(--ink)' stroke-width='1.5'/><line x1='117' y1='15.23' x2='114.5' y2='19.56' stroke='var(--ink)' stroke-width='1.5'/><line x1='136.77' y1='35' x2='132.44' y2='37.5' stroke='var(--ink)' stroke-width='1.5'/><line x1='144' y1='62' x2='139' y2='62' stroke='var(--ink)' stroke-width='1.5'/><line x1='136.77' y1='89' x2='132.44' y2='86.5' stroke='var(--ink)' stroke-width='1.5'/><line x1='117' y1='108.77' x2='114.5' y2='104.44' stroke='var(--ink)' stroke-width='1.5'/><line x1='90' y1='116' x2='90' y2='111' stroke='var(--ink)' stroke-width='1.5'/><line x1='63' y1='108.77' x2='65.5' y2='104.44' stroke='var(--ink)' stroke-width='1.5'/><line x1='43.23' y1='89' x2='47.56' y2='86.5' stroke='var(--ink)' stroke-width='1.5'/><line x1='36' y1='62' x2='41' y2='62' stroke='var(--ink)' stroke-width='1.5'/><line x1='43.23' y1='35' x2='47.56' y2='37.5' stroke='var(--ink)' stroke-width='1.5'/><line x1='63' y1='15.23' x2='65.5' y2='19.56' stroke='var(--ink)' stroke-width='1.5'/><text x='90' y='25.68' font-size='13' fill='var(--ink)' text-anchor='middle'>12</text><text x='131' y='66.68' font-size='13' fill='var(--ink)' text-anchor='middle'>3</text><text x='90' y='107.68' font-size='13' fill='var(--ink)' text-anchor='middle'>6</text><text x='49' y='66.68' font-size='13' fill='var(--ink)' text-anchor='middle'>9</text><line x1='90' y1='62' x2='70.42' y2='71.13' stroke='var(--ink)' stroke-width='4'/><line x1='90' y1='62' x2='118.06' y2='45.8' stroke='var(--blue)' stroke-width='2'/><circle cx='90' cy='62' r='2.5' fill='var(--ink)' stroke='var(--ink)' stroke-width='1'/><circle cx='250' cy='62' r='54' fill='var(--bg)' stroke='var(--ink)' stroke-width='2'/><line x1='250' y1='8' x2='250' y2='13' stroke='var(--ink)' stroke-width='1.5'/><line x1='277' y1='15.23' x2='274.5' y2='19.56' stroke='var(--ink)' stroke-width='1.5'/><line x1='296.77' y1='35' x2='292.44' y2='37.5' stroke='var(--ink)' stroke-width='1.5'/><line x1='304' y1='62' x2='299' y2='62' stroke='var(--ink)' stroke-width='1.5'/><line x1='296.77' y1='89' x2='292.44' y2='86.5' stroke='var(--ink)' stroke-width='1.5'/><line x1='277' y1='108.77' x2='274.5' y2='104.44' stroke='var(--ink)' stroke-width='1.5'/><line x1='250' y1='116' x2='250' y2='111' stroke='var(--ink)' stroke-width='1.5'/><line x1='223' y1='108.77' x2='225.5' y2='104.44' stroke='var(--ink)' stroke-width='1.5'/><line x1='203.23' y1='89' x2='207.56' y2='86.5' stroke='var(--ink)' stroke-width='1.5'/><line x1='196' y1='62' x2='201' y2='62' stroke='var(--ink)' stroke-width='1.5'/><line x1='203.23' y1='35' x2='207.56' y2='37.5' stroke='var(--ink)' stroke-width='1.5'/><line x1='223' y1='15.23' x2='225.5' y2='19.56' stroke='var(--ink)' stroke-width='1.5'/><text x='250' y='25.68' font-size='13' fill='var(--ink)' text-anchor='middle'>12</text><text x='291' y='66.68' font-size='13' fill='var(--ink)' text-anchor='middle'>3</text><text x='250' y='107.68' font-size='13' fill='var(--ink)' text-anchor='middle'>6</text><text x='209' y='66.68' font-size='13' fill='var(--ink)' text-anchor='middle'>9</text><line x1='250' y1='62' x2='229.7' y2='54.61' stroke='var(--ink)' stroke-width='4'/><line x1='250' y1='62' x2='221.94' y2='78.2' stroke='var(--blue)' stroke-width='2'/><circle cx='250' cy='62' r='2.5' fill='var(--ink)' stroke='var(--ink)' stroke-width='1'/><text x='90' y='141.04' font-size='14' fill='var(--ink)' text-anchor='middle'>出發</text><text x='250' y='141.04' font-size='14' fill='var(--ink)' text-anchor='middle'>到達</text></svg>",
   "answer": [
    "1.5|1.5小時|3/2|1又1/2|1又1/2小時|3/2小時|一個半小時|一小時半",
    "80|八十|80公里|八十公里|時速80|時速80公里"
   ],
   "topic": "速率",
   "level": "中",
   "explain": "(1) 上午 8 時 10 分到 9 時 40 分是 1 小時 30 分鐘，30 ÷ 60 ＝ 0.5，也就是 1.5 小時。(2) 120 ÷ 1.5 ＝ 80，平均時速 80 公里。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "測速員看到一輛汽車用 30 秒通過下圖中 A、B 兩根柱子之間的路段。這輛汽車平均每秒行駛幾公尺？",
   "unit": "公尺",
   "fig": "<svg viewBox='0 0 320 104' xmlns='http://www.w3.org/2000/svg'><rect x='40' y='60' width='240' height='16' fill='var(--paper)' stroke='var(--mute)' stroke-width='1.5'/><line x1='40' y1='26' x2='40' y2='76' stroke='var(--ink)' stroke-width='4'/><line x1='280' y1='26' x2='280' y2='76' stroke='var(--ink)' stroke-width='4'/><text x='40' y='19.04' font-size='14' fill='var(--ink)' text-anchor='middle'>A</text><text x='280' y='19.04' font-size='14' fill='var(--ink)' text-anchor='middle'>B</text><line x1='48' y1='44' x2='272' y2='44' stroke='var(--blue)' stroke-width='1.5'/><path d='M56 39 L48 44 L56 49 M264 39 L272 44 L264 49' fill='none' stroke='var(--blue)' stroke-width='1.5'/><text x='160' y='35.04' font-size='14' fill='var(--ink)' text-anchor='middle'>450 公尺</text></svg>",
   "answer": ["15|十五|秒速15|每秒15"],
   "topic": "速率",
   "level": "中",
   "explain": "速率＝距離 ÷ 時間＝450 ÷ 30 ＝ 15，平均每秒行駛 15 公尺，也就是秒速 15 公尺。"
  },
  {
   "type": "fill",
   "points": 8,
   "stem": "一輛火車的平均分速是 1.2 公里，行駛 1 小時 15 分鐘，一共行駛幾公里？",
   "unit": "公里",
   "answer": [
    "90|九十"
   ],
   "topic": "速率",
   "level": "中",
   "explain": "1 小時 15 分鐘＝75 分鐘，1.2 × 75 ＝ 90（公里）。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "叔叔開車去外婆家，以平均時速 60 公里開了 2 小時到達。回程走同一條路，遇到塞車，開了 3 小時。",
   "blanks": ["(1) 回程的平均時速是幾公里？", "(2) 回程的平均時速比去程慢幾公里？"],
   "answer": ["40|四十|40公里|四十公里|時速40|時速40公里", "20|二十|20公里|二十公里|時速20|時速20公里"],
   "topic": "速率",
   "level": "中",
   "explain": "(1) 單程距離＝60 × 2 ＝ 120（公里），120 ÷ 3 ＝ 40，回程平均時速 40 公里。(2) 60 − 40 ＝ 20，慢了 20 公里。"
  }
 ]
}, {
 "grade": 6,
 "subject": "math",
 "key": "u9",
 "no": "第 9 單元",
 "title": "放大圖、縮圖與比例尺",
 "scope": "放大圖與縮圖的性質、比例尺的意義與換算",
 "minutes": 20,
 "passages": {},
 "questions": [
  {
   "section": "一、是非題（每題 5 分，共 10 分）",
   "type": "tf",
   "points": 5,
   "stem": "比例尺 1：100 表示圖上的 1 公分，代表實際的 1 公尺。",
   "answer": true,
   "topic": "比例尺",
   "level": "易",
   "explain": "圖上 1 公分代表實際 100 公分，100 公分就是 1 公尺。"
  },
  {
   "type": "tf",
   "points": 5,
   "stem": "把長方形的長和寬都變成原來的 <span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>1</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>2</span></span>，畫出來的縮圖，面積也是原來的 <span style='display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 2px;font-size:.95em'><span>1</span><span style='border-top:1.5px solid currentColor;padding:0 3px'>2</span></span>。",
   "answer": false,
   "topic": "放大圖與縮圖",
   "level": "中",
   "explain": "長和寬都變成 1/2，面積變成 1/2 × 1/2 ＝ 1/4。例如長 4、寬 2 的面積是 8，縮圖長 2、寬 1，面積是 2，是原來的 1/4。"
  },
  {
   "section": "二、選擇題（每題 7 分，共 42 分）",
   "type": "single",
   "points": 7,
   "stem": "下圖方格紙上，哪一個三角形是甲的 2 倍放大圖？",
   "fig": "<svg viewBox='0 0 328 228' xmlns='http://www.w3.org/2000/svg'><line x1='4' y1='4' x2='4' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='24' y1='4' x2='24' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='44' y1='4' x2='44' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='64' y1='4' x2='64' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='84' y1='4' x2='84' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='104' y1='4' x2='104' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='124' y1='4' x2='124' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='144' y1='4' x2='144' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='164' y1='4' x2='164' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='184' y1='4' x2='184' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='204' y1='4' x2='204' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='224' y1='4' x2='224' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='244' y1='4' x2='244' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='264' y1='4' x2='264' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='284' y1='4' x2='284' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='304' y1='4' x2='304' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='324' y1='4' x2='324' y2='224' stroke='var(--line)' stroke-width='1'/><line x1='4' y1='4' x2='324' y2='4' stroke='var(--line)' stroke-width='1'/><line x1='4' y1='24' x2='324' y2='24' stroke='var(--line)' stroke-width='1'/><line x1='4' y1='44' x2='324' y2='44' stroke='var(--line)' stroke-width='1'/><line x1='4' y1='64' x2='324' y2='64' stroke='var(--line)' stroke-width='1'/><line x1='4' y1='84' x2='324' y2='84' stroke='var(--line)' stroke-width='1'/><line x1='4' y1='104' x2='324' y2='104' stroke='var(--line)' stroke-width='1'/><line x1='4' y1='124' x2='324' y2='124' stroke='var(--line)' stroke-width='1'/><line x1='4' y1='144' x2='324' y2='144' stroke='var(--line)' stroke-width='1'/><line x1='4' y1='164' x2='324' y2='164' stroke='var(--line)' stroke-width='1'/><line x1='4' y1='184' x2='324' y2='184' stroke='var(--line)' stroke-width='1'/><line x1='4' y1='204' x2='324' y2='204' stroke='var(--line)' stroke-width='1'/><line x1='4' y1='224' x2='324' y2='224' stroke='var(--line)' stroke-width='1'/><polygon points='24,104 84,104 24,64' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2' stroke-linejoin='round'/><text x='36' y='96.68' font-size='13' fill='var(--ink)' text-anchor='middle' font-weight='bold'>甲</text><polygon points='104,104 224,104 104,64' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2' stroke-linejoin='round'/><text x='116' y='96.68' font-size='13' fill='var(--ink)' text-anchor='middle' font-weight='bold'>乙</text><polygon points='24,204 144,204 24,124' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2' stroke-linejoin='round'/><text x='36' y='196.68' font-size='13' fill='var(--ink)' text-anchor='middle' font-weight='bold'>丙</text><polygon points='164,204 264,204 164,124' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2' stroke-linejoin='round'/><text x='176' y='196.68' font-size='13' fill='var(--ink)' text-anchor='middle' font-weight='bold'>丁</text><polygon points='244,104 304,104 244,24' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2' stroke-linejoin='round'/><text x='256' y='96.68' font-size='13' fill='var(--ink)' text-anchor='middle' font-weight='bold'>戊</text></svg>",
   "options": [
    "乙",
    "丙",
    "丁",
    "戊"
   ],
   "answer": 1,
   "topic": "放大圖與縮圖",
   "level": "易",
   "explain": "甲夾著直角的兩條邊是 3 格和 2 格，2 倍放大圖要變成 6 格和 4 格，只有丙符合。乙只有一條邊變成 2 倍。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "下圖的三角形 DEF 是三角形 ABC 的放大圖，A 對應 D、B 對應 E、C 對應 F。邊 EF 長多少公分？",
   "fig": "<svg viewBox='0 0 340 196' xmlns='http://www.w3.org/2000/svg'><polygon points='45,128.31 18,168 90,168' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2' stroke-linejoin='round'/><text x='42.12' y='120.68' font-size='14' fill='var(--ink)' text-anchor='middle'>A</text><text x='8' y='173' font-size='14' fill='var(--ink)' text-anchor='middle'>B</text><text x='100' y='173' font-size='14' fill='var(--ink)' text-anchor='middle'>C</text><text x='21.58' y='146.45' font-size='14' fill='var(--ink)' text-anchor='middle'>4</text><text x='54' y='187.04' font-size='14' fill='var(--ink)' text-anchor='middle'>6</text><polygon points='197.5,68.78 130,168 310,168' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2' stroke-linejoin='round'/><text x='194.62' y='61.15' font-size='14' fill='var(--ink)' text-anchor='middle'>D</text><text x='119' y='186' font-size='14' fill='var(--ink)' text-anchor='middle'>E</text><text x='322' y='173' font-size='14' fill='var(--ink)' text-anchor='middle'>F</text><text x='151.35' y='114.99' font-size='14' fill='var(--ink)' text-anchor='middle'>10</text><text x='220' y='187.04' font-size='14' fill='var(--red)' text-anchor='middle' font-weight='bold'>?</text><text x='20' y='30' font-size='13' fill='var(--mute)' text-anchor='start'>單位：公分</text></svg>",
   "options": [
    "12 公分",
    "10 公分",
    "24 公分",
    "15 公分"
   ],
   "answer": 3,
   "topic": "放大圖與縮圖",
   "level": "中",
   "explain": "DE 對應 AB，10 ÷ 4 ＝ 2.5，是 2.5 倍的放大圖。EF 對應 BC，6 × 2.5 ＝ 15（公分）。不能用 6 ＋ 6 ＝ 12。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "用下面四種比例尺，分別畫同一座公園的平面圖。哪一種比例尺畫出來的公園最大？",
   "options": [
    "1：500",
    "1：1000",
    "1：2000",
    "1：5000"
   ],
   "answer": 0,
   "topic": "比例尺",
   "level": "中",
   "explain": "圖上 1 公分代表的實際長度越短，畫出來的圖越大。例如實際 100 公尺，用 1：500 畫是 20 公分，用 1：5000 畫只有 2 公分。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "下圖是地圖上的線段比例尺，每一小段在圖上長 1 公分。這張地圖的比例尺是多少？",
   "fig": "<svg viewBox='0 0 340 96' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='50' x2='260' y2='50' stroke='var(--ink)' stroke-width='3'/><line x1='50' y1='41' x2='50' y2='50' stroke='var(--ink)' stroke-width='2'/><text x='50' y='32' font-size='14' fill='var(--ink)' text-anchor='middle'>0</text><line x1='120' y1='41' x2='120' y2='50' stroke='var(--ink)' stroke-width='2'/><text x='120' y='32' font-size='14' fill='var(--ink)' text-anchor='middle'>200</text><line x1='190' y1='41' x2='190' y2='50' stroke='var(--ink)' stroke-width='2'/><text x='190' y='32' font-size='14' fill='var(--ink)' text-anchor='middle'>400</text><line x1='260' y1='41' x2='260' y2='50' stroke='var(--ink)' stroke-width='2'/><text x='260' y='32' font-size='14' fill='var(--ink)' text-anchor='middle'>600</text><text x='280' y='32' font-size='13' fill='var(--ink)' text-anchor='start'>公尺</text><line x1='50' y1='62' x2='50' y2='72' stroke='var(--blue)' stroke-width='1.5'/><line x1='120' y1='62' x2='120' y2='72' stroke='var(--blue)' stroke-width='1.5'/><line x1='50' y1='67' x2='120' y2='67' stroke='var(--blue)' stroke-width='1.5'/><text x='85' y='87' font-size='13' fill='var(--ink)' text-anchor='middle'>1 公分</text></svg>",
   "options": [
    "1：200",
    "1：2000",
    "1：20000",
    "1：200000"
   ],
   "answer": 2,
   "topic": "比例尺",
   "level": "中",
   "explain": "圖上 1 公分代表實際 200 公尺，200 公尺＝20000 公分，所以比例尺是 1：20000。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "影印機設定成 150%，會把圖形的每一條邊都變成原來的 1.5 倍。一條 8 公分的邊，印出來長多少公分？",
   "options": [
    "12 公分",
    "9.5 公分",
    "158 公分",
    "23 公分"
   ],
   "answer": 0,
   "topic": "放大圖與縮圖",
   "level": "易",
   "explain": "每一條邊都變成 1.5 倍，8 × 1.5 ＝ 12（公分）。"
  },
  {
   "type": "single",
   "points": 7,
   "stem": "一個長方形長 12 公分、寬 9 公分。下面哪一個長方形<b>不是</b>它的縮圖？",
   "wide": true,
   "options": [
    "長 4 公分、寬 3 公分",
    "長 8 公分、寬 6 公分",
    "長 6 公分、寬 4.5 公分",
    "長 9 公分、寬 6 公分"
   ],
   "answer": 3,
   "topic": "放大圖與縮圖",
   "level": "中",
   "explain": "縮圖的長和寬要縮成一樣的倍數。長 4、寬 3 都是原來的 1/3；長 8、寬 6 都是 2/3；長 6、寬 4.5 都是 1/2。長 9、寬 6：9 ÷ 12 ＝ 3/4，6 ÷ 9 ＝ 2/3，倍數不同，不是縮圖。"
  },
  {
   "section": "三、填充與計算題（每題 8 分，共 48 分）",
   "type": "fill",
   "points": 8,
   "stem": "一棵樹實際高 9 公尺。在比例尺 1：300 的圖上，這棵樹要畫成高幾公分？",
   "unit": "公分",
   "answer": [
    "3|三"
   ],
   "topic": "比例尺",
   "level": "易",
   "explain": "9 公尺＝900 公分，900 ÷ 300 ＝ 3（公分）。"
  },
  {
   "type": "fill",
   "points": 8,
   "stem": "正方形的邊長是 3 公分，把它畫成 4 倍的放大圖。",
   "blanks": [
    "(1) 放大圖的邊長是幾公分？",
    "(2) 放大圖的面積是原來的幾倍？"
   ],
   "answer": [
    "12|十二|12公分|十二公分",
    "16|十六|16倍|十六倍"
   ],
   "topic": "放大圖與縮圖",
   "level": "易",
   "explain": "(1) 3 × 4 ＝ 12（公分）。(2) 原來的面積 3 × 3 ＝ 9，放大圖的面積 12 × 12 ＝ 144，144 ÷ 9 ＝ 16（倍）。邊長變 4 倍，面積變 4 × 4 ＝ 16 倍。"
  },
  {
   "type": "fill",
   "points": 8,
   "stem": "下圖右邊的小三角形是左邊大三角形的縮圖，大三角形的三條邊長是 18、24、30 公分，小三角形最短的邊是 6 公分。（分數請寫成 3/5 這樣）",
   "blanks": [
    "(1) 每一條邊都縮成原來的幾分之幾？",
    "(2) 小三角形最長的邊是幾公分？"
   ],
   "fig": "<svg viewBox='0 0 300 136' xmlns='http://www.w3.org/2000/svg'><polygon points='26,106 146,106 26,16' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2' stroke-linejoin='round'/><text x='86' y='125.04' font-size='14' fill='var(--ink)' text-anchor='middle'>24</text><text x='95' y='54.04' font-size='14' fill='var(--ink)' text-anchor='middle'>30</text><text x='21' y='66.04' font-size='14' fill='var(--ink)' text-anchor='end'>18</text><polygon points='230,106 270,106 230,76' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2' stroke-linejoin='round'/><text x='224' y='96.04' font-size='14' fill='var(--ink)' text-anchor='end'>6</text><text x='257.8' y='85.64' font-size='14' fill='var(--red)' text-anchor='middle' font-weight='bold'>?</text><text x='284' y='20' font-size='13' fill='var(--mute)' text-anchor='end'>單位：公分</text></svg>",
   "answer": [
    "1/3|3分之1|三分之一|1/3倍|6/18|2/6|3/9",
    "10|十|10公分|十公分"
   ],
   "topic": "放大圖與縮圖",
   "level": "中",
   "explain": "(1) 最短的邊互相對應，6 ÷ 18 ＝ 1/3，所以是 1/3 的縮圖。(2) 最長的邊 30 × 1/3 ＝ 10（公分）。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "下圖是比例尺 1：20000 的地圖，粗線是小安從家裡經過超市走到學校的路，旁邊寫的是圖上的長度。小安實際走了幾公尺？",
   "unit": "公尺",
   "fig": "<svg viewBox='0 0 300 148' xmlns='http://www.w3.org/2000/svg'><path d='M70 24 L70 114 L220 114' fill='none' stroke='var(--blue)' stroke-width='4'/><circle cx='70' cy='24' r='6' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.5'/><circle cx='70' cy='114' r='6' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.5'/><circle cx='220' cy='114' r='6' fill='var(--yellow)' stroke='var(--ink)' stroke-width='1.5'/><text x='84' y='29.04' font-size='14' fill='var(--ink)' text-anchor='start'>小安家</text><text x='54' y='119.04' font-size='14' fill='var(--ink)' text-anchor='end'>超市</text><text x='234' y='119.04' font-size='14' fill='var(--ink)' text-anchor='start'>學校</text><text x='80' y='74.68' font-size='13' fill='var(--ink)' text-anchor='start'>3 公分</text><text x='145' y='136.68' font-size='13' fill='var(--ink)' text-anchor='middle'>5 公分</text></svg>",
   "answer": [
    "1600|一千六百"
   ],
   "topic": "比例尺",
   "level": "中",
   "explain": "圖上一共 3 ＋ 5 ＝ 8（公分）。8 × 20000 ＝ 160000（公分）＝ 1600（公尺）。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "在同一張地圖上，量得圖書館到車站的距離是 6 公分，實際距離是 240 公尺。車站到公園的圖上距離是 10 公分，實際距離是幾公尺？",
   "unit": "公尺",
   "answer": [
    "400|四百"
   ],
   "topic": "比例尺",
   "level": "中",
   "explain": "圖上 1 公分代表實際 240 ÷ 6 ＝ 40（公尺），10 公分就是 40 × 10 ＝ 400（公尺）。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "在比例尺 1：50000 的地圖上，一條步道長 6 公分。阿哲以平均分速 60 公尺走完這條步道，需要幾分鐘？",
   "unit": "分鐘",
   "answer": [
    "50|五十|50分|五十分"
   ],
   "topic": "比例尺",
   "level": "難",
   "explain": "實際長度＝6 × 50000 ＝ 300000（公分）＝ 3000（公尺）。時間＝3000 ÷ 60 ＝ 50（分鐘）。"
  }
 ]
});
