# 微積分好好玩

從零開始的互動微積分：6 站 32 課，每課有練習題。純網頁，沒有建置步驟。

- `js/list.js` 課程表，`js/st*.js` 各站內容，`js/play.js` 上課和作答，`js/math.js` 式子的排版、念法和計算。
- 朗讀：`voice/p<包>.json`（base64 的 mp3）和 `voice/idx.js`（目錄）。沒有錄音的句子不會念，也不會改用裝置的聲音。
- 改了課文就要重錄那幾句，不然那幾句會沒有聲音。

## 聲音來源

朗讀是電腦合成的聲音，不是真人現場錄的。

- 引擎：BreezyVoice（MediaTek Research，Apache-2.0）
- 參考音檔：Common Voice 19 zh-TW（CC0）
