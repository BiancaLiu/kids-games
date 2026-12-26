/* 【psy/psy.js】心理學好好玩：大廳、每一課的封面、每一關的外框、共用的玩法（翻頁、猜猜看、小測驗、長條圖）、存檔 */
/* 一課 = PSL[代號] = { art() 封面圖, T { 代號: 要念的字 }, st [關卡], more [[標題, 內容]] }
   T 一定要有：q 封面的問題、card 學到的一句話（收進發現本）、home 回家可以做的小實驗。
   關卡 = { i 圖, n 名字, run(x) 怎麼玩 }；run 做完就到下一關，最後一關做完就收進發現本。
   加新的一課：寫一個 psy/l-xxx.js，名字放在 PSNM，順序放在 PSST，錄音，跑 stamp。
   存檔：kg_world.ps = { d: { 課: 1 }, q: { 課: 過了幾關 }, p: 上次玩哪一課 }；第一次學完一課的金幣記在帳本（why 'ps'，ref 是課的代號）。
   孩子自己的結果（幾秒、選了什麼）只放在這台裝置：kg_psy_me 是最近一次，kg_psy_log 是每一次（看 psy/log.js）。不放進小鎮存檔，也不會上雲端。心情、難過的事完全不記。 */
TOWN.push('psy'); PLACES.psy = ['🧠', '心理學好好玩', 'Psychology fun', '#5cc2b0']; TSLOT.push([642, 540, 3]);
const PSL = {}, PSPAY = 5;
const PSNM = { base: '心理學是什麼', line: '眼睛會騙你', stroop: '顏色和字打架', change: '哪裡不一樣', swit: '一次做兩件事', span: '一次記得住幾個', drm: '記得沒發生的事', test: '怎麼記最牢', mirror: '鏡子畫星星', face: '臉會說話嗎', name: '幫感覺取名字', breath: '身體的慢慢鍵', talk: '誰可以陪我', tom: '他知不知道', asch: '大家都這樣選', by: '有人需要幫忙', wait: '等一下有兩個', rule: '猜猜我的規則', luck: '運氣會記得嗎', plan: '如果，就', myth: '真的還是假的', mine: '我的小研究' };
const PSST = [['先認識', '第一次來，從這裡開始', ['base'], '#ff6f52'], ['第一站・看', '眼睛和注意力', ['line', 'stroop', 'change', 'swit'], '#2f9c8c'], ['第二站・記', '記憶和練習', ['span', 'drm', 'test', 'mirror'], '#3d7fc4'], ['第三站・感覺', '認識自己的心情', ['face', 'name', 'breath', 'talk'], '#d9608a'], ['第四站・別人', '跟別人在一起', ['tom', 'asch', 'by', 'wait'], '#c98a12'], ['第五站・想', '腦袋怎麼做決定', ['rule', 'luck', 'plan', 'myth'], '#6f63b8'], ['畢業', '換你當研究員', ['mine'], '#ff6f52']];
const PSC = { // 每一課共用的話
  hi: '我叫問問。心理學，就是研究人怎麼想、怎麼感覺、怎麼做。每一課都先動手玩一個小實驗，玩完再告訴你為什麼。',
  hi2: '這裡沒有考試。每個人的結果都不一樣，沒有誰好誰壞。',
  bk: '這是你的發現本。每學完一課，就會多一張發現卡。', bk0: '還沒有發現卡。先去玩一課吧！',
  fin: '做完了！這張發現卡收進你的發現本。', allg: '每一課都玩過了！你可以拿發現本，做實驗給家人看。',
  lg: '這是你的紀錄。每玩一次，就會存一筆，玩幾次都可以。', lg0: '還沒有紀錄。先去玩一課，結果就會存在這裡。', lg2: '每次的結果都會不一樣，很正常。跟以前的自己比就好。', lgk: '每一次都在這裡，最新的在最上面。', fin2: '這一次的結果，也存進你的紀錄了。',
  tryh: '回家試試看：', ok1: '對！', no1: '再想想看。'
};
const psAll = () => PSST.flatMap(s => s[2]).filter(k => PSL[k]);
const psCol = k => (PSST.find(s => s[2].includes(k)) || PSST[0])[3];
let psV = 'hall', psK = '', psN = 0, psX = null;
const psGet = () => { const g = world().ps || {}, d = Object.assign({}, g.d), L = ledger(); for (const k in L) if (L[k] && L[k].why === 'ps' && L[k].ref) d[L[k].ref] = 1; return { d, q: Object.assign({}, g.q), p: g.p || '' }; };
const psSave = f => { const w = world(), g = w.ps = w.ps || {}; g.d = g.d || {}; g.q = g.q || {}; f(g); saveWorld(w); };
const psNext = () => { const d = psGet().d; return psAll().find(k => !d[k]) || ''; };
const psMe = (k, v) => { const m = get('kg_psy_me', {}) || {}; if (v === undefined) return m[k]; m[k] = v; put('kg_psy_me', m); return v; }; // 只在這台裝置
const psShuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const psFmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const psStr = (k, v) => { const T = (PSL[psK] || {}).T || {}, s = k in T ? T[k] : k in PSC ? PSC[k] : k; return v ? s.replace(/\{(\w+)\}/g, (m, n) => v[n]) : s; };
const psTop = () => { const h = document.querySelector('header'); return h && getComputedStyle(h).position === 'sticky' ? h.offsetHeight + 4 : 4; };
const psP = (k, v, c = '') => `<p class="${c}" data-k="${k}">${psFmt(psStr(k, v))}</p>`;

function openPsy(keep) { psV = 'hall'; psRender(keep); }
const psGo = (v, k, n) => { psV = v; if (k != null) psK = k; if (n != null) psN = n; psRender(); };
function psRender(keep) {
  psvStop(); if (psX) psX.off(); psX = null; stopRide(); const P = PSL[psK]; const wd = ['hall', 'book', 'log'].includes(psV); if (!wd && !P) psV = 'hall';
  const h = psV === 'hall' ? psHall() : psV === 'book' ? psBookPg() : psV === 'log' ? psLogPg() : psV === 'cover' ? psCover(P) : psStep(P);
  showPlace(placeHead('🧠', '心理學好好玩', 'Psychology fun', 'psy') + `<div id="ps" style="--pc:${psV === 'log' && psLK ? psCol(psLK) : wd ? '#2f9c8c' : psCol(psK)}">${h}</div>`, keep);
  { const hd = $('ps').previousElementSibling; if (hd && psV !== 'hall') { hd.hidden = true; if (!keep) window.scrollTo(0, 0); } }
  $('ps').addEventListener('click', psClick); psvLoad('com').catch(() => {}); if (P && psV !== 'hall') psvLoad(psK).catch(() => {});
  if (psV === 'play') psRun(P); else psvNew(); psvMark();
}
function psClick(e) {
  e.stopPropagation(); const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.id === 'psV') return psvTap(); if (b.dataset.ps == null) return; let [a, k, n] = b.dataset.ps.split(':'); S.tap();
  if (a === 'hall') return psGo('hall'); if (a === 'book') return psGo('book'); if (a === 'open') return psGo('cover', k); if (a === 'play') { k = k || psK; psLGo(k, +n || 0); return psGo('play', k, +n || 0); }
  if (a === 'log') { psLK = k || ''; psLN = PSLPG; return psGo('log'); } if (a === 'logm') { psLN += PSLPG; return psRender(true); }
  if (a === 'soon') return toast('Coming soon!|這一課還在做，做好就會打開');
  if (a === 'wipe') { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = '再按一次，紀錄就全部清掉，找不回來'; return; } put('kg_psy_me', {}); put(PSLK, []); psLI = 0; toast('Your results are cleared.|這台裝置上的紀錄都清掉了'); return psRender(true); }
}
const psVB = () => `<button id="psV" class="psvb" ${psvHas(psvPk()) ? '' : 'hidden'}>🔊 再念一次</button>`;

/* ---------- 大廳 ---------- */
function psHall() {
  const g = psGet(), n = psNext(), A = psAll(), done = A.filter(k => g.d[k]).length, cur = g.p && PSL[g.p] && !g.d[g.p] && g.q[g.p] ? g.p : '';
  const card = k => { const P = PSL[k]; return P ? `<button class="pscard${k === n ? ' next' : ''}" data-ps="open:${k}"><span class="psart">${P.art()}</span><b>${PSNM[k]}</b><small>${P.T.q}</small>${g.d[k] ? '<i class="psdn">✓ 有發現卡</i>' : k === n ? '<i class="psnx">玩這個</i>' : ''}</button>` : `<button class="pscard soon" data-ps="soon"><b>${PSNM[k]}</b><small>還在做</small></button>`; };
  return `<div class="pstop"><button class="psbk" data-ps="book">📒 我的發現本 ${done}</button>${psVB()}</div>
    <div class="pshero">${psWho(done ? 'love' : 'smile')}<div><h2>用小實驗，認識自己的心</h2>${psP('hi')}${psP('hi2')}</div></div>${PSVV && !PSVP ? '' : `<p class="psnote">🔈 ${PSVV ? '有些課的朗讀還在錄，錄好就會補上。' : '朗讀還沒錄，錄好就會自己念。現在先請大人陪著讀。'}</p>`}
    ${cur || n ? `<button class="psbtn wide" data-ps="${cur ? `play:${cur}:${Math.min(g.q[cur], PSL[cur].st.length - 1)}` : 'open:' + n}">${cur ? `接著玩〈${PSNM[cur]}〉` : done ? `下一課〈${PSNM[n]}〉` : `開始：${PSNM[n]}`} ▶</button>` : `<div class="psnote">${psP('allg')}</div>`}
    ${(z => (z ? `<button class="psbtn b3 wide" data-ps="log">📊 我的紀錄（玩過 ${z} 次）</button>` : ''))(psLSee().length)}
    ${PSST.map(([t, s, L, c]) => `<section class="pssec" style="--pc:${c}"><h3>${t}<small>${s}</small></h3><div class="psgrid${L.length === 1 ? ' one' : ''}">${L.map(card).join('')}</div></section>`).join('')}
    <details class="psmore"><summary>給大人的說明</summary><div><p>每一課有五關：先猜、動手做小實驗、看自己的結果、聽為什麼、想想平常怎麼用。學完得到 ${PSPAY} 金幣，每一課只給一次。</p><p>這裡不是測驗，不會說孩子聰不聰明、有沒有問題。手機上的小實驗只是體驗，結果會受手機、心情和當天狀況影響。</p><p>每一課用的研究都查過來源，寫在那一課的「給大人」裡。後來重做結果不一樣的，我們會照實說。</p><p>每玩一次會存一筆，在「我的紀錄」可以看每一次的結果。紀錄只存在這台裝置，不會傳出去，換一台就看不到；孩子選了什麼心情、想找誰陪，完全不記。<button class="psbtn b3" data-ps="wipe">清掉這台裝置上的紀錄</button></p><p>中文朗讀是電腦合成的台灣腔聲音：用聯發科技的 BreezyVoice（Apache-2.0），聲音樣本來自 Common Voice（CC0）。圖和文字都是我們自己畫、自己寫的。</p></div></details>`;
}
/* ---------- 發現本 ---------- */
function psBookPg() {
  const g = psGet(), L = psAll().filter(k => g.d[k]); return `<div class="pstop"><button class="psbk" data-ps="hall">⬅ 大廳</button>${psVB()}</div><div class="pshero">${psWho('love')}<div><h2>我的發現本</h2>${psP(L.length ? 'bk' : 'bk0')}</div></div>
    <div class="pscol">${L.map(k => `<article class="psdc" style="--pc:${psCol(k)}"><div class="psart">${PSL[k].art()}</div><div><h3>${PSNM[k]}</h3><p data-k="card" data-l="${k}">${psFmt(PSL[k].T.card)}</p><div class="pshome"><b data-k="tryh">🏠 回家試試看</b><p data-k="home" data-l="${k}">${psFmt(PSL[k].T.home)}</p></div><button class="psbtn b3" data-ps="open:${k}">再玩一次</button></div></article>`).join('')}</div>`;
}
/* ---------- 封面 ---------- */
function psCover(P) {
  const g = psGet(), d = g.d[psK], q = d ? P.st.length : g.q[psK] || 0, go = d ? 0 : Math.min(q, P.st.length - 1);
  return `<div class="pstop"><button class="psbk" data-ps="hall">⬅ 大廳</button>${psVB()}</div>
    <article class="pscov"><div class="psart big">${P.art()}</div><h2>${PSNM[psK]}</h2>${psP('q', null, 'psq')}
      <button class="psbtn wide" data-ps="play:${psK}:${go}">${d ? '再玩一次' : q ? `接著玩第 ${go + 1} 關` : '開始玩'} ▶</button>
      <div class="pslv">${P.st.map((t, i) => `<button data-ps="play:${psK}:${i}"${i > q ? ' disabled' : ''} class="${i < q ? 'ok' : i === q ? 'cur' : ''}"><i>${t.i}</i><span>${t.n}</span>${i < q ? '<u>✓</u>' : ''}</button>`).join('')}</div></article>
    ${(z => (z ? `<button class="psbtn b3 wide" data-ps="log:${psK}">📊 看以前的紀錄（${z} 次）</button>` : ''))(psLSee(psK).length)}
    ${d ? `<section class="psbox"><h3>📒 我的發現</h3>${psP('card')}<h3>🏠 回家試試看</h3>${psP('home')}</section>` : ''}
    ${(P.more || []).map(([t, h]) => `<details class="psmore"><summary>${t}</summary><div>${h}</div></details>`).join('')}`;
}
/* ---------- 一關的外框和工具 ---------- */
const psStep = P => `<div class="pstop"><button class="psbk" data-ps="open:${psK}">⬅ ${PSNM[psK]}</button>${psVB()}</div><div class="pstrk">${P.st.map((s, i) => `<span class="${i < psN ? 'ok' : i === psN ? 'cur' : ''}"><i>${s.i}</i><small>${s.n}</small></span>`).join('')}</div><div id="psE"></div><div id="psF"></div>`;
function psRun(P) {
  const t = P.st[psN] || P.st[psN = 0], off = []; let dead = false; const E = () => $('psE'), F = () => $('psF');
  const x = psX = {
    P, D: {}, on: f => off.push(f), off: () => { dead = true; off.forEach(f => { try { f(); } catch (e) {} }); }, dead: () => dead, hint: null,
    ev: (el, n, f, o) => { el.addEventListener(n, f, o); off.push(() => el.removeEventListener(n, f, o)); },
    wait: ms => new Promise(r => { const i = setTimeout(() => dead || r(), ms); off.push(() => clearTimeout(i)); }),
    every: (ms, f) => { const i = setInterval(() => dead || f(), ms), s = () => clearInterval(i); off.push(s); return s; },
    p: psP, s: psStr, hush: psvStop, read: psvNew,
    bub: (k, m = 'smile', v) => `<div class="psbub">${psWho(m)}${psP(k, v)}</div>`,
    put: (h, keep) => { x.hint = null; E().innerHTML = h; F().innerHTML = ''; if (!keep) window.scrollTo(0, 0); psvNew(); return E(); },
    add: (h, host) => { const d = document.createElement('div'); d.className = 'psadd'; d.innerHTML = h; (host || E()).appendChild(d); psvNew(); x.show(d); return d; },
    show: el => { const r = el.getBoundingClientRect(); if (r.bottom > innerHeight - 86 || r.top < psTop()) el.scrollIntoView({ block: r.height > innerHeight * .6 ? 'start' : 'center', behavior: 'smooth' }); },
    /* 下面的大按鈕：按了才往下 */
    next: (lab = '下一頁 ▶', two) => new Promise(res => { F().innerHTML = `${two ? `<button class="psbtn b2 wide" data-n="1">${two}</button>` : ''}<button class="psbtn wide" data-n="0">${lab}</button>`; x.hint = () => F().querySelector('[data-n="0"]'); F().onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; e.stopPropagation(); S.tap(); psvStop(); F().onclick = null; F().innerHTML = ''; x.hint = null; res(+b.dataset.n); }; const r = F().getBoundingClientRect(); if (r.top > innerHeight - 90 && E().getBoundingClientRect().height < innerHeight * .8) F().scrollIntoView({ block: 'end', behavior: 'smooth' }); }),
    /* 一頁：b 問問說的話、t 標題、pic 圖、p 一段一段的字、h 其他 */
    page: o => (o.b ? x.bub(o.b, o.m, o.v) : '') + (o.t ? `<h3 class="pst">${o.t}</h3>` : '') + (o.pic ? `<div class="psfig">${o.pic}</div>` : '') + (o.h || '') + (o.p ? `<div class="psbox">${[].concat(o.p).map(k => psP(k, o.v)).join('')}</div>` : ''),
    card: async o => { x.put(x.page(o)); if (o.go) o.go(E()); return x.next(o.btn, o.two); },
    /* 猜一猜：沒有對錯，回傳選了第幾個 */
    pick: async o => { x.put(x.page(o) + `<div class="psopt${o.two ? ' two' : ''}">${o.o.map((k, i) => `<button data-a="${i}">${o.ic ? `<i>${o.ic[i]}</i>` : ''}<span data-k="${k}">${psFmt(psStr(k))}</span></button>`).join('')}</div>`); return x.tap('[data-a]', b => { b.classList.add('sel'); S.tap(); return x.wait(420).then(() => +b.dataset.a); }, o.auto == null ? 0 : o.auto); },
    /* 等一個點擊：f(按鈕) 有回傳東西（不是 undefined）就結束 */
    tap: (sel, f, i = 0) => new Promise(res => { let busy = 0; const h = async e => { const b = e.target.closest(sel); if (!b || b.disabled || busy || !E().contains(b)) return; e.stopPropagation(); busy = 1; const r = await f(b, e); busy = 0; if (r !== undefined) { E().removeEventListener('click', h); x.hint = null; psvStop(); res(r); } }; E().addEventListener('click', h); off.push(() => E() && E().removeEventListener('click', h)); x.hint = () => { const L = [...E().querySelectorAll(sel)].filter(b => !b.disabled); return L[typeof i === 'function' ? i(L) : Math.min(i, L.length - 1)]; }; }),
    /* 小測驗：Q = [{ pic, q, o [第一個是對的], y 答對說, n 答錯說 }] */
    quiz: async Q => { let good = 0; for (let j = 0; j < Q.length; j++) { const q = Q[j], ord = psShuf(q.o.map((_, i) => i)); let miss = 0; x.put(`${Q.length > 1 ? `<p class="pscnt">第 ${j + 1} 題，一共 ${Q.length} 題</p>` : ''}${q.pic ? `<div class="psfig">${q.pic()}</div>` : ''}<h3 class="psqq" data-k="${q.q}">${psFmt(psStr(q.q))}</h3><div class="psopt">${ord.map(i => `<button data-a="${i}" data-k="${q.o[i]}">${psFmt(psStr(q.o[i]))}</button>`).join('')}</div><div id="psSay"></div>`);
      await x.tap('[data-a]', b => { const i = +b.dataset.a; if (i) { miss = 1; b.disabled = true; b.classList.add('no'); S.no(); $('psSay').innerHTML = x.bub(q.n || 'no1', 'think'); psvStop(); psvNew(); x.show($('psSay')); return; } if (!miss) good++; if (j === Q.length - 1) psLQuiz(good, Q.length); b.classList.add('ok'); E().querySelectorAll('[data-a]').forEach(z => (z.disabled = true)); S.ok(); $('psSay').innerHTML = ''; return 1; }, L => Math.max(0, L.findIndex(b => b.dataset.a === (window.psWrong && L.length > 1 ? '1' : '0')))); $('psSay').innerHTML = x.bub(q.y, 'love'); psvNew(); x.show($('psSay')); await x.next(j < Q.length - 1 ? '下一題 ▶' : '好了 ▶'); } },
    /* 長條圖：R = [[名字, 數字, 顏色, 後面寫什麼]] */
    bars: psBars,
    me: (k, v) => { if (v !== undefined) psLSet(v); return psMe(k, v); }
  };
  psSave(g => { g.p = psK; });
  Promise.resolve(t.run(x)).then(() => { if (dead) return; psLStep(); psSave(g => { g.q[psK] = Math.max(g.q[psK] || 0, psN + 1); }); if (psN < P.st.length - 1) { S.win(); return psGo('play', psK, psN + 1); } psFin(P); }).catch(e => { if (!dead) console.error(e); });
}
function psFin(P) {
  const paid = Object.values(ledger()).some(e => e && e.why === 'ps' && e.ref === psK); psSave(g => { g.d[psK] = 1; }); if (!paid) addLed('ps', { coin: PSPAY }, psK); S.win(); confetti(['🎉', '🧠', '⭐', '💡']); const n = psNext();
  document.querySelector('.pstrk').hidden = true; $('psE').innerHTML = `<div class="psfin">${psP('fin', null, 'psc')}<article class="psdc big"><div class="psart">${P.art()}</div><div><h3>${PSNM[psK]}</h3>${psP('card')}</div></article>${paid ? '' : `<p class="pscoin">💰 得到 ${PSPAY} 金幣</p>`}${psLFin()}<div class="psbox"><h3>🏠 回家試試看</h3>${psP('home')}</div></div>`;
  $('psF').innerHTML = `${n ? `<button class="psbtn wide" data-ps="open:${n}">下一課〈${PSNM[n]}〉 ▶</button>` : ''}<button class="psbtn b3 wide" data-ps="hall">回大廳</button>`; window.scrollTo(0, 0); psvNew();
}
/* 上線前的檢查：每一課的字都在、圖畫得出來 */
window.psTest = { L: PSL, C: PSC, NM: PSNM, ST: PSST, x: () => psX, go: (v, k, n) => { if (v === 'play') psLGo(k, n || 0); if (v === 'log') psLK = k || ''; psGo(v, v === 'log' ? null : k, n); }, log: k => psLSee(k), row: e => psLRow(e), get: psGet, txt: psvTxt, voice: PSV, check: () => { const bad = []; for (const k of PSST.flatMap(s => s[2])) { const P = PSL[k]; if (!P) { bad.push('還沒做 ' + k); continue; } for (const t of ['q', 'card', 'home']) if (!P.T[t]) bad.push(k + ' 少 ' + t); if (P.st.length !== 5) bad.push(k + ' 不是五關'); try { if (!/<svg/.test(P.art())) throw 1; } catch (e) { bad.push(k + ' 封面圖'); } for (const t in P.T) { if (/\{/.test(P.T[t]) && !P.T[t + '_v']) bad.push(`${k}.${t} 有數字，少了 _v`); if (/[A-Za-z0-9ㄅ-ㄩ]/.test(psvCln(P.T[t])) && !P.T[t + '_v']) bad.push(`${k}.${t} 有英文、數字或注音：${P.T[t].slice(0, 20)}`); } } if (TOWN.indexOf('psy') >= TSLOT.length) bad.push('心理學：小鎮地圖上沒有位置'); return bad; } };
