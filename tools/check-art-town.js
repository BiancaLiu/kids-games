#!/usr/bin/env node
/* 畫畫小鎮上線前的自動檢查（每次推 games/art-town/ 之前跑一次）
   用法：cd tools && npm install && node check-art-town.js [../games/art-town/index.html]
   0. 每個小檔的指紋、清單、語法都對（tools/town.js lint）；然後把小檔接起來，像瀏覽器一樣執行。
   1. 呼叫頁面裡的 window.townCheck()：每家商店、百貨公司每一樣能買的東西，買了都要有地方出現
      （菜籃、廚房、房子的「買的」、寵物房要有立體圖、寵物吃的、牧場），寵物房真的畫一次看每樣都在。
   2. 真的到每家商店點「買」：買到的數量要增加；寵物房用品要真的出現在寵物房裡。
   2b. 每一間寵物房都打開看，寵物公園每個遊戲簡單、挑戰都真的玩完；寵物廚房每道食譜都真的買、做、餵。
   3. 每樣東西和寵物房動作都要有錄好的美式發音 audio/<代號>.mp3（缺的只列警告，手機上會沒聲音）。
   有問題就印出來、結束代碼 1，不要推上去。 */
const fs = require('fs'), path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');
const { readTown, single, TOWN } = require('./town-lib.js'), { lint } = require('./town.js');
const file = path.resolve(process.argv[2] || path.join(__dirname, '..', 'games', 'art-town', 'index.html'));
const audioDir = path.join(path.dirname(file), 'audio');
const town = readTown(path.dirname(file)), lintBad = path.dirname(file) === TOWN ? lint(true) : [];
if (lintBad.length) { lintBad.forEach(x => console.log('❌ ' + x)); process.exit(1); }
const vc = new VirtualConsole(), pageErrors = [];
vc.on('jsdomError', e => { const m = String((e && e.message) || e); if (!/Not implemented/.test(m)) pageErrors.push(m.slice(0, 300)); });
const dom = new JSDOM(path.basename(file) === 'index.html' ? single(town) : fs.readFileSync(file, 'utf8'), {
  url: 'https://biancaliu.github.io/kids-games/games/art-town/', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc,
  beforeParse(w) {
    w.localStorage.setItem('kg_coins', '99999999');
    w.HTMLMediaElement.prototype.play = () => Promise.resolve(); w.HTMLMediaElement.prototype.pause = () => {};
    w.speechSynthesis = { speak() {}, cancel() {}, resume() {}, getVoices() { return []; }, addEventListener() {} }; w.SpeechSynthesisUtterance = function () {};
    w.Element.prototype.scrollIntoView = function () {}; w.scrollTo = () => {};
    const ctx = new Proxy({}, { get(t, k) { if (k in t) return t[k]; if (k === 'getImageData') return () => ({ data: new Uint8ClampedArray(4) }); if (k === 'measureText') return () => ({ width: 10 }); if (/^create(Linear|Radial)Gradient$|^createPattern$/.test(k)) return () => ({ addColorStop() {} }); return () => {}; }, set(t, k, v) { t[k] = v; return true; } });
    w.HTMLCanvasElement.prototype.getContext = () => ctx; w.HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
    w.AudioContext = function () { const n = () => ({ connect() {}, start() {}, stop() {}, frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {} } }); return { createOscillator: n, createGain: n, destination: {}, currentTime: 0, resume() {} }; };
    w.matchMedia = () => ({ matches: false, addListener() {}, addEventListener() {} });
    w.fetch = () => Promise.reject(new Error('offline'));
  }
});
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  await sleep(2500);
  const w = dom.window, doc = w.document, bad = [], warn = [];
  if (typeof w.townCheck !== 'function') { console.log('❌ 頁面裡沒有 window.townCheck，不能檢查'); process.exit(1); }
  // 1. 資料檢查
  const r = w.townCheck(); bad.push(...r.problems); warn.push(...r.warnings);
  // 2. 真的去買
  const world = () => JSON.parse(w.localStorage.getItem('kg_world') || '{}');
  const count = (wd, kind, k) => kind === 'c' ? (wd.basket || {})[k] || 0 : kind === 'g' ? (wd.pantry || {})[k] || 0 : (wd.things || {})[k] || 0;
  const click = el => el.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
  let bought = 0; const gear = [];
  for (const id of r.shops) {
    try { w.openShop(id); } catch (e) { bad.push(`打不開商店 ${id}：${e.message}`); continue; }
    for (const b of [...doc.querySelectorAll('#placeView [data-buy]')]) {
      const k = b.dataset.buy, it = r.items_[id] && r.items_[id][k]; if (!it || it.kind === 'a') continue;
      const btn = doc.querySelector(`#placeView [data-buy="${k}"]`); if (!btn) continue;
      const before = count(world(), it.kind, k); click(btn); await sleep(5); bought++;
      const after = count(world(), it.kind, k);
      if (after <= before) bad.push(`商店 ${id} 買「${it.zh}」(${k}) 後沒有存起來`);
      if (it.kind === 'h' && k !== 'bedding') gear.push(k);
    }
  }
  const W = world(); W.animals = W.animals || []; if (!W.animals.some(a => a.k === 'ham')) W.animals.push({ id: 'a_check', k: 'ham', at: Date.now() }); w.localStorage.setItem('kg_world', JSON.stringify(W));
  try { w.openPetRoom(); } catch (e) { bad.push('寵物房打不開：' + e.message); }
  const inRoom = new Set([...doc.querySelectorAll('#tankSvg .pg')].map(g => g.dataset.k));
  for (const t of (r.prTypes || [])) { // 每一間寵物房都看（貓跳台、狗屋這類專用用品放在自己那一間）
    const tab = doc.querySelector(`#petRoom [data-prroom="${t}"]`); if (!tab) { bad.push(`寵物房沒有 ${t} 這一間`); continue; }
    try { click(tab); await sleep(5); } catch (e) { bad.push(`寵物房 ${t} 打不開：${e.message}`); continue; }
    doc.querySelectorAll('#tankSvg .pg').forEach(g => inRoom.add(g.dataset.k));
    if (!doc.querySelector('#ppHab .pphabs button')) bad.push(`寵物房 ${t}：沒有「需要什麼」檢查表`);
  }
  // 2a. 學校每一個分頁都打得開；圖書館要有字，每個國家（簡介版也是）都找得到
  let libWords = 0;
  try {
    w.openSchool();
    for (const t of [...doc.querySelectorAll('.sctabs button')].map(b => b.dataset.sctab)) { const n = pageErrors.length, b = doc.querySelector(`.sctabs [data-sctab="${t}"]`); click(b); await sleep(5); if (pageErrors.length > n || !doc.querySelector('#scBody').textContent.trim()) bad.push(`學校的 ${t} 分頁打不開`); if (doc.querySelector('#scReadAll')) { libWords = Math.max(libWords, doc.querySelectorAll('#scBody .scw [data-say]').length); warnLib(); } }
    if (!libWords) bad.push('學校圖書館沒有單字');
  } catch (e) { bad.push('學校打不開：' + e.message); }
  function warnLib() { const L = [...doc.querySelectorAll('#scBody .scw [data-say]')], blank = L.filter(x => !x.dataset.en || /undefined/.test(x.outerHTML)); if (blank.length) bad.push(`學校圖書館有 ${blank.length} 個空白的字：${blank.slice(0, 5).map(x => x.dataset.say).join('、')}`); const miss = [...new Set(L.map(x => x.dataset.say))].filter(k => !fs.existsSync(path.join(audioDir, k + '.mp3'))); if (miss.length && fs.existsSync(audioDir)) warn.push(`圖書館沒有錄好的發音（${miss.length} 個）：${miss.slice(0, 20).join(', ')}`); }
  // 2b. 寵物公園：每個遊戲簡單、挑戰都真的玩完（自動玩、時間快轉），也試把戲
  let parkPlayed = 0;
  if (r.ppGames && w.openPetPark) {
    w.ppTest.fast(true);
    for (const lv of ['easy', 'hard']) for (const g of r.ppGames) {
      w.localStorage.setItem('kg_pp_lv', JSON.stringify(lv));
      try { w.openPetPark(); } catch (e) { bad.push('寵物公園打不開：' + e.message); break; }
      const go = doc.querySelector(`#ppark [data-pp="go:${g}"]`); if (!go) { bad.push(`寵物公園沒有 ${g} 遊戲`); continue; }
      click(go); let n = 0; while (!doc.querySelector('#ppark .ppend') && n++ < 600) await sleep(50);
      if (doc.querySelector('#ppark .ppend')) parkPlayed++; else bad.push(`寵物公園 ${g}（${lv}）：玩不完（${JSON.stringify(Object.assign({}, w.ppTest.st() || {}, { objs: undefined, pets: undefined, pet: undefined }))}）`.slice(0, 300));
    }
    w.ppTest.fast(false);
    try { w.openPetPark(); const t = doc.querySelector('#ppark [data-pp="trick:spin"]'); if (!t) bad.push('寵物公園沒有把戲按鈕'); else { click(t); await sleep(50); } } catch (e) { bad.push('寵物公園把戲壞了：' + e.message); }
  }
  // 2c. 寵物廚房：每道食譜都買齊食材、先放一次不安全的、做好、餵給寵物
  let cooked = 0;
  if (r.pkRecipes && w.openPetKitchen) {
    const W2 = world(); for (const k of ['dog', 'cat', 'rabbit', 'ham', 'hedgehog', 'turtle', 'parrot', 'pony']) if (!W2.animals.some(a => a.k === k)) W2.animals.push({ id: 'chk_' + k, k, at: Date.now() }); w.localStorage.setItem('kg_world', JSON.stringify(W2));
    for (const id of r.pkRecipes) {
      try { w.openPetKitchen(); } catch (e) { bad.push('寵物廚房打不開：' + e.message); break; }
      let card = null; for (const pk of [...doc.querySelectorAll('#pkit [data-pk^="pet:"]')].map(t => t.dataset.pk)) { const tab = doc.querySelector(`#pkit [data-pk="${pk}"]`); if (!tab) continue; click(tab); await sleep(5); card = doc.querySelector(`#pkit [data-pk="buy:${id}"],#pkit [data-pk="cook:${id}"]`); if (card) break; }
      if (!card) { bad.push(`寵物廚房找不到食譜 ${id}`); continue; }
      if (card.dataset.pk.startsWith('buy:')) { click(card); await sleep(20); const ok = doc.querySelector('#dlgCard button[data-i="0"]'); if (ok) click(ok); await sleep(30); }
      const cook = doc.querySelector(`#pkit [data-pk="cook:${id}"]`); if (!cook) { bad.push(`寵物廚房 ${id}：買了食材還是不能做`); continue; }
      const before = (world().petfood || {})[id] || 0; click(cook); await sleep(5);
      const x = w.pkTest.bad(); if (x) { click(x); await sleep(5); if (w.pkTest.st().inBowl.length) bad.push(`寵物廚房 ${id}：不安全的食材也放進碗裡了`); }
      let n = 0; while (w.pkTest.st() && w.pkTest.st().step !== 'done' && n++ < 20) { const y = w.pkTest.next(); if (!y) break; click(y); await sleep(5); }
      if (((world().petfood || {})[id] || 0) !== before + 1) { bad.push(`寵物廚房 ${id}：做完沒有存起來`); continue; }
      const give = w.pkTest.next(); if (give) { click(give); await sleep(5); if (((world().petfood || {})[id] || 0) !== before) bad.push(`寵物廚房 ${id}：餵了沒有扣掉`); } else bad.push(`寵物廚房 ${id}：沒有寵物可以餵`);
      cooked++;
    }
  }
  for (const k of new Set(gear)) if (!inRoom.has(k)) bad.push(`寵物房用品 ${k} 買了，但寵物房裡看不到`);
  // 3. 發音
  if (fs.existsSync(audioDir)) { const miss = r.sayKeys.filter(k => !fs.existsSync(path.join(audioDir, k + '.mp3'))); if (miss.length) warn.push(`沒有錄好的發音（${miss.length} 個）：${miss.slice(0, 40).join(', ')}${miss.length > 40 ? '…' : ''}`); }
  if (pageErrors.length) bad.push(...pageErrors.map(e => '頁面錯誤：' + e));
  console.log(`檢查 ${r.items} 樣商品（${Object.entries(r.kinds).map(([k, n]) => k + ' ' + n).join('、')}），真的買了 ${bought} 樣，寵物房看到 ${inRoom.size} 樣用品，圖書館 ${libWords} 個字${r.ppGames ? `，寵物公園玩完 ${parkPlayed} 次` : ''}${r.pkRecipes ? `，寵物廚房做好 ${cooked} 道` : ''}`);
  for (const x of warn) console.log('⚠️ ' + x);
  for (const x of bad) console.log('❌ ' + x);
  console.log(bad.length ? `❌ 有 ${bad.length} 個問題，先修好再上線` : '✅ 全部通過');
  process.exit(bad.length ? 1 : 0);
})();
