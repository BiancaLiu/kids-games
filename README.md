# 🎮 學習遊戲樂園

家裡國小學習小遊戲的共同入口：一個網址就能玩英文自然發音單字、國語生字、閩南語、數學、自然、社會、健康。

👉 **立即遊玩：https://biancaliu.github.io/kids-games/**

## 有哪些遊戲

| 遊戲 | 科目 | 適合 | 原本的網址（照常可以用） |
| --- | --- | --- | --- |
| Phonics 單字樂園 | 英語 | 6～12 歲 | https://biancaliu.github.io/phonics-word-game/ |
| 國語生字闖關 | 國語 | 小一～小六 | https://biancaliu.github.io/chinese-shengzi-game/ |
| 閩南語常用詞 | 閩南語 | 小一～小六 | 同上，網址加 `?sub=tw` |
| 數學練功房 | 數學 | 小二、小五 | 同上，網址加 `?sub=ma` |
| 自然小科學家 | 自然 | 小三～小六 | 同上，網址加 `?sub=zr` |
| 社會小達人 | 社會 | 小三～小六 | 同上，網址加 `?sub=sh` |
| 健康好習慣 | 健康 | 小一～小六 | 同上，網址加 `?sub=jk` |
| 句子積木（新） | 國語 | 小一～小三 | https://biancaliu.github.io/kids-games/games/sentence/ |
| 時鐘小管家（新） | 數學 | 小一～小三 | https://biancaliu.github.io/kids-games/games/clock/ |
| 動物分類大考驗（新） | 自然 | 小三～小四 | https://biancaliu.github.io/kids-games/games/animals/ |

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
- 依 108 課綱的新遊戲放在本專案的 `games/` 資料夾（共用 `games/shared/kg.js`、`kg.css`），有中文語音和美式英文（可用 EN 按鈕關掉），金幣存在 `kg_coins`。之後會陸續加入更多款，新的遊戲要用金幣兌換才能打開。
- 新增遊戲：在 `index.html` 的 `GAMES` 清單加一筆即可。

本網站為非官方的學習輔助工具，與各出版社無關。各遊戲的資料來源與授權請見各自專案的 README。

## 授權

MIT License
