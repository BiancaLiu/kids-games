/* 【fate/nu-voice.js】生命靈數學堂的中文錄音：每一頁自己從頭念到尾，右上角只有一顆按鈕（停／再念一次） */
/* 錄音在 audio/nu/<包>.mp3（很多句接在一起），idx.json 記每一句在哪裡（{ 包: { 句子的代號: [從第幾個位元組, 多長] } }）。
   包：每一課一包（N1…）、P 加法練習場、S 每一課都會用到的加法句子、H 首頁和圖鑑、W 小字典、C＋卡片代號、M 看我的生命靈數。打開那一頁才下載；還沒錄的包不會出現按鈕。英文字母和只有數字的選項不念。
   畫面上的字切成一句一句，去包裡找那一句的錄音，接起來一次播完。改了文字要重新錄，做法寫在 README「生命靈數學堂的中文錄音」。 */
const NV = { b: [], p: {}, c: {}, on: null, i: 0, n: 0, url: '', at: '', auto: 1 }; // b 這一頁的字、p 下載中的包、c 句子 → 聲音、on 正在念的幾塊、i 念到第幾塊、at 哪一頁、auto 要不要自己念
try { if (localStorage.getItem('kg_yv') === '0') NV.auto = 0; } catch (e) {} // 跟易經學堂同一個設定
const NVV = 'a17723fb'; // 錄音的版本：重錄以後會換，才不會拿到舊的聲音
function nvPk() { // 這一頁用哪幾包
  if (fV === 'nls' && nu) return [nu.k, 'S']; if (fV === 'nl' || fV === 'ng') return ['H']; if (fV === 'nw') return ['W'];
  if (fV.startsWith('nc:')) return ['C' + fV.slice(3)];
  if (fV === 'nm') return fMe ? ['M', 'S'] : null;
  return null;
}

/* ---------- 畫面上的字 → 要念的句子 ---------- */
const nvD = '零一二三四五六七八九', nvNum = n => { if (n.length === 4) return [...n].map(x => nvD[x]).join(''); n = +n; return n < 10 ? nvD[n] : n < 20 ? '十' + (n % 10 ? nvD[n % 10] : '') : n < 100 ? nvD[n / 10 | 0] + '十' + (n % 10 ? nvD[n % 10] : '') : n % 100 ? nvD[n / 100 | 0] + '百' + (n % 100 < 10 ? '零' + nvD[n % 100] : nvNum(String(n % 100)).replace(/^十/, '一十')) : nvD[n / 100] + '百'; };
const nvTxt = e => { // 一塊畫面的字：按鈕、圖、注音都不念
  if (e.nodeType === 3) return e.data; if (e.nodeType !== 1 || e.matches('svg,button:not(.nuopt button),.nudate,.nugd,.nug,.nuab,.nujar,.nuwd,.nupad,.nukey,.nubar,.nures,.nulns,.nust2 .nuopt,.fengl,.nusk,table,[aria-hidden="true"]')) return '';
  if (e.matches('.nuhg')) return [...e.querySelectorAll('.nuz>b')].map(b => b.textContent).join('');
  if (e.matches('.nueq')) { const m = e.textContent.match(/\d+/g).map(Number), t = m.pop(); return m.length === 2 && t < 13 ? `\n${m[0]} 加 ${m[1]} 等於 ${t}\n` : `\n全部加起來是 ${t}\n`; }
  if (e.matches('.nuopt button')) { const t = e.textContent.trim(), m = t.match(/^(\d+) 號$/); if (m && NUB[m[1]]) return `\n${nuNm(+m[1])}\n`; if ((t.match(/[\u4e00-\u9fff]/g) || []).length < 3) return ''; } // 只有數字、只有一兩個字的選項看得懂，不用念
  const s = [...e.childNodes].map(nvTxt).join(''); return e.tagName === 'SMALL' ? `，${s}，` : /^(P|H3|H4|LI|DIV|BUTTON|BR)$/.test(e.tagName) || (e.tagName === 'B' && e.parentNode.matches('.fdl,#none')) ? `\n${s}\n` : s;
};
const nvSay = s => s.replace(/[！!]+(?=」[^。，！？\n<])/g, '').replace(/[？?](?=」[^。，！？\n<])/g, '，').replace(/([＝=]) *？/g, '$1 多少？').replace(/ *[＝=] */g, '等於').replace(/ *× */g, '乘').replace(/ *\+ */g, '加').replace(/ *− */g, '減').replace(/➡️?/g, '，').replace(/[（(]([^（）()]*)[）)]/g, (m, x) => (/^[\u3105-\u3129ˊˇˋ˙\s]+$/.test(x) ? '' : `，${x}，`)).replace(/念 [\u3105-\u3129ˊˇˋ˙]+，/g, '') // 只有注音的不用念
  .replace(/　?＋　?/g, '，加上，').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u20E3\u200D⬅⬆⬇→⚡]/gu, ' ').replace(/…+/g, '，').replace(/[・　]/g, '，').replace(/～/g, '到').replace(/／/g, '，')
  .replace(/(^|[^第\d])2 ?(?=[種條個次張格顆位題])/g, '$1兩').replace(/\d+/g, nvNum).replace(/[A-Za-z]+/g, '').replace(/([\u4e00-\u9fff」』，。：]) +(?=[\u4e00-\u9fff「『《])/g, '$1').replace(/[!！；;]/g, '。').replace(/\?/g, '？').replace(/,/g, '，');
const nvCln = s => s.replace(/[「」『』《》〈〉\s]/g, '').replace(/[，、：]+(?=[，、：。？]|$)/g, '').replace(/^[，、：。]+/, '').replace(/。+$/, '');
const nvSen = s => (nvSay(s).match(/[^。？\n]+[。？]*/g) || []).filter(x => /[\u4e00-\u9fff]/.test(x));
const nvKey = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
/* 只有兩三個字的詞單獨念會聽不清楚，改成念一整句。k：o 選項、其他 */
const NVS = { 分分看: '一起來分分看', 試試看: '一起來試試看', 換你拼: '現在換你來拼', 也是五: '這次算出來，也是五', 多笑: '每天多笑一笑', 寫日記: '可以寫寫日記', 記帳: '學學看怎麼記帳', 為什麼: '想一想，這是為什麼呢？' };
const nvFix = (s, k) => nvSen(s).map(x => { const c = nvCln(x), t = c.replace(/？$/, ''), m = c.match(/^([一二三四五六七八九])(主見|合作|表達|條理|變化|照顧|思考|目標|分享)(?:，有(.)顆)?$/); if (m) return `${m[1]}號的力量是${m[2]}` + (m[3] ? `，有${m[3]}顆彈珠` : ''); if (NVS[t]) return NVS[t]; if (t.replace(/[^\u4e00-\u9fff]/g, '').length > 3) return x; return k === 'o' ? `是${t}嗎？` : fV === 'nw' ? `這個詞是${t}` : `這個是${t}`; }).join('\n');
/* 找錄音：先找整句，沒有就拆成逗號一段一段，再拆引號（跟著命盤組出來的句子） */
const nvUnits = (s, has) => { const out = [], miss = [], add = (x, g) => { const c = nvCln(x); if (c) { if (has(c)) { out.push([c, g]); return true; } return false; } return true; };
  for (const x of nvSen(s)) { if (add(x, 9)) continue; const L = x.match(/[^，、：]+[，、：]*/g) || []; L.forEach((y, i) => { const g = i === L.length - 1 ? 9 : 4; if (add(y, g)) return; const Q = y.split(/[「」]/).filter(z => nvCln(z)); Q.forEach((z, j) => { if (!add(z, j === Q.length - 1 ? g : 1)) miss.push(nvCln(z)); }); }); }
  return [out, miss]; };

/* ---------- 下載、播放 ---------- */
const nvGet = (f, t) => NV.p[f] || (NV.p[f] = fetch(`${VOX}audio/nu/${f}?v=${NVV}`).then(r => { if (!r.ok) throw r.status; return r[t](); }).catch(e => { delete NV.p[f]; throw e; })); // 拿過的不再拿；沒拿到的下次再試
const nvLoad = async k => { const j = (await nvGet('idx.json', 'json'))[k]; if (!j) throw 'none'; const b = await nvGet(k + '.mp3', 'arrayBuffer'); for (const x in j) NV.c[x] = new Uint8Array(b, j[x][0], j[x][1]); };
const nvStop = () => { NV.n++; NV.wait = 0; if (NV.on) { NV.on = null; if (AU.src === NV.url) AU.pause(); } nvMark(); };
const nvBtn = () => document.querySelector('#fate .nvb');
const nvTop = () => { const b = document.querySelector('header'), f = document.querySelector('#fate .ftop'); return (b && getComputedStyle(b).position === 'sticky' ? b.offsetHeight : 0) + (f ? f.offsetHeight : 0); };
function nvMark() { // 那一顆按鈕的字，還有正在念的那一塊
  const b = nvBtn(), q = NV.on && NV.on[NV.i], off = !NV.auto; document.querySelectorAll('#fate .nvnow').forEach(e => e.classList.remove('nvnow'));
  if (b) { b.classList.toggle('on', !!NV.on); b.classList.toggle('mute', off && !NV.on); b.textContent = NV.on ? '⏹ 停' : off ? '🔊 念給我聽' : '🔊 再念一次'; b.setAttribute('aria-label', NV.on ? '停止，先不要念' : '從頭念這一頁'); }
  const e = q && (NV.b.find(x => x[1] === q.s) || [])[0]; if (!e) return; e.classList.add('nvnow'); if (NV.eye === q) return; NV.eye = q; if (NV.hand) return;
  const r = e.getBoundingClientRect(), T = nvTop() + 10, B = innerHeight - 90; if (r.top < T || (r.bottom > B && r.top > T + 60)) window.scrollBy({ top: r.top - T - 20, behavior: 'smooth' }); // 念到畫面外面就捲過去
}
for (const t of ['wheel', 'touchmove']) window.addEventListener(t, () => { if (NV.on) NV.hand = 1; }, { passive: true }); // 自己在捲畫面，就不要搶
AU.addEventListener('timeupdate', () => { if (!NV.on || AU.src !== NV.url) return; const b = nvBtn(); if (!b || !b.offsetParent) return nvStop(); let i = 0; while (NV.on[i + 1] && NV.on[i + 1].t <= AU.currentTime + .05) i++; if (i !== NV.i) { NV.i = i; nvMark(); } }); // 走出學堂就停
AU.addEventListener('ended', () => { if (NV.on && AU.src === NV.url) { NV.on = null; nvMark(); } });
AU.addEventListener('play', () => { if (NV.on && NV.url && AU.src !== NV.url) { NV.on = null; nvMark(); } }); // 改聽英文了
document.addEventListener('visibilitychange', () => { if (document.hidden && NV.on) nvStop(); });
const NVGAP = 28; // 兩塊字中間停多久（一格 0.024 秒）
/* 念幾塊字：接成一個檔一次播完，每一塊中間停一下。hand = 自己按按鈕（這時候聲音出不來才要說明） */
async function nvRun(L, hand) {
  const k = nvPk(); if (!k || !L.length) return; if (NV.on && AU.src === NV.url) AU.pause(); if (hand) { AU.pause(); try { speechSynthesis.cancel(); } catch (e) {} }
  const n = ++NV.n, Q = L.map(s => ({ s, t: 1e9 })); Q[0].t = 0; NV.on = Q; NV.i = 0; NV.wait = 0; NV.hand = 0; nvMark();
  try {
    await Promise.all(k.map(nvLoad)); if (n !== NV.n) return; const P = [], g = x => Array(x).fill(NV.c.gap); let at = 0, any = 0; const add = A => A.forEach(x => { P.push(x); at += x.length; }), lost = [];
    for (const q of Q) { const [U, miss] = nvUnits(q.s, c => NV.c[nvKey(c)]); lost.push(...miss); if (!U.length) continue; add(g(any ? NVGAP : hand ? 2 : 12)); q.t = any ? at / 4000 : 0; any = 1; U.forEach(([c, z], j) => { add([NV.c[nvKey(c)]]); if (j < U.length - 1) add(g(Math.round(z * 1.5))); }); }
    if (lost.length) console.warn('沒有錄音', lost); if (!any) throw 0; NV.on = Q.filter(q => q.t < 1e9);
    if (NV.url) URL.revokeObjectURL(NV.url); NV.url = URL.createObjectURL(new Blob(P, { type: 'audio/mpeg' })); AU.src = NV.url; AU.currentTime = 0; nvMark(); await AU.play();
  } catch (e) {
    if (n !== NV.n || (e && e.name === 'AbortError')) return; NV.on = null; if (e && e.name === 'NotAllowedError') NV.wait = 1; nvMark(); if (!hand) return; // 還沒碰過畫面，手機不給出聲：等第一次碰畫面再念
    if (NV.wait) return toast('Please tap again.|請再按一次'); toast('The sound did not load. Check the internet and tap again.|聲音載不下來。看看網路有沒有連上，再按一次');
  }
}
const nvAll = () => (NV.b = nvBlk()).map(x => x[1]);
function nvClick() { // 只有一顆按鈕：在念就停（以後也先不要自己念），沒在念就從頭念這一頁（以後每一頁又會自己念）
  const go = !NV.on; NV.auto = go ? 1 : 0; try { localStorage.setItem('kg_yv', go ? '1' : '0'); } catch (e) {} if (go) nvRun(nvAll(), 1); else nvStop();
}
NUCMD.nv = nvClick;
for (const t of ['touchend', 'click']) document.addEventListener(t, () => { if (NV.wait) setTimeout(() => { if (NV.wait && NV.auto && !NV.on && nvPk()) nvRun(nvAll()); }, 90); }); // 第一次碰畫面

/* ---------- 這一頁有哪些字要念 ---------- */
const NVSEL = '.nuhero>div:last-child,.nustg>div,.nuowl p,.nust>h3,.nubig,.nust>.fpts:not(.nubig),.numsg,.nutake,.nust2,.nust>.nueq,.nuend>p,.nust .fhow>div,.nurd>*,#fate>.fcard:not(.nust):not(.nuhero):not(details)';
function nvBlk() { // → [[哪一塊, 要念的字]]，照畫面從上到下；收起來的先不念，打開才念
  const out = [], R = $('fate'); if (!R) return out; const lib = /^n[cw]/.test(fV);
  for (const e of R.querySelectorAll(NVSEL)) {
    if (e.matches('#fate>.fcard') && !lib && fV !== 'ng') continue; if (!e.offsetParent || e.closest('details:not([open])')) continue; let s;
    if (lib && e.matches('#fate>.fcard')) { const L = [...e.children], big = L[0].matches('.nufig,.em'); if (big) out.push([e, nvFix(nvTxt(e))]); else for (const x of L) if (nvSen(nvTxt(x)).length) out.push([x, nvFix(nvTxt(x))]); continue; }
    if (e.matches('.nust>h3')) { s = nvTxt(e); let n = e.nextElementSibling; if (n && n.matches('.nuopt') && !n.querySelector(':disabled')) s = nvFix(s) + '\n' + [...n.children].map(b => nvFix(nvTxt(b).trim().replace(/\n+/g, '，'), 'o')).filter(Boolean).join('\n'); else s = nvFix(s); }
    else s = nvFix(nvTxt(e));
    if (nvSen(s).length) out.push([e, s]);
  }
  return out;
}
let nvIdx = null; // 哪些包錄好了
function nvPut() { // 每次畫好畫面就叫它：換一頁就整頁念，同一頁只念新出現的字（像答對了的說明、下一題）
  const k = nvPk(); if (!k) { NV.at = ''; if (NV.on || NV.wait) nvStop(); return; }
  if (!nvIdx) { nvGet('idx.json', 'json').then(j => { nvIdx = j; nvPut(); }).catch(() => {}); return; } if (k.some(x => !nvIdx[x])) { NV.at = ''; if (NV.on) nvStop(); return; } // 這一頁還沒錄好
  const f = document.querySelector('#fate .ftop'); if (f && !nvBtn()) { const b = document.createElement('button'); b.className = 'nvb'; b.dataset.nu = 'nv'; f.classList.add('nvf'); f.append(b); const h = document.querySelector('header'); $('fate').style.setProperty('--yvh', (h && getComputedStyle(h).position === 'sticky' ? h.offsetHeight : 0) + 'px'); }
  const at = fV + (fV === 'nls' && nu ? [nu.k, nu.i, nu.end || 0] : fV === 'nm' ? [nuG, fPid] : ''), old = at === NV.at ? NV.b.map(x => x[1]) : [], N = nvAll(), add = N.filter(s => !old.some(o => o === s || o.startsWith(s.trimEnd() + '\n'))), same = at === NV.at; NV.at = at;
  if (NV.auto && add.length) return nvRun(add); if (NV.on && (!same || !N.includes(NV.on[NV.i].s))) nvStop(); else nvMark(); k.forEach(x => nvLoad(x).catch(() => {})); // 先在背景拿這一頁的聲音
}
document.addEventListener('toggle', e => { if (e.target.closest && e.target.closest('#fate') && nvPk()) nvPut(); }, true); // 打開「更多」就念裡面的字，收起來就停
window.nvTest = { NV, AU, pk: nvPk, units: nvUnits, key: nvKey, sen: nvSen, cln: nvCln, blk: nvBlk, put: nvPut, btn: nvClick, quiet: () => { for (const k in S) S[k] = () => {}; } };
