/* 【play.js】上課和練習。
   一課有幾頁，一頁是「一段話＋一個可以動手的東西或一題」；做到了才亮「下一頁」，按提示最後會做給你看，不會卡住。
   頁的寫法：{ t:文字, pic:圖(host), toy(host, api), pick:[[選項, 對不對, 說明]…], num:{a,u,pre}, fill:{tpl,a}, expr:{a,pre,keys}, hint:[…], why:做對以後說的話 } */
{
const { $, $$, S, say, hush, rich, m, buddy, ic, cfg, setCfg, best, setBest, coins, addCoins, mix, pick } = CF;
const app = () => $('#app'); let cur = null, G = null;
CF.WHO = l => (CF.STAGES[l.st - 1] || {}).who || 'hua';
const YES = ['對了！', '沒錯！', '就是這樣！', '答對了！'], NO = ['還差一點，再想一下。', '再看一次，慢慢來。', '換個方法想想看。'];
CF.LINES = { YES, NO };

function frame(L, n, i, title) {
  hush(); CF.mute = 0; if (cur && cur.w && cur.w.destroy) cur.w.destroy(); cur = null; document.body.className = 'play ' + (CF.WHO(L) === 'di' ? 'acc' : 'chg');
  app().innerHTML = `<header class="bar"><button type="button" class="ib" id="bk" aria-label="回課程表">${ic.back}</button><div class="prog"><b>${title}</b><span class="pg" role="img" aria-label="第 ${i + 1} 頁，一共 ${n} 頁">${Array.from({ length: n }, (_, k) => `<i class="${k < i ? 'd' : k === i ? 'n' : ''}"></i>`).join('')}</span></div>${CF.hasVoice() ? `<button type="button" class="ib" id="vol" aria-label="朗讀">${ic.spk}</button>` : ''}</header><main class="stage"><div class="ask"><span class="who">${buddy(CF.WHO(L))}</span><div class="q" id="qt"></div></div><div class="host" id="host"></div><div class="fb" id="fb" aria-live="polite" hidden></div></main><footer class="act"><button type="button" class="b2" id="pv" aria-label="上一頁" ${i ? '' : 'hidden'}>${ic.back}</button><button type="button" class="b2 hn" id="hint">${ic.bulb}提示</button><button type="button" class="b1" id="nx" disabled>下一頁</button></footer>`;
  $('#bk').onclick = () => { S.tap(); CF.home(L.id); }; wireVol(); scrollTo(0, 0);
}
/* 一頁只有一顆朗讀按鈕：正在念就停，沒在念就從頭念；停過之後這一頁先安靜，換頁再自動念 */
function wireVol() { const v = $('#vol'); if (!v) return; let on = false; const paint = x => { on = x; const e = $('#vol'); if (e) { e.innerHTML = x ? ic.stop : ic.spk; e.setAttribute('aria-label', x ? '停止朗讀' : '念給我聽'); e.classList.toggle('off', !!CF.mute); } }; CF.onSpeak(paint); paint(false); v.onclick = () => { if (on) { CF.mute = 1; hush(); } else { CF.mute = 0; say(cur ? cur.said : '', 1); } }; }
function fb(c, t) { const f = $('#fb'); if (!f) return; f.hidden = false; f.className = 'fb ' + c; f.innerHTML = rich(t); if (!CF.fast) f.scrollIntoView({ block: 'nearest', behavior: CF.still() ? 'auto' : 'smooth' }); }

/* 畫出一頁；onDone(乾淨答對嗎) */
function show(L, P, onDone) {
  const c = cur = { P, L, miss: 0, hi: 0, ok: false, said: P.t }; $('#qt').innerHTML = rich(P.t); const host = $('#host');
  const api = {
    done(t) { if (c.ok || cur !== c) return; c.ok = true; S.ok(); $('.who').innerHTML = buddy(CF.WHO(L), 'joy'); const w = t || P.why || ''; const y = c.shown ? '看懂了嗎？' : P.pick || P.num || P.fill || P.expr ? pick(YES) : ''; fb('yes', `${y ? `<b>${y}</b>` : ''}${w}`); say(y + w); c.said += w ? '。' + w : ''; $('#nx').disabled = false; $('#hint').hidden = true; host.classList.add('did'); onDone(!c.miss && !c.hi); },
    no(t) { if (c.ok) return; c.miss++; S.hmm(); $('.who').innerHTML = buddy(CF.WHO(L), 'hmm'); const s = t || pick(NO); fb('no', s); say(s); if (c.miss > 1) $('#hint').classList.add('glow'); },
    tip(t) { fb('tip', t); say(t); }, clear() { if (!c.ok) $('#fb').hidden = true; }, get ok() { return c.ok; }
  };
  CF.capH = P.num || P.fill || P.expr ? 220 : 0; if (P.pic) { const d = document.createElement('div'); d.className = 'pic'; host.append(d); if (typeof P.pic === 'string') d.innerHTML = rich(P.pic); else c.pw = P.pic(d); }
  let a = null; if (P.toy) a = P.toy(host, api); else if (P.pick) a = wPick(host, P, api); else if (P.num) a = wNum(host, P, api); else if (P.fill) a = wFill(host, P, api); else if (P.expr) a = wExpr(host, P, api); else { $('#nx').disabled = false; c.ok = true; onDone(true); }
  c.w = { solve: a && a.solve, bot: a && a.bot, destroy() { if (a && a.destroy) a.destroy(); if (c.pw && c.pw.destroy) c.pw.destroy(); } };
  const hs = P.hint || []; $('#hint').hidden = c.ok || !a;
  const lab = () => { $('#hint').innerHTML = ic.bulb + (c.hi < hs.length ? '提示' : '做給我看'); }; lab();
  $('#hint').onclick = () => { S.tap(); $('#hint').classList.remove('glow'); if (c.hi < hs.length) { const h = hs[c.hi++]; fb('tip', h); say(h); lab(); } else { c.hi++; c.shown = 1; a.solve(); } };
  /* 整頁從頭念到尾：題目、式子、選項（照畫面上的順序） */
  c.said = [P.t, CF.ask(P), ...(a && a.say || [])].filter(Boolean).join('。'); say(c.said);
}

/* 題目的字裡沒有寫式子的時候，把答案格前面的式子也念出來 */
CF.ask = P => { const e = P.num ? (/\$/.test(P.num.pre || '') ? P.num.pre : '') : P.fill ? `$${P.fill.tpl}$` : P.expr ? `$${P.expr.pre}$` : ''; return e && !/\$/.test(P.t) ? CF.lines(e)[0].replace(/。$/, '') + (P.fill ? '' : '多少？') : ''; };

/* ---------- 選一個 ---------- */
function wPick(host, P, api) {
  const L = P.keep ? P.pick.slice() : mix(P.pick), d = document.createElement('div'); d.className = 'picks' + (P.cols ? ' c' + P.cols : ''); d.innerHTML = L.map((x, i) => `<button type="button" data-i="${i}">${typeof x[0] === 'function' ? '<span class="mini"></span>' : rich(x[0])}</button>`).join(''); host.append(d);
  const pl = []; L.forEach((x, i) => { if (typeof x[0] === 'function') pl.push(x[0]($$('.mini', d)[i])); });
  const go = i => { const b = $(`[data-i="${i}"]`, d); if (api.ok || b.disabled) return; if (L[i][1]) { b.classList.add('y'); $$('button', d).forEach(x => { x.disabled = true; }); api.done(L[i][2] ? L[i][2] : undefined); } else { b.classList.add('n'); b.disabled = true; api.no(L[i][2]); } };
  d.onclick = e => { const b = e.target.closest('[data-i]'); if (b) go(+b.dataset.i); };
  return { say: L.map(x => x[0]).filter(x => typeof x === 'string'), solve() { go(L.findIndex(x => x[1])); }, destroy() { pl.forEach(p => p && p.destroy && p.destroy()); } };
}
/* ---------- 按鍵盤 ---------- */
function pad(host, keys, on, go) {
  const d = document.createElement('div'); d.className = 'pad'; d.innerHTML = keys.map(k => `<button type="button" data-k="${k}" class="${/^\d$/.test(k) ? 'dg' : ''}">${k === '⌫' ? '⌫' : k === '^' ? '次方' : /^[a-z]$/.test(k) ? `<i class="mi">${k}</i>` : k}</button>`).join('') + '<button type="button" class="go" data-k="go">好了</button>'; host.append(d);
  d.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; S.tick(); b.dataset.k === 'go' ? go() : on(b.dataset.k); };
  const kd = e => { if (e.ctrlKey || e.metaKey || e.target.closest && e.target.closest('button') && e.key === 'Enter') return; const k = { Backspace: '⌫', '-': '−', '*': '·' }[e.key] || e.key; if (e.key === 'Enter') go(); else if (keys.includes(k)) { e.preventDefault(); on(k); } }; addEventListener('keydown', kd);
  return () => removeEventListener('keydown', kd);
}
const val = s => { s = s.replace('−', '-'); if (/^-?\d+\/\d+$/.test(s)) { const [a, b] = s.split('/'); return +b ? a / b : NaN; } return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? +s : NaN; };
CF.val = val;
const PN = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', '−', '/', '⌫'];
function wNum(host, P, api) {
  const q = P.num, a = typeof q.a === 'string' ? val(q.a) : q.a; let s = ''; const d = document.createElement('div'); d.className = 'ans'; host.append(d);
  const draw = () => { d.innerHTML = `${q.pre ? `<span>${rich(q.pre)}</span>` : ''}<output class="${s ? '' : 'e'}">${s || '？'}</output>${q.u ? `<span>${rich(q.u)}</span>` : ''}`; };
  const go = () => { if (api.ok) return; const v = val(s); if (isNaN(v)) return api.tip('先按數字，再按「好了」。'); if (Math.abs(v - a) <= (q.tol || 1e-9)) { $('output', d).classList.add('y'); api.done(); } else api.no((P.wrong || []).filter(w => Math.abs(w[0] - v) < 1e-9).map(w => w[1])[0]); };
  const off = pad(host, PN, k => { if (api.ok) return; api.clear(); if (k === '⌫') s = s.slice(0, -1); else if (k === '−') s = s[0] === '−' ? s.slice(1) : '−' + s; else if (s.replace('−', '').length < 7) s += k; draw(); }, go); draw();
  return { solve() { s = CF.num(a, 4); if (typeof q.a === 'string') s = q.a.replace('-', '−'); draw(); go(); }, destroy: off };
}
/* 式子裡的空格 */
function wFill(host, P, api) {
  const n = P.fill.a.length, v = Array(n).fill(''); let at = 0; const d = document.createElement('div'); d.className = 'ans big'; host.append(d);
  const TP = P.fill.tpl.split(/, |(?<=^[^=]*=)/), draw = () => { let k = 0; d.innerHTML = TP.map(x => { const h = m(x).replace(/data-b="(\d+)" aria-label="第 \d+ 格"/g, () => `data-b="${k}" aria-label="第 ${++k} 格"`); return h; }).join(''); $$('.box', d).forEach((b, i) => { b.textContent = v[i]; b.classList.toggle('on', i === at && !api.ok); if (b.dataset.bad) b.classList.add('n'); }); };
  d.onclick = e => { const b = e.target.closest('.box'); if (b && !api.ok) { at = +b.dataset.b; S.tick(); draw(); } };
  const go = () => { if (api.ok) return; const e = v.findIndex(x => !x || isNaN(val(x))); if (e >= 0) { at = e; draw(); return api.tip('還有空格沒填。'); } const w = v.findIndex((x, i) => { const q = P.fill.a[i]; return Math.abs(val(x) - (typeof q === 'string' ? val(q) : q)) > (typeof q === 'string' ? .004 : 1e-9); }); if (w < 0) { at = -1; draw(); $$('.box', d).forEach(b => b.classList.add('y')); api.done(); } else { at = w; draw(); $$('.box', d)[w].classList.add('n'); api.no((P.fill.msg || [])[w]); } };
  const off = pad(host, PN, k => { if (api.ok || at < 0) return; api.clear(); let s = v[at]; if (k === '⌫') { if (!s && at) { at--; s = v[at]; } s = s.slice(0, -1); } else if (k === '−') s = s[0] === '−' ? s.slice(1) : '−' + s; else if (s.length < 5) s += k; v[at] = s; draw(); }, () => { if (v[at] && at < n - 1 && !v[at + 1]) { at++; draw(); } else go(); }); draw();
  return { solve() { P.fill.a.forEach((x, i) => { v[i] = typeof x === 'string' ? x : CF.num(x, 4); }); draw(); go(); }, destroy: off };
}
/* 自己寫出整個式子：只要相等就算對，寫法不限 */
function wExpr(host, P, api) {
  const E = P.expr, right = CF.comp(E.a); let s = ''; const d = document.createElement('div'); d.className = 'ans big'; host.append(d);
  const draw = () => { d.innerHTML = `${E.pre ? `<span>${m(E.pre)}</span>` : ''}<output class="ex ${s ? '' : 'e'}">${s ? m(CF.pretty(s.replace(/−/g, '-').replace(/·/g, '*'))) : '？'}</output>`; };
  const go = () => { if (api.ok) return; let f; if (!s) return api.tip('把答案按出來，再按「好了」。'); try { f = CF.comp(s); } catch (e) { return api.tip('這個式子還沒寫完，看看括號和次方。'); }
    if (E.C && !/C/.test(s) && CF.same(f, right)) return api.no('主要的部分對了！最後別忘了加上 C。');
    if (CF.same(f, right, E.pts)) { $('output', d).classList.add('y'); api.done(); } else { const w = (E.wrong || []).find(x => { try { return CF.same(f, CF.comp(x[0]), E.pts); } catch (e) { return false; } }); api.no(w && w[1]); } };
  const K = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', E.v || 'x', '^', '+', '−', '/', '(', ')', ...(E.keys || []), '⌫'];
  const off = pad(host, K, k => { if (api.ok) return; api.clear(); if (k === '⌫') s = s.replace(/(sin|cos|tan|ln|.)$/, ''); else if (s.length < 30) s += k; draw(); }, go); $('.pad', host).classList.add('wide'); $('.pad .go', host).style.gridColumn = `span ${5 - K.length % 5}`; draw();
  return { solve() { s = E.a.replace(/-/g, '−').replace(/\*/g, '·'); draw(); go(); }, destroy: off };
}
CF.widgets = { wPick, wNum, wFill, wExpr };

/* ---------- 上課 ---------- */
CF.open = (id, at) => {
  const L = CF.LESSONS.find(x => x.id === id); if (!L || !L.pages) return; let i = at ?? Math.min((cfg().at || {})[id] || 0, L.pages.length - 1); setCfg({ last: id });
  const go = () => {
    if (i >= L.pages.length) return fin(L); setCfg({ at: Object.assign({}, cfg().at, { [id]: i }) }); frame(L, L.pages.length, i, L.n);
    $('#pv').onclick = () => { S.tap(); i--; go(); }; $('#nx').onclick = () => { S.tap(); i++; go(); }; if (i === L.pages.length - 1) $('#nx').textContent = '學完了'; show(L, typeof L.pages[i] === 'function' ? L.pages[i]() : L.pages[i], () => {});
  };
  CF.play = { L, get i() { return i; }, get cur() { return cur; } }; go();
};
function fin(L) {
  const old = setBest(L.id, 1); if (!old) { addCoins(5); CF.confetti(); } S.win(); setCfg({ at: Object.assign({}, cfg().at, { [L.id]: 0 }) }); const k = CF.LESSONS.indexOf(L), N = CF.LESSONS[k + 1]; frame(L, 1, 0, L.n); $('.act').remove(); $('.stage').className = 'stage end';
  $('.stage').innerHTML = `<div class="hero2">${buddy(CF.WHO(L), 'joy')}</div><h2>${L.n}，學會了</h2>${L.end ? L.end() : ''}<div class="take">${rich(L.take)}</div>${old ? '' : `<p class="gain">${ic.coin} 金幣多了 5 枚</p>`}<div class="ebt">${L.gen ? '<button type="button" class="b1" id="pr">練幾題看看</button>' : ''}${N && N.pages ? `<button type="button" class="${L.gen ? 'b2' : 'b1'}" id="nl">下一課：${N.n}</button>` : ''}<button type="button" class="lnk" id="hm">回課程表</button></div>`;
  cur = { said: L.take }; say(L.take); if ($('#pr')) $('#pr').onclick = () => { S.tap(); CF.drill(L.id); }; if ($('#nl')) $('#nl').onclick = () => { S.tap(); CF.open(N.id, 0); }; $('#hm').onclick = () => { S.tap(); CF.home(L.id); };
}
/* ---------- 練習：5 題一回，會了就變難，卡住就變簡單 ---------- */
const LV = ['', '暖身', '基本', '變化', '挑戰', '高手'];
CF.drill = (id, lv) => {
  const L = CF.LESSONS.find(x => x.id === id), b = best(id); G = { lv: lv || Math.min(5, Math.max(1, b)), i: 0, n: 5, seen: new Set(), up: 0, good: 0, coin: 0, top: 0 }; setCfg({ last: id });
  const next = () => {
    if (G.i >= G.n) return done(); let q, k; for (let t = 0; t < 40; t++) { q = L.gen(G.lv); k = q.t + JSON.stringify(q.num || q.fill || q.expr || (q.pick || []).map(x => String(x[0]))); if (!G.seen.has(k)) break; } G.seen.add(k); const lvq = G.lv;
    frame(L, G.n, G.i, `${L.n}・${LV[lvq]}`); $('#pv').hidden = true; $('#nx').textContent = G.i === G.n - 1 ? '看結果' : '下一題'; $('#nx').onclick = () => { S.tap(); G.i++; next(); };
    show(L, q, clean => { const c = cur; if (clean) { G.good++; G.coin += 2; addCoins(2); G.up++; G.top = Math.max(G.top, lvq); if (G.up > 1 && G.lv < 5) { G.lv++; G.up = 0; } } else { G.up = 0; if (!c.shown) { G.coin++; addCoins(1); } else if (G.lv > 1) G.lv--; } });
  };
  const done = () => {
    if (G.good >= 3) setBest(id, G.top + 1); S.win(); if (G.good >= 4) CF.confetti(); frame(L, 1, 0, L.n); $('.act').remove(); $('.stage').className = 'stage end'; const t = G.good === 5 ? '五題都一次就對，太厲害了。' : G.good >= 3 ? `五題有 ${G.good} 題一次就對，抓到方法了。` : '有些題目比較繞，再玩一回會更順。';
    $('.stage').innerHTML = `<div class="hero2">${buddy(CF.WHO(L), 'joy')}</div><h2>練習完成</h2><div class="take">${t}</div>${G.coin ? `<p class="gain">${ic.coin} 金幣多了 ${G.coin} 枚</p>` : ''}<div class="ebt"><button type="button" class="b1" id="ag">再練一回</button><button type="button" class="b2" id="hm">回課程表</button></div>`; cur = null; $('#ag').onclick = () => { S.tap(); CF.drill(id); }; $('#hm').onclick = () => { S.tap(); CF.home(id); };
  };
  CF.play = { L, drill: 1, get cur() { return cur; }, G }; next();
};
}
