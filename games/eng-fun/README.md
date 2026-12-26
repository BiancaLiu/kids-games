# 英文好好玩（games/eng-fun）

生活英文：食、衣、住、行、育、樂 6 區，24 個單元。每個單元有單字、句子、對話，孩子可以聽、跟著說、錄音、聽自己第一次和最近一次的聲音。自己一頁，不在小鎮主程式裡面。

- `js/core.js` 存檔、音效、念句子；`js/list.js` 單元名單
- `js/units-*.js` 每一區的單元（單字、句子、對話）；`js/lines.js` 每個單元都會用到的句子
- `js/lex.js` 每個字的發音（音素）和中文；新的字要加在這裡
- `js/pics*.js`、`js/scene.js` 圖和場景；`js/play.js` 一個單元的流程；`js/home.js` 首頁
- `js/say.js` 錄音和建議的畫面；`js/takes.js` 錄音存檔；`js/ear.js`、`js/ear-core.js`、`ear/worker.js` 聽發音
- 直接打開某個單元：`?u=單元代碼`

存檔：`kg_best['ef-單元']`，金幣加在 `kg_coins`，設定在 `kg_ef`。

## 錄音

- 每一句只留第一次和最近一次，先存在這台裝置（IndexedDB `kg-ef`）。登入的孩子會再存一份到自己的雲端存檔（`KGCloud.voice`），換裝置也聽得到；只有這個帳號和管理者聽得到。
- 雲端存不成（沒網路、沒登入、額度用完）都照樣能玩，之後再補存。

## 聽發音

- 在孩子自己的裝置上執行，錄音不會送到別人的伺服器。模型是 OpenGOP（Apache-2.0，見 `ear/LICENSE`、`ear/NOTICE`），第一次用要下載約 60 MB，之後存在裝置的 `kg-ear-en1`。
- 聽得沒有老師準，所以只給一個小提醒，不打分數，也不擋住孩子往下玩。
- 模型檔 `ear/m0.bin`、`m1.bin`、`s.bin` 放在第二個網站 [kids-games-audio](https://github.com/BiancaLiu/kids-games-audio) 的 `games/eng-fun/ear/`；執行用的 onnxruntime 和古文背詩共用 `games/shared/ear/`。

## 聲音

`voice/idx.js` 是錄音目錄（哪一句在哪一包、從哪裡開始），`voice/<單元>.mp3` 是錄音包，放在第二個網站的 `games/eng-fun/voice/`。重錄後把 `js/core.js` 的 `VV` 換掉，`idx.js` 和 mp3 要一起換。

聲音都是電腦合成的，不是真人：英文是 Kokoro-82M（Apache-2.0，美式）；中文是 BreezyVoice（MediaTek Research，Apache-2.0），聲音樣本取自 Common Voice zh-TW（CC0）。單字用原速錄，放慢錄會在前面多一個小小的 a。
