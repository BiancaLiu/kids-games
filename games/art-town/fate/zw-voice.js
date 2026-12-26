/* 【fate/zw-voice.js】紫微學堂的中文錄音：每一頁自己從頭念到尾，右上角只有一顆按鈕（停／再念一次） */
/* 錄音在 audio/zw/<包>.mp3（很多句接在一起），idx.json 記每一句在哪裡（{ 包: { 句子的代號: [從第幾個位元組, 多長] } }）。
   包：每一課一包（Z1…）、H 首頁和圖鑑、W 小字典、S0～S13 每顆主星、P0～P11 每一宮、X 小星星和貼紙、M 看我的命盤。打開那一頁才下載；還沒錄的包不會出現按鈕。
   畫面上的字切成一句一句，去包裡找那一句的錄音，接起來一次播完。改了文字要重新錄，做法寫在 README「紫微學堂的中文錄音」。 */
const ZV = { b: [], p: {}, c: {}, on: null, i: 0, n: 0, url: '', at: '', auto: 1 }; // b 這一頁的字、p 下載中的包、c 句子 → 聲音、on 正在念的幾塊、i 念到第幾塊、at 哪一頁、auto 要不要自己念
try { if (localStorage.getItem('kg_yv') === '0') ZV.auto = 0; } catch (e) {} // 跟易經學堂同一個設定
const ZVV = 'a676dfd7'; // 錄音的版本：重錄以後會換，才不會拿到舊的聲音
function zvPk() { // 這一頁用哪幾包
  if (fV === 'zls' && zs) return [zs.k]; if (fV === 'zl' || fV === 'zg') return ['H']; if (fV === 'zw') return ['W'];
  if (fV.startsWith('zc:')) { const n = fV.slice(3), i = FTE.ZW.indexOf(n), j = FTE.PAL.indexOf(n); return [i >= 0 ? 'S' + i : j >= 0 ? 'P' + j : 'X']; }
  if (fV === 'zm') { const c = fMe && fCalc().zw; if (!c) return null; const s = new Set(); [ZSGD[zsG][2](c), zsG === 1 ? [6, 4, 8] : []].flat().forEach(i => zsWhoAt(c, i).forEach(n => s.add('S' + FTE.ZW.indexOf(n)))); return ['M', 'X', ...s]; }
  return null;
}

/* ---------- 畫面上的字 → 要念的句子 ---------- */
const zvD = '零一二三四五六七八九', zvNum = n => { if (n.length === 4) return [...n].map(x => zvD[x]).join(''); n = +n; return n < 10 ? zvD[n] : n < 20 ? '十' + (n % 10 ? zvD[n % 10] : '') : n < 100 ? zvD[n / 10 | 0] + '十' + (n % 10 ? zvD[n % 10] : '') : n % 100 ? zvD[n / 100 | 0] + '百' + (n % 100 < 10 ? '零' + zvD[n % 100] : zvNum(String(n % 100)).replace(/^十/, '一十')) : zvD[n / 100] + '百'; };
const zvTxt = e => { // 一塊畫面的字：按鈕、圖、注音都不念
  if (e.nodeType === 3) return e.data; if (e.nodeType !== 1 || e.matches('svg,button:not(.zsopt button),.zsbd,.zsgan,table,[aria-hidden="true"]')) return '';
  if (e.matches('.zszs')) return [...e.querySelectorAll('.zsz>b')].map(b => b.textContent).join('');
  const s = [...e.childNodes].map(zvTxt).join('') + (e.matches('.zswd h4') ? '是什麼？' : ''); return e.tagName === 'SMALL' ? `，${s}，` : /^(P|H3|H4|LI|DIV|BUTTON|BR)$/.test(e.tagName) || (e.tagName === 'B' && e.parentNode.matches('.fdl,.zsrow p')) ? `\n${s}\n` : s;
};
const zvSay = s => s.replace(/➡️?/g, '，').replace(/[（(]([^（）()]*)[）)]/g, (m, x) => (/^[\u3105-\u3129ˊˇˋ˙\s]+$/.test(x) ? '' : `，${x}，`)).replace(/念 [\u3105-\u3129ˊˇˋ˙]+，/g, '') // 只有注音的不用念
  .replace(/　?＋　?/g, '，加上，').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u20E3\u200D⬅⬆⬇→⚡]/gu, ' ').replace(/…+/g, '，').replace(/[・　]/g, '，').replace(/～/g, '到').replace(/／/g, '，')
  .replace(/(^|[^第\d])2 ?(?=[種條個次張格顆位題])/g, '$1兩').replace(/\d+/g, zvNum).replace(/([\u4e00-\u9fff」』，。：]) +(?=[\u4e00-\u9fff「『《])/g, '$1').replace(/[!！；;]/g, '。').replace(/\?/g, '？').replace(/,/g, '，');
const zvCln = s => s.replace(/[「」『』《》〈〉\s]/g, '').replace(/[，、：]+(?=[，、：。？]|$)/g, '').replace(/^[，、：。]+/, '').replace(/。+$/, '');
const zvSen = s => (zvSay(s).match(/[^。？\n]+[。？]*/g) || []).filter(x => /[\u4e00-\u9fff]/.test(x));
const zvKey = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
/* 只有一兩個字的詞單獨念，很容易聽不清楚：改念長一點的說法（畫面上的字不變） */
const ZVLG = Object.assign({ 七個: '有七個', 點它: '點它看看', 一樣: '會一樣', 觀眾: '像觀眾', 配角: '像配角', 三格: '一共三格', 四格: '一共四格', 命盤: '命盤比較準', 尊: '尊貴的尊', 福: '福氣的福', 財: '財富的財', 穩重: '很穩重', 公平: '很公平', 可靠: '很可靠', 勇敢: '很勇敢' },
  ...[...FTE.ZW, ...Object.keys(ZSX)].map(n => ({ [n]: n + '星' })), ...FTE.PAL.map(n => ({ [n]: n + '宮' })), { 火星: '火星這顆星', 鈴星: '鈴星這顆星', 命宮: '命宮這一格' }, ...[...'祿權科忌'].map(x => ({ ['化' + x]: `化${x}貼紙` })), ...[...FTE.GAN].map(x => ({ [x]: '天干是' + x })), ...[...FTE.ZHI].map(x => ({ [x]: '這一格叫' + x, [x + '時']: `是${x}時` })));
const zvLg = c => { const q = c.endsWith('？') ? '' : ZVLG[c]; return q || c; };
/* 找錄音：先找整句，沒有就拆成逗號一段一段，再拆引號（跟著命盤組出來的句子） */
const zvUnits = (s, has) => { const out = [], miss = [], add = (x, g) => { const c = zvLg(zvCln(x)); if (c) { if (has(c)) { out.push([c, g]); return true; } return false; } return true; };
  for (const x of zvSen(s)) { if (add(x, 9)) continue; const L = x.match(/[^，、：]+[，、：]*/g) || []; L.forEach((y, i) => { const g = i === L.length - 1 ? 9 : 4; if (add(y, g)) return; const Q = y.split(/[「」]/).filter(z => zvCln(z)); Q.forEach((z, j) => { if (!add(z, j === Q.length - 1 ? g : 1)) miss.push(zvCln(z)); }); }); }
  return [out, miss]; };

/* ---------- 下載、播放 ---------- */
const zvGet = (f, t) => ZV.p[f] || (ZV.p[f] = fetch(`${VOX}audio/zw/${f}?v=${ZVV}`).then(r => { if (!r.ok) throw r.status; return r[t](); }).catch(e => { delete ZV.p[f]; throw e; })); // 拿過的不再拿；沒拿到的下次再試
const zvLoad = async k => { const j = (await zvGet('idx.json', 'json'))[k]; if (!j) throw 'none'; const b = await zvGet(k + '.mp3', 'arrayBuffer'); for (const x in j) ZV.c[x] = new Uint8Array(b, j[x][0], j[x][1]); };
const zvStop = () => { ZV.n++; ZV.wait = 0; if (ZV.on) { ZV.on = null; if (AU.src === ZV.url) AU.pause(); } zvMark(); };
const zvBtn = () => document.querySelector('#fate .zvb');
const zvTop = () => { const b = document.querySelector('header'), f = document.querySelector('#fate .ftop'); return (b && getComputedStyle(b).position === 'sticky' ? b.offsetHeight : 0) + (f ? f.offsetHeight : 0); };
function zvMark() { // 那一顆按鈕的字，還有正在念的那一塊
  const b = zvBtn(), q = ZV.on && ZV.on[ZV.i], off = !ZV.auto; document.querySelectorAll('#fate .zvnow').forEach(e => e.classList.remove('zvnow'));
  if (b) { b.classList.toggle('on', !!ZV.on); b.classList.toggle('mute', off && !ZV.on); b.textContent = ZV.on ? '⏹ 停' : off ? '🔊 念給我聽' : '🔊 再念一次'; b.setAttribute('aria-label', ZV.on ? '停止，先不要念' : '從頭念這一頁'); }
  const e = q && (ZV.b.find(x => x[1] === q.s) || [])[0]; if (!e) return; e.classList.add('zvnow'); if (ZV.eye === q) return; ZV.eye = q; if (ZV.hand) return;
  const r = e.getBoundingClientRect(), T = zvTop() + 10, B = innerHeight - 90; if (r.top < T || (r.bottom > B && r.top > T + 60)) window.scrollBy({ top: r.top - T - 20, behavior: 'smooth' }); // 念到畫面外面就捲過去
}
for (const t of ['wheel', 'touchmove']) window.addEventListener(t, () => { if (ZV.on) ZV.hand = 1; }, { passive: true }); // 自己在捲畫面，就不要搶
AU.addEventListener('timeupdate', () => { if (!ZV.on || AU.src !== ZV.url) return; const b = zvBtn(); if (!b || !b.offsetParent) return zvStop(); let i = 0; while (ZV.on[i + 1] && ZV.on[i + 1].t <= AU.currentTime + .05) i++; if (i !== ZV.i) { ZV.i = i; zvMark(); } }); // 走出學堂就停
AU.addEventListener('ended', () => { if (ZV.on && AU.src === ZV.url) { ZV.on = null; zvMark(); } });
AU.addEventListener('play', () => { if (ZV.on && ZV.url && AU.src !== ZV.url) { ZV.on = null; zvMark(); } }); // 改聽英文了
document.addEventListener('visibilitychange', () => { if (document.hidden && ZV.on) zvStop(); });
const ZVGAP = 28; // 兩塊字中間停多久（一格 0.024 秒）
/* 念幾塊字：接成一個檔一次播完，每一塊中間停一下。hand = 自己按按鈕（這時候聲音出不來才要說明） */
async function zvRun(L, hand) {
  const k = zvPk(); if (!k || !L.length) return; if (ZV.on && AU.src === ZV.url) AU.pause(); if (hand) { AU.pause(); try { speechSynthesis.cancel(); } catch (e) {} }
  const n = ++ZV.n, Q = L.map(s => ({ s, t: 1e9 })); Q[0].t = 0; ZV.on = Q; ZV.i = 0; ZV.wait = 0; ZV.hand = 0; zvMark();
  try {
    await Promise.all(k.map(zvLoad)); if (n !== ZV.n) return; const P = [], g = x => Array(x).fill(ZV.c.gap); let at = 0, any = 0; const add = A => A.forEach(x => { P.push(x); at += x.length; }), lost = [];
    for (const q of Q) { const [U, miss] = zvUnits(q.s, c => ZV.c[zvKey(c)]); lost.push(...miss); if (!U.length) continue; add(g(any ? ZVGAP : hand ? 2 : 12)); q.t = any ? at / 4000 : 0; any = 1; U.forEach(([c, z], j) => { add([ZV.c[zvKey(c)]]); if (j < U.length - 1) add(g(Math.round(z * 1.5))); }); }
    if (lost.length) console.warn('沒有錄音', lost); if (!any) throw 0; ZV.on = Q.filter(q => q.t < 1e9);
    if (ZV.url) URL.revokeObjectURL(ZV.url); ZV.url = URL.createObjectURL(new Blob(P, { type: 'audio/mpeg' })); AU.src = ZV.url; AU.currentTime = 0; zvMark(); await AU.play();
  } catch (e) {
    if (n !== ZV.n || (e && e.name === 'AbortError')) return; ZV.on = null; if (e && e.name === 'NotAllowedError') ZV.wait = 1; zvMark(); if (!hand) return; // 還沒碰過畫面，手機不給出聲：等第一次碰畫面再念
    if (ZV.wait) return toast('Please tap again.|請再按一次'); toast('The sound did not load. Check the internet and tap again.|聲音載不下來。看看網路有沒有連上，再按一次');
  }
}
const zvAll = () => (ZV.b = zvBlk()).map(x => x[1]);
function zvClick() { // 只有一顆按鈕：在念就停（以後也先不要自己念），沒在念就從頭念這一頁（以後每一頁又會自己念）
  const go = !ZV.on; ZV.auto = go ? 1 : 0; try { localStorage.setItem('kg_yv', go ? '1' : '0'); } catch (e) {} if (go) zvRun(zvAll(), 1); else zvStop();
}
ZSCMD.zv = zvClick;
for (const t of ['touchend', 'click']) document.addEventListener(t, () => { if (ZV.wait) setTimeout(() => { if (ZV.wait && ZV.auto && !ZV.on && zvPk()) zvRun(zvAll()); }, 90); }); // 第一次碰畫面

/* ---------- 這一頁有哪些字要念 ---------- */
const ZVSEL = '.zshero>div:last-child,.zsstg>div,.zsowl p,.zsst>h3,.zssum,.zsbig,.zsst>.fpts:not(.zssum):not(.zsbig),.zsmsg,.zstake,.zsend>p,.zsst .fhow>div,.zsrd>*,#fate>.fcard:not(.zsst):not(.zshero):not(details)';
function zvBlk() { // → [[哪一塊, 要念的字]]，照畫面從上到下；收起來的先不念，打開才念
  const out = [], R = $('fate'); if (!R) return out; const lib = /^z[cw]/.test(fV) && fV !== 'zm';
  for (const e of R.querySelectorAll(ZVSEL)) {
    if (e.matches('#fate>.fcard') && !lib && fV !== 'zg') continue; if (!e.offsetParent || e.closest('details:not([open])')) continue; let s;
    if (lib && e.matches('#fate>.fcard')) { const L = [...e.children], big = L[0].matches('.zsfig,.em'); if (big) out.push([e, zvTxt(e)]); else for (const x of L) if (zvSen(zvTxt(x)).length) out.push([x, zvTxt(x)]); continue; }
    if (e.matches('.zsst>h3')) { s = zvTxt(e); let n = e.nextElementSibling; if (n && n.matches('.zsopt') && !n.querySelector(':disabled')) s += '\n' + [...n.children].map(zvTxt).join('\n'); }
    else s = zvTxt(e);
    if (zvSen(s).length) out.push([e, s]);
  }
  return out;
}
let zvIdx = null; // 哪些包錄好了
function zvPut() { // 每次畫好畫面就叫它：換一頁就整頁念，同一頁只念新出現的字（像答對了的說明、下一題）
  const k = zvPk(); if (!k) { ZV.at = ''; if (ZV.on || ZV.wait) zvStop(); return; }
  if (!zvIdx) { zvGet('idx.json', 'json').then(j => { zvIdx = j; zvPut(); }).catch(() => {}); return; } if (k.some(x => !zvIdx[x])) { ZV.at = ''; if (ZV.on) zvStop(); return; } // 這一頁還沒錄好
  const f = document.querySelector('#fate .ftop'); if (f && !zvBtn()) { const b = document.createElement('button'); b.className = 'zvb'; b.dataset.zs = 'zv'; f.classList.add('zvf'); f.append(b); const h = document.querySelector('header'); $('fate').style.setProperty('--yvh', (h && getComputedStyle(h).position === 'sticky' ? h.offsetHeight : 0) + 'px'); }
  const at = fV + (fV === 'zls' && zs ? [zs.k, zs.i, zs.end || 0] : fV === 'zm' ? [zsG, fPid] : ''), old = at === ZV.at ? ZV.b.map(x => x[1]) : [], N = zvAll(), add = N.filter(s => !old.includes(s)), same = at === ZV.at; ZV.at = at;
  if (ZV.auto && add.length) return zvRun(add); if (ZV.on && (!same || !N.includes(ZV.on[ZV.i].s))) zvStop(); else zvMark(); k.forEach(x => zvLoad(x).catch(() => {})); // 先在背景拿這一頁的聲音
}
document.addEventListener('toggle', e => { if (e.target.closest && e.target.closest('#fate') && zvPk()) zvPut(); }, true); // 打開「更多」就念裡面的字，收起來就停
window.zvTest = { ZV, AU, pk: zvPk, units: zvUnits, key: zvKey, sen: zvSen, cln: zvCln, lg: zvLg, blk: zvBlk, put: zvPut, btn: zvClick, quiet: () => { for (const k in S) S[k] = () => {}; } };
