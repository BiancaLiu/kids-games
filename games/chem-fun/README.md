# 化學好好玩（games/chem-fun）

國小到高中的互動化學，62 個單元：國小 8、國中 20、高中必修 16、選修 18。國中和高中照教育部 108 課綱，國小是「玩化學」。自己一頁，不在小鎮主程式裡面。

- `js/core.js` 存檔、音效、念句子；`js/data.js` 元素、化合物、反應式
- `js/kit-*.js` 每一種實驗桌（拼分子、平衡反應式、滴定……）
- `js/units-e.js`、`units-j.js`、`units-s.js`、`units-x.js` 國小、國中、高中必修、高中選修的單元；`js/list.js` 單元名單
- `js/play.js` 一個單元的流程；`js/home.js` 首頁
- 直接打開某個單元：`?u=單元代碼`

危險的反應只在畫面裡做，不寫配方和用量；在家可以做的只有食物材料，而且要大人陪。

存檔：`kg_best['cf-單元']`，金幣加在 `kg_coins`，設定在 `kg_cf`。

元素的原子量是 IUPAC 的簡化值；內容的查證表在專案資料夾 art-town/chem/查證.md。

## 聲音

`voice/idx.js` 是錄音目錄（哪一句在哪一包、從哪裡開始），`voice/<單元>.mp3` 是錄音包，放在第二個網站 [kids-games-audio](https://github.com/BiancaLiu/kids-games-audio) 的 `games/chem-fun/voice/`。重錄後把 `js/core.js` 的 `VV` 換掉。沒有錄到的句子就不出聲，不用裝置的聲音代替。改了句子要補錄，`idx.js` 和 mp3 要一起換。

聲音是電腦合成的，不是真人：BreezyVoice（MediaTek Research，Apache-2.0），聲音樣本取自 Common Voice zh-TW（CC0）。
