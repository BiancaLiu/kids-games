/* 【talk/talk.js】對話：畫面、小測驗、領金幣；汽車小知識 */
/* ===== 對話：商店、職場、學校都可以聽對話、換一組、做小測驗、賺金幣 ===== */
const TK_PAY = 20, TK_MAX = 10; // 每組對話每天第一次聽完 +20 金幣，一天最多 10 組
let tkCtx = null, tkQ = null; const tkPick = {};
const tkDay = () => { const d = get('kg_talk', {}) || {}, today = new Date().toDateString(); return d.day === today ? d : { day: today, got: {}, n: 0, qz: {} }; };
function tkWork(set) { return set.some(l => l[0] === 2); }
function tkSchoolCtx(a) {
  const P = SC_SCENE[a].ppl, base = SC_TALK[a].map((l, i) => [l[0], l[1], l[2], scTalkKey(a, i)]);
  return { k: 'sc_' + a, sets: [base, ...(SC_TALKX[a] || [])], cls: l => SC_ADULT.has(P[l[0]] && P[l[0]][0]) ? 'tch' : 'kid', each: l => { scBubble(0, ''); scBubble(l[0], scShort(l[1])); }, end: () => scBubble(0, ''), label: SC_START[a], school: a };
}
function tkPlaceCtx(k) {
  const T = TK[k]; if (!T) return null;
  return { k, sets: T[1], cls: l => l[0] === 0 ? 'tch' : 'kid', title: T[0], label: k.startsWith('tc_') ? ['Start a work talk', '開始上班對話'] : ['Start talk', '開始對話'] };
}
function tkSetNo(c) { if (tkPick[c.k] == null) tkPick[c.k] = new Date().getDate() % c.sets.length; return Math.min(tkPick[c.k], c.sets.length - 1); }
function tkHtml(c) {
  if (!c) return ''; tkCtx = c; const s = tkSetNo(c), L = c.sets[s], D = tkDay(), id = c.k + '#' + s, got = D.got && D.got[id];
  const chips = c.sets.map((S, i) => `<button class="tkset${i === s ? ' on' : ''}" data-tkset="${i}">${tkWork(S) && !c.k.startsWith('tc_') ? '💼' : '💬'} ${i + 1}</button>`).join('');
  const coin = got ? ' ✅' : (D.n >= TK_MAX ? '' : ` +${TK_PAY} 🪙`);
  return `<div class="scbox tkbox" id="tkbox">${c.school ? '' : `<h4>💬 ${c.k.startsWith('tc_') ? 'Talks at work <span class="zh">上班的對話</span>' : (c.k.startsWith('in_') ? 'Talk with a new friend <span class="zh">和當地的朋友聊天</span>' : 'Talk in the shop <span class="zh">店裡的對話</span>')}</h4>`}<div class="tksets"><small class="zb">換一組：</small>${chips}<button class="tkset" id="tkRand" aria-label="Random">🔀</button></div>
    ${tkWork(L) ? '<p class="tkwhy">💼 People at work talk to each other. <span class="zh">上班的人互相說的話</span></p>' : ''}
    <div class="row"><button class="btn" id="tkGo">${tkLabel(c, coin)}</button></div>
    <div class="sclines" id="tkLines">${L.map(l => scLine(l[3], l[1], l[2], c.cls(l))).join('')}</div><div id="tkQz">${tkQzHtml()}</div>
    <p class="zb tknote">${got ? '這組對話今天的金幣拿到了，可以換一組再聽。' : D.n >= TK_MAX ? `今天已經拿滿 ${TK_MAX} 組對話的金幣，明天再來！` : `聽完整組對話就有 ${TK_PAY} 金幣（每組每天一次，一天最多 ${TK_MAX} 組）。`}</p></div>`;
}
const tkLabel = (c, coin) => `▶️ ${esc(c.label[0])}${coin || ''}<small class="zb">${c.label[1]}</small>`;
function tkRender() { const b = $('tkbox'); if (!b || !tkCtx) return; raStop(); tkQ = null; b.outerHTML = tkHtml(tkCtx); }
function tkPay(c, s) {
  const D = tkDay(), id = c.k + '#' + s; D.got = D.got || {};
  if (D.got[id]) return toast('Great listening!|聽完了！這組今天的金幣已經拿過囉');
  if ((D.n || 0) >= TK_MAX) return toast(`Great listening!|聽完了！今天的對話金幣已經拿滿 ${TK_MAX} 組`);
  D.got[id] = 1; D.n = (D.n || 0) + 1; put('kg_talk', D); addLed('talk', { coin: TK_PAY }, id); confetti(['💬', '🪙', '⭐']);
  toast(`+${TK_PAY} coins for listening!|聽完對話 +${TK_PAY} 金幣！`);
}
// 小測驗：兩種題目輪流出（聽英文選中文、看中文選英文）
function tkQzNew() {
  const c = tkCtx, s = tkSetNo(c), L = c.sets[s], idx = L.map((_, i) => i).sort(() => Math.random() - .5).slice(0, 3);
  tkQ = { k: c.k, s, n: 0, qs: idx.map(i => { const o = [i]; while (o.length < 3) { const j = rnd(0, L.length - 1); if (!o.includes(j) && L[j][1] !== L[i][1]) o.push(j); } return { i, t: rnd(0, 1), o: o.sort(() => Math.random() - .5) }; }) };
}
function tkQzHtml() {
  const c = tkCtx; if (!c || !tkQ || tkQ.k !== c.k || tkQ.s !== tkSetNo(c)) return '';
  const L = c.sets[tkQ.s];
  if (tkQ.n >= tkQ.qs.length) return `<p class="scok">🎉 You got them all! <span class="zh">全部答對了！</span></p><button class="btn ghost small" id="tkQzGo">🔁 Quiz again 再考一次</button>`;
  const q = tkQ.qs[tkQ.n], l = L[q.i];
  if (q.t) return `<div class="scqz"><h4>🎯 Quiz ${tkQ.n + 1} / ${tkQ.qs.length} <span class="zh">小測驗：這句中文，英文怎麼說？</span></h4><p class="tkzh">${l[2]}</p><div class="scqzo">${q.o.map(j => `<button class="btn ghost" data-tkq="${j}">${esc(L[j][1])}</button>`).join('')}</div></div>`;
  return `<div class="scqz"><h4>🎯 Quiz ${tkQ.n + 1} / ${tkQ.qs.length} <span class="zh">小測驗：聽一聽，這句是什麼意思？</span></h4><button class="scline ${c.cls(l)}" id="tkQzHear" data-line="${l[3]}" data-en="${esc(l[1])}"><span>🔊</span> ${esc(l[1])}</button><div class="scqzo">${q.o.map(j => `<button class="btn ghost" data-tkq="${j}">${esc(L[j][2])}</button>`).join('')}</div></div>`;
}
function tkQzShow(say) {
  const el = $('tkQz'); if (!el) return; el.innerHTML = tkQzHtml(); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  if (say && tkQ && tkQ.n < tkQ.qs.length) { const q = tkQ.qs[tkQ.n], l = tkCtx.sets[tkQ.s][q.i]; if (!q.t) setTimeout(() => speak(l[1], l[3]), 300); }
}
function tkClick(t) {
  if (!tkCtx || !t.closest('#tkbox')) return false; const d = t.dataset, c = tkCtx;
  if (d.tkset != null) { S.tap(); tkPick[c.k] = +d.tkset; tkRender(); return true; }
  if (t.id === 'tkRand') { S.tap(); const n = c.sets.length; let s = tkSetNo(c); if (n > 1) while (s === tkSetNo(c)) s = rnd(0, n - 1); tkPick[c.k] = s; tkRender(); return true; }
  if (t.id === 'tkGo') {
    S.tap(); if (raQ) { raStop(); if (c.end) c.end(); return true; }
    const s = tkSetNo(c), L = c.sets[s], k = c.k, D = tkDay(), coin = D.got && D.got[k + '#' + s] ? '✅' : (D.n >= TK_MAX ? '' : ` +${TK_PAY} 🪙`);
    raStart([...document.querySelectorAll('#tkLines .scline')], 'tkGo', tkLabel(c, coin), (b, i) => { if (c.each) c.each(L[i]); });
    if (raQ) raQ.fin = () => { if (c.end) c.end(); if (!tkCtx || tkCtx.k !== k) return; S.win(); tkPay(c, s); tkQzNew(); tkQzShow(true); const n = document.querySelector('#tkbox .tknote'); if (n) n.textContent = '聽完了！來做小測驗，或換一組對話。'; const g = $('tkGo'); if (g) g.innerHTML = tkLabel(c, '✅'); };
    return true;
  }
  if (t.id === 'tkQzGo') { S.tap(); raStop(); tkQzNew(); tkQzShow(true); return true; }
  if (t.id === 'tkQzHear') { S.tap(); speak(t.dataset.en, t.dataset.line); return true; }
  if (d.tkq != null && tkQ) {
    const q = tkQ.qs[tkQ.n]; if (!q || tkQ.k !== c.k) return true;
    if (+d.tkq === q.i) {
      S.ok(); t.classList.add('good'); tkQ.n++;
      if (tkQ.n >= tkQ.qs.length) {
        const D = tkDay(), id = c.k + '#' + tkQ.s; D.qz = D.qz || {}; confetti(['🎯', '⭐']);
        if (!D.qz[id]) { D.qz[id] = 1; put('kg_talk', D); addLed('talk', { coin: 3 }, 'qz_' + id); toast('Quiz done! +3 coins|答對了！+3 金幣'); } else toast('All right! Great job!|全部答對！好棒！');
        setTimeout(() => tkQzShow(false), 600);
      } else setTimeout(() => tkQzShow(true), 600);
    } else { S.no(); t.classList.add('bad'); t.disabled = true; }
    return true;
  }
  if (t.classList.contains('scline')) { S.tap(); speak(t.dataset.en, t.dataset.line); return true; }
  return false;
}
// 放進已經畫好的頁面（商店、百貨公司、醫院、銀行、市集、遊樂園、科技園區）
TK.cars = [
 ["Car shop", "汽車行"],
 [
  [
   [0, "Hello! Welcome to the car shop. Are you looking for a car?", "哈囉！歡迎來到汽車行。你在找車子嗎？", "tk_5b78b4cfea"],
   [1, "Yes. My family needs a bigger car.", "對。我們家需要一台大一點的車。", "tk_3c08a8f9ab"],
   [0, "How many people are in your family?", "你家有幾個人？", "tk_663d2143b7"],
   [1, "Six people, and we have a dog.", "六個人，還有一隻狗。", "tk_3a3dac111a"],
   [0, "Then this van is great. It has seven seats and lots of space.", "那這台廂型車很棒，有七個座位，空間很大。", "tk_4be8525b85"],
   [1, "Wow! Can my dad take it for a test drive?", "哇！我爸爸可以試開看看嗎？", "tk_a4b322f1dc"],
   [0, "Of course. And remember, everyone wears a seat belt!", "當然可以。還有，大家都要繫好安全帶喔！", "tk_ca75a63b76"]
  ],
  [
   [1, "Excuse me. Is this car electric?", "不好意思，這台車是電動車嗎？", "tk_c94f06619c"],
   [0, "Yes, it is. It runs on a big battery.", "是的。它靠一顆大電池跑。", "tk_bc3fb85d1f"],
   [1, "How do you charge it?", "要怎麼充電？", "tk_5fa1c831d7"],
   [0, "You plug it in at home or at a charging station.", "在家裡或充電站插上插頭就可以。", "tk_3f9b318d0b"],
   [1, "How far can it go?", "它可以跑多遠？", "tk_883b7013a2"],
   [0, "It can go about four hundred kilometers on one charge.", "充一次電大約可以跑四百公里。", "tk_b27277acf4"],
   [1, "Cool! It is quiet and clean, too.", "好酷！而且又安靜又乾淨。", "tk_5af7e99713"]
  ],
  [
   [0, "Hi there! Do you need some help?", "你好！需要幫忙嗎？", "tk_ff841b8a8c"],
   [1, "I want a bicycle to ride to school.", "我想要一台腳踏車騎去學校。", "tk_be5bf940ce"],
   [0, "Good idea. How tall are you?", "好主意。你多高？", "tk_d5a5df7008"],
   [1, "I am about one hundred and thirty centimeters tall.", "我大約一百三十公分高。", "tk_9b14688c39"],
   [0, "This blue bike is the right size for you.", "這台藍色腳踏車的大小剛好適合你。", "tk_19c30c2c21"],
   [1, "Great! Do you sell helmets, too?", "太好了！你們也有賣安全帽嗎？", "tk_1b707484ff"],
   [0, "Yes. Always wear a helmet when you ride.", "有。騎車的時候一定要戴安全帽。", "tk_8fe3a7e430"]
  ],
  [
   [0, "Good morning! A customer wants to buy this red car today.", "早安！今天有客人要買這台紅色的車。", "tk_1fd28d63a6"],
   [2, "Okay. Let me check the tires and the brakes first.", "好。我先檢查輪胎和煞車。", "tk_3c1b063527"],
   [0, "Please check the lights, too.", "也請檢查一下車燈。", "tk_4587a51fbc"],
   [2, "The front tire needs more air. I will fill it now.", "前輪的氣不夠，我現在去打氣。", "tk_e081fc1060"],
   [0, "Thanks. I will wash the car and print the papers.", "謝謝。我來洗車，再把文件印出來。", "tk_63db780b46"],
   [2, "All done. The car is safe and ready.", "都好了。車子很安全，可以交車了。", "tk_785c082e58"],
   [0, "Great teamwork! The customer will be happy.", "合作得真好！客人一定會很開心。", "tk_82937042e9"]
  ]
 ]
];
function carFacts() {
  const g = $('placeView').querySelector('.goods'); if (!g) return; const d = document.createElement('div'); d.className = 'scbox carfacts';
  d.innerHTML = `<h4>🚦 What does it do? <span class="zh">它是做什麼用的？</span></h4><div class="cfgrid">${shopOf('cars')[5].map(it => { const f = CAR_FACT[it[0]]; return `<button class="cfcard" data-cfact="${it[0]}"><i>${it[1]}</i><b>${esc(it[3])} <small>${it[2]}</small></b><span>${esc(f[0])}</span><small class="zb">${f[1]}</small></button>`; }).join('')}</div>`;
  g.after(d);
}
function carFactClick(b) { const k = b.dataset.cfact, f = CAR_FACT[k], it = shopOf('cars')[5].find(x => x[0] === k); S.tap(); b.parentNode.querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); speak(it[3] + '. ' + f[0], 'vf_' + k.slice(2)); }
function tkMount(k, where) {
  const c = tkPlaceCtx(k); if (!c) return; const pv = $('placeView'); if (!pv) return;
  const at = where ? pv.querySelector(where) : pv.querySelector('p.lead'); const box = document.createElement('div'); box.innerHTML = tkHtml(c);
  if (at) at.after(box.firstElementChild); else pv.appendChild(box.firstElementChild);
}
window.tkTest = fin => { if (fin) { const f = raQ && raQ.fin; raStop(); if (f) f(); } return { q: tkQ, ctx: tkCtx && tkCtx.k, set: tkCtx && tkSetNo(tkCtx), on: !!raQ, day: tkDay() }; };
