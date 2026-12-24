/* 上線前檢查「大家來找找」的題庫：每一種「不一樣」真的會改到圖、說明齊全、每個難度都出得了題 */
const fs = require('fs'), path = require('path');
globalThis.window = {}; (0, eval)(fs.readFileSync(path.join(__dirname, '../games/find/pics.js'), 'utf8'));
const A = window.FIND_PICS, bad = [], ids = new Set();
for (const a of A) {
  if (ids.has(a.id)) bad.push('代號重複 ' + a.id); ids.add(a.id);
  for (const [part, x, y, o, t] of a.v) {
    const at = `${a.n}／${part}`;
    if (!part || !x || !y || x === y || ![1, 2, 3].includes(t)) bad.push('說明或難度不對 ' + at);
    for (const k in o) if (!(k in a.def)) bad.push(`${at} 用了沒有的設定 ${k}`);
    a.pals.forEach((p, i) => { const s = a.d(p, a.def), d = a.d(p, { ...a.def, ...o }); if (s === d) bad.push(`${at} 配色 ${i} 兩張一模一樣`); if (/undefined|NaN/.test(s + d)) bad.push(`${at} 圖有錯`); });
  }
}
for (const t of [1, 2, 3]) if (A.filter(a => a.v.some(v => v[4] === t)).length < 7) bad.push(`難度 ${t} 的圖不到 7 種，一回合會重複`);
/* 朗讀：遊戲會說的每一句都要有錄音 */
const V = fs.readFileSync(path.join(__dirname, '../games/find/voice.js'), 'utf8'), MAP = eval('(' + V.match(/const MAP = (\{[\s\S]*?\n\});/)[1] + ')'), dir = path.join(__dirname, '../games/find/audio/');
const need = ['找到了！', '在這裡！', '這張和大家一樣喔，再找找看！'];
for (const a of A) { need.push(`哪一${a.u}${a.n}和大家不一樣？`); for (const v of a.v) if (v[4] < 3) need.push(`提示：比一比「${v[0]}」。`, ...[v[1], v[2]].map(s => '只有這一張，' + s.replace('只有', '是') + '。')); }
for (const t of new Set(need)) if (!MAP[t]) bad.push('沒有錄音：' + t);
for (const k of new Set(Object.values(MAP))) if (!fs.existsSync(dir + k + '.mp3')) bad.push('缺音檔 ' + k + '.mp3');
console.log(bad.length ? '❌\n' + bad.join('\n') : `✅ ${A.length} 種圖、${A.reduce((n, a) => n + a.v.length, 0)} 種不一樣`);
process.exit(bad.length ? 1 : 0);
