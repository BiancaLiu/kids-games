#!/usr/bin/env node
/* 畫畫小鎮的小工具（不用安裝任何套件）
   node tools/town.js stamp            改完任何 .js / .css 之後跑：更新 index.html 裡的指紋（?v=）和 README.md 的檔案表
   node tools/town.js lint             檢查：指紋、每個檔都在清單上、每個檔的語法
   node tools/town.js where 5321       瀏覽器說 art-town.js 第 5321 行有錯 → 是哪個檔的第幾行
   node tools/town.js find 臭豆腐      這個字在哪個檔的第幾行（圖檔的長行會截短）
   node tools/town.js preview 資料夾   做一份私人試玩版（發音打包、先給金幣；不能推上網站） */
const fs = require('fs'), path = require('path'), vm = require('vm');
const { TOWN, readTown, where, JS, CSS } = require('./town-lib.js');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const areas = () => fs.readdirSync(TOWN, { withFileTypes: true }).filter(e => e.isDirectory() && !['audio', 'intl-img'].includes(e.name)).flatMap(e => walk(path.join(TOWN, e.name))).map(f => path.relative(TOWN, f).split(path.sep).join('/'));
const title = x => { const m = x.text.match(/^\/\* 【[^】]+】(.*?) \*\//); return m ? m[1] : ''; };
function readme(t) {
  const rows = L => L.map(x => `| \`${x.f}\` | ${title(x)}${x.text.length > 150000 ? '（**很大**，先用 find 找到那一行）' : ''} |`).join('\n');
  return `<!-- 檔案表開始（stamp 自動產生，請改每個檔第一行的說明） -->\n### 程式（照載入順序）\n\n| 檔案 | 裡面有什麼 |\n| --- | --- |\n${rows(t.js)}\n\n### 樣式\n\n| 檔案 | 裡面有什麼 |\n| --- | --- |\n${rows(t.css)}\n<!-- 檔案表結束 -->`;
}
function stamp() {
  const t = readTown(); let n = 0; const by = Object.fromEntries(t.js.concat(t.css).map(x => [x.f, x]));
  const up = (m, f, v) => { const x = by[f]; if (!x.now) throw new Error('清單上有 ' + f + '，但找不到這個檔'); if (x.now !== v) { n++; console.log('更新 ' + f); } return m.replace('?v=' + v, '?v=' + x.now); };
  const html = t.html.replace(JS, up).replace(CSS, up); if (html !== t.html) fs.writeFileSync(path.join(TOWN, 'index.html'), html);
  const rd = path.join(TOWN, 'README.md'), old = fs.readFileSync(rd, 'utf8'), neu = old.replace(/<!-- 檔案表開始[\s\S]*檔案表結束 -->/, () => readme(t)); if (neu !== old) fs.writeFileSync(rd, neu);
  console.log(n ? `✅ 更新了 ${n} 個指紋` : '✅ 指紋本來就對'); return lint();
}
function lint(quiet) {
  const t = readTown(), bad = [], on = new Set(t.js.concat(t.css).map(x => x.f));
  for (const x of t.js.concat(t.css)) { if (!x.now) bad.push(`清單上有 ${x.f}，但找不到這個檔`); else if (x.now !== x.v) bad.push(`${x.f} 改過了，還沒跑 node tools/town.js stamp（孩子會拿到舊檔）`); if (x.now && !title(x)) bad.push(`${x.f} 第一行沒有說明 /* 【檔名】說明 */`); if (x.now && !/\n$/.test(x.text)) bad.push(`${x.f} 最後要有一個換行`); }
  for (const f of areas()) if (/\.(js|css)$/.test(f) && !on.has(f)) bad.push(`${f} 沒有放進 index.html 的清單，不會載入`);
  for (const x of t.js) try { new vm.Script('{\n' + x.text + '}', { filename: x.f, lineOffset: -1 }); } catch (e) { bad.push(`${x.f} 語法錯誤：${e.message}（${String(e.stack).split('\n')[0]}）`); }
  if (t.js.length && t.js[t.js.length - 1].f !== 'core/start.js') bad.push('core/start.js 一定要是最後一個');
  if (!quiet) { bad.forEach(x => console.log('❌ ' + x)); if (!bad.length) console.log(`✅ ${t.js.length} 個 .js、${t.css.length} 個 .css 都對`); }
  return bad;
}
/* 試玩版：發音要另外放 audio-pack/（打包好的 json），這裡只準備頁面和程式 */
function preview(out, coins = 100000) {
  if (!out) throw new Error('要給資料夾'); const t = readTown(), put = (f, s) => { const p = path.join(out, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
  const { sum } = require('./town-lib.js'), once = (s, a, b) => { if (s.split(a).length !== 2) throw new Error('找不到（或不只一個）：' + a); return s.replace(a, () => b); };
  const v = {}; for (const x of t.js.concat(t.css)) { let s = x.text; if (x.f === 'core/speech.js') s = once(s, 'const AUP = { n: 0, url: {} };', 'const AUP = { n: 8, url: {} };'); v[x.f] = sum(Buffer.from(s)); put(x.f, s); }
  let h = t.html.replace(JS, (m, f) => `'${f}?v=${v[f]}'`).replace(CSS, (m, f) => m.replace(/\?v=\w+/, '?v=' + v[f]));
  h = once(h, '<title>畫畫小鎮</title>', '<title>畫畫小鎮 試玩版</title>'); h = once(h, '<script src="../../cloud/config.js"></script><script src="../../cloud/cloud.js"></script><script src="/kids-games/rest/rest.js"></script>', `<script>try { if (!localStorage.getItem('kg_town_seed')) { localStorage.setItem('kg_coins', String(Math.max(${coins}, JSON.parse(localStorage.getItem('kg_coins') || '0')))); localStorage.setItem('kg_town_seed', '1'); } } catch (e) {}</script>`);
  put('index.html', h); for (const f of ['intl-lite.json']) put(f, fs.readFileSync(path.join(TOWN, f)));
  fs.cpSync(path.join(TOWN, 'intl-img'), path.join(out, 'intl-img'), { recursive: true }); put('audio/silence.mp3', fs.readFileSync(path.join(TOWN, 'audio', 'silence.mp3')));
  console.log('✅ 試玩版放在 ' + out + '；還要放 audio-pack/（p0～p7、pf、pp、ep、kc、in-*）');
}
module.exports = { lint };
if (require.main === module) {
  const [cmd, a, b] = process.argv.slice(2);
  if (cmd === 'stamp') process.exit(stamp().length ? 1 : 0);
  else if (cmd === 'lint') process.exit(lint().length ? 1 : 0);
  else if (cmd === 'where') { const r = where(readTown(), +a); console.log(r ? `${r.f}:${r.line}` : '沒有這一行'); }
  else if (cmd === 'find' && a) { const t = readTown(); for (const x of t.js.concat(t.css)) x.text.split('\n').forEach((l, i) => { const p = l.indexOf(a); if (p >= 0) console.log(`${x.f}:${i + 1}: ${(p > 60 ? '…' : '') + l.slice(Math.max(0, p - 60), p + 100)}`); }); }
  else if (cmd === 'preview') preview(a, b ? +b : undefined);
  else console.log(fs.readFileSync(__filename, 'utf8').match(/\/\*[\s\S]*?\*\//)[0]);
}
