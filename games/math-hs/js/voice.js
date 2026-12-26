/* 【voice.js】自己念每一頁：錄好的小段（voice/idx.js 是目錄，voice/p*.json 是錄音包）接起來念。沒有錄音就不出聲，也不用裝置內建的聲音 */
{
const V = window.MHV || null, { $, cfg } = MH, NUMR = /^[零一二三四五六七八九十百千萬億兆點]+$/;
let ac = null, AU = null, tok = 0; const packs = {}, cache = {};
const VOX = location.hostname === 'biancaliu.github.io' ? '/kids-games-audio/games/math-hs/' : ''; // 朗讀檔在第二個網站（說明在 kids-games 的 README「朗讀檔放在哪裡」）；試玩版和自己電腦上用旁邊的 voice/
/* 數字：0～99 是一段；更大的用「三百」「四千」「萬」接 */
function numClips(s, has) {
  if (has(s)) return [s]; if (!/[十百千萬億兆點]/.test(s)) return [...s]; const o = []; let tail = ''; const pt = s.indexOf('點'); if (pt >= 0) { tail = s.slice(pt + 1); s = s.slice(0, pt); }
  for (const u of ['兆', '億', '萬']) { const y = s.indexOf(u); if (y > 0) { o.push(...numClips(s.slice(0, y), has), u); s = s.slice(y + 1); } }
  while (s) { let m; if (has(s)) { o.push(s); break; } if (m = s.match(/^.[千百]/)) { o.push(m[0]); s = s.slice(2); } else { const w = s[0]; o.push(w); s = s.slice(1); if (w !== '零' && s && !/^[零千百]/.test(s)) { o.push(s); break; } } }
  if (pt >= 0) { o.push('點'); o.push(...tail); } return o;
}
/* 一句話 → 要播的錄音：能用長的就用長的（例如「二 分之 一」整段錄過，就不拆） */
function plan(t, has) {
  const S = MH.speak(t), o = []; let i = 0;
  while (i < S.length) { let n = 0; for (let j = Math.min(S.length, i + 18); j > i; j--) { let ok = 1; for (let k = i; k < j - 1; k++) if (S[k].p) { ok = 0; break; } if (ok && has(S.slice(i, j).map(x => x.t).join(' '))) { n = j - i; break; } }
    if (n) { o.push([S.slice(i, i + n).map(x => x.t).join(' '), S[i + n - 1].p]); i += n; continue; }
    const x = S[i++]; if (NUMR.test(x.t)) numClips(x.t, has).forEach((c, k, a) => o.push([c, k < a.length - 1 ? -1 : x.p])); else o.push([x.t, x.p]); }
  return o;
}
MH.vplan = plan; MH.numClips = numClips;
function hush() { tok++; if (AU) AU.forEach(s => { try { s.stop(); } catch (e) {} }); AU = null; }
MH.hush = hush; MH.hasVoice = !!V; if (!V) MH.say = () => {};
else {
  const has = k => V[k] != null, ctx = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  const buf = async k => { if (cache[k]) return cache[k]; const [p, i] = V[k]; packs[p] = packs[p] || fetch(VOX + 'voice/p' + p + '.json').then(r => { if (!r.ok) throw 0; return r.json(); }).catch(e => { delete packs[p]; throw e; }); const b = atob((await packs[p])[i]), u = new Uint8Array(b.length); for (let j = 0; j < b.length; j++) u[j] = b.charCodeAt(j); return cache[k] = await new Promise((ok, no) => ctx().decodeAudioData(u.buffer, ok, no)); };
  const GAP = { '-1': -.06, 0: -.03, 1: .16, 2: .42 };
  MH.say = async L => {
    hush(); const me = tok, A = [].concat(L).filter(Boolean).map(t => plan(t, has)).filter(p => p.length && p.every(x => has(x[0]))); MH.say.last = A; if (!A.length) return;
    A.forEach(p => p[p.length - 1][1] = 2); const P = A.flat();
    try { const c = ctx(), B = P.map(x => buf(x[0]).catch(() => null)); let at = 0; AU = [];
      for (let i = 0; i < P.length; i++) { const b = await B[i]; if (me !== tok) return; if (!b) continue; const s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); at = Math.max(at, c.currentTime + .03); s.start(at); AU.push(s); at += b.duration + GAP[P[i][1]]; } MH.say.end = at; } catch (e) {}
  };
  /* 每一頁要念什麼：標題、題目、選項 */
  const page = () => { const c = MH.play && MH.play.cur; if (c) { const q = c.q, p = q.p; if (c.w && c.w.words) return [q.t, ...c.w.words()]; return [q.t, q.q].concat(q.w === 'pick' ? [...document.querySelectorAll('#host [data-o]')].map(b => p.o[b.dataset.o]).map(o => o.h || (typeof o === 'string' ? o : '')) : q.w === 'sort' ? p.items.map(x => x.t) : []); } return [...document.querySelectorAll('.stage.mid h2,.stage.mid p:not(.gain),.intro h2,.intro p')].map(x => x.textContent); };
  MH.readPage = () => MH.say(page()); MH.readFb = t => MH.say(t);
  addEventListener('pointerdown', () => { try { ctx(); } catch (e) {} }, { capture: true }); addEventListener('kgrest', hush); document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
}
}
