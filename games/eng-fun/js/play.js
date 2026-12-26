/* 【play.js】一個單元怎麼玩：認識新的字 → 說單字 → 聲音小祕訣 → 排句子說句子 → 對話 → 小劇場。
   星星：1 顆 = 演完一次，2 顆 = 每一句都用自己的聲音說，3 顆 = 用長句子演完。和念得準不準沒有關係 */
{
const { $, $$, esc, S, play, hush, ICON, mix, pick, addCoins, best, setBest, allCoins, confetti, cfg, setCfg } = EF, Z = EF.ZH, app = () => $('#app'); let kill = [], G = null;
const stars = n => `<span class="stars" role="img" aria-label="${n} 顆星">${[1, 2, 3].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'on' : ''}"><path d="M12 2.500l2.900 6.100l6.600.8l-4.900 4.600l1.300 6.600L12 17.300l-5.900 3.300l1.300-6.600L2.500 9.400l6.600-.8z"/></svg>`).join('')}</span>`; EF.stars = stars;
EF.bar = (mid, lab) => `<header class="bar"><button type="button" class="ib" id="bk" aria-label="${lab}">${ICON.back}</button>${mid}<span class="coin"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffc82e"/><circle cx="12" cy="12" r="6.500" fill="none" stroke="#b87a00" stroke-width="1.800"/></svg><b id="cn">${allCoins()}</b></span></header>`;
const stop = EF.stopPlay = () => { kill.forEach(f => f()); kill = []; hush(); $$('.conf,.sheet').forEach(x => x.remove()); };
const page = (html, back, cls) => { stop(); document.body.className = cls; app().innerHTML = html; scrollTo(0, 0); $('#bk').onclick = () => { S.tap(); stop(); back(); }; let on = true; kill.push(() => (on = false)); return () => on; };
const zh = k => 'z|' + Z[k];

EF.open = id => {
  const u = EF.LIST.find(x => x.id === id); if (!u || !u.words) return EF.home(u && u.a); setCfg({ last: id }); const b = best(id);
  page(EF.bar('<h1></h1>', '回到街上') + `<main class="cover a-${u.a}">${EF.scene(u, { st: u.cover })}<div class="ct"><p class="en" lang="en">${u.en}</p><h2>${u.n}</h2><p>${u.d}</p>${b ? stars(b) : ''}<button type="button" class="go" id="go">${b ? '再玩一次' : '開始'}${ICON.next}</button>${b ? `<button type="button" class="sec" id="tk">直接演對話</button>` : ''}<button type="button" class="lnk" id="mine">${ICON.ear}我的錄音</button></div></main>`, () => EF.home(u.a), 'pg');
  $('#go').onclick = () => { S.tap(); G = { u, spoke: 0, turns: 0, log: [] }; step(0); }; if ($('#tk')) $('#tk').onclick = () => { S.tap(); G = { u, spoke: 0, turns: 0, log: [] }; step(4); }; $('#mine').onclick = () => { S.tap(); EF.mine(u); };
  if (cfg().ear && EF.Ear.want()) EF.Ear.ready().catch(() => {});
};
const NAMES = ['認識新的字', '說說單字', '聲音小祕訣', '排句子、說句子', '換你說', '小劇場'], STEP = [];
const step = i => { EF.hinted = {}; STEP[i](() => step(i + 1), i); };
const frame = (i, body, sub) => page(EF.bar(`<div class="dots" role="img" aria-label="第 ${i + 1} 關，一共 ${NAMES.length} 關">${NAMES.map((_, k) => `<i class="${k < i ? 'd' : k === i ? 'n' : ''}"></i>`).join('')}</div>`, '離開這個單元') + `<main class="step s${i}"><h2>${NAMES[i]}</h2><p class="lead">${sub}</p>${body}</main>`, () => EF.open(G.u.id), 'pg');

/* 1 認識：點東西聽英文 → 聽到什麼點什麼 */
STEP[0] = next => {
  const u = G.u, on = frame(0, `<div class="table">${u.words.map((w, i) => `<button type="button" class="th" data-i="${i}">${EF.pic(w[0])}<span lang="en">${w[1]}</span><small>${w[2]}</small></button>`).join('')}</div><div class="foot"><button type="button" class="sec" id="rp" hidden>${ICON.play}再聽一次</button><button type="button" class="go" id="nx" disabled>換我找找看${ICON.next}</button></div>`, Z.find0), seen = new Set(), L = $('.table'), lead = t => ($('.lead').textContent = t); play(zh('find0'));
  let mode = 0, Q = [], ask = null, miss = 0;
  const nextQ = () => { if (!Q.length) { mode = 2; S.win(); confetti(); lead('全部都找到了！'); $('#rp').hidden = true; const n = $('#nx'); n.hidden = false; n.disabled = false; n.innerHTML = '下一關' + ICON.next; return; } ask = Q.shift(); miss = 0; $$('.th', L).forEach(b => b.classList.remove('no', 'yes', 'show')); play('f|' + u.words[ask][1]); };
  L.onclick = async e => { const b = e.target.closest('.th'); if (!b) return; const i = +b.dataset.i, w = u.words[i]; if (mode !== 1) { S.tap(); b.classList.add('seen'); seen.add(i); play('f|' + w[1]); if (!mode && seen.size === u.words.length) $('#nx').disabled = false; return; }
    if (ask == null) return; if (i === ask) { ask = null; S.ok(); b.classList.add('yes'); addCoins(miss ? 1 : 2); await play('f|' + w[1]); if (!on()) return; setTimeout(() => on() && nextQ(), 350); } else { miss++; S.hmm(); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 500); if (miss > 1) $(`.th[data-i="${ask}"]`, L).classList.add('show'); play('f|' + u.words[ask][1]); } };
  $('#rp').onclick = () => { if (ask != null) play('f|' + u.words[ask][1], .8); };
  $('#nx').onclick = async () => { S.tap(); if (mode === 2) return next(); mode = 1; L.classList.add('quiz'); lead(Z.find1); $('#nx').hidden = true; $('#rp').hidden = false; Q = mix(u.words.map((_, i) => i)).slice(0, 6); await play(zh('find1')); if (on()) nextQ(); };
};
/* 一張一張說 */
function sayRun(on, host, L, o, done) { let i = 0; const go = () => { if (i >= L.length) return done(); host.innerHTML = `${L.length > 1 ? `<p class="cnt">第 ${i + 1} 個，一共 ${L.length} 個</p>` : ''}${L[i].pic ? `<div class="wp">${EF.pic(L[i].pic)}</div>` : ''}`; const s = EF.sayer(host, { opts: [L[i]], big: o.big, auto: i === 0 ? o.auto : undefined, nx: i + 1 < L.length ? '下一個' : '下一關', done: r => { if (r.spoke) G.spoke++; i++; go(); } }); kill.push(() => s.kill()); }; go(); }
STEP[1] = next => { const u = G.u, on = frame(1, '<div id="host"></div>', Z.sayw); sayRun(on, $('#host'), u.sayW.map(i => ({ t: u.words[i][1], zh: u.words[i][2], pic: u.words[i][0], sid: `${u.id}.w${i}` })), { big: 1, auto: Z.sayw }, next); };
/* 3 聲音小祕訣：看嘴巴 → 聽是哪一個 → 說 */
STEP[2] = next => {
  const u = G.u, s = u.sound, on = frame(2, `<div class="mouth"><svg viewBox="0 0 160 130" role="img" aria-label="舌頭的位置">${EF.mouth[s.p] || ''}</svg><div><p class="big" lang="en">${s.let}</p><p>${esc(s.how)}</p></div></div><div id="host"></div>`, Z.snd), H = $('#host'); let i = 0; const P = s.pairs.map(p => (Math.random() < .5 ? p : [p[1], p[0]]));
  const q = async () => { if (i >= P.length) { $('.lead').textContent = Z.snds; H.innerHTML = ''; return sayRun(on, H, s.say.map((t, k) => ({ t, zh: '', sid: `${u.id}.s${k}` })), { big: 1, auto: Z.snds }, next); }
    const p = P[i], a = Math.random() < .5 ? 0 : 1; let done = 0; H.innerHTML = `<p class="cnt">${Z.pair}（${i + 1}／${P.length}）</p><div class="pair">${p.map((w, k) => `<button type="button" data-k="${k}" lang="en">${w}</button>`).join('')}</div><div class="foot"><button type="button" class="sec" id="rp">${ICON.play}再聽一次</button></div>`;
    $('#rp').onclick = () => play('f|' + p[a]); $('.pair').onclick = async e => { const b = e.target.closest('[data-k]'); if (!b || done) return; const k = +b.dataset.k; if (k === a) { done = 1; b.classList.add('yes'); S.ok(); addCoins(1); await play(['f|' + p[0], 250, 'f|' + p[1]]); if (!on()) return; i++; q(); } else { b.classList.add('no'); S.hmm(); setTimeout(() => b.classList.remove('no'), 500); play(['f|' + p[k], 350, 'f|' + p[a]]); } };
    if (await play(i ? ['f|' + p[a]] : [zh('snd'), 'z|' + s.how, zh('pair'), 'f|' + p[a]])) void 0; };
  q();
};
/* 4 排句子 → 說出來 */
STEP[3] = next => {
  const u = G.u, on = frame(3, '<div id="host"></div>', Z.tile), H = $('#host'); let i = 0;
  const go = () => {
    if (i >= u.lines.length) return next(); const [t, c] = u.lines[i], W = t.split(' '), M = mix(W.map((w, k) => ({ w, k }))); if (M.length > 1 && M.every((m, k) => m.k === k)) M.reverse(); let put = [], miss = 0; $('.lead').textContent = Z.tile;
    H.innerHTML = `<p class="cnt">第 ${i + 1} 句，一共 ${u.lines.length} 句</p><p class="zhb">${c}</p><div class="line" lang="en">${W.map(() => '<span></span>').join('')}</div><div class="tiles" lang="en">${M.map((m, k) => `<button type="button" data-k="${k}">${esc(m.w)}</button>`).join('')}</div><div class="foot"><button type="button" class="sec" id="rp">${ICON.play}聽整句</button><button type="button" class="sec" id="rs">${ICON.slow}慢慢聽</button></div>`;
    $('#rp').onclick = () => play('f|' + t); $('#rs').onclick = () => play('f|' + t, .7);
    $('.tiles').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const m = M[+b.dataset.k], n = put.length; if (m.w !== W[n]) { miss++; S.hmm(); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 450); if (miss % 3 === 0) { const r = $$('.tiles button').find(x => !x.disabled && M[+x.dataset.k].w === W[n]); r.classList.add('show'); setTimeout(() => r.classList.remove('show'), 1600); } return; } S.tap(); put.push(m); b.disabled = true; const s = $$('.line span')[n]; s.textContent = m.w; s.className = 'in'; if (put.length === W.length) { S.ok(); addCoins(miss ? 1 : 2); setTimeout(() => { if (!on()) return; $('.lead').textContent = Z.line; H.innerHTML = `<p class="cnt">第 ${i + 1} 句，一共 ${u.lines.length} 句</p>`; const s = EF.sayer(H, { opts: [{ t, zh: c, sid: `${u.id}.l${i}` }], auto: i === 0 ? Z.line : undefined, nx: i + 1 < u.lines.length ? '下一句' : '下一關', done: r => { if (r.spoke) G.spoke++; i++; go(); } }); kill.push(() => s.kill()); }, 500); } };
    play([i ? null : zh('tile'), 'f|' + t]);
  }; go();
};
/* 5 對話：看著劇情，選一句自己說 */
STEP[4] = next => {
  const u = G.u, on = frame(4, `<div class="sw" role="group" aria-label="句子長短"><button type="button" data-l="0">短短的</button><button type="button" data-l="1">長一點</button></div><div id="sc"></div><div class="npc"><p lang="en"></p><p class="zh" hidden></p><div class="tools"><button type="button" class="t" id="n1" aria-label="再聽一次">${ICON.play}再聽一次</button><button type="button" class="t" id="n2" aria-label="看中文">${ICON.zh}<span>中文</span></button></div></div><div id="host"></div>`, Z.talk0); let i = 0, st = {}, s = null; G.log = []; G.long = 1;
  const draw = talk => { $('#sc').innerHTML = EF.scene(u, { st, talk }); }, lvl = () => (cfg().long ? 1 : 0);
  const turn = async (again) => {
    if (i >= u.talk.length) { G.turns = u.talk.length; return next(); } const t = u.talk[i], l = lvl(); Object.assign(st, t.st || {}); $$('.sw button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.l === l)); if (s) s.kill();
    $('.npc p').textContent = t.n[0]; const z = $('.npc .zh'); z.textContent = t.n[1]; z.hidden = !cfg().zh; $('#host').innerHTML = ''; s = EF.sayer($('#host'), { opts: t.o.map((o, k) => ({ t: o[l], zh: o[2 + l], sid: `${u.id}.t${i}${k}${l ? 'b' : 'a'}` })), auto: false, hello: t.tip || (t.o.length > 1 ? '選一句說說看，都可以喔。' : '換你說。'), nx: '繼續', onpick: k => { Object.assign(st, t.o[k][4]); draw(); }, done: r => { const o = t.o[r.i]; if (!r.spoke) Object.assign(st, o[4]); if (r.spoke) G.spoke++; else G.long = 0; if (!l) G.long = 0; G.log.push({ n: t.n[0], t: o[l], sid: `${u.id}.t${i}${r.i}${l ? 'b' : 'a'}`, spoke: r.spoke, st: { ...st }, set: t.st }); draw(); i++; setTimeout(() => on() && turn(), 350); } }); kill.push(() => s.kill());
    draw(!again); if (!again) { $('#sc').scrollIntoView({ block: 'nearest' }); await play([i ? null : zh('talk0'), `${u.who[2]}|${t.n[0]}`, t.tip ? 'z|' + t.tip : null]); if (on()) draw(); }
  };
  $('.sw').onclick = e => { const b = e.target.closest('button'); if (!b || EF.Ear.recording()) return; S.tap(); setCfg({ long: +b.dataset.l }); turn(1); }; $('#n1').onclick = async () => { draw(1); await play(`${u.who[2]}|${u.talk[i].n[0]}`); if (on()) draw(); }; $('#n2').onclick = () => { const z = $('.npc .zh'); z.hidden = !z.hidden; setCfg({ zh: z.hidden ? 0 : 1 }); };
  turn();
};
/* 6 小劇場：把自己的聲音接進整段對話 */
STEP[5] = () => {
  const u = G.u, on = frame(5, `<div class="stage"><div id="sc"></div><p class="sub" lang="en" aria-live="polite"></p></div><div class="foot"><button type="button" class="sec" id="rp">${ICON.play}再演一次</button><button type="button" class="go" id="nx">完成${ICON.next}</button></div>`, Z.show), L = G.log; let run = 0;
  const show = async intro => { const me = ++run, ok = () => on() && me === run; let st = {}; const d = t => ($('#sc').innerHTML = EF.scene(u, { st, talk: t })), sub = (t, m) => { $('.sub').innerHTML = `<b>${m ? '你' : u.who[1]}</b>${esc(t)}`; $('.sub').className = 'sub ' + (m ? 'me' : ''); };
    d(); if (intro) await play(zh('show')); for (const x of L) { if (!ok()) return; Object.assign(st, x.set || {}); d(1); sub(x.n); if (!(await play(`${u.who[2]}|${x.n}`))) return; if (!ok()) return; d(); sub(x.t, 1); const b = x.spoke ? await EF.Takes.blob(x.sid, 'l') : null; if (!(await play([150, b || 'f|' + x.t, 250]))) return; if (!ok()) return; st = { ...x.st }; d(); }
    if (!ok()) return; d(1); sub(u.bye[0]); await play(`${u.who[2]}|${u.bye[0]}`); if (ok()) d(); };
  $('#rp').onclick = () => { S.tap(); show(); }; $('#nx').onclick = () => { S.tap(); run++; end(); }; show(1);
};
function end() {
  const u = G.u, all = G.log.length && G.log.every(x => x.spoke), n = all ? (G.long ? 3 : 2) : 1, old = setBest(u.id, n), c = old ? 5 : 20; 
  const on = page(EF.bar('<h1></h1>', '回到街上') + `<main class="end">${EF.coco('happy')}<h2>你開口說了 ${G.spoke} 次英文！</h2>${stars(n)}<p>${n === 3 ? '全部都用長句子說完，三顆星！' : n === 2 ? '下次試試「長一點」的句子，拿第三顆星。' : '下次每一句都用自己的聲音說，會有更多星星。'}</p><div class="foot"><button type="button" class="sec" id="mine">${ICON.ear}我的錄音</button><button type="button" class="go" id="nx">回到街上${ICON.next}</button></div></main>`, () => EF.home(u.a), 'pg'); addCoins(c); S.win(); confetti(40); play(zh('end')); EF.toast(`+${c} 金幣`);
  $('#mine').onclick = () => { S.tap(); EF.mine(u); }; $('#nx').onclick = () => { S.tap(); EF.home(u.a); }; void on;
}
/* 我的錄音：每一句的第一次和最近一次 */
EF.mine = async u => {
  const on = page(EF.bar('<h1>我的錄音</h1>', '回到單元'), () => EF.open(u.id), 'pg'); $('#app').insertAdjacentHTML('beforeend', '<main class="step"><p class="lead">每一句都留著第一次和最近一次，聽聽看有什麼不一樣。</p><div class="takes"></div></main>'); const L = await EF.Takes.list(); if (!on()) return; const R = Object.entries(L).filter(([k]) => k.startsWith(u.id + '.')).sort((a, b) => (b[1].l || 0) - (a[1].l || 0));
  $('.takes').innerHTML = R.length ? R.map(([k, v]) => `<div class="tk"><p lang="en">${esc(v.s)}</p><div class="tools"><button type="button" class="t" data-k="${esc(k)}" data-w="f">${ICON.play}第一次</button>${v.l && v.l !== v.f ? `<button type="button" class="t" data-k="${esc(k)}" data-w="l">${ICON.play}最近一次</button>` : ''}</div></div>`).join('') : '<p class="none">還沒有錄音。開始玩，說出第一句英文吧！</p>';
  $('.takes').onclick = async e => { const b = e.target.closest('[data-k]'); if (!b) return; S.tap(); const x = await EF.Takes.blob(b.dataset.k, b.dataset.w); if (x) play(x); else EF.toast('這一段現在拿不到，等有網路再聽。'); };
};
}
