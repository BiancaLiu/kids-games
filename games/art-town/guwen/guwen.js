/* 【guwen/guwen.js】古文好好玩：大廳、每一篇的封面、每一關的外框、共用的玩法（聽故事、點燈籠、選一選、背背看）、存檔 */
/* 一篇 = GWP[代號] = { k 'p' 古詩 'w' 古文 'b' 先認識, t 題目, z 注音, who 作者, when 什麼時候, one 一句話, art() 封面圖, T { 代號: 要念的字 }, L [原文一句一句], st [關卡], more [[標題, 內容]] }
   L 的一句 = { o 原文, z 每個字的注音, m 白話, w [[詞, 意思]] }
   關卡 = { i 圖, n 名字, o 小墨說的話（T 的代號）, run(x) 怎麼玩 }；玩完叫 x.win(T 的代號)
   加新的一篇：寫一個 guwen/xxx.js，把代號放進 GWST，錄音，跑 stamp。README 有寫步驟。
   存檔：kg_world.gw = { s: { 篇: 幾顆星 }, q: { 篇: 過了幾關 }, p: 上次玩哪一篇 }；第一次玩完一篇的金幣記在帳本（why 'gw'，ref 是篇的代號），兩台裝置合起來時以帳本為準 */
TOWN.push('guwen'); PLACES.guwen = ['📜', '古文好好玩', 'Classical Chinese fun', '#d8a24a']; TSLOT.push([410, 694, 18]);
const GWP = {}, GWPAY = 5;
const GWST = [['先認識', '第一次來，從這裡開始', ['base']], ['第一站', '短短的，先暖身', ['e', 'ye', 'chun', 'nan', 'suo', 'liu', 'zhu', 'mao', 'miao', 'ling', 'yu', 'lv']], ['第二站', '看風景，也想一想', ['guan', 'min', 'jiang', 'chi', 'hui', 'tan', 'zhou', 'she', 'hu', 'qi', 'long', 'xiang']], ['第三站', '出門走走，聽聽別人的故事', ['yin', 'bai', 'jue', 'pu', 'shan', 'yuan', 'bang', 'li', 'ma', 'mei', 'bi', 'oil']], ['第四站', '讀長一點的', ['feng', 'xi', 'you', 'jiu', 'si', 'shi', 'xue', 'lian', 'tao', 'yg', 'lou', 'ji']]];
const GWNM = { e: '詠鵝', ye: '靜夜思', chun: '春曉', zhu: '守株待兔', mao: '自相矛盾', miao: '揠苗助長', guan: '登鸛雀樓', min: '憫農', jiang: '江雪', zhou: '刻舟求劍', she: '畫蛇添足', hu: '狐假虎威', yin: '尋隱者不遇', bai: '早發白帝城', jue: '絕句', bang: '鷸蚌相爭', li: '道邊苦李', ma: '塞翁失馬', feng: '楓橋夜泊', xi: '題西林壁', you: '遊子吟', xue: '詠雪', lian: '愛蓮說', tao: '桃花源記', nan: '江南', suo: '所見', liu: '詠柳', ling: '掩耳盜鈴', yu: '濫竽充數', lv: '鄭人買履', chi: '敕勒歌', hui: '回鄉偶書', tan: '小池', qi: '杞人憂天', long: '葉公好龍', xiang: '曹沖稱象', pu: '望廬山瀑布', shan: '山行', yuan: '元日', mei: '望梅止渴', bi: '鑿壁借光', oil: '賣油翁', jiu: '九月九日憶山東兄弟', si: '相思', shi: '石灰吟', yg: '愚公移山', lou: '陋室銘', ji: '兒時記趣' };
const GWPO = 'e ye chun nan suo liu guan min jiang chi hui tan yin bai jue pu shan yuan feng xi you jiu si shi'.split(' '); // 這些是詩
const GWDY = ['戰國', '漢', '晉', '南北朝', '唐', '宋', '明', '清']; // 卡片上的朝代，照時間先後，每一個朝代一個顏色
const gwAll = () => GWST.flatMap(s => s[2]).filter(k => GWP[k]);
let gwV = 'hall', gwK = '', gwN = 0, gwX = null, gwHard = 0; // 哪一頁、哪一篇、第幾關、這一關的工具
const gwGet = () => { const g = world().gw || {}, s = Object.assign({}, g.s), L = ledger(); for (const k in L) if (L[k] && L[k].why === 'gw' && L[k].ref && !s[L[k].ref]) s[L[k].ref] = 1; return { s, q: Object.assign({}, g.q), p: g.p || '' }; };
const gwSave = f => { const w = world(), g = w.gw = w.gw || {}; g.s = g.s || {}; g.q = g.q || {}; f(g); saveWorld(w); };
const gwNext = () => { const s = gwGet().s; return gwAll().find(k => !s[k]) || ''; };

/* ---------- 小零件 ---------- */
const gwZ1 = (c, z) => { const t = (z.match(/[ˊˇˋ˙]/) || [''])[0], s = z.replace(/[ˊˇˋ˙]/g, ''); return `<span class="gwc" data-c><b>${c}</b><span class="gwz"><span>${t === '˙' ? '<i class="d">˙</i>' : ''}${[...s].map(x => `<i>${x}</i>`).join('')}</span>${t && t !== '˙' ? `<u>${t}</u>` : ''}</span></span>`; };
const gwZs = (o, z) => { const Z = z.split(' '); let i = 0; return (o.match(/[「『《〈]*[\u3400-\u9fff][^\u3400-\u9fff「『《〈]*|./g) || []).map(w => { const h = [...w].map(c => (/[\u3400-\u9fff]/.test(c) ? gwZ1(c, Z[i++] || '') : `<span class="gwpu">${c}</span>`)).join(''); return w.length > 1 ? `<span class="gwnb">${h}</span>` : h; }).join(''); };
const gwBig = (s, z) => `<div class="gwbig4" style="--n:${[...s].length}">${gwZs(s, z)}</div>`; // 大大的幾個字
const gwFmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const gwStar = n => `<span class="gwst3">${[1, 2, 3].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'on' : ''}"><path d="M12 2l3 6.6l7 .8l-5.2 4.8l1.4 7L12 17.6l-6.2 3.6l1.4-7L2 9.4l7-.8z"/></svg>`).join('')}</span>`;
const gwLamp = '<svg viewBox="0 0 48 62" aria-hidden="true"><path d="M24 1v8" stroke="#2b2a3a" stroke-width="3"/><rect x="15" y="8" width="18" height="6" rx="2" class="r"/><path d="M24 14C40 14 44 24 44 31S40 48 24 48S4 38 4 31S8 14 24 14Z" class="b"/><path d="M24 14c-8 6-8 28 0 34M24 14c8 6 8 28 0 34" class="l"/><rect x="15" y="47" width="18" height="5" rx="2" class="r"/><path d="M20 52v8M24 52v9M28 52v8" stroke="#c8402f" stroke-width="2.6" stroke-linecap="round"/></svg>';
const gwShuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* 原文的一句：一個詞一個按鈕，字的右邊有注音 */
function gwLn(l, i) {
  let p = 0, q = 0; const Z = l.z.split(' '), out = [];
  for (const [w, m] of l.w) { while (l.o.slice(p, p + 1) && !l.o.startsWith(w, p)) out.push(`<span class="gwpu">${l.o[p++]}</span>`); out.push(`<button class="gww${m ? '' : ' no'}" data-w="${i}:${out.filter(x => x.startsWith('<button')).length}"${m ? '' : ' tabindex="-1"'}>${[...w].map(c => gwZ1(c, Z[q++] || '')).join('')}</button>`); p += w.length; }
  let r = ''; while (p < l.o.length) r += `<span class="gwpu">${l.o[p++]}</span>`; if (r) out.push(`<span class="gwnb">${out.pop()}${r}</span>`); return out.join('');
}
const gwWd = (w, m) => (m.startsWith('放在') ? `${w}，${m}。` : `${w}，就是${m}。`); // 點一個詞的時候念的話

/* ---------- 外框 ---------- */
function openGuwen(keep) { gwV = 'hall'; gwRender(keep); }
const gwGo = (v, k, n) => { gwV = v; if (k != null) gwK = k; if (n != null) gwN = n; gwRender(); };
function gwRender(keep) {
  gvStop(); if (gwX) gwX.off(); gwX = null; GV.t = []; stopRide(); if (!$('gwFont')) { const l = document.createElement('link'); l.id = 'gwFont'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Iansui&display=swap'; document.head.appendChild(l); } // 芫荽：照教育部標準字形的楷體；沒網路就用裝置的
  GV.pk = gwV === 'hall' ? 'com' : gwK; const P = GWP[gwK]; let h = '';
  if (gwV === 'hall' || !P) h = gwHall(); else if (gwV === 'cover') h = gwCover(P); else h = gwStep(P);
  showPlace(placeHead('📜', '古文好好玩', 'Classical Chinese fun', 'guwen') + `<div id="gw" class="${get('kg_gw_zy', 1) ? '' : 'nozy'}">${h}</div>`, keep);
  { const hd = $('gw').previousElementSibling; if (hd && gwV !== 'hall') { hd.hidden = true; if (!keep) window.scrollTo(0, 0); } } // 玩的時候把上面的標題收起來，圖才放得下
  $('gw').addEventListener('click', gwClick); gvLoad('com').catch(() => {}); if (P && gwV !== 'hall') gvLoad(gwK).catch(() => {});
  if (gwV === 'play') gwRun(P);
}
function gwClick(e) {
  e.stopPropagation(); const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.gv != null) return gvTap(b); if (d.gw == null) return; const [a, x, y] = d.gw.split(':'); S.tap();
  if (a === 'hall') return gwGo('hall'); if (a === 'open') return gwGo('cover', x); if (a === 'play') return gwGo('play', x || gwK, +y || 0); if (a === 'soon') return toast('Coming soon!|這一篇還在做，做好就會打開');
  if (a === 'zy') { put('kg_gw_zy', get('kg_gw_zy', 1) ? 0 : 1); $('gw').classList.toggle('nozy', !get('kg_gw_zy', 1)); document.querySelectorAll('#gw [data-gw=zy]').forEach(z => z.setAttribute('aria-pressed', !!get('kg_gw_zy', 1))); return; }
  if (a === 'snd') { const on = !gvAuto(); put('kg_gw_snd', on ? 1 : 0); if (!on) gvStop(); document.querySelectorAll('#gw [data-gw=snd]').forEach(z => (z.outerHTML = gwSnd())); return; }
  if (a === 'ln') return gvSay(GWP[gwK].L.map(l => l.o), { w: (i, j) => gwLit(i, j) });
}
const gwSnd = () => `<button class="gwtg" data-gw="snd" aria-pressed="${gvAuto()}" aria-label="自動念給我聽">${gvAuto() ? GVIC : GVOFF}<span>自動念</span></button>`, gwZyB = () => `<button class="gwtg" data-gw="zy" aria-pressed="${!!get('kg_gw_zy', 1)}" aria-label="顯示注音"><b>ㄅ</b><span>注音</span></button>`;
const gwLit = (i, j) => { const R = $('gw'); if (!R) return; R.querySelectorAll('.gwc.now').forEach(c => c.classList.remove('now')); if (i < 0) return; const L = R.querySelectorAll('.gwl')[i], c = L && L.querySelectorAll('.gwc')[j]; if (c) c.classList.add('now'); };

/* ---------- 大廳 ---------- */
function gwHall() {
  const g = gwGet(), n = gwNext(), all = gwAll(), done = all.filter(k => g.s[k]).length, cur = g.p && GWP[g.p] && !g.s[g.p] && g.q[g.p] ? g.p : '';
  const card = k => { const P = GWP[k], s = g.s[k], poem = GWPO.includes(k), dy = P && P.when ? P.when.split('・')[0].replace('時代', '').replace(/^(.)朝$/, '$1') : ''; /* 朝代：唐、宋、戰國… */ if (!P) return `<button class="gwcard soon ${poem ? 'p' : 'w'}" data-gw="soon"><span class="gwart"><em>${GWNM[k]}</em></span><b>${GWNM[k]}</b><small>還在做</small></button>`; return `<button class="gwcard ${P.k}${k === n ? ' next' : ''}" data-gw="open:${k}"><span class="gwart">${P.art()}</span>${dy ? `<i class="gwdy d${GWDY.indexOf(dy)}">${dy}</i>` : ''}<b>${P.t}</b><small>${P.k === 'p' ? '古詩' : P.k === 'w' ? '古文' : '先玩這個'}${P.who ? '・' + P.who : ''}</small>${s ? gwStar(s) : k === n ? '<i class="gwnx">玩這個</i>' : ''}</button>`; };
  return `<div class="gwhero"><div class="gwmow">${gwMo()}</div><div><h2>跟著小墨，去聽古時候的故事</h2><p>${gwFmt(GWP.com.T.hi)} ${gvBtn(GWP.com.T.hi)}</p></div></div>${GVV && !GVP ? '' : `<p class="gwnote">🔈 ${GVV ? '有些篇的朗讀還在錄，錄好就會補上。' : '試玩版還沒有放朗讀，錄好就會補上。'}</p>`}
    ${cur || n ? `<button class="gwbtn wide" data-gw="${cur ? `play:${cur}:${Math.min(g.q[cur], GWP[cur].st.length - 1)}` : 'open:' + n}">${cur ? `接著玩〈${GWP[cur].t}〉` : done ? `下一篇〈${GWP[n].t}〉` : `開始：${GWP[n].t}`} ▶</button>` : '<p class="gwnote">🎉 每一篇都玩過了！可以挑喜歡的再玩一次，也可以試試「背背看」。</p>'}
    ${GWST.map(([t, s, L]) => `<section class="gwsec"><h3>${t}<small>${s}</small></h3><div class="gwgrid${L.length === 1 ? ' one' : ''}">${L.map(card).join('')}</div></section>`).join('')}
    <details class="gwmore"><summary>給大人的說明</summary><div><p>每一篇都有五關：聽故事、點燈籠聽原文、把意思演出來、只有這一篇才有的遊戲，最後想想現在怎麼用。玩完得到 ${GWPAY} 金幣，每一篇只給一次。</p><p>原文用兩份以上的電子古籍互相比對，注音照教育部《重編國語辭典修訂本》。白話、故事和圖都是我們自己寫、自己畫的。</p><p>中文朗讀是電腦合成的台灣腔聲音：用聯發科技的 BreezyVoice（Apache-2.0），聲音樣本來自 Common Voice（CC0）。如果念錯了，請告訴我們。</p><p>「背給小墨聽」會錄下孩子的聲音，核對有沒有漏字、念錯音。聲音只在這台裝置裡比對，不會上傳，離開那一頁就刪掉。聲調和捲舌不算錯；小墨有時候也會聽錯，所以只說「沒聽清楚」。第一次用要下載約 70 MB。辨識模型來自 k2-fsa 的 sherpa-onnx（Apache-2.0）。</p></div></details>`;
}
/* ---------- 每一篇的封面 ---------- */
function gwCover(P) {
  const g = gwGet(), q = g.s[gwK] ? P.st.length : g.q[gwK] || 0, s = g.s[gwK], go = s ? 0 : Math.min(q, P.st.length - 1);
  return `<div class="gwtop"><button class="gwbk" data-gw="hall">⬅ 大廳</button>${P.L ? gwZyB() : ''}</div>
    <article class="gwcov ${P.k}"><div class="gwart big">${P.art()}</div><h2 class="gwtt">${P.z ? gwZs(P.t, P.z) : P.t}</h2>${P.who ? `<p class="gwby">${P.when}・${P.who}</p>` : ''}<p class="gwone">${gwFmt(P.T.one)} ${gvBtn(P.T.one)}</p>${s ? `<div class="gwdone">${gwStar(s)}<span class="gwseal">讀過了</span></div>` : ''}
      <button class="gwbtn wide" data-gw="play:${gwK}:${go}">${s ? '再玩一次' : q ? `接著玩第 ${go + 1} 關` : '開始玩'} ▶</button>
      <div class="gwlv">${P.st.map((t, i) => `<button data-gw="play:${gwK}:${i}"${i > q ? ' disabled' : ''} class="${i < q ? 'ok' : i === q ? 'cur' : ''}"><i>${t.i}</i><span>${t.n}</span>${i < q ? '<u>✓</u>' : i > q ? '<u>🔒</u>' : ''}</button>`).join('')}</div>
      ${P.L && s ? `<button class="gwbtn b2 wide" data-gw="play:${gwK}:99">🎤 背背看</button>` : ''}${P.L && q > 1 ? `<button class="gwbtn b2 wide" data-gw="play:${gwK}:98">🎙️ 背給小墨聽</button>` : ''}</article>
    ${P.L && q > 1 ? `<section class="gwbox"><h3>原文和白話</h3><div class="gwtx ${P.k}">${P.L.map((l, i) => `<div class="gwpair"><p class="gwl${gwFit(l)}>${gwZs(l.o, l.z)}</p><p class="gwm">${l.m}</p></div>`).join('')}</div><button class="gwbtn b2" data-gw="ln">🔊 聽整篇</button></section>` : ''}
    ${(P.more || []).map(([t, h]) => `<details class="gwmore"><summary>${t}</summary><div>${h}</div></details>`).join('')}`;
}
/* ---------- 一關的外框 ---------- */
const gwRec = { i: '🎤', n: '背背看', o: '', run: x => gwRecite(x) }, gwXt = () => (gwN === 99 ? gwRec : gwN === 98 ? gwEarSt : null); // 98、99：不算在五關裡的
function gwStep(P) {
  const t = gwXt() || P.st[gwN] || P.st[gwN = 0];
  return `<div class="gwtop"><button class="gwbk" data-gw="open:${gwK}">⬅ ${P.t}</button>${gwSnd()}${P.L ? gwZyB() : ''}</div>
    ${gwXt() ? '' : `<div class="gwtrk">${P.st.map((s, i) => `<span class="${i < gwN ? 'ok' : i === gwN ? 'cur' : ''}"><i>${s.i}</i><small>${s.n}</small></span>`).join('')}</div>`}
    <div class="gwbub">${gwMo()}<p id="gwO"></p></div><div class="gwstage ${P.k}" id="gwE"></div><div id="gwF"></div>`;
}
function gwRun(P) {
  const t = gwXt() || P.st[gwN], E = $('gwE'), off = []; let dead = false, over = false;
  const x = gwX = {
    P, T: P.T, el: E, miss: 0, on: f => off.push(f), off: () => { dead = true; off.forEach(f => { try { f(); } catch (e) {} }); }, dead: () => dead,
    wait: ms => new Promise(r => { const i = setTimeout(() => dead || r(), ms); off.push(() => clearTimeout(i)); }),
    rest: async ms => { if (!gvAuto()) return x.wait(ms); await x.wait(300); const t = Date.now(); while (!dead && GV.b && Date.now() - t < 25000) await x.wait(80); await x.wait(400); }, // 等這一段念完，再往下
    txt: k => (k in P.T ? P.T[k] : k in GWP.com.T ? GWP.com.T[k] : k),
    btn: k => gvBtn([].concat(k).map(x.txt)), p: (k, c = '') => `<p class="${c}">${gwFmt(x.txt(k))} ${x.btn(k)}</p>`,
    say: (k, o) => (gvAuto() || (o && o.w) || (o && o.must) ? gvSay([].concat(k).map(x.txt), o) : Promise.resolve(true)), // 自動念；念完是 true
    mo: (k, m) => { if (dead) return; $('gwO').innerHTML = `${gwFmt(x.txt(k))} ${x.btn(k)}`; const b = document.querySelector('.gwbub'); b.hidden = false; b.classList.toggle('gwno', m === 'bad'); b.classList.toggle('gwyes', m === 'good'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); if (m !== 'quiet') x.say(k); },
    no: k => { x.miss++; S.no(); if (k) x.mo(k, 'bad'); }, ok: k => { S.ok(); if (k) x.mo(k, 'good'); },
    foot: h => { $('gwF').innerHTML = h; }, show: el => { const r = el.getBoundingClientRect(); if (r.bottom > innerHeight - 84 || r.top < 70) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); },
    /* 選一選：{ q 題目, o [答案的代號，第一個是對的], y 答對說, n 答錯說, pic } → 答對才會往下 */
    ask: (host, Q) => new Promise(res => {
      const ord = gwShuf(Q.o.map((_, i) => i)), H = document.createElement('div'); H.className = 'gwask'; host.appendChild(H);
      H.innerHTML = `${Q.pic || ''}<h3>${gwFmt(x.txt(Q.q))} ${x.btn([Q.q, ...ord.map(i => Q.o[i])])}</h3><div class="gwopt${Q.two ? ' two' : ''}">${ord.map(i => `<button data-a="${i}">${gwFmt(x.txt(Q.o[i]))}</button>`).join('')}</div>`;
      x.say([Q.q, ...ord.map(i => Q.o[i])]); x.show(H);
      H.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; e.stopPropagation(); const i = +b.dataset.a; if (Q.try) Q.try(i); if (i) { b.classList.add('no'); b.disabled = true; x.no(Q.n); if (Q.bad) Q.bad(i, H); return; } b.classList.add('ok'); H.querySelectorAll('[data-a]').forEach(z => (z.disabled = true)); x.ok(Q.y); res(H); });
    }),
    nextBtn: (t = '下一個 ▶') => new Promise(res => { x.foot(`<button class="gwbtn wide" id="gwNx">${t}</button>`); $('gwNx').onclick = e => { e.stopPropagation(); S.tap(); x.foot(''); res(); }; if ($('gwNx').getBoundingClientRect().bottom > innerHeight - 88) $('gwF').scrollIntoView({ block: 'end', behavior: 'smooth' }); }), hush: () => { document.querySelector('.gwbub').hidden = true; },
    win: k => {
      if (dead || over) return; over = true; S.win(); const last = gwN === P.st.length - 1; gwHard += x.miss; if (gwN === 99) { confetti(['🎉', '📜', '🖌️']); x.foot(`<div class="gwtake">${x.p(k)}</div><button class="gwbtn b2 wide" data-gw="play:${gwK}:98">🎙️ 背給小墨聽</button><button class="gwbtn wide" data-gw="open:${gwK}">回到〈${P.t}〉</button>`); x.say(k); return; }
      gwSave(g => { g.q[gwK] = Math.max(g.q[gwK] || 0, gwN + 1); g.p = gwK; });
      if (!last) { x.foot(`${k ? `<div class="gwtake">${x.p(k)}</div>` : ''}<button class="gwbtn wide" data-gw="play:${gwK}:${gwN + 1}">下一關：${P.st[gwN + 1].n} ▶</button>`); if (k) x.say(k); $('gwF').scrollIntoView({ block: 'end', behavior: 'smooth' }); return; }
      const st = gwHard < 3 ? 3 : gwHard < 7 ? 2 : 1, paid = Object.values(ledger()).some(e => e && e.why === 'gw' && e.ref === gwK), first = !paid; gwSave(g => { g.s[gwK] = Math.max(g.s[gwK] || 0, st); }); if (first) addLed('gw', { coin: GWPAY }, gwK); confetti(['🎉', '📜', '⭐', '🏮']);
      const n = gwNext(); x.foot(`<div class="gwfin"><div class="gwart big">${P.art()}</div><span class="gwseal big">讀過了</span>${gwStar(st)}<h3>〈${P.t}〉完成了！</h3>${first ? `<p class="gwcoin">💰 得到 ${GWPAY} 金幣</p>` : ''}<div class="gwtake">${x.p(k)}</div>${P.L ? `<button class="gwbtn b2 wide" data-gw="play:${gwK}:99">🎤 挑戰背背看</button>` : ''}${n ? `<button class="gwbtn wide" data-gw="open:${n}">下一篇〈${GWP[n].t}〉 ▶</button>` : ''}<button class="gwbtn b3 wide" data-gw="hall">回大廳</button></div>`); x.say(k); $('gwE').innerHTML = ''; $('gwE').hidden = true; document.querySelector('.gwbub').hidden = true; window.scrollTo(0, 0);
    }
  };
  if (gwN === 0) gwHard = 0; if (!gwXt()) gwSave(g => { g.p = gwK; }); if (t.o) x.mo(t.o, 'quiet'); Promise.resolve(t.run(x)).catch(e => { if (!dead) console.error(e); }); if (t.o && !t.mute) x.say(t.o);
}

/* ---------- 共用的玩法 ---------- */
/* 聽故事：一張一張看，最後問一題；答錯會翻回那一張再聽一次。C = [[圖, T 的代號]]，Q 多一個 back：翻回第幾張 */
const gwStory = (C, Q) => async x => {
  const card = async (i, again) => { x.el.innerHTML = `<div class="gwstory">${C[i][0]()}<div class="gwcap">${x.p(C[i][1])}</div>${again ? '' : `<div class="gwdot">${C.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</div>`}</div>`; const w = x.nextBtn(again ? '我聽到了，再選一次' : i < C.length - 1 ? '下一張 ▶' : '聽完了，考考我'), b = $('gwNx'); b.classList.add('wait'); x.say(C[i][1]).then(ok => { if (ok && $('gwNx') === b) b.classList.remove('wait'); }); await w; gvStop(); };
  for (let i = 0; i < C.length; i++) await card(i);
  const ask = async () => { x.el.innerHTML = ''; let H; await new Promise(res => { x.ask(x.el, Object.assign({}, Q, { bad: async (i, h) => { h.querySelectorAll('[data-a]').forEach(z => (z.disabled = true)); await x.wait(3800); if (!x.dead()) { await card(Q.back, true); res('again'); } } })).then(h => { H = h; res(); }); }); return H; };
  while (!(await ask())); x.win(Q.w || '');
};
/* 點燈籠：聽一句亮一盞，全部亮了才過關；點一個詞會說它的意思 */
const gwRead = k => async x => {
  const L = x.P.L, lit = L.map(() => 0); let busy = 0, won = 0;
  x.el.innerHTML = `<div class="gwtx ${x.P.k}">${L.map((l, i) => `<div class="gwrow" data-r="${i}"><button class="gwlamp" data-lamp="${i}" aria-label="聽第 ${i + 1} 句">${gwLamp}</button><p class="gwl${gwFit(l)}>${gwLn(l, i)}</p></div>`).join('')}</div><div class="gwgl" id="gwGl" hidden></div>`;
  const R = x.el.querySelectorAll('.gwrow'), G = $('gwGl');
  x.el.addEventListener('click', async e => {
    const b = e.target.closest('[data-lamp]'), w = e.target.closest('[data-w]');
    if (b) { e.stopPropagation(); const i = +b.dataset.lamp; S.tap(); R.forEach((r, j) => r.classList.toggle('cur', j === i)); G.hidden = false; R[i].after(G); G.innerHTML = `<p><b>${L[i].o.replace(/[，。；：？！「」『』]/g, ' ').trim()}</b><br>${L[i].m}</p>`; const my = ++busy; if (!lit[i]) { lit[i] = 1; b.classList.add('on'); } b.classList.remove('hey'); const nx = lit.indexOf(0); if (nx >= 0) R[nx].querySelector('.gwlamp').classList.add('hey'); // 按了就亮
      await gvSay([L[i].o, L[i].m], { gap: 1.1, w: (p, j) => gwLit(p === 0 ? i : -1, j) }); if (x.dead()) return; if (my === busy && !won && lit.every(Boolean)) { won = 1; x.win(k); } else if (my === busy && !won) x.show(R[lit.indexOf(0)]); if (my === busy) R[i].classList.remove('cur'); return; }
    if (w && !w.classList.contains('no')) { e.stopPropagation(); const [i, j] = w.dataset.w.split(':'), W = L[i].w[j]; S.tap(); x.el.querySelectorAll('.gww.sel').forEach(z => z.classList.remove('sel')); w.classList.add('sel'); G.hidden = false; R[+i].after(G); G.innerHTML = `<p><b class="gwkai">${W[0]}</b>${gwFmt(W[1])} ${gvBtn(gwWd(W[0], W[1]))}</p>`; const my = ++busy; await gvSay(gwWd(W[0], W[1])); if (my === busy && !x.dead() && !won && lit.every(Boolean)) { won = 1; x.win(k); } }
  });
  R[0].querySelector('.gwlamp').classList.add('hey');
};
/* 用用看：一題一題選 */
const gwQuiz = (QS, k) => async x => { for (let i = 0; i < QS.length; i++) { if (i) { x.foot(''); } const H = document.createElement('div'); x.el.appendChild(H); if (QS.length > 1) H.innerHTML = `<small class="gwno">第 ${i + 1} 題，共 ${QS.length} 題</small>`; await x.ask(H, QS[i]); if (i < QS.length - 1) { await x.nextBtn('下一題 ▶'); H.remove(); } } x.win(k); };
/* 背背看：字一次比一次躲得多，按一下可以偷看 */
async function gwRecite(x) {
  const L = x.P.L, N = L.reduce((n, l) => n + l.z.split(' ').length, 0), ord = gwShuf(Array.from({ length: N }, (_, i) => i));
  for (let r = 0; r < 3; r++) {
    const hid = new Set(ord.slice(0, Math.ceil(N * [.34, .67, 1][r]))); let c = 0; x.mo(['rc1', 'rc2', 'rc3'][r]);
    x.el.innerHTML = `<div class="gwtx ${x.P.k} rec">${L.map(l => `<p class="gwl${gwFit(l)}>${gwZs(l.o, l.z).replace(/data-c/g, () => `data-c="${c}" ${hid.has(c++) ? 'data-hid role="button"' : ''}`)}</p>`).join('')}</div>`;
    x.el.onclick = e => { const b = e.target.closest('[data-hid]'); if (b) { S.tap(); b.classList.add('peek'); setTimeout(() => b.classList.remove('peek'), 1500); } };
    await x.nextBtn('我念好了，打開看看'); gvStop(); x.el.querySelectorAll('[data-hid]').forEach(b => b.removeAttribute('data-hid')); gvSay(L.map(l => l.o), { w: (i, j) => gwLit(i, j) }); await x.nextBtn(r < 2 ? '再難一點 ▶' : '完成 ▶'); gvStop(); gwLit(-1);
  }
  x.win('rc4');
}
/* 拖動：f(目前位置的比例 {x, y}, 'down'|'move'|'up')，座標換成 svg 裡的 */
function gwDrag(x, svg, f) {
  const at = e => { const r = svg.getBoundingClientRect(), v = svg.viewBox.baseVal; return [(e.clientX - r.left) / r.width * v.width + v.x, (e.clientY - r.top) / r.height * v.height + v.y]; }; let on = false;
  const dn = e => { on = f(at(e), 'down') !== false; if (on) { try { svg.setPointerCapture(e.pointerId); } catch (z) {} e.preventDefault(); } }, mv = e => { if (on) f(at(e), 'move'); }, up = e => { if (on) { on = false; f(at(e), 'up'); } };
  svg.addEventListener('pointerdown', dn); svg.addEventListener('pointermove', mv); svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up); svg.addEventListener('touchmove', e => on && e.preventDefault(), { passive: false });
}
/* 大家共用的話 */
GWP.com = { T: { hi: '嗨，我是小墨，是一滴會說話的墨水。古時候的人，就是用墨水寫字的。跟我一起去玩吧！', rc1: '有些字躲起來了！大聲念一遍，念好了再打開看。', rc2: '躲起來的字變多了，再念一遍。', rc3: '全部都躲起來了，你背得出來嗎？', rc4: '太厲害了，整篇都會背了！', ea1: '背給小墨聽吧！按一下開始錄音，背完了，再按一次。', ea3: '好厲害，每一個字我都聽到了！', ea4: '背得真好！橘色的字我沒聽清楚，點一下，再聽一次。', ea5: '我聽到一些了。先看著念一遍，再背一次吧！', ea6: '我沒有聽到聲音。靠近一點，再試一次。', rd: '按一下燈籠，聽一句，燈籠就會亮。把燈籠全部點亮吧！點一個詞，還會告訴你意思。' } };
window.gwTest = { GWP, GWST, GV, go: gwGo, st: () => ({ v: gwV, k: gwK, n: gwN }), x: () => gwX, words: k => { const P = GWP[k]; return Object.values(P.T).concat((P.L || []).flatMap(l => [l.o, l.m, ...l.w.filter(w => w[1]).map(w => gwWd(w[0], w[1]))])).concat(P.say || []).map(gvCln); }, key: gvKey };
