/* 【u-mj.js】麻將的牌面（自己畫的）、牌桌、復盤和教學。規則和電腦對手在 mj.js。 */
{
const { $, S, cfg, setCfg, best, setBest, allCoins, addCoins, confetti, read, hush, btn, press, IC, FOES } = QP, M = MJ, N = t => M.NAME[t];

/* ---------- 牌面：60×80 ---------- */
const RD = '#c3281d', GR = '#1f7a45', BL = '#1d4f91', tx = (s, x, y, z, c) => `<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="middle">${s}</text>`;
const G3 = { 1: [[30, 40]], 2: [[30, 22], [30, 58]], 3: [[15, 18], [30, 40], [45, 62]], 4: [[17, 22], [43, 22], [17, 58], [43, 58]], 5: [[16, 19], [44, 19], [30, 40], [16, 61], [44, 61]], 6: [[17, 17], [43, 17], [17, 40], [43, 40], [17, 63], [43, 63]], 7: [[13, 14], [30, 21], [47, 28], [17, 46], [43, 46], [17, 65], [43, 65]], 8: [[17, 13], [43, 13], [17, 31], [43, 31], [17, 49], [43, 49], [17, 67], [43, 67]], 9: [[12, 16], [30, 16], [48, 16], [12, 40], [30, 40], [48, 40], [12, 64], [30, 64], [48, 64]] };
const dot = (n, [x, y], i) => { const r = n === 1 ? 22 : n === 2 ? 14 : n < 6 ? 10.5 : 8.4, c = n === 1 ? RD : [BL, RD, GR][n === 9 || n === 3 ? (n === 9 ? i / 3 | 0 : i) : n === 7 ? (i < 3 ? 2 : 1) : n === 5 && i === 2 ? 1 : i % 2 ? 2 : 0]; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * .62}" fill="none" stroke="#fffdf4" stroke-width="${r * .16}"/><circle cx="${x}" cy="${y}" r="${r * .24}" fill="#fffdf4"/>`; };
const S3 = { 2: [[30, 22], [30, 58]], 3: [[30, 22], [16, 58], [44, 58]], 4: [[17, 22], [43, 22], [17, 58], [43, 58]], 5: [[14, 22], [46, 22], [30, 40], [14, 58], [46, 58]], 6: [[13, 22], [30, 22], [47, 22], [13, 58], [30, 58], [47, 58]], 7: [[30, 13], [13, 40], [30, 40], [47, 40], [13, 66], [30, 66], [47, 66]], 8: [[11, 22], [24, 22], [36, 22], [49, 22], [11, 58], [24, 58], [36, 58], [49, 58]], 9: [[13, 14], [30, 14], [47, 14], [13, 40], [30, 40], [47, 40], [13, 66], [30, 66], [47, 66]] };
const stick = (n, [x, y], i) => { const h = n < 7 || n === 8 ? 28 : 22, c = (n === 5 && i === 2) || (n === 7 && !i) || (n === 9 && i % 3 === 1) ? RD : n > 5 && n < 9 && i % 2 ? BL : GR; return `<rect x="${x - 4}" y="${y - h / 2}" width="8" height="${h}" rx="4" fill="${c}"/><path d="M${x - 4} ${y}h8" stroke="#fffdf4" stroke-width="2.4"/>`; };
const BIRD = `<path d="M22 66c-7-8-9-20-3-29 4-7 9-9 11-17 2-7 12-9 15-2l7 4-7 3c0 9 3 14 1 24-2 9-9 15-17 17z" fill="${GR}"/><path d="M22 47c6-6 14-7 20-3-3 8-12 12-20 9z" fill="${BL}"/><path d="M23 64l-9 9M29 66l-3 9M35 65l4 9" stroke="${RD}" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="18" r="2.6" fill="#fffdf4"/>`;
const FL = ['#d9577f', '#3d8f5a', '#d98324', '#4d79b8', '#c43f6d', '#7459b0', '#3d8f5a', '#d9a51e'], flower = i => { const c = FL[i]; let p = ''; for (let k = 0; k < 5; k++) p += `<ellipse cx="30" cy="42" rx="6.5" ry="11" fill="${c}" transform="rotate(${k * 72} 30 52)"/>`; return tx((i % 4) + 1, 12, 20, 17, RD) + tx('春夏秋冬梅蘭竹菊'[i], 38, 27, 24, '#1c2b26') + p + '<circle cx="30" cy="52" r="5" fill="#ffd23f"/>'; };
const face = t => t < 9 ? tx(M.NUM[t], 30, 35, 32, '#1c2b26') + tx('萬', 30, 70, 32, RD) : t < 18 ? G3[t - 8].map((p, i) => dot(t - 8, p, i)).join('') : t === 18 ? BIRD : t < 27 ? S3[t - 17].map((p, i) => stick(t - 17, p, i)).join('') : t < 31 ? tx('東南西北'[t - 27], 30, 55, 44, BL) : t === 31 ? tx('中', 30, 55, 44, RD) : t === 32 ? tx('發', 30, 55, 44, GR) : t === 33 ? `<rect x="10" y="12" width="40" height="56" rx="4" fill="none" stroke="${BL}" stroke-width="5"/><rect x="18" y="20" width="24" height="40" rx="2" fill="none" stroke="${BL}" stroke-width="2.4"/>` : flower(t - 34);
const pic = (t, c = '') => `<svg class="mt ${c}" viewBox="0 0 60 84" role="img" aria-label="${t < 0 ? '蓋著的牌' : N(t)}"><rect y="4" width="60" height="80" rx="8" fill="#d39a3a"/><rect class="b1" x="1" y="1" width="58" height="77" rx="8" fill="${{ nw: '#ffe04a', bs: '#bdeec8', got: '#ffeeb0' }[c] || '#fffdf4'}" stroke="${c === 'bs' ? '#1b8a4b' : '#cbbf9f'}" stroke-width="${c === 'bs' ? 4 : 1.5}"/>${t < 0 ? '<path fill="none" stroke="#d39a3a" stroke-width="3" d="M14 20h32v40H14zM22 30h16v20H22z"/>' : face(t)}</svg>`;
QP.LOOK.mj = { face: v => `<svg x="-33" y="-46" width="66" height="92" viewBox="0 0 60 84"><rect y="4" width="60" height="80" rx="8" fill="#d9b36a"/><rect width="60" height="79" rx="8" fill="#fffdf4" stroke="#cbbf9f"/>${face(v)}</svg>` }; QP.tile = pic;
const meldPic = m => `<span class="ml">${m.k === 'chi' ? [m.a, m.a + 1, m.a + 2].map(t => pic(t, t === m.t ? 'got' : '')).join('') : m.k === 'an' ? pic(-1) + pic(m.a) + pic(m.a) + pic(-1) : pic(m.a).repeat(m.k === 'pon' ? 3 : 4)}</span>`, list = L => [...new Set(L)].map(N).join('、');

/* ---------- 牌桌 ---------- */
const PL = lv => [0, lv, lv % 5 + 1, (lv + 1) % 5 + 1], WD = '東南西北', saveGame = o => { const g = { ...(cfg().games || {}) }; if (o) g.mj = o; else delete g.mj; setCfg({ games: g }); };
function play(set) { // set = { lv, md:'1'|'4', st 存檔 }
  hush(); const sv = set.z ? set : null, lv = set.lv || 1, md = set.md === '4' ? '4' : '1', F = PL(lv), nm = i => i ? FOES[F[i]].n : '你', rnd = window.QPRND || Math.random; const old = sv ? null : QP.saved('mj'); if (old && old.z && old.z.n > 5) QP.note({ g: 'mj', md: old.md, lv: old.lv, me: 1, a: old.t0, b: old.t1, n: old.mv.length, o: '沒打完' });
  let z = sv ? sv.z : null, sc = sv ? sv.sc : [50, 50, 50, 50], no = sv ? sv.no : 1, t0 = sv ? sv.t0 : Date.now(), log = sv ? sv.log : [], miss = sv ? sv.miss : null, sel = -1, mark = -1, ask = null, tok = 0, busy = true, talk = ''; document.body.className = 'pl mj'; setCfg({ last: 'mj' });
  $('#app').innerHTML = `<header class="bar"><button type="button" class="ib" id="bk">回麻將</button><h1><span id="ti"></span><small>${FOES[lv].lv}</small></h1><span class="coin"><i></i><b id="cn">${allCoins()}</b></span></header>
  <main class="tb"><section class="ops">${[3, 2, 1].map(i => `<div class="op" id="p${i}"></div>`).join('')}</section><section class="rv4" id="rv"></section><p id="tk" class="say" role="status" aria-live="polite"></p><div class="act" id="ac"></div><section class="mine" id="me"></section>
  <div class="tools"><button type="button" id="hn">${IC.hint}<b>提示</b></button><button type="button" id="hw">${IC.list}<b>台數表</b></button><button type="button" id="ag">${IC.again}<b>重新開始</b></button></div></main>`;
  const say = (t, c = '') => { const e = $('#tk'); e.textContent = t; e.className = 'say ' + c; }, wait = (f, ms) => { const k = tok; setTimeout(() => { if (k === tok && $('#tk')) f(); }, window.QPFAST ? 0 : ms); };
  const save = () => saveGame(z.over || !z.n ? null : { lv, md, me: 1, mv: z.p[0].d.length ? z.p[0].d : [0], z, sc, no, t0, t1: Date.now(), log, miss });
  function draw() {
    $('#ti').textContent = md === '4' ? `第 ${no} 局，共 4 局` : '打一局'; const end = z.over;
    for (const i of [1, 2, 3]) { const p = z.p[i]; $('#p' + i).className = 'op' + (z.t === i && z.ph === 'dis' && !end ? ' on' : ''); $('#p' + i).innerHTML = `${QP.face(F[i])}<b>${['', '下家', '對家', '上家'][i]}<i class="wd${i === z.dl ? ' dl' : ''}">${WD[M.seat(z, i)]}${i === z.dl ? '・莊' : ''}</i></b><small>${sc[i]} 分・${p.h.length} 張</small><div class="sm">${p.m.map(meldPic).join('')}${p.f.map(t => pic(t)).join('')}</div>`; }
    $('#rv').innerHTML = `<div class="mid"><b>${WD[z.rd]}風圈</b><b>還有 ${M.left(z)} 張</b></div>` + [3, 2, 0, 1].map(i => `<div class="rr"><small>${i ? nm(i) : '你打的'}</small><div>${z.p[i].d.map((t, k) => pic(t, z.last && z.last.by === i && k === z.p[i].d.length - 1 ? 'nw' : '')).join('')}</div></div>`).join('');
    const p = z.p[0], h = p.h.slice(), d = z.t === 0 && z.ph === 'dis' && z.dr >= 0 && !end ? z.dr : -1; if (d >= 0) h.splice(h.lastIndexOf(d), 1); h.sort((a, b) => a - b); if (d >= 0) h.push(d); hand = h;
    $('#me').innerHTML = `<div class="sm">${p.m.map(meldPic).join('')}${p.f.map(t => pic(t)).join('')}<i class="wd${z.dl === 0 ? ' dl' : ''}">${WD[M.seat(z, 0)]}${z.dl === 0 ? '・莊' : ''}</i><small>${sc[0]} 分</small></div><div class="hd">${h.map((t, k) => `<button type="button" data-k="${k}" class="${k === sel ? 'up' : ''}${d >= 0 && k === h.length - 1 ? ' dr' : ''}${t === mark ? ' mk' : ''}" aria-label="${N(t)}">${pic(t)}</button>`).join('')}</div>`; acts();
  }
  let hand = [];
  const B = (k, t, c = '') => `<button type="button" data-a="${k}" class="${c}">${t}</button>`;
  function acts() {
    let h = ''; if (ask) h = ask.html; else if (!busy && !z.over && z.t === 0 && z.ph === 'dis') { const o = z.dr >= 0 ? M.mine(z) : { an: [], add: [] }; if (o.hu) h += B('hu', '胡！', 'big'); o.an.forEach(t => h += B('an' + t, `暗槓${N(t)}`)); o.add.forEach(t => h += B('add' + t, `加槓${N(t)}`)); if (sel >= 0) h += B('dis', `打出${N(hand[sel])}`, o.hu ? '' : 'big'); } $('#ac').innerHTML = h; $('#hn').disabled = busy || !!ask || !!z.over || z.t !== 0;
  }
  const five = () => 5 - z.p[0].m.length;
  function info(k) { const h = hand.slice(); h.splice(k, 1); const w = M.waits(h, five()); if (!w.length) return `要打${N(hand[k])}嗎？再點一次就打出去。`; const v = M.seen(z, 0); return `打${N(hand[k])}就聽牌，等${list(w)}。${w.reduce((a, t) => a + Math.max(0, 4 - v[t]), 0) ? '' : '可是這些牌都被拿光了。'}`; }
  function tap(k) { if (busy || ask || z.over || z.t !== 0 || z.ph !== 'dis') return; if (sel === k) return out(hand[k]); sel = k; S.tap(); draw(); say(info(k)); }
  function out(t) {
    const p = z.p[0], canHu = z.dr >= 0 && M.mine(z).hu; if (canHu && !miss) miss = { i: log.length }; log.push({ h: p.h.slice().sort((a, b) => a - b), m: p.m.length, v: Array.from(M.seen(z, 0)), t }); sel = mark = -1; busy = true; S.tap(); M.discard(z, t); talk = ''; after();
  }
  /* 有人打牌以後：看誰要胡、碰、吃 */
  function after() {
    draw(); save(); const by = z.last.by, W = {}; for (const i of [1, 2, 3]) if (i !== by) W[i] = M.want(z, i, lv, rnd); if (by) { const o = M.claim(z, 0); if (o.hu || o.pon || o.kan || o.chi.length) { const t = z.last.t, x = M.settle(z, W); if (x && x.a === 'hu' && !o.hu) return wait(() => go(W), 650);
      busy = false; ask = { html: (o.hu ? B('hu', '胡！', 'big') : '') + (o.kan ? B('kan', '槓') : '') + (o.pon ? B('pon', '碰') : '') + o.chi.map(a => B('chi' + a, `吃 ${[a, a + 1, a + 2].map(q => M.NUM[q % 9]).join('')}`)).join('') + B('no', '不要'), f: a => { ask = null; busy = true; if (o.hu && a !== 'hu' && !miss) miss = { i: Math.max(0, log.length - 1) }; W[0] = a.startsWith('chi') ? { a: 'chi', t: +a.slice(3) } : { a }; draw(); go(W); } }; acts(); S.goal(); return say(`${nm(by)}打出${N(t)}。${o.hu ? '你可以胡牌了！' : '要拿嗎？'}`, 'hot'); } }
    wait(() => go(W), by ? 620 : 420);
  }
  function go(W) {
    const x = M.settle(z, W), t = z.last.t; if (!x) { M.next(z); return turn(); } if (x.a === 'hu') { M.hu(z, x.i, t); return finish(); }
    const w = { kan: '槓', pon: '碰', chi: '吃' }[x.a]; M.meld(z, x.i, x.a, x.t); if (x.i) say(talk = `${nm(x.i)}：${w}！`); S.goal(); if (z.over) return finish(); turn(x.i ? 800 : 200, !x.i && x.a !== 'kan' ? `${w}好了，打一張出去。` : '');
  }
  function turn(ms = 260, msg = '') {
    if (z.over) return finish(); save(); draw(); if (z.t === 0) { busy = false; sel = -1; draw(); const hu = z.dr >= 0 && M.mine(z).hu; if (hu) S.ok(); return say(hu ? '你可以胡牌了！' : msg || (z.dr >= 0 ? `${talk ? talk + ' ' : ''}你摸到${N(z.dr)}，選一張打出去。` : '選一張打出去。'), hu ? 'hot' : ''); }
    busy = true; if (!talk) say(`換${nm(z.t)}…`); wait(() => { const i = z.t, a = M.act(z, i, lv, rnd); talk = ''; if (a.a === 'hu') { M.hu(z, i, a.t); return finish(); } if (a.a === 'dis') { M.discard(z, a.t); say(`${nm(i)}打出${N(a.t)}。`); return after(); } kong(i, a.a, a.t); }, ms + 420);
  }
  function kong(i, k, t) { // 加槓要先問有沒有人可以搶槓
    if (k === 'add') { const rob = [1, 2, 3].map(d => (i + d) % 4).filter(j => M.win([...z.p[j].h, t], 5 - z.p[j].m.length)); const take = j => { z.last = { t, by: i }; z.p[i].h.splice(z.p[i].h.lastIndexOf(t), 1); M.hu(z, j, t, true); finish(); }; if (rob.length) { if (rob[0] !== 0) return take(rob[0]); busy = false; ask = { html: B('hu', '胡！', 'big') + B('no', '不要'), f: a => { ask = null; busy = true; if (a === 'hu') return take(0); if (!miss) miss = { i: Math.max(0, log.length - 1) }; if (rob[1] > 0) return take(rob[1]); doit(); } }; acts(); return say(`${nm(i)}加槓${N(t)}，你可以搶槓胡牌！`, 'hot'); } } doit();
    function doit() { M.meld(z, i, k, t); talk = i ? `${nm(i)}：槓！` : ''; S.goal(); if (i) say(talk); turn(i ? 700 : 100); }
  }
  function finish() {
    const o = z.over; busy = true; ask = null; sel = -1; tok++; if (o.pts) o.pts.forEach((v, i) => sc[i] += v); o.riv = o.w > 0 ? z.p[o.w].d.slice() : []; draw(); saveGame(null); const me = o.w === 0, res = o.w < 0 ? '流局' : me ? '胡牌' : o.by === 0 ? '放槍' : '別人胡';
    const R = QP.note({ g: 'mj', md, lv, me: 1, a: t0, b: Date.now(), w: o.w < 0 ? 0 : me ? 1 : -1, n: log.length, o: res, rv: M.advise(log, o, 0, miss).map(x => ({ k: x.k, x: x.x, b: x.b, h: log[x.i].h, t: log[x.i].t, i: x.i })) });
    let gold = 0; if (me) { const day = new Date().toDateString(), c = cfg(), P = c.day === day ? c.won || [] : [], k = 'mj' + lv; gold = P.includes(k) ? 1 : lv * 2; setCfg({ day, won: P.concat(k) }); addCoins(gold); setBest(`mj-w${lv}`, Math.min(3, best(`mj-w${lv}`) + 1)); $('#cn').textContent = allCoins(); S.win(); confetti(); } else S.hmm();
    say(o.w < 0 ? '牌都摸完了，沒有人胡，叫做流局。' : `${nm(o.w)}${o.zimo ? '自摸' : ''}胡了！`, 'hot'); const last = md === '1' || no >= 4, keep = o.w < 0 || o.w === z.dl;
    wait2(() => {
      const d = document.createElement('div'); d.className = 'dlg'; const w = o.w >= 0 ? z.p[o.w] : null, hh = w ? w.h.slice() : []; if (o.t >= 0 && w) { hh.splice(hh.lastIndexOf(o.t), 1); hh.sort((a, b) => a - b); }
      d.innerHTML = `<div class="wide" role="dialog" aria-modal="true" aria-labelledby="dh">${o.w > 0 ? QP.face(F[o.w]) : ''}<h2 id="dh">${o.w < 0 ? '流局' : me ? '你胡牌了！' : `${nm(o.w)}胡牌了`}</h2>${o.w < 0 ? '<p>牌都摸完了，沒有人胡，大家都不用扣分。</p>' : `<p>${o.why === 'eight' ? '八張花牌都拿到了！' : o.zimo ? '自己摸到最後一張，三家都要給分。' : `${o.by ? nm(o.by) : '你'}打出${N(o.t)}，由${o.by ? nm(o.by) : '你'}給分。`}</p><div class="sm wh">${w.m.map(meldPic).join('')}<span class="ml hh">${hh.map(t => pic(t)).join('')}</span>${o.t >= 0 ? pic(o.t, 'nw') : ''}</div><ul class="tai">${o.tai.map(([a, v]) => `<li><span>${a}</span><b>${v} 台</b></li>`).join('') || '<li><span>沒有特別的牌型</span><b>0 台</b></li>'}${o.d ? `<li><span>莊家${z.st ? `，連莊 ${z.st} 次` : ''}</span><b>${o.d} 台</b></li>` : ''}</ul>`}
      <p class="pt">${sc.map((v, i) => `<span>${i ? nm(i) : '你'}<b>${v}</b>${o.pts && o.pts[i] ? `<i class="${o.pts[i] > 0 ? 'u' : ''}">${o.pts[i] > 0 ? '+' : ''}${o.pts[i]}</i>` : ''}</span>`).join('')}</p>${gold ? `<p class="gd"><i></i>金幣 +${gold}</p>` : ''}${last && md === '4' ? `<p class="sy">四局打完，你是第 ${1 + sc.filter(v => v > sc[0]).length} 名！</p>` : ''}
      <div class="ds"><button type="button" class="rvb" data-a="rv">${IC.hint}看這局的建議</button><button type="button" class="go" data-a="${last ? 'again' : 'next'}">${last ? '再打一局' : '下一局'}</button><button type="button" data-a="see">看牌桌</button></div></div>`;
      document.body.appendChild(d); d.querySelector('button').focus(); d.onclick = e => { const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return; d.remove(); if (a.a === 'rv') return QP.review(R, last ? null : nextHand); if (a.a === 'again') return play({ lv, md }); if (a.a === 'next') return nextHand(); $('#ac').innerHTML = B(last ? 'again' : 'next', last ? '再打一局' : '下一局', 'big'); };
    }, 900);
    function nextHand() { play({ lv, md, z: M.deal(rnd, { dl: keep ? z.dl : (z.dl + 1) % 4, st: keep ? z.st + 1 : 0, rd: 0 }), sc, no: no + 1, t0: Date.now(), log: [], miss: null }); } finish.next = nextHand;
  }
  const wait2 = (f, ms) => setTimeout(() => { if ($('.mj #tk') || $('#tk')) f(); }, window.QPFAST ? 0 : ms);
  function hint() { const C = M.choices(z.p[0].h, five(), M.seen(z, 0)).sort((a, b) => a.a - b.a || b.n - a.n), x = C[0]; if (z.dr >= 0 && M.mine(z).hu) return say('你已經可以胡牌了，按「胡！」', 'hot'); mark = x.t; sel = -1; draw(); say(x.a === 0 ? `打${N(x.t)}就聽牌了！` : `可以打${N(x.t)}。留下來的牌，比較容易湊成一組。`); }
  $('#me').onclick = e => { const b = e.target.closest('[data-k]'); if (b) tap(+b.dataset.k); }; $('#ac').onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a; if (a === 'again') return play({ lv, md }); if (a === 'next') return finish.next(); if (ask) return ask.f(a); if (busy) return; if (a === 'hu') { busy = true; M.hu(z, 0, z.dr); return finish(); } if (a === 'dis') return out(hand[sel]); const m = a.match(/^(an|add)(\d+)$/); if (m) { busy = true; sel = -1; kong(0, m[1], +m[2]); } };
  $('#hn').onclick = () => { S.tap(); hint(); }; $('#hw').onclick = () => { S.tap(); taiTable(); }; $('#bk').onclick = () => { S.tap(); tok++; QP.hub('mj'); };
  $('#ag').onclick = () => { if (z.over || z.p[0].d.length < 2) { tok++; return play({ lv, md }); } const d = document.createElement('div'); d.className = 'dlg'; d.innerHTML = '<div role="dialog" aria-modal="true"><h2>要重新開始嗎？</h2><p>這一局會收起來，不能再接著打。</p><div class="ds"><button type="button" class="go" data-a="y">重新開始</button><button type="button" data-a="n">繼續打</button></div></div>'; document.body.appendChild(d); d.querySelector('button').focus(); d.onclick = e => { const b = e.target.closest('[data-a]'); if (!b && e.target !== d) return; d.remove(); if (b && b.dataset.a === 'y') { tok++; play({ lv, md }); } }; };
  if (!z) z = M.deal(rnd, { dl: md === '4' ? 0 : rnd() * 4 | 0 }); scrollTo(0, 0); talk = ''; if (z.ph === 'claim') after(); else turn(500, z.n ? '' : z.t === 0 ? '你是莊家，先打一張出去。' : '');
  QP.nowM = { get z() { return z; }, get busy() { return busy; }, get ask() { return ask; }, get hand() { return hand; }, get sc() { return sc; }, tap, out };
}
function taiTable() { const d = document.createElement('div'); d.className = 'dlg'; const T = M.TAI, r = (k, x) => `<li><span>${T[k][0]}<small>${x}</small></span><b>${T[k][1]} 台</b></li>`; d.innerHTML = `<div class="wide" role="dialog" aria-modal="true"><h2>台數表</h2><p>胡牌先有 ${M.BASE} 分，每一台再加 1 分。每一家的算法不太一樣，這裡用最常見的。</p><ul class="tai">${[['zimo', '自己摸到最後一張'], ['clean', '沒有吃、碰，也沒有明槓'], ['cleanzimo', '門清又自摸'], ['single', '只等一種牌'], ['dragon', '紅中、發財、白板，三張一樣'], ['seat', '自己方位的風牌，三張一樣'], ['round', '這一圈的風牌，三張一樣'], ['flower', '和自己方位一樣的花'], ['fkan', '春夏秋冬或梅蘭竹菊收齊'], ['ping', '全是順子，沒有字和花，等兩種以上，不是自摸'], ['beg', '全部吃碰，手上只剩一張，別人打的'], ['an3', '三組自己摸齊的刻子'], ['pong', '全部是刻子'], ['half', '一種花色加字牌'], ['full', '全部同一種花色'], ['d3s', '兩組三元牌加一對三元牌'], ['d3b', '紅中、發財、白板都是刻子'], ['w4s', '三組風牌加一對風牌'], ['w4b', '東南西北都是刻子'], ['honor', '全部是字牌']].map(x => r(...x)).join('')}<li><span>莊家<small>和莊家有關的輸贏，連莊一次再加兩台</small></span><b>1 台</b></li></ul><div class="ds"><button type="button" class="go">看完了</button></div></div>`; document.body.appendChild(d); d.querySelector('button').focus(); d.onclick = e => { if (e.target === d || e.target.closest('.go')) d.remove(); }; }

/* ---------- 這局的建議 ---------- */
const rows = R => `<div class="rows">${R.map(r => `<div class="row">${r.map(x => typeof x === 'string' ? `<small>${x}</small>` : Array.isArray(x) ? pic(x[0], x[1]) : pic(x)).join('')}</div>`).join('')}</div>`;
function review(r, nx) {
  hush(); document.body.className = 'le mj rvw'; const L = r.rv || []; let i = -1; const res = r.o || '';
  $('#app').innerHTML = `<header class="bar"><button type="button" class="ib" id="bk">回麻將</button><h1>這局的建議</h1><button type="button" class="vo" id="vo" hidden></button></header><main class="game one"><section class="tell"><div class="who">${QP.face(5)}<div id="tx"></div></div><div id="mj"></div><div class="nav" id="nv"></div></section></main>`; $('#bk').onclick = () => { S.tap(); QP.hub('mj'); }; $('#vo').onclick = press;
  const page = () => { const x = L[i]; if (i < 0) { $('#tx').innerHTML = `<h2>麻將：${res}</h2><p class="tm">${QP.span(r)}，打了 ${r.n} 張</p><p data-r>${!r.rv ? '這局太久以前了，只留下時間和輸贏。' : !L.length ? '看完了，沒有找到特別要改的地方，繼續保持！' : r.w > 0 ? '這局你胡牌了，打得很好！來看看這幾張。' : '沒胡到也沒關係，麻將也要看運氣。來看看這幾張。'}</p>${L.length ? '<p class="tm">這是電腦看牌的想法，當作參考就好。</p>' : ''}`; $('#mj').innerHTML = ''; }
    else { const h = x.h.slice(); $('#tx').innerHTML = `<h2><i class="tg ${x.k}">${x.k === 'tip' ? '可以更好' : '打得好'}</i>第 ${x.i + 1} 張</h2><p data-r>${x.x}</p>${x.k === 'tip' ? `<p class="tm">你那時候打了${N(x.t)}（黃色）${x.b != null && x.b !== x.t ? `，星星是建議的${N(x.b)}` : ''}。</p>` : ''}`; let a = 0, b = 0; $('#mj').innerHTML = rows([h.map(t => t === x.t && !a++ ? [t, 'nw'] : t === x.b && x.b !== x.t && !b++ ? [t, 'bs'] : [t, ''])]); }
    $('#nv').innerHTML = `${i >= 0 ? '<button type="button" id="pv">上一個</button>' : ''}${i < L.length - 1 ? `<button type="button" class="go" id="nx">${i < 0 ? '開始看' : '下一個'}</button>` : `<button type="button" class="go" id="nx">${nx ? '打下一局' : '看完了'}</button>`}`; if ($('#pv')) $('#pv').onclick = () => { S.tap(); i--; page(); }; $('#nx').onclick = () => { S.tap(); if (i < L.length - 1) { i++; page(); } else if (nx) nx(); else QP.hub('mj'); }; read(); scrollTo(0, 0); };
  page(); QP.nowR = { L, get i() { return i; }, r };
}

/* ---------- 教學 ----------
   say 看牌（rows）｜pick 選答案｜tap 點牌（h 手牌、n 要點幾張、ok 判斷）｜dis 打一張（w 可以打的牌，或 'ten' 打了就聽牌） */
const P = s => { const o = []; for (const [, n, k] of s.matchAll(/(\d+|[東南西北中發白春夏秋冬梅蘭竹菊]+)([萬筒條]?)/g)) { if (/\d/.test(n)) for (const c of n) o.push('萬筒條'.indexOf(k) * 9 + +c - 1); else for (const c of n) { const i = '東南西北中發白春夏秋冬梅蘭竹菊'.indexOf(c); o.push(27 + i); } } return o; }; // '123萬55筒東東' → 牌的編號
const seq = L => { const a = [...L].sort((x, y) => x - y); return a.length === 3 && a[0] < 27 && a[1] === a[0] + 1 && a[2] === a[0] + 2 && M.suit(a[0]) === M.suit(a[2]); }, same = L => L.every(t => t === L[0]);
const WINH = '123萬456萬789筒222條345條99筒';
QP.LESSONS.mj = [
  { id: '1', n: '萬、筒、條', d: '三種花色，一到九', end: '麻將有三種花色：萬、筒、條，每一種都是一到九，一樣的牌各有四張。', s: [
    { t: 'say', h: '萬子', x: '下面寫著萬，上面是數字，從一萬到九萬。', rows: [P('123456789萬')] },
    { t: 'say', h: '筒子', x: '圓圈圈是筒子，有幾個圓圈就是幾筒，從一筒到九筒。', rows: [P('123456789筒')] },
    { t: 'say', h: '條子', x: '一根一根的是條子，有幾根就是幾條。只有一條特別，畫的是一隻小鳥。', rows: [P('123456789條')] },
    { t: 'tap', x: '點出全部的條子，一共三張。', h: P('3萬5筒1條7筒6條8萬9條2筒'), n: 3, w: t => t > 17 && t < 27, ok: '全部找到了，那隻小鳥是一條！', no: '條子是一根一根的，還有一張畫著小鳥。' }] },
  { id: '2', n: '字牌', d: '東南西北、中發白', end: '字牌有七種：東、南、西、北是風牌，紅中、發財、白板叫三元牌。', s: [
    { t: 'say', h: '風牌', x: '東、南、西、北四種，叫做風牌。', rows: [P('東南西北')] },
    { t: 'say', h: '三元牌', x: '紅中、發財、白板三種，叫做三元牌。白板只有一個框框。', rows: [P('中發白')] },
    { t: 'tap', x: '點出三張三元牌。', h: P('東3萬中西發7條白北'), n: 3, w: t => t > 30 && t < 34, ok: '紅中、發財、白板，都找到了！', no: '三元牌是紅中、發財、白板。' },
    { t: 'pick', x: '東、南、西三張可以排成順子嗎？', rows: [P('東南西')], a: ['可以', '不行，字牌沒有順序'], k: 1, ok: '對，字牌只能湊一樣的。', no: '順子要有數字，字牌有數字嗎？' }] },
  { id: '3', n: '花牌', d: '拿到就再補一張', end: '花牌有八張，不能湊成一組。拿到花牌就放到旁邊，再補一張。', s: [
    { t: 'say', h: '八張花牌', x: '春、夏、秋、冬、梅、蘭、竹、菊，一共八張花牌，每張都只有一張。', rows: [P('春夏秋冬'), P('梅蘭竹菊')] },
    { t: 'say', h: '補花', x: '拿到花牌，就放到自己旁邊，再從牌的最後面補一張。遊戲會自動幫你補。', rows: [P('2萬3萬春')] },
    { t: 'pick', x: '哪一張是花牌？', rows: [P('發梅東')], a: ['發財', '梅', '東風'], k: 1, ok: '對，梅是花牌。', no: '花牌是春夏秋冬、梅蘭竹菊。' }] },
  { id: '4', n: '順子和刻子', d: '三張湊成一組', end: '三張連續的叫順子，三張一樣的叫刻子。麻將就是一直把三張湊成一組。', s: [
    { t: 'say', h: '順子', x: '同一種花色，三張連續的數字，叫做順子。', rows: [P('345萬'), P('789筒')] },
    { t: 'say', h: '刻子', x: '三張一模一樣的牌，叫做刻子。', rows: [P('666條'), P('東東東')] },
    { t: 'tap', x: '點出三張牌，湊成順子。', h: P('2萬5筒4萬9條北3萬5條'), n: 3, chk: seq, ok: '二萬、三萬、四萬，是順子！', no: '要同一種花色，而且三個數字連在一起。' },
    { t: 'tap', x: '點出三張牌，湊成刻子。', h: P('7筒7條發7筒1萬發7筒'), n: 3, chk: same, ok: '三張七筒，是刻子！', no: '三張要一模一樣，花色也要一樣。' },
    { t: 'pick', x: '四萬、五筒、六條，算順子嗎？', rows: [P('4萬5筒6條')], a: ['算', '不算，花色不一樣'], k: 1, ok: '對，三張都要同一種花色。', no: '看看三張牌是不是同一種花色。' }] },
  { id: '5', n: '胡牌的樣子', d: '五組加一對', end: '五組牌再加一對一樣的，一共十七張，就可以胡牌。那一對叫做眼。', s: [
    { t: 'say', h: '五組加一對', x: '湊滿五組，每組三張，再加上一對一樣的牌，就胡牌了，也就是贏了。', rows: [[...P('123萬'), '順子'], [...P('456萬'), '順子'], [...P('789筒'), '順子'], [...P('222條'), '刻子'], [...P('345條'), '順子'], [...P('99筒'), '一對']] },
    { t: 'pick', x: '五組三張，再加上一對，一共幾張？', a: ['十四張', '十六張', '十七張'], k: 2, ok: '對，平常手上十六張，胡牌的時候是十七張。', no: '五乘以三，再加二。' },
    { t: 'tap', x: '這副牌可以胡了。點出做眼的那一對。', h: P('234萬777萬567筒345條發發發88條'), n: 2, chk: L => L[0] === 25 && L[1] === 25, ok: '對，兩張八條就是眼。', no: '先把三張一組的找出來，剩下的兩張就是眼。' }] },
  { id: '6', n: '摸一張，打一張', d: '留下有用的牌', end: '輪到自己就摸一張，再打一張。先打最孤單、最不容易湊成一組的牌。', s: [
    { t: 'say', h: '輪流摸牌', x: '輪到你的時候，先摸一張牌，再選一張不要的打出去。手上永遠保持十六張。', rows: [[...P('123萬55筒78條東')]] },
    { t: 'dis', x: '你摸了一張，手上有十七張。打掉最孤單的那一張。', h: P('234萬667萬345筒88筒567條11條北'), w: [30], ok: '北風只有一張，最孤單，先打掉。', no: '這張旁邊還有朋友。哪一張完全沒有朋友？' },
    { t: 'pick', x: '四筒和九筒都只有一張，哪一張比較容易湊成順子？', rows: [P('4筒9筒')], a: ['四筒', '九筒'], k: 0, ok: '對，中間的數字兩邊都接得到。', no: '九筒只能接七筒和八筒，四筒呢？' }] },
  { id: '7', n: '吃', d: '只能吃上家打的牌', end: '上家打出來的牌，剛好能和你的兩張湊成順子，就可以吃。吃完要打一張出去。', s: [
    { t: 'say', h: '什麼是上家', x: '輪到你之前的那一家，叫做上家。只有上家打的牌才可以吃。', rows: [['上家打出', [4, 'nw']], ['你有', ...P('3萬4萬')]] },
    { t: 'tap', x: '上家打出六筒。點出你手上的兩張牌，和它湊成順子。', rows: [['上家打出', [14, 'nw']]], h: P('2萬5筒9條7筒南1條'), n: 2, chk: L => seq([...L, 14]), ok: '五筒、六筒、七筒，吃！', no: '找兩張筒子，和六筒連在一起。' },
    { t: 'pick', x: '對面的人打出你要的牌，可以吃嗎？', a: ['可以', '不可以，只能吃上家的'], k: 1, ok: '對，吃只能吃上家打的牌。', no: '想一想，誰是你的上家？' },
    { t: 'pick', x: '吃牌的組合會放在桌上給大家看。這樣還算門清嗎？', a: ['算', '不算，門清是都沒有吃碰'], k: 1, ok: '對，所以不用每次都急著吃。' }] },
  { id: '8', n: '碰和槓', d: '三張一樣、四張一樣', end: '手上有兩張一樣的，誰打出第三張都可以碰。四張都一樣就能槓，槓了要再補一張。', s: [
    { t: 'say', h: '碰', x: '你有兩張一樣的牌，不管誰打出第三張，都可以碰，湊成刻子。', rows: [['有人打出', [31, 'nw']], ['你有', ...P('中中')]] },
    { t: 'tap', x: '有人打出三條。點出你手上可以碰的兩張牌。', rows: [['有人打出', [20, 'nw']]], h: P('3萬3條4條3筒3條2條'), n: 2, chk: L => L.every(t => t === 20), ok: '三張三條，碰！', no: '要和三條一模一樣的兩張。' },
    { t: 'say', h: '槓', x: '四張一樣的牌可以槓。槓算一組，但是多用了一張，所以要從最後面再補一張。', rows: [P('8888萬')] },
    { t: 'pick', x: '同一張牌，一個人想吃，一個人想碰，誰先拿？', a: ['想碰的人', '想吃的人'], k: 0, ok: '對，胡最大，再來是碰和槓，最後才是吃。' }] },
  { id: '9', n: '聽牌', d: '只差一張就胡', end: '只差最後一張就能胡，叫做聽牌。等的牌種類越多，越容易胡。', s: [
    { t: 'say', h: '只差一張', x: '這副牌只要再來一張四條或七條，就能胡牌。只差一張就胡，叫做聽牌。', rows: [[...P('123萬456萬'), ...P('789筒222筒')], [...P('56條99筒')], ['在等', ...P('4條7條')]] },
    { t: 'pick', x: '只剩這裡還沒湊好，三萬和五萬，要等哪一張？', rows: [P('3萬5萬')], a: ['二萬', '四萬', '六萬'], k: 1, ok: '對，等中間那張，叫做中洞。', no: '三和五的中間是多少？' },
    { t: 'pick', x: '七筒和八筒，可以等哪些牌？', rows: [P('7筒8筒')], a: ['六筒和九筒', '只有九筒'], k: 0, ok: '對，兩邊都可以，這樣最容易胡。', no: '七的前面和八的後面，各是什麼？' },
    { t: 'pick', x: '哪一種等法比較容易胡？', rows: [['第一種', ...P('4條5條')], ['第二種', ...P('8條9條')]], a: ['第一種，等兩種牌', '第二種，只等一種牌'], k: 0, ok: '對，四條、五條可以等三條和六條。' }] },
  { id: '10', n: '打哪一張會聽牌', d: '動動腦的時間', end: '快聽牌的時候，試試看打掉每一張，會等到什麼牌。遊戲裡點一下手上的牌，也會告訴你。', s: [
    { t: 'dis', x: '打掉一張，就能聽牌。是哪一張？', h: P('123萬456萬789筒222條67條11筒東'), w: 'ten', ok: '打掉東風，就等五條或八條。', no: '這樣還沒有聽牌。先把湊好的一組一組圈起來，看看多了哪一張。' },
    { t: 'dis', x: '這次難一點，沒有孤單的字牌。', h: P('234萬678萬345筒99筒24條888條9條'), w: 'ten', ok: '聽牌了，好厲害！', no: '再數數看，打掉它以後，是不是只差一張？' },
    { t: 'pick', x: '聽牌以後，等的牌已經被打出來四張了，還等得到嗎？', a: ['等不到了，要換一張等', '還可以等'], k: 0, ok: '對，一樣的牌只有四張，要看看桌上打過什麼。' }] },
  { id: '11', n: '自摸和放槍', d: '最後一張從哪裡來', end: '自己摸到最後一張，叫自摸，三家都要給分。別人打出來讓你胡，叫放槍，由打牌的那個人給分。', s: [
    { t: 'say', h: '兩種胡法', x: '自己摸到最後一張，叫做自摸，三家都要給你分數。別人打出你要的牌，叫做放槍，只有他要給分數。', rows: [['自摸', [23, 'nw']], ['別人打出', [23, 'nw']]] },
    { t: 'pick', x: '你打出一張牌，剛好讓別人胡了，誰要給分數？', a: ['只有我', '三家都要'], k: 0, ok: '對，所以快結束的時候，打牌要小心。' },
    { t: 'pick', x: '快結束了，別人好像在聽牌。打哪一張比較安全？', rows: [['大家已經打過三張', 30], ['還沒有人打過', 13]], a: ['北風', '五筒'], k: 0, ok: '對，大家都打過的牌比較安全。', no: '大家打過很多次的牌，別人比較不會要。' },
    { t: 'say', h: '流局', x: '牌會留下最後十六張不摸。摸到那裡還沒有人胡，就叫流局，大家都不用給分數。', rows: [[-1, -1, -1, -1, -1, -1, -1, -1]] }] },
  { id: '12', n: '莊家和風', d: '東南西北輪流坐', end: '坐東的是莊家，先打牌。莊家贏了可以繼續當莊，叫連莊。輸贏和莊家有關，就多一台。', s: [
    { t: 'say', h: '莊家', x: '四個人坐東、南、西、北。坐東的人叫莊家，第一個打牌。每個人名字旁邊都會寫自己是什麼風。', rows: [P('東南西北')] },
    { t: 'say', h: '連莊', x: '莊家胡牌或是流局，就再當一次莊家，叫做連莊。別人胡牌，就換下一個人當莊家。', rows: [P('東')] },
    { t: 'pick', x: '你坐南，湊到三張一樣的什麼牌，可以多一台？', rows: [P('東南西北')], a: ['南風', '北風'], k: 0, ok: '對，自己方位的風牌，叫做門風。', no: '你坐哪個方位，就看哪一種風。' }] },
  { id: '13', n: '台數（一）', d: '胡牌可以加分', end: '胡牌以後看牌型加分，加分的單位叫做台。自摸、門清、三元牌都是一台。', s: [
    { t: 'say', h: '台是什麼', x: '胡牌的牌型越特別，分數越多，算分的單位叫做台。沒有台也可以胡牌。', rows: [P(WINH).slice(0, 9), P(WINH).slice(9)] },
    { t: 'say', h: '三元牌有台', x: '三張紅中、三張發財，或是三張白板，每一組多一台。', rows: [[...P('中中中'), '一台'], [...P('發發發'), '一台'], [...P('白白白'), '一台']] },
    { t: 'pick', x: '整副牌都沒有吃、沒有碰，叫做什麼？', a: ['門清', '平胡', '連莊'], k: 0, ok: '對，門清一台。門清又自摸，一共三台。' },
    { t: 'pick', x: '這副牌有幾組三元牌的刻子？', rows: [P('中中中發發發'), P('123萬456筒'), P('88條')], a: ['一組', '兩組', '三組'], k: 1, ok: '對，紅中和發財，所以多兩台。', no: '找找看紅中、發財、白板，哪些有三張？' }] },
  { id: '14', n: '台數（二）', d: '漂亮的牌型', end: '平胡兩台，碰碰胡和混一色四台，清一色八台。先學會胡牌，再慢慢挑戰漂亮的牌型。', s: [
    { t: 'say', h: '平胡', x: '全部都是順子，沒有字牌也沒有花牌，又等兩種以上的牌，而且不是自摸，叫做平胡，兩台。', rows: [P('123萬456萬'), P('234筒678筒'), P('345條99條')] },
    { t: 'say', h: '碰碰胡', x: '五組全部是刻子，叫做碰碰胡，四台。', rows: [P('222萬777萬'), P('333筒555條'), P('北北北88筒')] },
    { t: 'say', h: '混一色和清一色', x: '只有一種花色再加字牌，叫混一色，四台。全部都是同一種花色，叫清一色，八台。', rows: [[...P('123萬567萬南南'), '混一色'], [...P('123條567條99條'), '清一色']] },
    { t: 'pick', x: '這副牌是什麼牌型？', rows: [P('123筒345筒'), P('678筒999筒'), P('東東東白白')], a: ['清一色', '混一色', '碰碰胡'], k: 1, ok: '對，筒子加上字牌，是混一色。', no: '除了筒子，還有什麼牌？' },
    { t: 'pick', x: '手上筒子很多，想做清一色，要怎麼打？', a: ['把萬子和條子打掉', '把筒子打掉'], k: 0, ok: '對，不過要看牌好不好，不用每次都勉強。去和小動物打一局吧！' }] }];
const ten = h => [...new Set(h)].filter(t => { const k = h.slice(); k.splice(k.indexOf(t), 1); return M.waits(k, (k.length - 1) / 3).length; }); QP.mjGood = st => st.t === 'dis' ? (st.w === 'ten' ? ten(st.h) : st.w) : null; QP.mjP = P;
function lesson(id, at = 0) {
  const LL = QP.LESSONS.mj, L = LL.find(z => z.id === id), K = L.s.length; let i = at < K ? at : 0, st, got = [], done = false; hush(); document.body.className = 'le mj';
  $('#app').innerHTML = `<header class="bar"><button type="button" class="ib" id="bk">回麻將</button><h1>${L.n}</h1><button type="button" class="vo" id="vo" hidden></button><span class="coin"><i></i><b id="cn">${allCoins()}</b></span></header><main class="game one"><section class="tell"><div class="stp" id="sp" aria-hidden="true"></div><div id="tx"></div><div id="mj"></div><p id="fb" class="fb" role="status" aria-live="polite"></p><div class="nav" id="nv"></div></section></main>`;
  $('#bk').onclick = () => { S.tap(); hush(); QP.hub('mj', 'learn'); }; $('#vo').onclick = press; const fb = (t, c = '') => { const e = $('#fb'); e.className = 'fb ' + c; e.innerHTML = t ? `<span data-r>${t}</span>` : ''; if (t) read(); };
  const nav = () => { const need = st.t !== 'say' && !done; $('#nv').innerHTML = `${i ? '<button type="button" id="pv">上一步</button>' : ''}${need && st.h && st.t !== 'say' ? '<button type="button" id="hp">看提示</button>' : ''}<button type="button" class="go" id="nx" ${need ? 'disabled' : ''}>${i === K - 1 ? '學會了' : '下一步'}</button>`; if ($('#pv')) $('#pv').onclick = () => { S.tap(); i--; load(); }; $('#nx').onclick = () => { S.tap(); if (i === K - 1) return fin(); i++; load(); }; if ($('#hp')) $('#hp').onclick = help; };
  const ht = m => { $('#mj').innerHTML = `${st.rows ? rows(st.rows) : ''}${st.h && st.t !== 'say' ? `<div class="hd">${st.h.map((t, k) => `<button type="button" data-k="${k}" class="${got.includes(k) ? 'up' : ''}${k === m ? ' mk' : ''}" aria-label="${N(t)}">${pic(t)}</button>`).join('')}</div>` : ''}`; };
  function load() {
    st = L.s[i]; got = []; done = false; $('#sp').innerHTML = L.s.map((_, k) => `<i class="${k < i ? 'd' : k === i ? 'o' : ''}"></i>`).join(''); const T = st.t === 'say' ? st.h : ''; $('#tx').innerHTML = `${T ? `<h2 data-r>${T}</h2>` : ''}<p data-r>${st.x}</p>${st.t === 'pick' ? `<div class="ans">${st.a.map((a, k) => `<button type="button" data-k="${k}">${a}</button>`).join('')}</div>` : ''}`; $('#fb').innerHTML = ''; $('#fb').className = 'fb';
    if (st.t === 'pick') $('.ans').onclick = e => { const b = e.target.closest('[data-k]'); if (!b || done) return; if (+b.dataset.k === st.k) { b.classList.add('y'); win(); } else { b.classList.add('n'); b.disabled = true; S.hmm(); fb(st.no || '再想想看，換一個答案。', 'n'); } }; ht(); nav(); setCfg({ at: { ...(cfg().at || {}), ['mj-' + id]: i } }); read(); scrollTo(0, 0);
  }
  function win() { done = true; S.ok(); fb(st.ok || '答對了！', 'y'); nav(); const b = $('#nx'); if (b) b.focus({ preventScroll: true }); }
  const okay = () => { const T = got.map(k => st.h[k]); return st.chk ? st.chk(T) : T.every(st.w); }, sol = () => { const n = st.n, A = st.h; let r = null; (function go(a, L) { if (r) return; if (L.length === n) { if (st.chk ? st.chk(L.map(k => A[k])) : L.every(k => st.w(A[k]))) r = L.slice(); return; } for (let k = a; k < A.length; k++) { L.push(k); go(k + 1, L); L.pop(); } })(0, []); return r; };
  function tap(k) {
    if (done || !st.h || st.t === 'say') return; if (st.t === 'dis') { if (QP.mjGood(st).includes(st.h[k])) { got = [k]; ht(); return win(); } S.hmm(); return fb(st.no, 'n'); }
    if (st.w && !got.includes(k) && !st.w(st.h[k])) { S.hmm(); return fb(st.no, 'n'); } got = got.includes(k) ? got.filter(x => x !== k) : [...got, k]; S.tap(); ht(); if (got.length < st.n) return fb(''); if (okay()) return win(); S.hmm(); fb(st.no, 'n'); got = []; setTimeout(() => { if (!done && !got.length && $('#mj')) ht(); }, 500);
  }
  function help() { S.tap(); if (st.t === 'dis') return ht(st.h.indexOf(QP.mjGood(st)[0])); const r = sol().find(k => !got.includes(k)); ht(r); }
  $('#mj').onclick = e => { const b = e.target.closest('[data-k]'); if (b) tap(+b.dataset.k); };
  function fin() { hush(); const first = !best('mj-' + id); if (first) { setBest('mj-' + id, 1); addCoins(5); } setCfg({ at: { ...(cfg().at || {}), ['mj-' + id]: 0 } }); S.win(); confetti(); const n = LL[LL.indexOf(L) + 1]; $('#cn').textContent = allCoins(); $('#sp').innerHTML = L.s.map(() => '<i class="d"></i>').join(''); $('#tx').innerHTML = `<h2 data-r>學會了！</h2><p data-r>${L.end}</p>${first ? '<p class="gd"><i></i>金幣 +5</p>' : ''}`; $('#mj').innerHTML = ''; $('#fb').innerHTML = ''; $('#nv').innerHTML = `${n ? `<button type="button" class="go" id="nn">下一課：${n.n}</button>` : ''}<button type="button" class="${n ? '' : 'go'}" id="pl">和小動物打一局</button>`; if (n) $('#nn').onclick = () => { S.tap(); lesson(n.id); }; $('#pl').onclick = () => { S.tap(); play({ lv: 1, md: '1' }); }; st = { t: 'say' }; read(); }
  load(); QP.nowL = { get st() { return st; }, get done() { return done; }, get i() { return i; }, tap, sol, get got() { return got; } };
}
QP.game('mj', { n: '麻將', G: { ...M, N: 0 }, side: { 1: '', '-1': '' }, solo: 1, play, lesson, review, modes: [{ id: '1', n: '打一局' }, { id: '4', n: '打四局' }], who: '和三隻小動物一起打', rule: '這裡用台灣十六張麻將，胡牌先有三分，每一台再加一分，只算分數。', out: r => r.o || '沒打完', cls: r => r.w > 0 ? 'w' : r.o === '放槍' ? 'l' : 'd', foe: r => `和三隻小動物（${FOES[r.lv].lv}）`, unit: '張', svt: s => `${FOES[s.lv].lv}的那一局，打了 ${s.mv.length} 張` });
}
