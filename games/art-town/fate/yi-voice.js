/* 【fate/yi-voice.js】易經學堂的中文錄音：每一頁自己從頭念到尾，右上角只有一顆按鈕（停／再念一次） */
/* 錄音在 audio/yi/<包>.mp3（很多句接在一起），idx.json 記每一句在哪裡（{ 包: { 句子的代號: [從第幾個位元組, 多長] } }）：一課一包、一張卡一包（H 首頁、Y 每張卡共用），打開那一課或那張卡才下載。
   畫面上的字切成一句一句，去包裡找那一句的錄音，接起來一次播完。改了學堂的文字要重新錄，做法寫在 README「易經學堂的中文錄音」。 */
const YV = { b: [], p: {}, c: {}, on: null, i: 0, n: 0, url: '', at: '', auto: 1 }; // b 這一頁的字、p 下載中的包、c 句子 → 聲音、on 正在念的幾塊 [{ s 字, t 第幾秒 }]、i 念到第幾塊、at 哪一頁、auto 要不要自己念
try { if (localStorage.getItem('kg_yv') === '0') YV.auto = 0; } catch (e) {}
const yvPk = () => (fV === 'yls' && yj ? [yj.k] : fV === 'yl' || fV === 'yg' ? ['H'] : fV === 'yn' ? ['H', 'Y'] : fV.startsWith('yc:') ? ['c' + fV.slice(3), 'Y'] : null); // 這一頁用哪幾包（Y 是每張卡都會念到的句子）

/* ---------- 畫面上的字 → 要念的句子 ---------- */
const yvNum = n => { n = +n; const D = '零一二三四五六七八九'; return n < 10 ? D[n] : n < 20 ? '十' + (n % 10 ? D[n % 10] : '') : n < 100 ? D[n / 10 | 0] + '十' + (n % 10 ? D[n % 10] : '') : n % 100 ? String(n) : D[n / 100] + '百'; };
const yvTxt = e => { // 一塊畫面的字：看不見的、按鈕、圖、注音都不念
  if (e.nodeType === 3) return e.data; if (e.nodeType !== 1 || e.matches('svg,.fengl,.yjl,.yjco,[aria-hidden="true"]')) return '';
  if (e.tagName === 'SMALL' && /^[\u3105-\u3129ˊˇˋ˙\s]+$/.test(e.textContent)) return ''; if (e.matches('.yjz')) return e.querySelector('b').textContent;
  const s = [...e.childNodes].map(yvTxt).join(''); return e.tagName === 'SMALL' ? `，${s}，` : /^(P|H3|H4|LI|TR|TD|DIV|BUTTON|BR|SUMMARY)$/.test(e.tagName) ? `\n${s}\n` : s;
};
const yvSay = s => s.replace(/(任務 \d)／\d/g, '$1').replace(/➡️?/g, '，變成').replace(/[（(]([^（）()]*)[）)]/g, (m, x) => (/^[\u3105-\u3129ˊˇˋ˙\s]+$/.test(x) || /^.{1,2}念 [\u3105-\u3129ˊˇˋ˙]+$/.test(x) ? '' : `，${x}，`)) // 只有注音的括號不用念
  .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u20E3\u200D⬅⬆⬇→]/gu, c => (c === '→' ? '，' : ' ')).replace(/…+/g, '，').replace(/・/g, '，').replace(/～/g, '到').replace(/×/g, '乘').replace(/=/g, '等於').replace(/\+/g, '加')
  .replace(/(^|[^第\d])2 ?(?=[種條個次張])/g, '$1兩').replace(/\d+/g, yvNum).replace(/([\u4e00-\u9fff」』，。：]) +(?=[\u4e00-\u9fff「『\u3105-\u3129])/g, '$1').replace(/([\u3105-\u3129ˊˇˋ˙]) +(?=[\u4e00-\u9fff「])/g, '$1').replace(/[!！；;]/g, '。').replace(/\?/g, '？').replace(/,/g, '，');
const yvCln = s => s.replace(/[「」『』《》〈〉\s]/g, '').replace(/[，、：]+(?=[，、：。？]|$)/g, '').replace(/^[，、：。]+/, '').replace(/。+$/, '');
const YVG = '乾坤屯蒙需訟師比履泰否謙豫隨蠱臨觀賁剝復頤坎離咸恆遯晉睽蹇解損益夬姤萃升困井革鼎震艮漸豐旅巽兌渙節';
/* 切成一句一句。只有一個字的句子（「亨。」、「臨」）單獨念會聽不清楚，所以和旁邊那句連起來念；下一句就是「乾是天」這種，就不用重複 */
const yvSen = s => { const L = (yvSay(s).match(/[^。？\n]+[。？]*/g) || []).filter(x => /[\u4e00-\u9fff\u3105-\u3129]/.test(x)), o = [];
  for (let i = 0; i < L.length; i++) { const c = yvCln(L[i]); if (c.length > 1) o.push(L[i]); else if (i < L.length - 1 && !/月[，。]*$/.test(o[o.length - 1] || '')) { if (yvCln(L[i + 1])[0] !== c) L[i + 1] = c + '，' + L[i + 1]; } else if (o.length) o[o.length - 1] = o[o.length - 1].replace(/[，。？]*$/, '') + '，' + c + (YVG.includes(c) ? '卦' : ''); else o.push(L[i]); } return o; };
/* 選擇題的選項：卦名後面加「卦」，只有一個字的東西念成「是山嗎？」 */
const yvOpt = b => { const t = yvTxt(b), c = yvCln(yvSay(t)); if (yj && yj.k[0] === 'G') { const n = YJG.find(g => c.startsWith(g.n)); if (n) return n.n + '卦，' + c.slice(n.n.length).replace(/^[，\s]+/, ''); } return c.length !== 1 ? t : YVG.includes(c) ? c + '卦' : `是${c}嗎？`; };
const yvKey = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
/* 找錄音：先找整句，沒有就拆成逗號一段一段，再拆引號（隨機組出來的題目，像「水雷屯，九三是哪一條？」） */
const yvUnits = (s, has) => { const out = [], miss = [], add = (x, g) => { const c = yvCln(x); if (c) { if (has(c)) { out.push([c, g]); return true; } return false; } return true; };
  for (const x of yvSen(s)) { if (add(x, 9)) continue; const L = x.match(/[^，、：]+[，、：]*/g) || []; L.forEach((y, i) => { const g = i === L.length - 1 ? 9 : 4; if (add(y, g)) return; const Q = y.split(/[「」]/).filter(z => yvCln(z)); Q.forEach((z, j) => { if (!add(z, j === Q.length - 1 ? g : 1)) miss.push(yvCln(z)); }); }); }
  return [out, miss]; };

/* ---------- 下載、播放 ---------- */
const yvGet = (f, t) => YV.p[f] || (YV.p[f] = fetch(`${VOX}audio/yi/${f}?v=${YVV}`).then(r => { if (!r.ok) throw r.status; return r[t](); }).catch(e => { delete YV.p[f]; throw e; })); // 拿過的不再拿；沒拿到的下次再試
const yvLoad = async k => { const j = (await yvGet('idx.json', 'json'))[k]; if (!j) throw 'none'; const b = await yvGet(k + '.mp3', 'arrayBuffer'); for (const x in j) YV.c[x] = new Uint8Array(b, j[x][0], j[x][1]); };
const yvStop = () => { YV.n++; YV.wait = 0; if (YV.on) { YV.on = null; if (AU.src === YV.url) AU.pause(); } yvMark(); };
const yvBtn = () => document.querySelector('#fate .yvb');
function yvMark() { // 那一顆按鈕的字，還有正在念的那一塊
  const b = yvBtn(), q = YV.on && YV.on[YV.i], off = !YV.auto; document.querySelectorAll('#fate .yvnow').forEach(e => e.classList.remove('yvnow'));
  if (b) { b.classList.toggle('on', !!YV.on); b.classList.toggle('mute', off && !YV.on); b.textContent = YV.on ? '⏹ 停' : off ? '🔊 念給我聽' : '🔊 再念一次'; b.setAttribute('aria-label', YV.on ? '停止，先不要念' : '從頭念這一頁'); }
  const e = q && (YV.b.find(x => x[1] === q.s) || [])[0]; if (!e) return; e.classList.add('yvnow'); if (YV.eye === q) return; YV.eye = q; if (YV.hand) return;
  const r = e.getBoundingClientRect(), T = yvTop() + 10, B = innerHeight - 90; if (r.top < T || (r.bottom > B && r.top > T + 60)) window.scrollBy({ top: r.top - T - 20, behavior: 'smooth' }); // 念到畫面外面就捲過去
}
const yvTop = () => { const b = document.querySelector('header'), f = document.querySelector('#fate .ftop'); return (b && getComputedStyle(b).position === 'sticky' ? b.offsetHeight : 0) + (f ? f.offsetHeight : 0); };
for (const t of ['wheel', 'touchmove']) window.addEventListener(t, () => { if (YV.on) YV.hand = 1; }, { passive: true }); // 自己在捲畫面，就不要搶
AU.addEventListener('timeupdate', () => { if (!YV.on || AU.src !== YV.url) return; const b = yvBtn(); if (!b || !b.offsetParent) return yvStop(); let i = 0; while (YV.on[i + 1] && YV.on[i + 1].t <= AU.currentTime + .05) i++; if (i !== YV.i) { YV.i = i; yvMark(); } }); // 走出學堂就停
AU.addEventListener('ended', () => { if (YV.on && AU.src === YV.url) { YV.on = null; yvMark(); } });
AU.addEventListener('play', () => { if (YV.on && YV.url && AU.src !== YV.url) { YV.on = null; yvMark(); } }); // 改聽英文了
document.addEventListener('visibilitychange', () => { if (document.hidden && YV.on) yvStop(); });
/* 念幾塊字：接成一個檔一次播完，每一塊中間停一下。hand = 自己按按鈕（這時候聲音出不來才要說明） */
async function yvRun(L, hand) {
  const k = yvPk(); if (!k || !L.length) return; if (YV.on && AU.src === YV.url) AU.pause(); if (hand) { AU.pause(); try { speechSynthesis.cancel(); } catch (e) {} }
  const n = ++YV.n, Q = L.map(s => ({ s, t: 1e9 })); Q[0].t = 0; YV.on = Q; YV.i = 0; YV.wait = 0; YV.hand = 0; yvMark();
  try {
    await Promise.all(k.map(yvLoad)); if (n !== YV.n) return; const P = [], g = x => Array(x).fill(YV.c.gap); let at = 0, any = 0; Q[0].t = 1e9; const add = A => A.forEach(x => { P.push(x); at += x.length; }), lost = [];
    for (const q of Q) { const [U, miss] = yvUnits(q.s, c => YV.c[yvKey(c)]); lost.push(...miss); if (!U.length) continue; add(g(any ? YVGAP : hand ? 2 : 12)); q.t = any ? at / 4000 : 0; any = 1; U.forEach(([c, z], j) => { add([YV.c[yvKey(c)]]); if (j < U.length - 1) add(g(Math.round(z * 1.5))); }); }
    if (lost.length) console.warn('沒有錄音', lost); if (!any) throw 0; YV.on = Q.filter(q => q.t < 1e9);
    if (YV.url) URL.revokeObjectURL(YV.url); YV.url = URL.createObjectURL(new Blob(P, { type: 'audio/mpeg' })); AU.src = YV.url; AU.currentTime = 0; yvMark(); await AU.play();
  } catch (e) {
    if (n !== YV.n || (e && e.name === 'AbortError')) return; YV.on = null; if (e && e.name === 'NotAllowedError') YV.wait = 1; yvMark(); if (!hand) return; // 還沒碰過畫面，手機不給出聲：等第一次碰畫面再念
    if (YV.wait) return toast('Please tap again.|請再按一次'); if (e === 'none') return toast('This part is still being recorded.|這一頁的聲音還在錄，請先看字'); if (jbTwV()) return jbZhSay(L.map(yvSay).join('\n')); toast('The sound did not load. Check the internet and tap again.|聲音載不下來。看看網路有沒有連上，再按一次');
  }
}
const YVGAP = 28; // 兩塊字中間停多久（一格 0.024 秒）
const yvAll = () => (YV.b = yvBlk()).map(x => x[1]);
function yvClick() { // 只有一顆按鈕：在念就停（以後也先不要自己念），沒在念就從頭念這一頁（以後每一頁又會自己念）
  const go = !YV.on; YV.auto = go ? 1 : 0; try { localStorage.setItem('kg_yv', go ? '1' : '0'); } catch (e) {} if (go) yvRun(yvAll(), 1); else yvStop();
}
for (const t of ['touchend', 'click']) document.addEventListener(t, () => { if (YV.wait) setTimeout(() => { if (YV.wait && YV.auto && !YV.on && yvPk()) yvRun(yvAll()); }, 90); }); // 第一次碰畫面

/* ---------- 這一頁有哪些字要念 ---------- */
const YVSEL = '.yjhero h3,.yjhero p:first-of-type,.yjowl p,.yjst>h3,.yjst>.yjmsg,.yjst>.fpts,.yjst .yjfull,.yjst>.ftip,.yjst>p:not(.fsub):not(.yjmsg):not(.ftip),.yjst>.yjwho,.yjst .goal,.yjtake,.yjst .fhow>div,.ftype .yjfull,.ftype>.ftag,.ftype>.ftip,.fdb,[data-yv]';
function yvBlk() { // → [[哪一塊, 要念的字]]，照畫面從上到下；收起來的先不念，打開才念
  const out = [], R = $('fate'); if (!R) return out;
  for (const e of R.querySelectorAll(YVSEL)) {
    let s = '', at = e; const P = e.parentNode;
    if (e.dataset.yv != null) { out.push([e, yvTxt(e)]); continue; } if (e.matches('.fdb') && e.querySelector('[data-yv]')) continue;
    if (e.matches('.yjfull') && e.closest('.fpts')) continue; // 詳細說明那一塊會一起念
    if (e.matches('.yjst>h3')) { s = yvTxt(e); for (let n = e.nextElementSibling; n && !n.matches('h3,.yjmsg,.fpts'); n = n.nextElementSibling) if (n.matches('p:not(.fsub)')) s += yvTxt(n); else if (n.matches('.yjopt')) s += [...n.children].map(yvOpt).join('\n'); }
    else if (e.matches('.yjst>p') && !e.matches('.yjmsg,.ftip') && P.querySelector(':scope>h3') && e.previousElementSibling && !e.closest('.yjend')) { let b = e.previousElementSibling; while (b && !b.matches('h3,.fpts,.yjmsg')) b = b.previousElementSibling; if (b && b.matches('h3')) continue; s = yvTxt(e); }
    else if (e.matches('.ftype>.ftag')) { s = yvTxt(e) + yvTxt(e.nextElementSibling); at = e.nextElementSibling; }
    else if (e.matches('.fdb')) { const L = [...e.children]; if (L.some(x => x.matches('.yjold'))) { for (const x of L) if (x.matches('h4,p:not(.fsub)')) out.push([x, yvTxt(x)]); continue; } if (L.length === 2 && L[1].matches('.ftip')) { out.push([L[0], yvTxt(L[0])], [L[1], yvTxt(L[1])]); continue; } s = yvTxt(e); }
    else s = yvTxt(e);
    if (e.matches('.yjend>p')) { if (e.matches('.ftip')) out.push([at, s]); continue; }
    if (yvSen(s).length) out.push([at, s]);
  }
  return out.filter(([e]) => e.offsetParent && !e.closest('details:not([open])'));
}
function yvPut() { // 每次畫好畫面就叫它：換一頁就整頁念，同一頁只念新出現的字（像答對了的說明、下一題）
  const k = yvPk(); if (!k) { YV.at = ''; if (YV.on || YV.wait) yvStop(); return; }
  const f = document.querySelector('#fate .ftop'); if (f && !yvBtn()) { const b = document.createElement('button'); b.className = 'yvb'; b.dataset.yj = 'yv'; f.classList.add('yvf'); f.append(b); const h = document.querySelector('header'); $('fate').style.setProperty('--yvh', (h && getComputedStyle(h).position === 'sticky' ? h.offsetHeight : 0) + 'px'); }
  const at = fV + (fV === 'yls' && yj ? [yj.k, yj.i, yj.end || 0] : ''), old = at === YV.at ? YV.b.map(x => x[1]) : [], S = yvAll(), add = S.filter(s => !old.includes(s)), same = at === YV.at; YV.at = at; if (!same) try { YV.auto = localStorage.getItem('kg_yv') === '0' ? 0 : 1; } catch (e) {} // 跟紫微學堂同一個設定
  
  if (YV.auto && add.length) return yvRun(add); if (YV.on && (!same || !S.includes(YV.on[YV.i].s))) yvStop(); else yvMark(); k.forEach(x => yvLoad(x).catch(() => {})); // 先在背景拿這一課的聲音
}
document.addEventListener('toggle', e => { if (e.target.closest && e.target.closest('#fate') && yvPk()) yvPut(); }, true); // 打開「更多」就念裡面的字，收起來就停
const YVV = 'db04944b'; // 錄音的版本：重錄以後會換，才不會拿到舊的聲音
window.yvTest = { YV, AU, units: yvUnits, key: yvKey, say: yvSay, sen: yvSen, cln: yvCln, fv: fGoTo, click: yjClick, run: yvRun, blk: yvBlk, btn: yvClick, load: yvLoad, open: openFate, quiet: () => { for (const k in S) S[k] = () => {}; } };
