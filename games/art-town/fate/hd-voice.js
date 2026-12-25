/* 【fate/hd-voice.js】人類圖學堂的中文錄音：每一頁自己從頭念到尾，右上角只有一顆按鈕（停／再念一次） */
/* 錄音在 audio/hd/<包>.mp3（很多句接在一起），idx.json 記每一句在哪裡（{ 包: { 句子的代號: [從第幾個位元組, 多長] } }）。
   包：每一課一包（H1…）、U 首頁和圖鑑、W 小字典、T0～4 類型、C0～8 燈、A 權威、L 爻、N0～3 通道、G0～7 閘門、M 看我的人類圖。打開那一頁才下載；還沒錄的包不會出現按鈕。
   畫面上的字切成一句一句，去包裡找那一句的錄音，接起來一次播完。改了文字要重新錄，做法寫在 README「人類圖學堂的中文錄音」。 */
const HV = { b: [], p: {}, c: {}, on: null, i: 0, n: 0, url: '', at: '', auto: 1 }; // b 這一頁的字、p 下載中的包、c 句子 → 聲音、on 正在念的幾塊、i 念到第幾塊、at 哪一頁、auto 要不要自己念
try { if (localStorage.getItem('kg_yv') === '0') HV.auto = 0; } catch (e) {} // 跟易經學堂同一個設定
const HVV = '0'; // 錄音的版本：重錄以後會換，才不會拿到舊的聲音
function hvPk() { // 這一頁用哪幾包
  if (fV === 'hls' && hg) return [hg.k]; if (fV === 'hl' || fV === 'hg') return ['U']; if (fV === 'hw') return ['W'];
  if (fV.startsWith('hc:')) return [hvCd(fV.slice(3))];
  if (fV === 'hm') { if (!fMe) return ['M']; const H = fCalc().hd, G = hgG, ls = H.prof.split('/'); return ['M', ...new Set((G < 2 ? ['t' + H.type] : G === 2 ? ['a' + H.auth] : G < 5 ? HGCK.map(c => 'c' + c) : G === 5 ? H.ch.map(c => 'w' + c.join('-')) : G === 6 ? ls.map(l => 'l' + l) : [H.P.Sun, H.P.Earth].map(x => 'g' + x.g)).map(hvCd))]; }
  return null;
}
const hvCd = n => { const k = n.slice(1), t = n[0]; return t === 't' ? 'T' + HGTK.indexOf(k) : t === 'c' ? 'C' + HGCK.indexOf(k) : t === 'a' ? 'A' : t === 'l' ? 'L' : t === 'w' ? 'N' + (hgChK.indexOf(k) / 9 | 0) : 'G' + ((+k - 1) / 8 | 0); }; // 一張卡片在哪一包

/* ---------- 畫面上的字 → 要念的句子 ---------- */
const hvD = '零一二三四五六七八九', hvNum = n => { if (n.length === 4) return [...n].map(x => hvD[x]).join(''); n = +n; return n < 10 ? hvD[n] : n < 20 ? '十' + (n % 10 ? hvD[n % 10] : '') : n < 100 ? hvD[n / 10 | 0] + '十' + (n % 10 ? hvD[n % 10] : '') : n % 100 ? hvD[n / 100 | 0] + '百' + (n % 100 < 10 ? '零' + hvD[n % 100] : hvNum(String(n % 100)).replace(/^十/, '一十')) : hvD[n / 100] + '百'; };
const hvTxt = e => { // 一塊畫面的字：按鈕、圖、注音都不念
  if (e.nodeType === 3) return e.data; if (e.nodeType !== 1 || e.matches('svg,button:not(.hgopt button,.hgbk button),.hgmap,.hgwr,.hgbn,.hgnq,table,[aria-hidden="true"]')) return '';
  if (e.matches('.hghg')) return [...e.querySelectorAll('.hgz>b')].map(b => b.textContent).join('');
  const s = [...e.childNodes].map(hvTxt).join(''); return e.tagName === 'SMALL' ? `，${s}，` : /^(P|H3|H4|LI|DIV|BUTTON|BR)$/.test(e.tagName) || (e.tagName === 'B' && e.parentNode.matches('.fdl,.hgrd p')) ? `\n${s}\n` : s;
};
const hvSay = s => s.replace(/」「/g, '」，「').replace(/[！!]+(?=」[^。，！？\n<])/g, (m, i, t) => (t[i - 1] === '嗯' ? '' : '，')).replace(/[？?](?=」[^。，！？\n<])/g, '，').replace(/(\d+)%/g, '百分之$1').replace(/➡️?/g, '，').replace(/[（(]([^（）()]*)[）)]/g, (m, x) => (/^[\u3105-\u3129ˊˇˋ˙\s]+$/.test(x) ? '' : `，${x}，`)).replace(/念 [\u3105-\u3129ˊˇˋ˙]+，/g, '') // 只有注音的不用念
  .replace(/　?＋　?/g, '，加上，').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u20E3\u200D⬅⬆⬇→⚡]/gu, ' ').replace(/…+/g, '，').replace(/[・　]/g, '，').replace(/～/g, '到').replace(/(\d+)-(\d+)/g, '$1、$2，').replace(/(\d)\.(\d)/g, '$1點$2').replace(/(\d)\/(\d)/g, '$1、$2').replace(/／/g, '，')
  .replace(/(^|[^第\d])2 ?(?=[種條個次張格顆位題])/g, '$1兩').replace(/\d+/g, hvNum).replace(/([\u4e00-\u9fff」』，。：]) +(?=[\u4e00-\u9fff「『《])/g, '$1').replace(/[!！；;]/g, '。').replace(/\?/g, '？').replace(/,/g, '，');
const hvCln = s => s.replace(/[「」『』《》〈〉\s]/g, '').replace(/[，、：]+(?=[，、：。？]|$)/g, '').replace(/^[，、：。]+/, '').replace(/。+$/, '');
const hvSen = s => (hvSay(s).match(/[^。？\n]+[。？]*/g) || []).filter(x => /[\u4e00-\u9fff]/.test(x));
/* 只有一兩個字的詞單獨念會聽不清楚，改成念一整句。k：o 選項、b 籃子、其他 */
const HVS = { 今天: '第一天，就是今天', 明天: '第二天，到了明天', 後天: '第三天，到了後天', 分分看: '一起來分分看', 數數看: '一起來數數看', 找找看: '一起來找找看', 到了: '太好了，走到了', 學得深: '學東西學得很深', 接通了: '這條線接通了嗎？', 還沒有: '還是還沒有接通呢？' };
const hvFix = (s, k) => hvSen(s).map(x => { const c = hvCln(x); if (HVS[c]) return HVS[c]; if (c.replace(/[^\u4e00-\u9fff]/g, '').length > 3) return x; const t = c.replace(/？$/, ''); return k === 'o' ? `是${t}嗎？` : k === 'b' ? `這一籃是${t}` : fV === 'hw' ? `這個詞是${t}` : `這個是${t}`; }).join('\n');
const hvKey = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
/* 找錄音：先找整句，沒有就拆成逗號一段一段，再拆引號（跟著命盤組出來的句子） */
const hvUnits = (s, has) => { const out = [], miss = [], add = (x, g) => { const c = hvCln(x); if (c) { if (has(c)) { out.push([c, g]); return true; } return false; } return true; };
  for (const x of hvSen(s)) { if (add(x, 9)) continue; const L = x.match(/[^，、：]+[，、：]*/g) || []; L.forEach((y, i) => { const g = i === L.length - 1 ? 9 : 4; if (add(y, g)) return; const Q = y.split(/[「」]/).filter(z => hvCln(z)); Q.forEach((z, j) => { if (!add(z, j === Q.length - 1 ? g : 1)) miss.push(hvCln(z)); }); }); }
  return [out, miss]; };

/* ---------- 下載、播放 ---------- */
const hvGet = (f, t) => HV.p[f] || (HV.p[f] = fetch(`audio/hd/${f}?v=${HVV}`).then(r => { if (!r.ok) throw r.status; return r[t](); }).catch(e => { delete HV.p[f]; throw e; })); // 拿過的不再拿；沒拿到的下次再試
const hvLoad = async k => { const j = (await hvGet('idx.json', 'json'))[k]; if (!j) throw 'none'; const b = await hvGet(k + '.mp3', 'arrayBuffer'); for (const x in j) HV.c[x] = new Uint8Array(b, j[x][0], j[x][1]); };
const hvStop = () => { HV.n++; HV.wait = 0; if (HV.on) { HV.on = null; if (AU.src === HV.url) AU.pause(); } hvMark(); };
const hvBtn = () => document.querySelector('#fate .hvb');
const hvTop = () => { const b = document.querySelector('header'), f = document.querySelector('#fate .ftop'); return (b && getComputedStyle(b).position === 'sticky' ? b.offsetHeight : 0) + (f ? f.offsetHeight : 0); };
function hvMark() { // 那一顆按鈕的字，還有正在念的那一塊
  const b = hvBtn(), q = HV.on && HV.on[HV.i], off = !HV.auto; document.querySelectorAll('#fate .hvnow').forEach(e => e.classList.remove('hvnow'));
  if (b) { b.classList.toggle('on', !!HV.on); b.classList.toggle('off', off && !HV.on); b.textContent = HV.on ? '⏹ 停' : off ? '🔊 念給我聽' : '🔊 再念一次'; b.setAttribute('aria-label', HV.on ? '停止，先不要念' : '從頭念這一頁'); }
  const e = q && (HV.b.find(x => x[1] === q.s) || [])[0]; if (!e) return; e.classList.add('hvnow'); if (HV.eye === q) return; HV.eye = q; if (HV.hand) return;
  const r = e.getBoundingClientRect(), T = hvTop() + 10, B = innerHeight - 90; if (r.top < T || (r.bottom > B && r.top > T + 60)) window.scrollBy({ top: r.top - T - 20, behavior: 'smooth' }); // 念到畫面外面就捲過去
}
for (const t of ['wheel', 'touchmove']) window.addEventListener(t, () => { if (HV.on) HV.hand = 1; }, { passive: true }); // 自己在捲畫面，就不要搶
AU.addEventListener('timeupdate', () => { if (!HV.on || AU.src !== HV.url) return; const b = hvBtn(); if (!b || !b.offsetParent) return hvStop(); let i = 0; while (HV.on[i + 1] && HV.on[i + 1].t <= AU.currentTime + .05) i++; if (i !== HV.i) { HV.i = i; hvMark(); } }); // 走出學堂就停
AU.addEventListener('ended', () => { if (HV.on && AU.src === HV.url) { HV.on = null; hvMark(); } });
AU.addEventListener('play', () => { if (HV.on && HV.url && AU.src !== HV.url) { HV.on = null; hvMark(); } }); // 改聽英文了
document.addEventListener('visibilitychange', () => { if (document.hidden && HV.on) hvStop(); });
const HVGAP = 28; // 兩塊字中間停多久（一格 0.024 秒）
/* 念幾塊字：接成一個檔一次播完，每一塊中間停一下。hand = 自己按按鈕（這時候聲音出不來才要說明） */
async function hvRun(L, hand) {
  const k = hvPk(); if (!k || !L.length) return; if (HV.on && AU.src === HV.url) AU.pause(); if (hand) { AU.pause(); try { speechSynthesis.cancel(); } catch (e) {} }
  const n = ++HV.n, Q = L.map(s => ({ s, t: 1e9 })); Q[0].t = 0; HV.on = Q; HV.i = 0; HV.wait = 0; HV.hand = 0; hvMark();
  try {
    await Promise.all(k.map(hvLoad)); if (n !== HV.n) return; const P = [], g = x => Array(x).fill(HV.c.gap); let at = 0, any = 0; const add = A => A.forEach(x => { P.push(x); at += x.length; }), lost = [];
    for (const q of Q) { const [U, miss] = hvUnits(q.s, c => HV.c[hvKey(c)]); lost.push(...miss); if (!U.length) continue; add(g(any ? HVGAP : hand ? 2 : 12)); q.t = any ? at / 4000 : 0; any = 1; U.forEach(([c, z], j) => { add([HV.c[hvKey(c)]]); if (j < U.length - 1) add(g(Math.round(z * 1.5))); }); }
    if (lost.length) console.warn('沒有錄音', lost); if (!any) throw 0; HV.on = Q.filter(q => q.t < 1e9);
    if (HV.url) URL.revokeObjectURL(HV.url); HV.url = URL.createObjectURL(new Blob(P, { type: 'audio/mpeg' })); AU.src = HV.url; AU.currentTime = 0; hvMark(); await AU.play();
  } catch (e) {
    if (n !== HV.n || (e && e.name === 'AbortError')) return; HV.on = null; if (e && e.name === 'NotAllowedError') HV.wait = 1; hvMark(); if (!hand) return; // 還沒碰過畫面，手機不給出聲：等第一次碰畫面再念
    if (HV.wait) return toast('Please tap again.|請再按一次'); toast('The sound did not load. Check the internet and tap again.|聲音載不下來。看看網路有沒有連上，再按一次');
  }
}
const hvAll = () => (HV.b = hvBlk()).map(x => x[1]);
function hvClick() { // 只有一顆按鈕：在念就停（以後也先不要自己念），沒在念就從頭念這一頁（以後每一頁又會自己念）
  const go = !HV.on; HV.auto = go ? 1 : 0; try { localStorage.setItem('kg_yv', go ? '1' : '0'); } catch (e) {} if (go) hvRun(hvAll(), 1); else hvStop();
}
HGCMD.hv = hvClick;
for (const t of ['touchend', 'click']) document.addEventListener(t, () => { if (HV.wait) setTimeout(() => { if (HV.wait && HV.auto && !HV.on && hvPk()) hvRun(hvAll()); }, 90); }); // 第一次碰畫面

/* ---------- 這一頁有哪些字要念 ---------- */
const HVSEL = '.hghero>div:last-child,.hgstg>div,.hgowl p,.hgst>h3,.hgbig,.hgst>.fpts:not(.hgbig),.hgst>p:not(.fsub),.hgmsg,.hgbk,.hgtake,.hgst .fhow>div,.hgrd>*,#fate>.fcard:not(.hgst):not(.hghero):not(details)';
function hvBlk() { // → [[哪一塊, 要念的字]]，照畫面從上到下；收起來的先不念，打開才念
  const out = [], R = $('fate'); if (!R) return out; const lib = /^h[cw]/.test(fV) && fV !== 'hm';
  for (const e of R.querySelectorAll(HVSEL)) {
    if (e.matches('#fate>.fcard:not(.fneed)') && !lib && fV !== 'hg') continue; if (!e.offsetParent || e.closest('details:not([open])')) continue; let s;
    if (lib && e.matches('#fate>.fcard')) { const L = [...e.children], big = L[0].matches('.hgfig,.em,.hgwr,.hgbn'); if (big) out.push([e, hvFix(hvTxt(e))]); else for (const x of L) if (hvSen(hvTxt(x)).length) out.push([x, hvFix(hvTxt(x))]); continue; }
    if (e.matches('.hgst>h3')) { s = hvFix(hvTxt(e)); let n = e.nextElementSibling; if (n && n.matches('.hgopt') && !n.querySelector(':disabled')) s += '\n' + [...n.children].map(b => hvFix(hvTxt(b).trim().replace(/\n+/g, '，'), 'o')).join('\n'); }
    else s = e.matches('.hgbk') ? [...e.children].map(b => hvFix(hvTxt(b).trim().replace(/\n+/g, '，'), 'b')).join('\n') : hvFix(hvTxt(e));
    if (hvSen(s).length) out.push([e, s]);
  }
  return out;
}
let hvIdx = null; // 哪些包錄好了
function hvPut() { // 每次畫好畫面就叫它：換一頁就整頁念，同一頁只念新出現的字（像答對了的說明、下一題）
  const k = hvPk(); if (!k) { HV.at = ''; if (HV.on || HV.wait) hvStop(); return; }
  if (!hvIdx) { hvGet('idx.json', 'json').then(j => { hvIdx = j; hvPut(); }).catch(() => {}); return; } if (k.some(x => !hvIdx[x])) { HV.at = ''; if (HV.on) hvStop(); return; } // 這一頁還沒錄好
  const f = document.querySelector('#fate .ftop'); if (f && !hvBtn()) { const b = document.createElement('button'); b.className = 'hvb'; b.dataset.hg = 'hv'; f.classList.add('hvf'); f.append(b); const h = document.querySelector('header'); $('fate').style.setProperty('--hvh', (h && getComputedStyle(h).position === 'sticky' ? h.offsetHeight : 0) + 'px'); }
  const at = fV + (fV === 'hls' && hg ? [hg.k, hg.i, hg.end || 0] : fV === 'hm' ? [hgG, fPid, fMe ? 1 : 0] : ''), old = at === HV.at ? HV.b.map(x => x[1]) : [], N = hvAll(), add = N.filter(s => !old.some(o => o === s || o.startsWith(s.trimEnd() + '\n'))), same = at === HV.at; HV.at = at;
  if (HV.auto && add.length) return hvRun(add); if (HV.on && (!same || !N.includes(HV.on[HV.i].s))) hvStop(); else hvMark(); k.forEach(x => hvLoad(x).catch(() => {})); // 先在背景拿這一頁的聲音
}
document.addEventListener('toggle', e => { if (e.target.closest && e.target.closest('#fate') && hvPk()) hvPut(); }, true); // 打開「更多」就念裡面的字，收起來就停
window.hvTest = { HV, AU, pk: hvPk, units: hvUnits, key: hvKey, sen: hvSen, cln: hvCln, blk: hvBlk, put: hvPut, btn: hvClick, quiet: () => { for (const k in S) S[k] = () => {}; } };
