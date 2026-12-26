/* 【guwen/voice.js】古文好好玩的中文錄音：一篇一包（audio/gw/<篇>.mp3 和 .json），打開那一篇才下載 */
/* 每一篇要念的字都寫在 GWP[篇].T、L、W 裡，錄音用「字的內容」當代號（gvKey）。
   改了任何一句，那一句就要重錄，不然會沒有聲音。重錄的程式和步驟放在專案資料夾 art-town/guwen/voice/。
   .json = { 代號: [從第幾個位元組, 多長, 幾秒, [每個字結束在第幾秒]] }，最後一項只有原文才有（念到哪個字，哪個字就亮）。 */
const GV = { p: {}, c: {}, n: 0, url: '', off: null, on: null, t: [], fr: 0, k: 1 };
const GVV = 'e74cd924'; // 錄音的版本，重錄以後會自動換；空的 = 還沒有錄音，字還是會照念的速度一個一個亮
const GVP = ''; // 還沒錄的篇（代號，空格分開），錄好會自動拿掉
const gvHas = k => !!GVV && !GVP.split(' ').includes(k);
const gvKey = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
const gvCln = s => String(s).replace(/<[^>]+>/g, '').replace(/\*\*/g, '').replace(/（[ㄅ-ㄩˊˇˋ˙\s]+）/g, '').trim(); // 要念的字：拿掉標記和注音
const gvLoad = k => !gvHas(k) ? Promise.resolve() : GV.p[k] || (GV.p[k] = Promise.all(['json', 'mp3'].map(t => fetch(`${VOX}audio/gw/${k}.${t}?v=${GVV}`).then(r => { if (!r.ok) throw r.status; return t === 'json' ? r.json() : r.arrayBuffer(); }))).then(([j, b]) => { for (const x in j) GV.c[x] = { b: new Uint8Array(b, j[x][0], j[x][1]), s: j[x][2], w: j[x][3] }; }).catch(e => { delete GV.p[k]; throw e; }));
const gvAuto = () => get('kg_gw_snd', 1) !== 0; // 自動念：這台裝置自己記
function gvStop() { GV.n++; GV.b = false; cancelAnimationFrame(GV.fr); clearTimeout(GV.tm); if (GV.off) { const f = GV.off; GV.off = null; if (AU.src === GV.url) AU.pause(); f(false); } GV.on = null; gvMark(); }
const GVQ = Uint8Array.from(atob('//NAxAAAAANIAAAAAExBTUUzLjEwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/80LEAAAAA0gAAAAATEFNRTMuMTAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA='), c => c.charCodeAt(0)), GVQS = 1152 / 22050; // 一小段安靜的聲音，墊在兩段中間
/* 念一段（或好幾段接著念，中間停 gap 秒）。w(第幾段, 第幾個字)：念到哪個字。→ 念完是 true，被打斷是 false。
   沒有錄音、沒網路、被瀏覽器擋住時不會卡住：照念的速度走完，字還是會一個一個亮 */
async function gvSay(list, o = {}) {
  gvStop(); try { speechSynthesis.cancel(); } catch (e) {} const n = GV.n, L = [].concat(list).map(gvCln).filter(Boolean); if (!L.length) return true; GV.b = true; // GV.b：正在念
  GV.on = o.id != null ? o.id : null; gvMark(); let C = null;
  try { if (GV.pk) await Promise.race([gvLoad(GV.pk), new Promise((_, r) => setTimeout(() => r('slow'), 7000))]); C = L.map(s => GV.c[gvKey(s)]); if (C.some(x => !x) && gvHas('com')) { await Promise.race([gvLoad('com'), new Promise(r => setTimeout(r, 5000))]); C = L.map(s => GV.c[gvKey(s)]); } if (C.some(x => !x)) { if (gvHas(GV.pk)) console.warn('沒有錄音', L.filter((s, i) => !C[i])); C = null; } } catch (e) { C = null; }
  if (n !== GV.n) return false;
  const T = [], q = Math.round((o.gap == null ? .35 : o.gap) / GVQS), Q = Array(q).fill(GVQ); let t0 = 0; L.forEach((s, i) => { if (i) t0 += q * GVQS; const m = [...s].filter(c => /[\u3400-\u9fff]/.test(c)).length, d = C ? C[i].s : (m * .3 + .4) / GV.k; T.push([t0, C && C[i].w ? C[i].w : Array.from({ length: m }, (_, j) => (j + 1) * d / m)]); t0 += d; });
  return new Promise(async res => {
    let last = '', t1 = 0, real = false, done = false; const end = ok => { if (done) return; done = true; if (n === GV.n) { GV.off = null; GV.b = false; } GV.on = null; cancelAnimationFrame(GV.fr); clearTimeout(GV.tm); AU.removeEventListener('ended', fin); gvMark(); if (o.w) o.w(-1, -1); res(ok); }, fin = () => real && AU.src === GV.url && end(true);
    GV.off = end; const tick = () => { if (n !== GV.n) return; const t = real ? AU.currentTime : (performance.now() - t1) / 1000; if (!real && t >= t0) return GV.off && GV.off(true); if (real && AU.src !== GV.url) return GV.off && GV.off(false); if (real && AU.ended) return end(true); if (o.w) { let i = T.length - 1; while (i > 0 && t < T[i][0]) i--; let j = T[i][1].findIndex(x => t - T[i][0] < x); if (j < 0) j = T[i][1].length - 1; if (last !== i + ':' + j) { last = i + ':' + j; o.w(i, j); } } GV.fr = requestAnimationFrame(tick); };
    if (C) try { if (GV.url) URL.revokeObjectURL(GV.url); GV.url = URL.createObjectURL(new Blob(C.flatMap((x, i) => (i ? [...Q, x.b] : [x.b])), { type: 'audio/mpeg' })); AU.pause(); AU.src = GV.url; AU.playbackRate = 1; real = true; AU.addEventListener('ended', fin); await AU.play(); if (n !== GV.n) return; } catch (e) { if (n !== GV.n) return; real = false; if (e && e.name === 'NotAllowedError' && o.id != null) toast('Please tap again.|請再按一次「聽」'); }
    else if (o.id != null && !gvHas(GV.pk)) toast('This one is not recorded yet.|這一篇的朗讀還在錄');
    else if (o.id != null) toast('The sound did not load. Check the internet.|聲音載不下來，看看網路有沒有連上');
    t1 = performance.now(); GV.tm = setTimeout(() => n === GV.n && GV.off && GV.off(true), t0 * 1000 + 6000); tick();
  });
}
/* 「聽」按鈕：gvBtn(要念的字) 放在畫面裡，再按一次會停 */
const gvBtn = (s, cls = '') => { const L = [].concat(s).map(gvCln), k = L.join('|'); let i = GV.t.findIndex(x => x.k === k); if (i < 0) i = GV.t.push({ k, L }) - 1; return `<button class="gwv ${cls}" data-gv="${i}" aria-label="聽">${GVIC}</button>`; };
const GVOFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
const GVIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.8 5.8a9 9 0 0 1 0 12.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>', GVSTOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor"/></svg>';
function gvMark() { document.querySelectorAll('#gw .gwv').forEach(b => { const on = GV.on != null && +b.dataset.gv === GV.on; if (b.classList.contains('on') !== on) { b.classList.toggle('on', on); b.innerHTML = on ? GVSTOP : GVIC; b.setAttribute('aria-label', on ? '停' : '聽'); } }); }
const gvTap = b => { const i = +b.dataset.gv; if (GV.on === i) return gvStop(); gvSay(GV.t[i].L, { id: i }); };
