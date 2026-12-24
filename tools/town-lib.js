/* 畫畫小鎮的程式拆成很多小檔（games/art-town/<區>/…），這裡把它們讀進來、接起來。
   town.js（更新指紋、檢查、做試玩版）和 check-art-town.js（上線前檢查）都用這一支。 */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const TOWN = path.join(__dirname, '..', 'games', 'art-town');
const JS = /'([\w\/.-]+\.js)\?v=([0-9a-f]{10})'/g, CSS = /<link rel="stylesheet" href="([\w\/.-]+\.css)\?v=([0-9a-f]{10})">\n?/g;
const LOADER = /<script>\n\/\* 把每一區的程式檔[\s\S]*?<\/script>/;
const sum = buf => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 10);
function readTown(dir = TOWN) {
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const list = re => [...html.matchAll(re)].map(m => { const p = path.join(dir, m[1]), buf = fs.existsSync(p) ? fs.readFileSync(p) : null; return { f: m[1], v: m[2], now: buf && sum(buf), text: buf ? buf.toString('utf8') : '' }; });
  return { dir, html, js: list(JS), css: list(CSS), split: LOADER.test(html) };
}
/* 接起來的程式：跟瀏覽器裡 index.html 的載入程式做的一模一樣 */
const joined = t => '{\n' + t.js.map(x => x.text).join('') + '}\n//# sourceURL=art-town.js';
/* 全部塞回一個 html（給 jsdom 檢查用，不是給孩子玩的） */
function single(t) {
  if (!t.split) return t.html; // 舊版：本來就只有一個檔
  return t.html.replace(CSS, (m, f) => '<style>\n' + t.css.find(x => x.f === f).text + '</style>\n').replace(LOADER, () => '<script>\n' + joined(t).replace(/<\/script/gi, '<\\/script') + '\n</script>');
}
/* 接起來之後的第幾行 → 哪個檔的第幾行（瀏覽器的錯誤訊息寫 art-town.js:行） */
function where(t, line) { let at = 2; for (const x of t.js) { const n = x.text.split('\n').length - 1; if (line < at + n) return { f: x.f, line: line - at + 1 }; at += n; } return null; }
module.exports = { TOWN, readTown, joined, single, where, sum, JS, CSS, LOADER };
