#!/usr/bin/env node
/* 畫畫小鎮上線前的自動檢查（每次推 games/art-town/ 之前跑一次）
   用法：cd tools && npm install && node check-art-town.js [../games/art-town/index.html]
   1. 呼叫頁面裡的 window.townCheck()：每家商店、百貨公司每一樣能買的東西，買了都要有地方出現
      （菜籃、廚房、房子的「買的」、寵物房要有立體圖、寵物吃的、牧場），寵物房真的畫一次看每樣都在。
   2. 真的到每家商店點「買」：買到的數量要增加；寵物房用品要真的出現在寵物房裡。
   3. 每樣東西和寵物房動作都要有錄好的美式發音 audio/<代號>.mp3（缺的只列警告，手機上會沒聲音）。
   有問題就印出來、結束代碼 1，不要推上去。 */
const fs = require('fs'), path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');
const file = path.resolve(process.argv[2] || path.join(__dirname, '..', 'games', 'art-town', 'index.html'));
const audioDir = path.join(path.dirname(file), 'audio');
const vc = new VirtualConsole(), pageErrors = [];
vc.on('jsdomError', e => { const m = String((e && e.message) || e); if (!/Not implemented/.test(m)) pageErrors.push(m.slice(0, 300)); });
const dom = new JSDOM(fs.readFileSync(file, 'utf8'), {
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
  for (const k of new Set(gear)) if (!inRoom.has(k)) bad.push(`寵物房用品 ${k} 買了，但寵物房裡看不到`);
  // 3. 發音
  if (fs.existsSync(audioDir)) { const miss = r.sayKeys.filter(k => !fs.existsSync(path.join(audioDir, k + '.mp3'))); if (miss.length) warn.push(`沒有錄好的發音（${miss.length} 個）：${miss.slice(0, 40).join(', ')}${miss.length > 40 ? '…' : ''}`); }
  if (pageErrors.length) bad.push(...pageErrors.map(e => '頁面錯誤：' + e));
  console.log(`檢查 ${r.items} 樣商品（${Object.entries(r.kinds).map(([k, n]) => k + ' ' + n).join('、')}），真的買了 ${bought} 樣，寵物房看到 ${inRoom.size} 樣用品`);
  for (const x of warn) console.log('⚠️ ' + x);
  for (const x of bad) console.log('❌ ' + x);
  console.log(bad.length ? `❌ 有 ${bad.length} 個問題，先修好再上線` : '✅ 全部通過');
  process.exit(bad.length ? 1 : 0);
})();
