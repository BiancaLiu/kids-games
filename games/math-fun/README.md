# 數學好好玩（games/math-fun）

國小一到六年級的互動數學，依照 108 課綱，6 個年級 81 個單元。自己一頁，不在小鎮主程式裡面。

- `js/core.js` 存檔、音效、念題目、分數和數字小工具
- `js/hw.js` 手寫辨識（只在裝置上算，不上傳）；`js/hw-weights.js` 是辨識用的權重
- `js/paper.js` 直式計算；`js/widgets.js`、`toys.js`、`toys2.js` 各種操作玩法
- `js/play.js` 一回 5 題的流程、提示、難度調整；`js/home.js` 開始畫面、幫我找、圖鑑
- `js/units-1.js` 到 `units-6.js` 每個年級的單元；`js/list.js` 選難度的順序

加一個單元：在 units-N.js 用 `U({ id, n, d, intro, lesson, make(lv) })`，`make` 出題（1 到 5 級），題目帶 `ck: [算式, 答案]` 給檢查程式重算。

存檔：`kg_best['mf-單元']` 是 1 到 5 級，金幣加在 `kg_coins`（自己答對 2 枚，有看提示 1 枚），設定在 `kg_mf`。

手寫權重的訓練資料：MNIST（npm 套件 `mnist` 裡的 8000 字）加上自己用程式產生的 36000 個筆跡，沒有用任何孩子的字。

## 念題目的聲音

`voice/idx.js` 是錄音目錄（哪一段在哪一包），`voice/p*.json` 是錄音包（每段 mp3 用 base64 存），用到哪一包才下載哪一包。句子由 `js/core.js` 的 `segs`、`clipsOf` 切成小段再接起來；只要有一段沒錄到，整句就改用裝置自己的台灣語音。改了題目的字，要補錄新的小段。換錄音時，`idx.js` 和全部的 `p*.json` 要一起換。

聲音是電腦合成的，不是真人：BreezyVoice（MediaTek Research，Apache-2.0），聲音樣本取自 Common Voice zh-TW（CC0）。
