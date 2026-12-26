/* 【psy/voice.js】心理學好好玩的中文錄音：每一頁自己從頭念到尾，右上角只有一顆按鈕（停／再念一次） */
/* 要念的字都寫在 PSL[課].T 和 PSC（共用）裡；畫面上有 data-k 的那一塊，念的就是那個代號的字。句子裡有 {數字} 的，念「代號_v」那一句。
   錄音一課一包（audio/ps/<課>.mp3 和 .json），打開那一課才下載。.json = { 字的代號（psvKey）: [從第幾個位元組, 多長, 幾秒] }。改了任何一句，那一句要重錄。com 包放共用的話和每一課的 card、home（發現本要念）。GVQ（安靜的一小段）在 guwen/voice.js。 */
const PSVV = '938e629e'; // 錄音的版本，重錄以後會自動換；空的 = 還沒有錄音（按鈕不會出現）
const PSVP = ''; // 還沒錄的課（代號，空格分開）
const PSV = { p: {}, c: {}, n: 0, on: null, q: [], url: '', auto: 1, wait: 0 };
try { if (localStorage.getItem('kg_yv') === '0') PSV.auto = 0; } catch (e) {} // 跟易經、紫微同一個設定
const psvHas = k => !!PSVV && !PSVP.split(' ').includes(k);
const psvKey = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
const psvCln = s => String(s).replace(/<[^>]+>/g, '').replace(/\*\*/g, '').replace(/（[ㄅ-ㄩˊˇˋ˙\s]+）/g, '').trim();
const psvTxt = (k, l) => { const T = (PSL[l || psK] || {}).T || {}, v = T[k + '_v'] || PSC[k + '_v'] || T[k] || PSC[k] || ''; return psvCln(v); };
const psvLoad = k => !psvHas(k) ? Promise.resolve() : PSV.p[k] || (PSV.p[k] = Promise.all(['json', 'mp3'].map(t => fetch(`${VOX}audio/ps/${k}.${t}?v=${PSVV}`).then(r => { if (!r.ok) throw r.status; return t === 'json' ? r.json() : r.arrayBuffer(); }))).then(([j, b]) => { for (const x in j) PSV.c[x] = { b: new Uint8Array(b, j[x][0], j[x][1]), s: j[x][2] }; }).catch(e => { delete PSV.p[k]; throw e; }));
const psvPk = () => (['hall', 'book', 'log'].includes(psV) || !PSL[psK] ? 'com' : psK);
function psvStop() { PSV.n++; PSV.wait = 0; const w = PSV.on; PSV.on = null; if (w && AU.src === PSV.url) AU.pause(); psvMark(); }
function psvMark() {
  const b = $('psV'); document.querySelectorAll('#ps .psnow').forEach(e => e.classList.remove('psnow')); if (!b) return;
  b.hidden = !psvHas(psvPk()); b.classList.toggle('on', !!PSV.on); b.textContent = PSV.on ? '⏹ 停' : PSV.auto ? '🔊 再念一次' : '🔊 念給我聽'; b.setAttribute('aria-label', PSV.on ? '停止，先不要念' : '從頭念這一頁');
  const e = PSV.on && PSV.q[PSV.i] && PSV.q[PSV.i].e; if (!e || !e.isConnected) return; e.classList.add('psnow'); if (PSV.eye === e) return; PSV.eye = e; const r = e.getBoundingClientRect(); if (r.top < psTop() || r.bottom > innerHeight - 90) e.scrollIntoView({ block: 'center', behavior: 'smooth' });
}
const PSVGAP = 6; // 兩塊字中間停多久（一格 0.052 秒）
/* 念這幾塊（元素），接成一個檔一次播完。念完或被打斷都不會擋住遊戲 */
async function psvRun(L, hand) {
  if (!psvHas(psvPk()) || !L.length) return; psvStop(); try { speechSynthesis.cancel(); } catch (e) {} const n = PSV.n, Q = L.map(e => ({ e, s: psvTxt(e.dataset.k, e.dataset.l) })).filter(q => q.s); PSV.q = Q; PSV.i = 0; PSV.eye = null; PSV.on = Q; psvMark();
  try {
    await Promise.all(['com', psvPk()].map(psvLoad)); if (n !== PSV.n) return; const P = [], lost = []; let t = 0;
    for (const q of Q) { const c = PSV.c[psvKey(q.s)]; if (!c) { lost.push(q.s); q.t = t; continue; } if (P.length) { for (let i = 0; i < PSVGAP * 2; i++) P.push(GVQ); t += PSVGAP * 2 * GVQS; } q.t = t; P.push(c.b); t += c.s; }
    if (lost.length) console.warn('沒有錄音', lost); if (!P.length) throw 0; if (PSV.url) URL.revokeObjectURL(PSV.url); PSV.url = URL.createObjectURL(new Blob(P, { type: 'audio/mpeg' })); AU.pause(); AU.src = PSV.url; AU.playbackRate = 1; await AU.play(); if (n !== PSV.n) return;
    const tick = () => { if (n !== PSV.n) return; if (AU.src !== PSV.url || AU.ended || !$('ps') || $('placeView').hidden) { PSV.on = null; psvMark(); return; } let i = Q.length - 1; while (i > 0 && AU.currentTime < Q[i].t) i--; if (i !== PSV.i) { PSV.i = i; psvMark(); } setTimeout(tick, 120); }; tick();
  } catch (e) { if (n !== PSV.n) return; PSV.on = null; if (e && e.name === 'NotAllowedError' && !hand) PSV.wait = 1; psvMark(); if (hand) toast(e && e.name === 'NotAllowedError' ? 'Please tap again.|請再按一次' : 'The sound did not load. Check the internet.|聲音載不下來，看看網路有沒有連上'); }
}
const psvAll = () => [...document.querySelectorAll('#ps [data-k]')].filter(e => e.offsetParent && !e.closest('details:not([open])'));
/* 畫面換了就叫它：整頁念，或只念新出現的 */
const psvNew = () => { const A = psvAll(), N = A.filter(e => !e._rd); A.forEach(e => (e._rd = 1)); if (PSV.auto && N.length) psvRun(N); else psvMark(); };
function psvTap() { const go = !PSV.on; PSV.auto = go ? 1 : 0; try { localStorage.setItem('kg_yv', go ? '1' : '0'); } catch (e) {} if (go) psvRun(psvAll(), 1); else psvStop(); }
document.addEventListener('visibilitychange', () => { if (document.hidden && PSV.on) psvStop(); });
for (const t of ['touchend', 'click']) document.addEventListener(t, () => { if (PSV.wait) setTimeout(() => { if (PSV.wait && PSV.auto && !PSV.on && $('ps')) psvRun(psvAll()); }, 120); }); // 手機要先碰過畫面才給出聲
document.addEventListener('toggle', e => { if (e.target.closest && e.target.closest('#ps') && e.target.open && PSV.auto) { const L = [...e.target.querySelectorAll('[data-k]')]; L.forEach(x => (x._rd = 1)); if (L.length) psvRun(L); } }, true);
