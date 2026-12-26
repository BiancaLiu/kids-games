# 數學好好玩 國中高中

國一到高三 97 站的互動數學，照教育部 107 年十二年國教數學課綱。自己一頁，不在小鎮主程式裡面。國小在 `games/math-fun`，微積分在 `games/calc-fun`。

- `js/core.js` 存檔、音效、分數和根式小工具、KaTeX 排版；`js/expr.js` 看懂學生打的算式並對答案
- `js/board.js` 可以拖拉的圖形；`js/widgets.js` 作答方式；`js/play.js` 一站的流程；`js/home.js` 路線圖
- `js/list.js` 97 站的名單、課綱條目、必修選修；`js/u7a.js`～`u12b.js` 每一站的題目；`js/easy.js`、`easy7.js`～`easy12.js` 每一站「看圖一步一步」的教學頁
- `js/read.js` 把算式改成台灣老師的念法；`js/voice.js` 用錄好的小段接起來念。沒有 `voice/idx.js` 就不出聲，不用裝置內建的聲音

每一站：`U('10-5', { lesson: () => [教學頁], make(lv) { 出一題，lv 是 1 到 5 } })`。題目帶 `ck: () => true/false`，用另一種算法重算。

朗讀：`voice/idx.js` 是目錄，錄音包 `voice/p*.json` 用到才下載，放在第二個網站 kids-games-audio 的同一個路徑。聲音是電腦做的，和「古文好好玩」同一個聲音，用 BreezyVoice（MediaTek Research，Apache-2.0）產生，參考音檔來自 Common Voice 19 zh-TW（CC0）。改了題目文字要重新列稿、補錄。

存檔：`kg_best['mh-站號']` 是 1 到 5 級，金幣加在 `kg_coins`（自己答對 2 枚，有看提示 1 枚），設定在 `kg_mh`。國小的 `mf-` 紀錄不會動到。

數學排版用 KaTeX 0.19.1（MIT，授權在 `katex/LICENSE.txt`）。
