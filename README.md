# 🎮 學習遊戲樂園

家裡國小學習小遊戲的共同入口：一個網址就能玩英文自然發音單字、國語生字、閩南語、數學、自然、社會、健康。

👉 **立即遊玩：https://biancaliu.github.io/kids-games/**

## 有哪些遊戲

| 遊戲 | 科目 | 適合 | 原本的網址（照常可以用） |
| --- | --- | --- | --- |
| Phonics 單字樂園 | 英語 | 6～12 歲 | https://biancaliu.github.io/phonics-word-game/ |
| 英文好好玩（新） | 英語 | 6～12 歲 | https://biancaliu.github.io/kids-games/games/eng-fun/ |
| 國語生字闖關 | 國語 | 小一～小六 | https://biancaliu.github.io/chinese-shengzi-game/ |
| 閩南語常用詞 | 閩南語 | 小一～小六 | 同上，網址加 `?sub=tw` |
| 數學練功房 | 數學 | 小一～小六 | 同上，網址加 `?sub=ma` |
| 數學好好玩（新） | 數學 | 小一～小六 | https://biancaliu.github.io/kids-games/games/math-fun/ |
| 國高中數學好好玩（新） | 數學 | 國一～高三 | https://biancaliu.github.io/kids-games/games/math-hs/ |
| 微積分好好玩（新） | 數學 | 高中～大人 | https://biancaliu.github.io/kids-games/games/calc-fun/ |
| 自然小科學家 | 自然 | 小三～小六 | 同上，網址加 `?sub=zr` |
| 自然好好玩（新） | 自然 | 小一～高中 | https://biancaliu.github.io/kids-games/games/sci-fun/ |
| 化學好好玩（新） | 自然 | 小一～高中 | https://biancaliu.github.io/kids-games/games/chem-fun/ |
| 物理好好玩（新） | 自然 | 小一～高中 | https://biancaliu.github.io/kids-games/games/phys-fun/ |
| 歷史好好玩（新） | 社會 | 小一～高中 | https://biancaliu.github.io/kids-games/games/history-fun/ |
| 社會小達人 | 社會 | 小三～小六 | 同上，網址加 `?sub=sh` |
| 健康好習慣 | 健康 | 小一～小六 | 同上，網址加 `?sub=jk` |
| 下棋好好玩（新） | 綜合 | 6～12 歲 | https://biancaliu.github.io/kids-games/games/chess-fun/ |
| 句子積木（新） | 國語 | 小一～小三 | https://biancaliu.github.io/kids-games/games/sentence/ |
| 時鐘小管家（新） | 數學 | 小一～小三 | https://biancaliu.github.io/kids-games/games/clock/ |
| 動物分類大考驗（新） | 自然 | 小三～小四 | https://biancaliu.github.io/kids-games/games/animals/ |
| 注音泡泡（🔒 金幣兌換） | 國語 | 小一 | https://biancaliu.github.io/kids-games/games/zhuyin/ |
| 錢幣收銀台（🔒 金幣兌換） | 數學 | 小一～小二 | https://biancaliu.github.io/kids-games/games/money/ |
| 九九乘法打怪（🔒 金幣兌換） | 數學 | 小二～小三 | https://biancaliu.github.io/kids-games/games/times/ |
| 垃圾分類大作戰（🔒 金幣兌換） | 生活 | 小一～小二 | https://biancaliu.github.io/kids-games/games/trash/ |
| 大家來找找（🔒 金幣兌換） | 生活 | 6～12 歲 | https://biancaliu.github.io/kids-games/games/find/ |
| 均衡餐盤（🔒 金幣兌換） | 健康 | 小一～小四 | https://biancaliu.github.io/kids-games/games/plate/ |
| 安全小英雄（🔒 金幣兌換） | 健康 | 小一～小三 | https://biancaliu.github.io/kids-games/games/safety/ |
| 心情氣象台（🔒 金幣兌換） | 綜合 | 小一～小三 | https://biancaliu.github.io/kids-games/games/mood/ |

## 怎麼玩

- 首頁點 **科目卡** 或上方的 **篩選按鈕**，只看那一科的遊戲；也可以在搜尋框打字找（電腦按 `/` 直接跳到搜尋框）。
- 點遊戲卡片，遊戲會在同一頁全螢幕打開，網址變成 `?play=遊戲代號`，可以直接分享或加書籤。
- 玩完按遊戲上方的 **🎮 樂園**（或瀏覽器的上一頁）回到首頁。首頁會記得 **上次玩到** 哪個遊戲。
- 直接打開原本的遊戲網址也可以玩，遊戲上方一樣有 🎮 按鈕回樂園。

## 放到手機主畫面

- **Android／電腦（Chrome、Edge）**：按右上角「📲 安裝到裝置」。
- **iPhone／iPad**：用 Safari 打開 →「分享」⬆️ →「加入主畫面」。

## 技術

- 只有 `index.html`、`manifest.webmanifest`、`sw.js`（離線快取）和 `icons/`，不需要伺服器或套件。
- 遊戲本身還是放在各自的專案（`phonics-word-game`、`chinese-shengzi-game`），樂園用同網域的 iframe 打開它們，所以金幣、貼紙、錯字本等進度和原本的網址共用。
- 依 108 課綱的新遊戲放在本專案的 `games/` 資料夾（共用 `games/shared/kg.js`、`kg.css`），有中文語音和美式英文（可用 EN 按鈕關掉），金幣存在 `kg_coins`。數學好好玩、句子積木、時鐘小管家、動物分類大考驗一開始就能玩；其他新遊戲一開始是鎖著的，孩子每存 30 個金幣可以在樂園自己挑一款打開（記在 `kg_open`）。家長可以在首頁最下面的「家長設定」一次打開全部。之後會陸續加入更多款。
- 「大家來找找」（`games/find/audio/`）、「國高中數學好好玩」（`games/math-hs/voice/`）、「微積分好好玩」（`games/calc-fun/voice/`）、「物理好好玩」（`games/phys-fun/voice/`）、「化學好好玩」（`games/chem-fun/voice/`）、「歷史好好玩」（`games/history-fun/voice/`）和「下棋好好玩」（`games/chess-fun/voice/`）的中文朗讀是電腦合成的聲音，事先錄好：引擎 [BreezyVoice](https://github.com/mtkresearch/BreezyVoice)（MediaTek Research，Apache-2.0），聲音樣本來自 Mozilla Common Voice 臺灣華語（CC0）。
- 「英文好好玩」（`games/eng-fun/`）的英文朗讀是電腦合成的聲音：[Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M)（Apache-2.0）；中文朗讀同樣是 BreezyVoice。聽發音的模型是 OpenGOP（Apache-2.0），在孩子自己的裝置上執行，說明在那個資料夾的 README。
- 新增遊戲：在 `index.html` 的 `GAMES` 清單加一筆即可。

本網站為非官方的學習輔助工具，與各出版社無關。各遊戲的資料來源與授權請見各自專案的 README。

## 朗讀檔放在哪裡

GitHub 每個網站最多 1 GB，所以大的朗讀檔放在第二個網站 [kids-games-audio](https://github.com/BiancaLiu/kids-games-audio)（`biancaliu.github.io/kids-games-audio/`）。兩個網站同一個網域，登入、金幣和網址都不受影響。

- **路徑一模一樣：** `kids-games/games/sci-fun/voice/com.mp3` 搬過去就是 `kids-games-audio/games/sci-fun/voice/com.mp3`。程式和 `voice/idx.js` 這種句子清單留在這裡。
- **設定值：** 每個遊戲的程式有一行 `VOX`，正式網站上是 `/kids-games-audio/games/<遊戲>/`，其他地方（試玩版、自己的電腦）是空的，會用旁邊的資料夾。抓朗讀檔一律寫 `fetch(VOX + 'voice/…')`。
- **順序：** 先推朗讀檔，用[檢查頁](https://biancaliu.github.io/kids-games-audio/check.html?dir=games/sci-fun/)確認抓得到，再推用新網址的程式。
- **舊裝置和沒網路：** `sw.js` 兩個網站一起管。一邊找不到朗讀檔，會去另一邊拿同一個路徑，所以路徑不能改。

## 授權

MIT License
