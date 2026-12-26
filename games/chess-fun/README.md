# 下棋好好玩

七種棋（象棋、西洋棋、五子棋、暗棋、黑白棋、跳棋、圍棋）和台灣十六張麻將。棋類都能和五種難度的小動物下、兩個人用同一台下、看課學。沒有外部程式庫，打開 index.html 就能玩。

## 檔案
- `js/xq.js ch.js gm.js ot.js bq.js ck.js go.js`：每種棋的規則（後五種也包含自己的電腦對手）；`js/brain.js`：象棋、西洋棋的對手，五級設定在 `LV`；`js/worker.js`：在背景想棋。
- `js/board.js` 棋盤、`js/play.js` 下棋、`js/lesson.js` 上課、`js/home.js` 首頁和大廳、`js/pics.js` 圖（自己畫的）、`js/core.js` 存檔、金幣、朗讀。
- `js/l-*.js`：象棋、西洋棋的課；`js/u-*.js`：其他棋的棋盤長相和課。加新棋：寫規則、寫 `u-` 檔、在 `home.js` 的 GAMES 加一行、`index.html` 和 `worker.js` 各加檔名。

## 規則從哪裡來
- 象棋：XBoard 的 Xiangqi 規則頁、Wikipedia「Xiangqi」、一篇談 WXF 規則的 arXiv 論文；走法數和 chessprogramming.org 的 perft 表相同。長將判輸；長捉不判，重複三次算和。
- 西洋棋：FIDE Laws of Chess；走法數和 chessprogramming.org 相同。
- 暗棋：中央研究院的暗棋規則 PDF、Wikipedia「Banqi」。用台灣常見的玩法：一次一步、不連吃、俥傌只走一格、五十步沒吃沒翻算和。
- 黑白棋：World Othello Federation。五子棋：Wikipedia「Gomoku」（沒有禁手，超過五顆也算）。跳棋：Wikipedia「Chinese checkers」（兩個人、一人十顆、不能停在別人的角落）。
- 圍棋：Wikipedia「Rules of Go」。數子法，不能自殺，打劫不能馬上提回。九路白棋加六點半（一般的中國規則是七點半，這裡取小棋盤常用的較小數字），十三路和十九路加七點半。教學分三關 27 課，主題參考台灣圍棋教室的公開課表，題目和說明都是自己出的，吃子和死活題的答案用 測試程式 算過。死棋由電腦試下很多盤來判斷，可能判錯。吃子棋是教學用的玩法：先吃到三顆就贏。

- 麻將：台灣十六張。流程和台數對過兩份資料：台大課程期末報告（jeanyeh.github.io 的 final_6_report.pdf）和 uptogo.com.tw 的台數整理；各家算法不同，取最常見的，花槓算一台。沒有做：七搶一、過水、一炮多響（離打牌的人最近的先胡）、宣告聽牌、搶槓以外的特殊台。胡牌先有三分，一台一分，只算分數，沒有錢。

## 對局紀錄和建議
`js/log.js` 把每盤的開始、結束時間、輸贏存在 `kg_qp_log_孩子`（只在這台，不進雲端金幣存檔；最多 200 盤，最新 25 盤留步數）。登入時多寫一行到使用紀錄（KGUse.ev）。`js/review.js` 找出下得好和可以更好的幾步：能直接看出來的（一步將死、白吃、叫吃、角落、四顆）照規則判斷，象棋和西洋棋的其他建議要電腦想兩次都覺得差很多才說。

## 聲音
朗讀是電腦做的聲音：BreezyVoice（MediaTek Research，Apache-2.0），參考音來自 Common Voice 19 zh-TW（CC0）。沒錄到的句子不出聲，不會換成別的聲音。`voice-rec/` 是句子清單和打包程式。

## 還沒確認的事
只用電腦程式假裝點過畫面，沒有在真的手機或瀏覽器試過。對手強弱是電腦互下測的，沒有孩子試過。

## 象棋教學
31 課、四關：入門 12 課、常見殺法 9 課、戰術 5 課、殘局 5 課。殺法名稱是象棋的通用說法，題目都是自己排的，走一步或兩步就贏的題目都用程式算過所有正解。殘局課裡「兵還沒走到底就能贏、走到底就贏不了」「傌對一顆士幾乎都能贏、兵對一顆士多半贏不了」是把所有局面算完得到的。「仕相全能守和一顆車」是象棋公認的說法，沒有自己算。
上課的 `seq` 步驟寫 `n: 2` 就會自己算出所有兩步殺的走法（`will: 1` 表示困斃也算），孩子走哪一種都可以。

## 朗讀檔
`voice/idx.js` 是句子清單，`voice/*.bin` 放在 [kids-games-audio](https://github.com/BiancaLiu/kids-games-audio) 的 `games/chess-fun/voice/`。改過說明文字的句子沒有錄音就不會念，要重錄。
