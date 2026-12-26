# 畫畫小鎮：哪一區在哪一個檔

`index.html` 只有畫面的骨架（約 25 KB）和檔案清單。每一區的程式、資料、圖、樣式都在自己的資料夾裡，**要改哪裡就只開那一個檔**。

這個資料夾就是唯一的來源。Claude 專案共用資料夾 `art-town/` 裡的舊 `index.html`、`make_public.py`、`patch.js`、`build.py` 是拆檔以前的東西，不要再拿來產生這裡的檔案。

## 改東西的步驟

1. 從下面的表找到檔案；不確定就在 `kids-games/` 執行 `node tools/town.js find 臭豆腐`，它會說在哪個檔的第幾行。
2. 只改那一個檔。
3. `node tools/town.js stamp`：更新 `index.html` 裡那個檔的指紋（`?v=`）。**沒跑的話孩子會拿到舊檔**，上線前檢查也不會過。
4. `sw.js` 的快取版本加一。
5. `cd tools && npm install && node check-art-town.js`，要看到 ✅ 才能上線。
6. 想給人先試：`node tools/town.js preview 資料夾` 會做一份私人試玩版（發音要另外打包放 `audio-pack/`）。

兩個人同時改、`index.html` 的 `?v=` 衝突時：兩邊的程式檔都留著，再跑一次 `stamp` 就好。

## 要加東西時改哪裡

| 要加什麼 | 改哪裡 |
| --- | --- |
| 一道料理 | `kitchen/dishes.js`：`KC.newR` 加一行，`KC.recCuis` 寫是哪一國；圖放 `kitchen/pics.js`（`KC.ico`，40×40 的 SVG）；發音 `audio/<代號>.mp3` |
| 一種廚房食材 | `kitchen/dishes.js` 的 `KC.newP`（世界食材行會自動賣）；怎麼來的寫在 `builder/ingredients.js`，步驟圖放 `builder/pics.js` |
| 海鮮 | 名字、價錢、分類、料理 `kitchen/seafood.js`；圖 `kitchen/sea-pics.js`（照真的外形畫；料理的圖會自動用同一張）。最早的幾種在 `market/market.js` 的 `SEA` 和 `kitchen/more-dishes.js` |
| 果汁、田裡能種的食材 | `kitchen/more-dishes.js` |
| 牧場的一種動物、產品、手作坊的東西 | `farm/more-animals.js`（最上面有寫怎麼加）；動物的圖 `farm/ranch-pics.js`；產品小圖放 `KC.ico`；發音 `audio/<代號>.mp3` |
| 野生草原的一種動物或一區 | `farm/wild.js`：`WD_ANI`、`WD_ZONES`；圖 `farm/ranch-pics.js`；發音 `wa_…`、筆記 `wf_動物_0`、`wf_動物_1` |
| 物品建造所的一樣東西 | 文字 `builder/items.js`、步驟圖 `builder/pics.js`、小圖示 `builder/icons.js`、對話 `builder/talk.js` |
| 易經學堂 | 課和玩法 `fate/yi.js`（L1～L3、學堂首頁）、`fate/yi-more.js`（L4～L11、六十四卦卡片、六條線）；課表和三個階段的順序、八卦的圖和口訣 `fate/yi-data.js`；每一卦的注音、原文、白話 `fate/yi-gua.js`；每一條線的爻辭和白話 `fate/yi-yao.js`；中文錄音 `fate/yi-voice.js`＋`audio/yi/` |
| 學校的內容 | `school/data.js`；升學之路 `school/path-data.js` |
| 商店賣的東西 | `town/shops.js`（百貨公司是 `dept/stores.js`、寵物用品是 `petpark/gear.js`） |
| 寵物公園的遊戲 | `petpark/petpark.js`；寵物廚房食譜 `petpark/petkitchen.js`（先查那種寵物能不能吃；圖用 `petpark/petkitchen-pics.js` 拼，新食材要加 `PK_BIT`）；寵物房 `petroom/petroom.js` ＋ `petpark/petroom.js` |
| 一個國家 | `intl/countries.js`（完整）或 `intl/countries-lite.js`（簡介） |
| 環遊世界的一個國家 | `trip/data.js`：`TRIPS` 加一國、`TRIP_ORDER` 加代號、句子放 `TPS`（發音 `audio/tp_<代號>.mp3`）；當地遊戲放 `trip/games.js`、`trip/games2.js` 到 `games11.js` 的 `TPG.<代號>`；行李和紀念品的圖放 `trip/pics.js`。照片、地圖、國旗直接用國際館的 |
| 古文好好玩的一篇 | 新檔 `guwen/p-….js`（古詩）或 `guwen/w-….js`（古文），照 `guwen/guwen.js` 最上面的格式寫 `GWP.代號`；代號和順序在 `GWST`；手畫小圖用 `guwen/pics.js` 的零件組 |
| 心理學好好玩的一課 | 新檔 `psy/l-….js`，照 `psy/psy.js` 最上面的格式寫 `PSL.代號`；名字放 `PSNM`，順序放 `PSST`；手畫小圖用 `psy/pics.js` 的零件組。要念的字放 `T`（不能有數字、英文，要的話另外寫「代號_v」）。中文錄音在 `audio/ps/<課>.mp3`、`.json`，改了哪一句就要重錄那一句。朗讀是電腦合成的聲音：引擎 BreezyVoice（MediaTek Research，Apache-2.0），聲音樣本來自 Mozilla Common Voice 臺灣華語（CC0）。每一課的研究來源寫在那一課的 `more`，改內容要先查來源；不診斷、不跟別人比，孩子選的心情不能存；有結果要給孩子回頭看，在 `psy/log.js` 的 `PSRR` 加一行 |
| 工廠的產品、新的工廠種類 | `factory/factory.js`（`FAC_KINDS`、`FAC_GOODS`、加產線價錢 `FAC_LBASE`）；產品要先在物品建造所有（見上面「物品建造所的一樣東西」），步驟圖放 `builder/pics-factory.js`；發音 `fc_start_`、`fc_done_`、`fc_built_` 開頭 |
| 工作好好玩的一種職業 | `jobs/data.js`：`JB` 加一種（薪水、努力之路 3 關、上班的事、下班後），人物和背景畫在 `jobs/pics.js`，`jobs/list.js` 的職缺加 `play: '代號'`；後來加的職業整個寫在 `jobs/data2.js`～`data7.js`（制服 `JB_FIT`、人物 `JB_WHO`、地方 `JB_SCENE`、`JB_ORDER`，最後呼叫 `jbLink()` 接上職缺清單）；現成的小關卡在 `jobs/games.js`、`jobs/more.js`、`jobs/play.js`～`play3.js`。英文錄音用 `window.jbTest.say()` 列出代號和句子 |
| 工作好好玩的產業、職缺、種類 | `jobs/list.js` |
| 命運好好玩 | 每一型的文字 `fate/data.js`、`fate/data-hd.js`、`fate/data-play.js`；介紹和大運流年流月的說明 `fate/data-more.js`；點開看的詳細說明 `fate/data-deep.js`（八字、生肖、靈數、九星、馬雅、誕生石）、`fate/data-deep2.js`（紫微、人類圖、星盤、16 型），怎麼挑句子 `fate/deep.js`；家人名單和測驗紀錄 `fate/fam.js`；I 型 E 型 `fate/data-mb.js`；算法 `fate/engine.js`；畫面 `fate/fate.js`；動手玩 `fate/play.js`。**生日不能放進 `kg_world`、使用紀錄或任何網站**，規則寫在 `fate/fate.js` 最上面 |
| 生命靈數學堂 | 課表、數字寶寶、練習用的人物、任務卡、字母表 `fate/nu-data.js`；寶寶、彈珠、九宮格、輪子的圖 `fate/nu-pics.js`；學堂首頁、玩法、第 1～5 課、加法練習場 `fate/nu.js`；第 6～13 課、圖鑑、小字典、看我的生命靈數 `fate/nu-more.js`。每一號的長說明、連線、九年接著用 `fate/data.js`、`fate/data-deep.js`，算法用 `fate/engine.js` 的 `lifeNo`、`yearNo`。課的代號（N1…）不能換，存檔和金幣靠它；這裡不能存生日，自己拼的字也不存 |
| 生命靈數學堂的中文錄音 | 自己念和那一顆按鈕 `fate/nu-voice.js`，聲音 `audio/nu/`。改了文字要重錄：畫面上的字會切成句子，每一句有一個代號。聲音是電腦做的：BreezyVoice（MediaTek Research，Apache-2.0），參考 Common Voice 19 zh-TW（CC0）一位志工的錄音 |
| 人類圖學堂 | 課表、九顆燈、類型、權威、爻的文字和練習用的五個小朋友 `fate/hd-data.js`；燈籠寶寶、九顆燈的圖、輪盤 `fate/hd-pics.js`；學堂首頁、玩法、第 1～7 課 `fate/hd.js`；第 8～13 課、圖鑑、小字典、看我的人類圖 `fate/hd-more.js`。通道、閘門、燈亮沒亮的句子接著用 `fate/data-hd.js`、`fate/data-deep2.js`，算法用 `fate/engine.js`。課的代號（H1…）不能換，存檔和金幣靠它；這裡不能存生日 |
| 紫微學堂 | 課表、星星和 12 宮的文字 `fate/zw-data.js`；人物和圖 `fate/zw-pics.js`；學堂首頁、玩法、第 1～6 課 `fate/zw.js`；第 7～13 課、圖鑑、小字典、看我的命盤 `fate/zw-more.js`。星星在每一宮的句子接著用 `fate/data-deep2.js`。課的代號（Z1…）不能換，存檔和金幣靠它；這裡不能存生日 |
| 數學好好玩 | 小鎮的入口在 `math/math.js`；單元、玩法、手寫辨識都在 `games/math-fun/`（看那裡的 README） |
| 英文好好玩 | 小鎮的入口在 `eng/eng.js`；單元、錄音、聽發音都在 `games/eng-fun/`（看那裡的 README） |
| 微積分好好玩 | 小鎮的入口在 `calc/calc.js`；課程、練習題、錄音都在 `games/calc-fun/`（看那裡的 README） |
| 農作物、動物、共用的英文名字 | `core/lists.js` |
| 一個新地方 | 新資料夾 `<區>/<區>.js`，裡面 `TOWN.push('代號'); PLACES.代號 = [圖, 中文, 英文, 顏色];`，在 `town/town.js` 的 `townAct` 接上打開的函式；地圖位置不夠時加 `TSLOT` |

新增檔案時：第一行寫 `/* 【區/檔名.js】說明 */`，把 `'區/檔名.js?v=0000000000'` 加進 `index.html` 的 `FILES`（放在 `core/start.js` 前面），再跑 `stamp`。樣式檔加一行 `<link rel="stylesheet" href="區/檔名.css?v=0000000000">`。

## 怎麼組起來的

- `index.html` 最下面的載入程式把 `FILES` 依照順序抓下來，接成一支程式再執行，跟以前全部寫在同一個檔完全一樣。所以每一區都能用別區的函式和清單；`function` 放在哪個檔都可以先用，`const`／`let` 要等那個檔執行過才能用。
- **順序有意義**：`TOWN.push(...)` 的先後決定地方在地圖上的位置，也關係到孩子蓋好的房子在哪塊地，不要調換。
- 每個檔都有指紋（`?v=` 是內容的 SHA-256 前 10 碼）。沒改過的檔不用重新下載；`sw.js` 要整組檔案都拿到、指紋都對，才會換成新版給離線用，所以不會新舊混在一起。
- 瀏覽器的錯誤訊息寫 `art-town.js:5321` 時，用 `node tools/town.js where 5321` 查是哪個檔的第幾行。
- 沒有拆出去的：每一區的 HTML 外框（白板、農場、廚房的標題和按鈕）還在 `index.html`；廚房、國際館、工廠有一部分樣式寫在自己的 `.js` 裡。

### 人類圖學堂的中文錄音

- 聲音：跟古文好好玩同一個（聲音 C），是電腦合成的，不是真人。引擎 [BreezyVoice](https://github.com/mtkresearch/BreezyVoice)（MediaTek Research，Apache-2.0），聲音樣本來自 Mozilla Common Voice 臺灣華語（CC0）。
- 檔案：`audio/hd/<包>.mp3`（很多句接在一起）和 `audio/hd/idx.json`（每一句在哪裡）。有哪些包寫在 `fate/hd-voice.js` 最上面。`idx.json` 裡沒有的包，那一頁就不會出現按鈕，也不會用手機的機器語音。
- 改了學堂的文字：重新收集句子（harv.js、list.js）→ 看念法（rd2.py，自己的念法寫在 ov.py）→ 只錄新的句子（rec4.py）→ 查聲調 → packh.py 包起來（會順便換 `HVV`，孩子才不會拿到舊的聲音）→ `stamp`。工具放在頻道資料夾 `art-town/hd/tests/` 和 `art-town/hd/rec/`。
- 只有一兩個字的詞單獨念會聽不清楚，所以會改成一整句（`HVS` 和 `hvFix`），例如選項「是動力嗎？」。

## 每一區共用的東西

| 要用什麼 | 在哪裡 |
| --- | --- |
| 存檔 `get(key)`／`put(key, 值)`、`$()`、`esc()` | `core/save.js` |
| 小鎮資料 `world()`／`saveWorld(w)`、加減金幣 `addLed()`、`coins()` | `core/wallet.js` |
| 音效 `S`、提示 `toast()`、對話框 `dialog()`、換分頁 `show()` | `core/ui.js` |
| 念英文 `speak()`、單字泡泡 `teach()` | `core/speech.js` |
| 地方頁的外框 `placeHead()`、`showPlace()` | `town/shop-page.js` |
| 地方頁的點擊先問哪一區 | `town/clicks.js` |
| 聽對話、小測驗 | `talk/talk.js`（內容 `talk/data.js`） |

## 全部的檔案

**朗讀包在第二個網站：** `audio/` 底下的 `yi`、`zw`、`hd`、`nu`、`gw`、`ps` 放在 kids-games-audio 專案的同一個路徑，程式用 `core/speech.js` 的 `VOX` 去拿（規則在最外面的 README「朗讀檔放在哪裡」）。英文單字的小 mp3 還是放在這裡的 `audio/`。

<!-- 檔案表開始（stamp 自動產生，請改每個檔第一行的說明） -->
### 程式（照載入順序）

| 檔案 | 裡面有什麼 |
| --- | --- |
| `core/save.js` | 存檔（localStorage）、共用小函式 $ esc rnd uid |
| `core/lists.js` | 共用清單：房子大小、寶藏、農作物、家具、動物、農產品、英文名字 EN |
| `core/wallet.js` | 錢包和帳本：金幣、寶石、黃金、畫冊、小鎮資料 world() / saveWorld() |
| `core/ui.js` | 音效、提示、對話框、彩帶、下面的分頁 show() |
| `draw/draw.js` | 畫圖白板、把畫放進畫冊、接著畫 |
| `draw/puzzle.js` | 畫冊和拼圖 |
| `chest/chest.js` | 寶箱、寶藏、金幣從哪裡來 |
| `town/shops.js` | 小鎮有哪些地方（TOWN、PLACES）、每家商店賣什麼（SHOPS）、汽車行、粉圓公仔 |
| `techpark/data.js` | 科技園區：公司、職缺、工作流程、名詞（文字資料） |
| `techpark/pics.js` | 科技園區：零件小圖（SVG） |
| `techpark/techpark.js` | 科技園區：畫面和點擊 |
| `house/ready.js` | 裝潢好的大房子 |
| `dept/stores.js` | 百貨公司：每層樓的店和商品（DEPT）、公園設施 |
| `petpark/gear.js` | 寵物專用用品和飼料（在寵物店賣） |
| `town/town.js` | 小鎮首頁：畫地圖格子、點地方打開哪裡（townAct）、空地蓋房子 |
| `town/map.js` | 城市地圖：路、走路、縮放、聖誕老公公、和朋友一起玩 |
| `town/shop-page.js` | 商店頁：打開商店、買東西、買多少 |
| `school/library.js` | 學校圖書館 |
| `town/park.js` | 公園 |
| `school/data.js` | 學校：各教室的內容（課文、保健中心、球場、實驗、電腦、體育…） |
| `talk/data.js` | 對話：商店、職場的對話內容（**很大**，先用 find 找到那一行） |
| `school/talk.js` | 學校：更多對話內容 |
| `talk/talk.js` | 對話：畫面、小測驗、領金幣；汽車小知識 |
| `builder/items.js` | 物品建造所：每樣東西和步驟的文字（MK）、分類 |
| `builder/talk.js` | 物品建造所：對話內容 |
| `builder/icons.js` | 物品建造所：清單上的小圖示 |
| `builder/pics.js` | 物品建造所：每一步的手畫圖（很大，要改圖才開）（**很大**，先用 find 找到那一行） |
| `builder/pics-factory.js` | 物品建造所：工廠新產品（家具、樂器、烘焙、太空綠能，和原有工廠多加的東西）每一步的手畫圖（**很大**，先用 find 找到那一行） |
| `builder/builder.js` | 物品建造所：畫面、動畫、點擊；各地方掛上對話 |
| `school/school.js` | 學校：分頁、教室、作業、點擊 |
| `school/path-data.js` | 升學之路：資料（階段、科目、學群、工作薪水、來源） |
| `school/path.js` | 升學之路：畫面和點擊 |
| `intl/countries.js` | 國際館：26 個完整國家的內容（**很大**，先用 find 找到那一行） |
| `intl/countries-lite.js` | 國際館：169 個簡介版國家（詳細內容在 intl-lite.json） |
| `intl/taiwan.js` | 國際館：台灣 22 縣市的內容 |
| `intl/maps.js` | 國際館：世界地圖、台灣地圖的形狀 |
| `intl/flags.js` | 國際館：國旗（SVG）（**很大**，先用 find 找到那一行） |
| `intl/photos.js` | 國際館：照片對照表（照片在 intl-img/） |
| `intl/intl.js` | 國際館：畫面、地圖、護照章、小測驗、點擊 |
| `town/clicks.js` | 地方頁的點擊總機：先問每一區這是不是它的按鈕 |
| `town/text-en.js` | 醫院、我的店用的英文說明句 |
| `hospital/hospital.js` | 醫院：科別、認識身體 |
| `biz/biz.js` | 我的店：學做生意；銀行 |
| `petroom/petroom.js` | 寵物房：立體房間、用品模型、寵物動作 |
| `house/room.js` | 房子裡面：立體房間的畫法、家具模型 |
| `house/xmas.js` | 聖誕大房子：擺設模型和氣氛 |
| `house/play.js` | 房子裡面：畫房間、佈置、走路、玩家具 |
| `market/market.js` | 農夫市集：賣價、海鮮清單、買賣 |
| `funpark/funpark.js` | 兒童遊樂園：8 種遊戲 |
| `astro/why.js` | 天文館：為什麼（月亮、日食、恐龍…） |
| `astro/astro.js` | 天文館：太陽系、星座、銀河、四季星空、小測驗 |
| `dept/dept.js` | 百貨公司：樓層、逛街、買東西、吃東西 |
| `core/speech.js` | 英文發音：錄音、備用語音、下面的單字泡泡 teach() |
| `farm/farm.js` | 農場：田地、種子、收成、黃金寶石換金幣 |
| `farm/ranch.js` | 牧場：餵動物 |
| `farm/pond.js` | 釣魚池 |
| `farm/feed-all.js` | 牧場：一鍵全部餵飽 |
| `farm/animals.js` | 牧場：加工、選食材、動物商店 |
| `kitchen/dishes.js` | 廚房：所有料理（RECIPES、KC.newR）、各國分類、飲料、世界食材行的食材 |
| `kitchen/pics.js` | 廚房：料理和食材的手畫圖（很大，要改圖才開）（**很大**，先用 find 找到那一行） |
| `farm/ranch-pics.js` | 牧場新動物、野生動物和產品的手畫圖（SVG） |
| `farm/more-animals.js` | 牧場新動物（12 種）、牠們的產品、手作坊、用新產品做的料理 |
| `farm/wild.js` | 野生草原：邀請野生動物、輪流放牧、搖鈴叫回來、觀察筆記 |
| `builder/ingredients.js` | 物品建造所：廚房食材是怎麼來的（KC.mk，會接到 MK 後面） |
| `kitchen/more-dishes.js` | 廚房：海鮮料理、新果汁、田裡能種的食材；把食材放進商店 |
| `kitchen/sea-pics.js` | 海鮮：90 種海鮮的手畫圖（照真的外形畫，魚頭朝左；大比目魚眼睛長在右邊，所以頭朝右）（**很大**，先用 find 找到那一行） |
| `kitchen/seafood.js` | 海鮮：新的海鮮（名字、價錢、常見度）、分類、海鮮料理和料理的圖 |
| `kitchen/kitchen.js` | 廚房：畫面、做料理、買齊食材、背景做菜 |
| `core/town-check.js` | 上線前自動檢查：每樣能買的東西都有地方出現 |
| `petpark/petroom.js` | 寵物房裡：各種寵物需要的環境、新用品模型和玩法 |
| `petpark/petpark.js` | 寵物公園：大廳、把戲、5 個遊戲 |
| `petpark/petkitchen-pics.js` | 寵物廚房：每道料理的圖（用「盤子的樣子」＋「切好的食材」拼出來） |
| `petpark/petkitchen.js` | 寵物廚房：食譜、做飯、餵寵物 |
| `factory/factory.js` | 我的工廠：13 種工廠、產品和原料、產線、訂單 |
| `jobs/data.js` | 工作好好玩：每種職業的內容、關卡設定、資料來源（要加一種職業就改這裡，圖在 jobs/pics.js） |
| `jobs/list.js` | 工作好好玩：產業 → 職缺 → 種類 的清單（還沒做好的職業，在這裡加名字就會出現「之後開放」） |
| `jobs/pics.js` | 工作好好玩：手畫圖（SVG）：人物和制服、上班的地方、麵包 |
| `jobs/games.js` | 工作好好玩：每一種小關卡怎麼玩（JBG.代號），各種職業都可以重複用 |
| `jobs/more.js` | 工作好好玩：老師、導遊、工程師用的小關卡（上課、分披薩、改作業、台灣地圖、數人數）和「哪一種？」配對 |
| `jobs/play.js` | 工作好好玩：後來加的職業共用的小關卡（顧火、開車、塗滿一片、接管子、數錢、對帳、輸送帶、描線、調色、改圖） |
| `jobs/data2.js` | 工作好好玩第二批：廚師、公車司機、農夫、水電師傅、品管員、插畫家、動物保育員、銀行行員（內容、制服、地方的圖、資料來源） |
| `jobs/play2.js` | 工作好好玩：第三批職業的小關卡（照單子做、端盤子、找線索、排書、找人、指揮交通、跟節拍、開飛機） |
| `jobs/data3.js` | 工作好好玩第三批（上）：小兒科醫師、牙醫師、獸醫師、警察、救護員 |
| `jobs/data4.js` | 工作好好玩第三批（下）：機師、火車駕駛、圖書館員、飲料店員、服務生、外送員 |
| `jobs/play3.js` | 工作好好玩：第四批職業的小關卡（釣魚、補中間的畫面、記旋律、排房間、當小老闆） |
| `jobs/data5.js` | 工作好好玩第四批（一）：漁夫、酪農、建築師、木工、油漆師傅、機器人工程師、作業員 |
| `jobs/data6.js` | 工作好好玩第四批（二）：機械維修員、店員、美髮師、郵差、音樂家、記者、動畫師 |
| `jobs/data7.js` | 工作好好玩第四批（三）：飯店櫃台、空服員、科學家、氣象預報員、會計師、小老闆 |
| `jobs/jobs.js` | 工作好好玩：大廳、努力之路、上一天班、下班後、興趣卡、謝謝牆、存檔 |
| `fate/sky-lib.js` | 天文計算小程式庫 Astronomy Engine 2.1.19（MIT，Don Cross），算太陽、月亮、行星在哪裡；不要改 |
| `fate/engine.js` | 命運好好玩：怎麼算（八字六柱、紫微、人類圖、星盤、生肖、靈數、九星、馬雅曆）；只有計算，沒有畫面 |
| `fate/data.js` | 命運好好玩：用生日算的那幾種，每一型的性格、建議、方向（文字都是自己寫的） |
| `fate/data-hd.js` | 命運好好玩：人類圖的類型、做決定的方法、六條爻、九個中心、36 條通道（文字都是自己寫的） |
| `fate/data-play.js` | 命運好好玩：性格小測驗、血型、塔羅、易經、籤的文字（都是自己寫的） |
| `fate/data-more.js` | 命運好好玩：每一種的介紹（是什麼、從哪裡來、怎麼看）、每一型多的說明、大運流年流月的說明（文字都是自己寫的） |
| `fate/data-mb.js` | 命運好好玩：I 型 E 型和 16 型的題目、結果（題目和文字都是自己寫的，不是官方 MBTI 測驗） |
| `fate/data-deep.js` | 命運好好玩：更多說明之一（八字、生肖、靈數、九星、馬雅曆、誕生石）。每一句都對著自己的命盤挑出來用，文字都是自己寫的 |
| `fate/data-deep2.js` | 命運好好玩：更多說明之二（紫微斗數、人類圖、星盤）。每一句都對著自己的命盤挑出來用，文字都是自己寫的 |
| `fate/fate.js` | 命運好好玩：大廳、輸入生日、總覽、每一種命盤的頁面、大運、流年、流月 |
| `fate/deep.js` | 命運好好玩：每一種結果的詳細說明。上面一張重點，下面一項一項點開看；每一句都從這個人的命盤挑出來（文字在 data-deep.js、data-deep2.js） |
| `fate/fam.js` | 命運好好玩：家人名單（新增、取名、修改、刪除、切換），登入的家長可以選擇存進自己的帳號 |
| `fate/play.js` | 命運好好玩：動手玩（性格測驗、塔羅、易經、擲筊求籤、星座配對、五行小高手、血型、星空英文） |
| `fate/hd-data.js` | 人類圖學堂：課表、九顆燈、五種類型、權威、六條爻的資料，每一課要用的文字（燈、通道、閘門的個性接著用 data-hd.js 的 FHD…、data-deep2.js 的 FX…） |
| `fate/hd-pics.js` | 人類圖學堂的圖：五個燈籠寶寶（五種類型）、九顆燈和 36 條線的圖、天空的輪盤（都是自己畫的 SVG） |
| `fate/hd.js` | 人類圖學堂：學堂首頁、上課的畫面、玩法和第 1～7 課（文字在 hd-data.js，圖在 hd-pics.js） |
| `fate/hd-more.js` | 人類圖學堂：第 8～13 課、圖鑑、名詞小字典、一步一步讀自己的人類圖 |
| `fate/hd-voice.js` | 人類圖學堂的中文錄音：每一頁自己從頭念到尾，右上角只有一顆按鈕（停／再念一次） |
| `fate/yi-data.js` | 易經學堂：八卦的資料、大自然的圖、每一課的文字 |
| `fate/yi-gua.js` | 易經學堂：六十四卦每一卦的卡片（注音、畫面、古書原文、白話、生活例子、想一想） |
| `fate/yi-yao.js` | 易經學堂：三百八十四爻，加上用九、用六。每一卦一行，從最下面的初爻開始，一條一段：爻辭原文/白話 |
| `fate/yi.js` | 易經學堂：學堂首頁、每一課怎麼玩（文字和圖在 yi-data.js） |
| `fate/yi-more.js` | 易經學堂：L4～L11 的課、六十四卦卡片（資料在 yi-gua.js） |
| `fate/yi-voice.js` | 易經學堂的中文錄音：每一頁自己從頭念到尾，右上角只有一顆按鈕（停／再念一次） |
| `fate/zw-data.js` | 紫微學堂：課表、14 顆主星和 12 宮的資料、每一課要用的文字（星星的個性接著用 data.js 的 FZW、data-deep2.js 的 FXZW） |
| `fate/zw-pics.js` | 紫微學堂的圖：14 顆主星的人物、星空、十二個房間（都是自己畫的 SVG） |
| `fate/zw.js` | 紫微學堂：學堂首頁、上課的畫面、玩法和第 1～6 課（文字在 zw-data.js，圖在 zw-pics.js） |
| `fate/zw-more.js` | 紫微學堂：第 7～13 課、星星圖鑑、名詞小字典、一步一步讀自己的命盤 |
| `fate/zw-voice.js` | 紫微學堂的中文錄音：每一頁自己從頭念到尾，右上角只有一顆按鈕（停／再念一次） |
| `fate/nu-data.js` | 生命靈數學堂：課表、九個數字寶寶、練習用的人物、每一課要用的文字（每一號的長說明接著用 data.js 的 FNUM、data-deep.js 的 FX…） |
| `fate/nu-pics.js` | 生命靈數學堂的圖：十二個數字寶寶、彈珠、九宮格、九年的輪子（都是自己畫的 SVG） |
| `fate/nu.js` | 生命靈數學堂：學堂首頁、上課的畫面、玩法和第 1～5 課（文字在 nu-data.js，圖在 nu-pics.js） |
| `fate/nu-more.js` | 生命靈數學堂：第 6～13 課、數字圖鑑、名詞小字典、一步一步看自己的生命靈數 |
| `fate/nu-voice.js` | 生命靈數學堂的中文錄音：每一頁自己從頭念到尾，右上角只有一顆按鈕（停／再念一次） |
| `trip/data.js` | 環遊世界：每一國的行程、行李、紀念品、旅行小知識、資料來源（文字都在這裡） |
| `trip/data2.js` | 環遊世界第二批：台灣、法國、肯亞、墨西哥、澳洲（句子、行程、紀念品、資料來源） |
| `trip/data3.js` | 環遊世界第三批：韓國、越南、印尼、印度、希臘（句子、行程、紀念品、資料來源） |
| `trip/data4.js` | 環遊世界第四批：義大利、英國、加拿大、秘魯、紐西蘭（句子、行程、紀念品、資料來源） |
| `trip/data5.js` | 環遊世界第五批：美國、德國、西班牙、中國、菲律賓、新加坡、泰國、南非（句子、行程、紀念品、資料來源） |
| `trip/pics.js` | 環遊世界：手畫小圖（行李、紀念品、挖到的寶物、象形文字、動物） |
| `trip/pics2.js` | 環遊世界第二批的手畫小圖（紀念品、非洲動物、海底動物、夜市獎品） |
| `trip/pics3.js` | 環遊世界第三批的手畫小圖（紀念品、木偶、紅毛猩猩） |
| `trip/pics4.js` | 環遊世界第四批的手畫小圖（紀念品、綿羊和牧羊犬、湖裡的東西、河狸、羊駝、奇異鳥、啄羊鸚鵡） |
| `trip/pics5.js` | 環遊世界第五批的手畫小圖（紀念品、動物、小販中心的菜、水果、要分類的垃圾） |
| `trip/games.js` | 環遊世界：遊戲的共用部分，和日本、埃及的當地遊戲（每國 3 個，玩法都不一樣） |
| `trip/games2.js` | 環遊世界：當地遊戲（巴西 3 個、冰島 3 個） |
| `trip/games3.js` | 環遊世界：當地遊戲（法國 3 個、肯亞 3 個） |
| `trip/games4.js` | 環遊世界：當地遊戲（澳洲 3 個、墨西哥 3 個） |
| `trip/games5.js` | 環遊世界：當地遊戲（台灣 3 個） |
| `trip/games6.js` | 環遊世界：當地遊戲（韓國 3 個、越南 3 個） |
| `trip/games7.js` | 環遊世界：當地遊戲（印尼 3 個、印度 3 個） |
| `trip/games8.js` | 環遊世界：當地遊戲（希臘 3 個） |
| `trip/games9.js` | 環遊世界：當地遊戲（義大利 3 個、英國 3 個） |
| `trip/games10.js` | 環遊世界：當地遊戲（加拿大 3 個、秘魯 3 個） |
| `trip/games11.js` | 環遊世界：當地遊戲（紐西蘭 3 個） |
| `trip/games12.js` | 環遊世界：當地遊戲（美國 3 個、德國 3 個） |
| `trip/games13.js` | 環遊世界：當地遊戲（西班牙 3 個、中國 3 個） |
| `trip/games14.js` | 環遊世界：當地遊戲（菲律賓 3 個、新加坡 3 個） |
| `trip/games15.js` | 環遊世界：當地遊戲（泰國 3 個、南非 3 個） |
| `trip/trip.js` | 環遊世界：選國家、打包、登機、當地地圖、紀念品、明信片、回家蓋章；和國際館共用地圖、照片、護照 |
| `math/math.js` | 數學好好玩：小鎮上的入口，打開 games/math-fun/（單元和玩法都在那個資料夾） |
| `sci/sci.js` | 自然好好玩：小鎮上的入口，打開 games/sci-fun/（單元和玩法都在那個資料夾） |
| `chem/chem.js` | 化學好好玩：小鎮上的入口，打開 games/chem-fun/（單元和玩法都在那個資料夾） |
| `phys/phys.js` | 物理好好玩：小鎮上的入口，打開 games/phys-fun/（單元和玩法都在那個資料夾） |
| `history/history.js` | 歷史好好玩：小鎮上的入口，打開 games/history-fun/（年代和課程都在那個資料夾） |
| `guwen/voice.js` | 古文好好玩的中文錄音：一篇一包（audio/gw/<篇>.mp3 和 .json），打開那一篇才下載 |
| `guwen/pics.js` | 古文好好玩：手畫小圖（小墨、古人、兔子、樹樁、鸛鳥、樓、太陽…），每一篇都可以拿來組合 |
| `guwen/pics2.js` | 古文好好玩：手畫小圖第二包（動物、植物、船、山、房子、東西）。座標都是「腳踩在 (0,0)」 |
| `guwen/pics3.js` | 古文好好玩：手畫小圖第三包（魚、荷葉、牛、羊、蟬、蜻蜓、龍、大象、鶴、竽、鞋子、瀑布、爆竹、書…）。座標都是「腳踩在 (0,0)」 |
| `guwen/kit.js` | 古文好好玩：每一篇的遊戲都會用到的小工具（點圖、沿著線畫、古文劇場、用用看、小聲音） |
| `guwen/guwen.js` | 古文好好玩：大廳、每一篇的封面、每一關的外框、共用的玩法（聽故事、點燈籠、選一選、背背看）、存檔 |
| `guwen/ear.js` | 古文好好玩：背給小墨聽（錄音背詩，自動核對哪個字沒念到）。聲音只在這台裝置裡比對，不上傳、不存檔 |
| `guwen/base.js` | 古文好好玩・先認識：古文時光機（古是什麼、朝代、五言七言、押韻、古字、字少意思多） |
| `guwen/p-guan.js` | 古文好好玩・古詩：登鸛雀樓（把詩變成圖、一層一層往上爬） |
| `guwen/w-zhu.js` | 古文好好玩・古文：守株待兔（古字演演看、當六天農夫） |
| `guwen/p-e.js` | 古文好好玩・古詩：詠鵝（幫鵝塗顏色、左掌右掌划水找朋友、換你詠一隻動物） |
| `guwen/p-ye.js` | 古文好好玩・古詩：靜夜思（是霜還是月光、舉頭低頭） |
| `guwen/p-chun.js` | 古文好好玩・古詩：春曉（閉著眼睛找鳥叫、數一數掉了幾片花瓣） |
| `guwen/w-mao.js` | 古文好好玩・古文：自相矛盾（古文劇場、用他的矛刺他的盾、找找誰的話打架） |
| `guwen/w-miao.js` | 古文好好玩・古文：揠苗助長（古文劇場、兩塊田的實驗） |
| `guwen/p-min.js` | 古文好好玩・古詩：憫農（太陽爬到頭頂上、一碗飯要做幾件事） |
| `guwen/p-jiang.js` | 古文好好玩・古詩：江雪（讓東西消失、安靜釣魚、藏起來的四個字） |
| `guwen/w-zhou.js` | 古文好好玩・古文：刻舟求劍（古文劇場、寶劍在哪裡） |
| `guwen/w-she.js` | 古文好好玩・古文：畫蛇添足（古文劇場、畫蛇比賽、找出多出來的腳） |
| `guwen/w-hu.js` | 古文好好玩・古文：狐假虎威（古文劇場、森林實驗） |
| `guwen/p-yin.js` | 古文好好玩・古詩：尋隱者不遇（猜猜詩人問什麼、在雲裡找師父） |
| `guwen/p-bai.js` | 古文好好玩・古詩：早發白帝城（一天能走多遠、划船過萬重山） |
| `guwen/p-jue.js` | 古文好好玩・古詩：絕句（照詩畫圖、移動窗戶找風景、對對子） |
| `guwen/w-bang.js` | 古文好好玩・古文：鷸蚌相爭（古文劇場、放開還是不放） |
| `guwen/w-li.js` | 古文好好玩・古文：道邊苦李（古文劇場、當小偵探） |
| `guwen/w-ma.js` | 古文好好玩・古文：塞翁失馬（古文劇場、好事還是壞事） |
| `guwen/p-feng.js` | 古文好好玩・古詩：楓橋夜泊（提燈籠找風景、用哪裡感覺、敲鐘） |
| `guwen/p-xi.js` | 古文好好玩・古詩：題西林壁（繞著山走一圈、退後一步猜東西） |
| `guwen/p-you.js` | 古文好好玩・古詩：遊子吟（一針一針縫衣服、小草和太陽） |
| `guwen/w-xue.js` | 古文好好玩・古文：詠雪（古文劇場、飄飄看比一比、換你說雪像什麼） |
| `guwen/w-lian.js` | 古文好好玩・古文：愛蓮說（節選；幫蓮花長出水面、每一句說的是哪裡、你像哪一種花） |
| `guwen/w-tao.js` | 古文好好玩・古文：桃花源記（節選；划船進桃花林、走過山洞、找桃花源裡的東西） |
| `guwen/p-nan.js` | 古文好好玩・古詩：江南（東西南北找小魚、記住小魚游過的路） |
| `guwen/p-suo.js` | 古文好好玩・古詩：所見（悄悄靠近一隻蟬、先聲音再安靜） |
| `guwen/p-liu.js` | 古文好好玩・古詩：詠柳（用春風剪葉子、猜猜像什麼） |
| `guwen/w-ling.js` | 古文好好玩・古文：掩耳盜鈴（古文劇場、誰聽得到鐘聲） |
| `guwen/w-yu.js` | 古文好好玩・古文：濫竽充數（古文劇場、找出假裝吹竽的人） |
| `guwen/w-lv.js` | 古文好好玩・古文：鄭人買履（古文劇場、開一家鞋店） |
| `guwen/p-chi.js` | 古文好好玩・古詩：敕勒歌（吹風找牛羊、跟著打鼓） |
| `guwen/p-hui.js` | 古文好好玩・古詩：回鄉偶書（什麼變了什麼沒變、找線索） |
| `guwen/p-tan.js` | 古文好好玩・古詩：小池（用放大鏡看小小的東西、帶蜻蜓飛過去） |
| `guwen/w-qi.js` | 古文好好玩・古文：杞人憂天（古文劇場、空氣在哪裡、擔心分類） |
| `guwen/w-long.js` | 古文好好玩・古文：葉公好龍（古文劇場、找出家裡的龍、真的喜歡嗎） |
| `guwen/w-xiang.js` | 古文好好玩・古文：曹沖稱象（古文劇場、用船量出大象有多重） |
| `guwen/p-pu.js` | 古文好好玩・古詩：望廬山瀑布（三千尺有多長、真的還是誇張） |
| `guwen/p-shan.js` | 古文好好玩・古詩：山行（沿著石頭小路上山、把楓葉變紅） |
| `guwen/p-yuan.js` | 古文好好玩・古詩：元日（放爆竹、喝屠蘇、換桃符） |
| `guwen/w-mei.js` | 古文好好玩・古文：望梅止渴（古文劇場、讓口水流出來、帶大家找到水） |
| `guwen/w-bi.js` | 古文好好玩・古文：鑿壁借光（古文劇場、追著光讀書） |
| `guwen/w-oil.js` | 古文好好玩・古文：賣油翁（古文劇場、把油倒進錢孔） |
| `guwen/p-jiu.js` | 古文好好玩・古詩：九月九日憶山東兄弟（少了誰、節日配對） |
| `guwen/p-si.js` | 古文好好玩・古詩：相思（撿紅豆、串一條手鍊） |
| `guwen/p-shi.js` | 古文好好玩・古詩：石灰吟（從石頭變成白牆、石頭說的話） |
| `guwen/w-yg.js` | 古文好好玩・古文：愚公移山（古文劇場、一代一代挖山） |
| `guwen/w-lou.js` | 古文好好玩・古文：陋室銘（古文劇場、小房間找一找、對對子） |
| `guwen/w-ji.js` | 古文好好玩・古文：兒時記趣（古文劇場、蚊子變白鶴、放大鏡） |
| `psy/pics.js` | 心理學好好玩：手畫小圖（問問、小朋友、小東西），每一課都可以拿來組合。座標都是「腳踩在 (0,0)」 |
| `psy/voice.js` | 心理學好好玩的中文錄音：每一頁自己從頭念到尾，右上角只有一顆按鈕（停／再念一次） |
| `psy/psy.js` | 心理學好好玩：大廳、每一課的封面、每一關的外框、共用的玩法（翻頁、猜猜看、小測驗、長條圖）、存檔 |
| `psy/log.js` | 心理學好好玩「我的紀錄」：每玩一次存一筆，可以存很多次，也可以回頭看每一次的結果 |
| `psy/l-base.js` | 心理學好好玩・先認識：心理學是什麼（卡片把戲、分分看、按燈、為什麼要試很多次、研究員的約定） |
| `psy/l-line.js` | 心理學好好玩・第一站：眼睛會騙你（兩條線調到一樣長、拿尺量、圓圈的圖） |
| `psy/l-stroop.js` | 心理學好好玩・第一站：顏色和字打架（看星星按顏色、看字按顏色、比快慢、自動化） |
| `psy/l-change.js` | 心理學好好玩・第一站：哪裡不一樣（兩張圖輪流出現，中間閃一下灰色；注意力手電筒） |
| `psy/l-swit.js` | 心理學好好玩・第一站：一次做兩件事（先按數字再按注音、換來換去按、比快慢） |
| `psy/l-span.js` | 心理學好好玩・第二站：一次記得住幾個（記數字、切成小塊、腦袋裡的小桌子） |
| `psy/l-drm.js` | 心理學好好玩・第二站：記得沒發生的事（看詞、想想有沒有出現過、記憶像拼圖） |
| `psy/l-test.js` | 心理學好好玩・第二站：怎麼記最牢（認識小怪獸、再看一次或考自己、最後一起考、走出一條路） |
| `psy/l-mirror.js` | 心理學好好玩・第二站：鏡子畫星星（手指往上、筆往下，練三次；兩種記憶） |
| `psy/l-face.js` | 心理學好好玩・第三站：臉會說話嗎（猜一張臉、自己拼一張臉、同一張臉不同的事） |
| `psy/l-name.js` | 心理學好好玩・第三站：幫感覺取名字（身體的感覺、從小到大排排看、選名字、說出來）。孩子選的東西完全不存 |
| `psy/l-breath.js` | 心理學好好玩・第三站：身體的慢慢鍵（身體的快快鍵、數心跳、聞花吹蠟燭四次）。心跳只在這次玩的時候用，不存 |
| `psy/l-talk.js` | 心理學好好玩・第三站：誰可以陪我（分石頭、陪伴圈、怎麼開口、可以說的祕密、求助電話）。孩子選的人完全不存 |
| `psy/l-tom.js` | 心理學好好玩・第四站：他知不知道（找球的故事、誰看到了、餅乾盒） |
| `psy/l-asch.js` | 心理學好好玩・第四站：大家都這樣選（自己選線、朋友先選、說真話和道歉、為什麼） |
| `psy/l-by.js` | 心理學好好玩・第四站：有人需要幫忙（大家在想什麼、指定一個人、安全地幫、真的監視器研究） |
| `psy/l-wait.js` | 心理學好好玩・第四站：等一下有兩個（盯著看二十秒、忙二十秒、好等的方法、照實說棉花糖實驗） |
| `psy/l-rule.js` | 心理學好好玩・第五站：猜猜我的規則（數字機器、回頭看、圖形機器、為什麼） |
| `psy/l-luck.js` | 心理學好好玩・第五站：運氣會記得嗎（自己編一排、真的丟一排、連續三次以後、為什麼） |
| `psy/l-plan.js` | 心理學好好玩・第五站：如果，就（會不會忘記、清楚的計畫、做我的卡、習慣要多久） |
| `psy/l-myth.js` | 心理學好好玩・第五站：真的還是假的（翻牌、三個問題、要問幾個人） |
| `psy/l-mine.js` | 心理學好好玩・畢業：我的小研究（選題目、先猜、問三個人以上、看結果、研究員證書）。只記票數，不記名字 |
| `calc/calc.js` | 微積分好好玩：小鎮上的入口，打開 games/calc-fun/（課程都在那個資料夾） |
| `eng/eng.js` | 英文好好玩：小鎮上的入口，打開 games/eng-fun/（單元和玩法都在那個資料夾） |
| `chess/chess.js` | 下棋好好玩：小鎮上的入口，打開 games/chess-fun/（棋和教學都在那個資料夾） |
| `core/start.js` | 大人說明、回樂園按鈕、開始遊戲（一定要放最後一個） |

### 樣式

| 檔案 | 裡面有什麼 |
| --- | --- |
| `core/core.css` | 共用：顏色、按鈕、卡片、上下列 |
| `draw/draw.css` | 畫圖白板 |
| `draw/puzzle.css` | 畫冊和拼圖 |
| `chest/chest.css` | 寶箱 |
| `town/town.css` | 小鎮、商店頁、房子裡面、百貨公司、天文館、科技園區、物品建造所 |
| `farm/farm.css` | 農場、牧場、廚房的基本樣子 |
| `farm/wild.css` | 牧場新動物、手作坊、一鍵餵飽、野生草原的樣子 |
| `core/dialog.css` | 對話框、提示、小螢幕調整 |
| `hospital/hospital.css` | 醫院 |
| `biz/biz.css` | 我的店、銀行 |
| `funpark/funpark.css` | 兒童遊樂園 |
| `town/map.css` | 城市地圖、聖誕節 |
| `petpark/petpark.css` | 寵物公園、寵物廚房 |
| `petroom/petroom.css` | 寵物房 |
| `school/school.css` | 學校 |
| `school/path.css` | 升學之路 |
| `jobs/jobs.css` | 工作好好玩 |
| `fate/fate.css` | 命運好好玩 |
| `fate/hd.css` | 人類圖學堂 |
| `fate/yi.css` | 易經學堂 |
| `fate/zw.css` | 紫微學堂 |
| `guwen/guwen.css` | 古文好好玩 |
| `fate/nu.css` | 生命靈數學堂 |
| `psy/psy.css` | 心理學好好玩 |
| `trip/trip.css` | 環遊世界：大廳、打包、登機證、遊戲畫面、明信片、相簿 |
<!-- 檔案表結束 -->

## 易經學堂的中文錄音

- 學堂每一頁打開就自己從頭念到尾，念到哪一塊，那一塊就變黃色；同一頁有新的字（答對的說明、下一題、打開「更多」）只念新的。右上角只有一顆按鈕：在念就停（以後也不自己念，記在 `kg_yv`），沒在念就從頭念，以後每一頁又會自己念。播的是 `audio/yi/<包>.mp3` 裡錄好的聲音：一課一包（`L1`）、一張卡一包（`c19`）、首頁 `H`、每張卡共用的句子 `Y`。打開那一課或那張卡才下載。
- `<包>.mp3` 是很多句接在一起，`idx.json` 記每一句在哪裡：`{ 包: { 句子的代號: [從第幾個位元組, 多長] } }`。代號由 `yvKey(句子)` 算出來，所以**改了學堂的任何文字，那一句就要重錄**，不然會退回裝置自己的聲音。
- 聲音是「聲音 C」（使用者 2026-12-25 選的）：電腦合成的台灣腔女聲，用 BreezyVoice（MediaTek Research，Apache-2.0）照 Common Voice zh-TW（CC0）一位志工的錄音學說話。念法先用教育部《重編國語辭典修訂本》和自己校對的破音字表查好，少見字、破音字換成同音的常用字再念。其他地方要錄中文，也用這個聲音。
- 重錄的程式和步驟放在專案資料夾 `art-town/tw-voice/voice-c/`。`fate/yi-voice.js` 最後的 `YVV` 是錄音的版本，重錄以後會自動換。

## 紫微學堂的中文錄音

- 每一頁打開就自己從頭念到尾，念到哪一塊，那一塊就加上橘黃色的框（底色和字的顏色不變，才看得清楚）；同一頁有新的字（答對的說明、下一題、打開「更多」）只念新的。右上角只有一顆按鈕：在念就停（以後也不自己念，記在 `kg_yv`，跟易經學堂同一個設定），沒在念就從頭念。包還沒錄好的那一頁，不會出現按鈕。
- 播的是 `audio/zw/<包>.mp3`：一課一包（`Z1`…）、首頁和圖鑑 `H`、小字典 `W`、每顆主星 `S0`～`S13`、每一宮 `P0`～`P11`、小星星和貼紙 `X`、看我的命盤 `M`。打開那一頁才下載。`idx.json` 記每一句在哪裡：`{ 包: { 句子的代號: [從第幾個位元組, 多長] } }`。
- 代號由 `zvKey(句子)` 算出來，所以**改了學堂的任何文字，那一句就要重錄**。看我的命盤是跟著生日組出來的句子，找不到整句，就拆成逗號一段一段來接（`zvUnits`）；沒有錄音的字會在 console 寫「沒有錄音」。
- 聲音是「聲音 C」（使用者 2026-12-25 選的）：電腦合成的台灣腔女聲，用 BreezyVoice（MediaTek Research，Apache-2.0）照 Common Voice zh-TW（CC0）一位志工的錄音學說話。念法先查教育部《重編國語辭典修訂本》，再加自己校對的破音字表（天相 ㄒㄧㄤˋ、道藏 ㄗㄤˋ、煞星 ㄕㄚˋ…）。
- 重錄的程式和步驟放在專案資料夾 `art-town/tw-voice/voice-c/` 和 `art-town/ziwei/rec/`。`fate/zw-voice.js` 的 `ZVV` 是錄音的版本，重錄以後會自動換。
