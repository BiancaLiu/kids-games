/* 【fate/fam.js】命運好好玩：家人名單（新增、取名、修改、刪除、切換），登入的家長可以選擇存進自己的帳號 */
/* 存在哪裡：
   - kg_fate_fam（這台）：{ L: 這台的名單, acc: { 帳號: 帳號名單的副本 }, mode: { 帳號: 'acc' 或 'dev' }, cur: { 孩子: 現在看誰 } }
   - 帳號（家長自己選了才存）：雲端 users/{帳號}/private/fate，跟孩子的存檔 kids/ 分開，不在 kg_world、一起玩、管理頁、使用紀錄裡。
   每個人只存：代號、小名、圖案、填的生日、像不像的投票、16 型測驗的結果（不存每一題的答案）、改的時間。命盤都是打開時再算。
   刪掉的人只留代號（del），這樣別台打開時也會一起刪掉；代號看不出是誰。 */
const FAM = 'kg_fate_fam', FEMO = '👩 👨 👵 👴 👧 👦 👶 🧑 🐰 🐶 🐱 🐻 🐼 🦊 🐯 🦄'.split(' '), FMAXP = 20;
let fPid = null, fEd = null, fAskDel = null, fNet = '', fSyT = null, fSyB = null;
const fAcct = () => String(get('cloud_acct', '') || ''); // 登入的家長（登出時雲端程式會清成空的）
const fmId = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const fEmoNew = L => FEMO.slice(7).concat(FEMO.slice(0, 7)).find(e => !L.some(q => q.e === e)) || FEMO[7]; // 新的人先給中性的圖案，自己再換
const fName = s => String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, 10);
const FFK = ['cal', 'y', 'm', 'd', 'leap', 'h', 'mi', 'city', 'sex', 'zi', 'solar'];
function fmClean(p) { // 讀進來的資料只留認得的欄位
  if (!p || typeof p !== 'object' || !/^p[a-z0-9]{4,24}$/.test(p.id) || !p.f || typeof p.f !== 'object') return null; const f = {};
  for (const k of FFK) { const v = p.f[k]; if (['string', 'number', 'boolean'].includes(typeof v)) f[k] = typeof v === 'string' ? v.slice(0, 20) : v; }
  // 只做測驗的人可以先不填生日
  if (!+f.y || !+f.m || !+f.d) f.y = f.m = f.d = ''; const v = {}; for (const k in p.v || {}) if (/^[a-z]{2,8}$/.test(k) && (p.v[k] === 0 || p.v[k] === 1)) v[k] = p.v[k];
  const dq = (Array.isArray(p.dq) ? p.dq : []).filter(x => /^q[a-z0-9]{4,24}$/.test(x)).slice(-30);
  return { id: p.id, n: fName(p.n) || '家人', e: FEMO.includes(p.e) ? p.e : FEMO[7], f, v, q: fqClean(p.q, dq), dq, c: +p.c || 0, t: +p.t || 0 };
}
const FQMAX = 20;
function fqClean(q, dq) { // 測驗結果：{ i 代號, t 時間, k 16 或 ie, ty 類型, s 每組左邊字母的百分比 }；新的在前面
  const see = new Set(dq); return (Array.isArray(q) ? q : []).filter(x => x && /^q[a-z0-9]{4,24}$/.test(x.i) && !see.has(x.i) && see.add(x.i) && (x.k === 'ie' ? /^[IE]$/ : /^[IE][SN][TF][JP]$/).test(x.ty) && Array.isArray(x.s))
    .map(x => ({ i: x.i, t: +x.t || 0, k: x.k === 'ie' ? 'ie' : '16', ty: x.ty, s: x.s.slice(0, 4).map(n => Math.max(0, Math.min(100, Math.round(+n) || 0))) })).sort((a, b) => b.t - a.t || (a.i < b.i ? -1 : 1)).slice(0, FQMAX);
}
const fmBox = b => { b = b && typeof b === 'object' ? b : {}; const del = {}; for (const k in b.del || {}) if (/^p[a-z0-9]{4,24}$/.test(k)) del[k] = +b.del[k] || 1; const see = new Set(); return { L: (Array.isArray(b.L) ? b.L : []).map(fmClean).filter(p => p && !del[p.id] && !see.has(p.id) && see.add(p.id)), del }; };
function fmMerge(a, b) { // 兩份名單合起來：同一個人用比較新的；有一邊刪掉就是刪掉
  a = fmBox(a); b = fmBox(b); const del = Object.assign({}, a.del, b.del), M = new Map();
  for (const p of a.L.concat(b.L)) { const o = M.get(p.id); if (del[p.id]) continue; if (!o) { M.set(p.id, p); continue; }
    const w = p.t > o.t || (p.t === o.t && JSON.stringify(p) > JSON.stringify(o)) ? p : o, dq = [...new Set(p.dq.concat(o.dq))].sort().slice(-30); M.set(p.id, Object.assign({}, w, { q: fqClean(p.q.concat(o.q), dq), dq })); } // 測驗結果兩邊都留著
  return { L: [...M.values()].sort((x, y) => x.c - y.c || (x.id < y.id ? -1 : 1)), del: Object.fromEntries(Object.entries(del).sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1)).slice(0, 300)) };
}
function fmGet() {
  const s = get(FAM, null) || {}, o = { L: fmBox(s).L, acc: {}, mode: s.mode && typeof s.mode === 'object' ? s.mode : {}, cur: s.cur && typeof s.cur === 'object' ? s.cur : {} };
  for (const k in s.acc || {}) o.acc[k] = Object.assign(fmBox(s.acc[k]), { dirty: s.acc[k].dirty ? 1 : 0 });
  return o;
}
const fmPut = s => put(FAM, s);
function fmStart() { // 打開這一區時：把以前記的那一個生日搬進名單；登出的帳號，這台的副本拿掉（還沒存上去的先留著、不顯示）
  const old = get(FKEY, null), s = fmGet(); let ch = 0;
  if (old && old.me && old.me.f) { const now = Date.now(), p = fmClean({ id: fmId(), n: old.me.nick || '我', e: '🧑', f: old.me.f, v: old.v, c: now, t: now }); if (p) { s.L.push(p); s.cur[old.k || ''] = p.id; ch = 1; } }
  const a = fAcct(); for (const k in s.acc) if (k !== a && !s.acc[k].dirty) { delete s.acc[k]; ch = 1; }
  if (ch) fmPut(s); if (old) { try { localStorage.removeItem(FKEY); } catch (e) {} }
}
const fmAcc = s => { const a = fAcct(); return a && s.mode[a] === 'acc' ? a : ''; }; // 現在用的是不是帳號的名單
const fmBoxOf = s => { const a = fmAcc(s); return a ? (s.acc[a] = s.acc[a] || { L: [], del: {}, dirty: 0 }) : s; };
const fmList = () => fmBoxOf(fmGet()).L;
function fmEdit(fn) { // 改名單：每次都從最新的存檔改起（開兩個分頁也不會互相蓋掉）
  const s = fmGet(), b = fmBoxOf(s); fn(b.L, b, s); if (b !== s) b.dirty = 1; fmPut(s); if (b !== s) fmSoon(); return s;
}
function fmSel(id) { const s = fmGet(); s.cur[fKid()] = id; fmPut(s); }
function fmUse(p) { // 換成這個人
  fMe = null; fVote = {}; fPid = null; if (p) { fPid = p.id; const r = fBuild(Object.assign(fDef(), p.f)); if (r.me) { fMe = Object.assign(r.me, { nick: p.n, e: p.e }); fVote = Object.assign({}, p.v); } }
  fR = null; fTry = null; fPick = {}; fPal = 0; fRunI = null;
}
function fLoad() { fmStart(); if (fMe && !fPid) return; const s = fmGet(), L = fmBoxOf(s).L, id = s.cur[fKid()]; fmUse(L.find(p => p.id === id) || L[0]); } // 沒有要記的那個人（只看這次）先留著
function fSave() { if (!fPid || !fMe) return; const id = fPid; fmEdit(L => { const p = L.find(x => x.id === id); if (p) { p.v = Object.assign({}, fVote); p.f = Object.assign({}, p.f, { sex: fMe.sex }); p.t = Date.now(); } }); }

/* ---------- 帳號（雲端） ---------- */
const fmApi = () => { try { return (window.KGCloud && window.KGCloud.fam) || (window.top !== window && window.top.KGCloud && window.top.KGCloud.fam) || null; } catch (e) { return null; } };
const fmSt = () => { const a = fmApi(); try { return a ? a.state() : 'none'; } catch (e) { return 'none'; } }; // none 沒有雲端、load 連線中、out 沒登入、wait 等待核准、off 停用、ok 可以存
function fmSoon() { clearTimeout(fSyT); fSyT = setTimeout(() => fmSync(), 1200); }
const fmErr = e => (/permission|insufficient/i.test((e && (e.code || e.message)) || '') ? 'deny' : 'net');
async function fmSync(first) { // 把這台的副本和帳號合起來。first：第一次選「存進帳號」，要真的存成功才算
  const api = fmApi(), a = fAcct(); if (!api || !a || fmSt() !== 'ok') return 'net'; if (fSyB) { await fSyB; if (!first) return fNet; }
  let end; fSyB = new Promise(r => (end = r));
  try {
    const s0 = fmGet(); let mine = s0.acc[a] || { L: [], del: {} }; if (first) mine = fmMerge(mine, { L: s0.L }); const sent = JSON.stringify(mine.L) + JSON.stringify(mine.del);
    if (!first && s0.mode[a] !== 'acc') { // 還沒選過（或選了只存這台）：只看帳號裡有沒有別台存的名單
      if (s0.mode[a] === 'dev') return (fNet = ''); const r = fmBox(await api.read()); if (!r.L.length) return (fNet = '');
      const s = fmGet(); s.mode[a] = 'acc'; s.acc[a] = Object.assign(r, { dirty: 0 }); fmPut(s); fNet = 'ok'; fmBack(); return fNet;
    }
    const got = await api.sync(remote => fmMerge(remote, mine)); if (fAcct() !== a) return 'net';
    const s = fmGet(), now = s.acc[a] || { L: [], del: {} }, all = fmMerge(got, now), clean = first || JSON.stringify(now.L) + JSON.stringify(now.del) === sent;
    if (first) { s.L = s.L.filter(p => !all.L.some(q => q.id === p.id)); s.mode[a] = 'acc'; } const ch = JSON.stringify(now.L) !== JSON.stringify(all.L);
    s.acc[a] = Object.assign(all, { dirty: clean ? 0 : 1 }); fmPut(s); fNet = 'ok'; if (!clean) fmSoon(); if (ch || first) fmBack(); return fNet;
  } catch (e) { return (fNet = fmErr(e)); } finally { end(); fSyB = null; if ($('fate') && fV === 'fam') fRender(true); }
}
function fmBack() { // 別台改過名單：畫面跟著換；正在填表格就不打擾
  const L = fmList(); if (fPid) { const p = L.find(x => x.id === fPid); if (!p) { fmUse(L[0]); if ($('fate') && fV !== 'form' && fV !== 'fam') fV = 'hall'; } else { const t = fTry; fmUse(p); fTry = t; } } else if (!fMe) { const s = fmGet(); fmUse(L.find(x => x.id === s.cur[fKid()]) || L[0]); }
  if ($('fate') && fV !== 'form' && !(typeof fP === 'object' && (fP.qs || fP.q))) fRender(true);
}
async function fmGo() { fNet = 'busy'; fRender(true); const r = await fmSync(true); if (r === 'ok') { S.win(); toast('Saved to your account!|存進帳號了'); } else { S.no(); toast('Not saved yet.|還沒存進帳號，先留在這台'); } fRender(true); }
async function fmLeave() { // 從帳號拿掉，只留在這台：帳號裡的名單要真的刪掉才算
  const a = fAcct(), api = fmApi(); if (!a || !api || fmSt() !== 'ok') { S.no(); return toast('Try again online.|要有網路、登入時才能從帳號拿掉'); } fNet = 'busy'; fRender(true); if (fSyB) await fSyB;
  try { const s0 = fmGet(), t = Date.now(), all = await api.sync(r => { const m = fmMerge(r, s0.acc[a]); for (const p of m.L) m.del[p.id] = t; fmKeep = m.L; return { L: [], del: m.del }; }), s = fmGet();
    const cur = fPid; s.L = s.L.concat(fmKeep.map(p => { const id = fmId(); if (p.id === cur) s.cur[fKid()] = id; return Object.assign({}, p, { id }); })); s.mode[a] = 'dev'; delete s.acc[a]; fmPut(s); fNet = ''; fPid = null; fMe = null; fLoad(); S.ok(); toast('Removed from the account.|帳號裡的刪掉了，只留在這台'); }
  catch (e) { fNet = fmErr(e); S.no(); toast('It did not work. Try again.|沒有成功，等一下再試一次'); } fRender(true);
}
function fmOut() { // 登出或換了帳號：畫面上、記憶體裡、填到一半的，全部清掉，回大廳
  fmStart(); fMe = null; fPid = null; fVote = {}; fR = null; fF = null; fEd = fAskDel = null; fNet = ''; fmKeep = []; if (typeof fpReset === 'function') fpReset(); fLoad(); fV = 'hall'; const t = $('toast'); if (t) t.hidden = true;
}
let fmKeep = [], fmOpenT = 0, fmWas = fAcct(); // fmWas：上次看到的帳號
function fmOpen() { // 打開這一區：等登入狀態好了，跟帳號對一次
  // 之後每秒看一下：中途登入、登出、剛核准，畫面和按鈕都要跟著換，不然會以為不能存進帳號
  let old = ''; const go = () => {
    if (!$('fate')) return clearInterval(fmOpenT); const st = fmSt(), k = st + '|' + fAcct(); if (k === old) return; old = k; if (st === 'load') return;
    const a2 = fAcct(); if (fmWas && fmWas !== a2) fmOut(); fmWas = a2; if (st === 'ok') fmSync();
    if (fV === 'form') { const e = $('fsv'); if (e) e.innerHTML = fSaveBtns(); } else if (fV === 'hall' || fV === 'fam' || fV === 'all') fRender(true);
  };
  clearInterval(fmOpenT); fmOpenT = setInterval(go, 1000); go();
}
addEventListener('online', () => { if (fmAcc(fmGet())) fmSoon(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && $('fate') && fmAcc(fmGet())) fmSoon(); });

/* ---------- 畫面 ---------- */
const FWHO = ['all', 'bazi', 'run', 'year', 'month', 'ziwei', 'hd', 'astro', 'ani', 'num', 'nine', 'maya', 'stone', 'mbh'];
const fChip = p => `<button data-fa="who:${p.id}" aria-pressed="${p.id === fPid}"><i>${p.e}</i>${esc(p.n)}</button>`;
function fWho(big) { // 切換看誰
  const L = fmList(), tmp = fMe && !fPid; if (!L.length && !tmp) return '';
  return `<div class="fwho${big ? ' big' : ''}" role="group" aria-label="看誰的結果">${L.map(fChip).join('')}${tmp ? `<button aria-pressed="true" data-fa="now"><i>${fMe.e || '✨'}</i>${esc(fMe.nick || '這次的人')}</button>` : ''}<button class="add" data-fa="addp" aria-label="加一位家人">➕${big || !L.length ? ' 加家人' : ''}</button></div>`;
}
const fWhere = () => (fmAcc(fmGet()) ? '☁️ 存在帳號' : '📱 存在這台');
function fHallMe(T) { // 大廳：現在這個人的結果
  const demo = fMe.demo, tmp = !fPid;
  return `<div class="fcard fme"><div class="fmet"><b>${fMe.e || '✨'} ${esc(fMe.nick || '這次的人')}的結果</b><small>${demo ? '👀 虛構的範例' : tmp ? '關掉頁面就會忘記' : fWhere()}</small></div>${fWho(true)}<div class="fchips">${T.filter(t => t[5].length).slice(0, 6).map(t => `<span>${t[2]} ${t[3]}</span>`).join('')}</div>${fqLine()}<div class="frow"><button class="fbtn" data-fv="all">🌟 看總覽</button><button class="fbtn b2" data-fv="year">📅 看流年</button></div><div class="frow">${demo ? '<button class="fbtn b3" data-fa="mine">🎂 換成我的生日</button>' : tmp ? '<button class="fbtn b3" data-fa="keep">📌 記住這個人</button><button class="fbtn b3" data-fa="forget">🧹 清掉</button>' : `<button class="fbtn b3" data-fa="edit:${fPid}">✏️ 改資料</button>`}<button class="fbtn b3" data-fv="fam">👨‍👩‍👧 家人名單</button></div><button class="fbtn b2 fwide" data-fv="mb">🌈 MBTI 風格 16 型測驗</button></div>`;
}
function fHallNo() { // 名單裡有這個人，可是還沒填生日
  const p = fmList().find(x => x.id === fPid); if (!p) return ''; return `<div class="fcard fme"><div class="fmet"><b>${p.e} ${esc(p.n)}</b><small>${fWhere()}</small></div>${fWho(true)}${fqLine()}<p>還沒填生日。填了以後，就能看八字、星座、流年這些結果。</p><div class="frow"><button class="fbtn" data-fa="edit:${p.id}">🎂 填生日</button><button class="fbtn b3" data-fv="fam">👨‍👩‍👧 家人名單</button></div><button class="fbtn b2 fwide" data-fv="mb">🌈 MBTI 風格 16 型測驗</button></div>`;
}
const FACCT = '只有你的帳號在這個網站上看得到，管理頁也看不到。網站的管理者在資料庫後台還是有辦法打開，介意的話就只存這台。';
/* 大廳和總覽上面：現在存在哪裡，還沒進帳號就給按鈕 */
function fSaved() {
  if (!fPid) return ''; const s = fmGet(), a = fAcct(), st = fmSt(), bar = (t, k, b) => `<div class="fcard fsvd"><span>${t}</span>${k ? `<button class="fbtn" data-fa="${k}"${fNet === 'busy' ? ' disabled' : ''}>${b}</button>` : ''}</div>`;
  if (fmAcc(s)) return fV === 'all' ? bar(fNet === 'busy' ? '☁️ 存檔中…' : '☁️ 存在帳號裡，手機和平板都看得到。') + (s.acc[a] && s.acc[a].dirty ? fmBad() : '') : '';
  if (st === 'ok') return fAskWhere() || bar('📱 現在只存在這台。', 'tocloud', fNet === 'busy' ? '存檔中…' : '☁️ 存進我的帳號') + (fNet ? fmBad() : '');
  if (st === 'out') return bar('📱 現在只存在這台。家長登入後，就能存進帳號。', 'login', '👤 登入');
  if (st === 'wait') return bar('📱 現在只存在這台。帳號核准後，就能存進帳號。'); return st === 'none' && a ? bar(FOLD) : '';
}
const FOLD = '📱 現在只存在這台。想存進帳號，請把網頁整個關掉，再打開一次。'; // 外面的樂園還是舊版時
/* 填生日最下面的按鈕：登入了就能直接選存進帳號 */
function fSaveBtns() {
  const ed = fEd, s = fmGet(), st = fmSt(), n = s.L.filter(p => p.id !== ed).length, see = '，看結果';
  if (fmAcc(s)) return `<button class="fbtn fwide" data-fa="go:1">${ed ? '💾 存好' : '☁️ 記到我的帳號'}${see}</button><p class="fsub fctr">會存進你的帳號，手機和平板都看得到</p>`;
  if (st === 'ok') return `<button class="fbtn fwide" data-fa="go:2">☁️ ${ed ? '存進' : '記到'}我的帳號${see}</button><p class="fsub fctr">手機和平板登入同一個帳號都看得到。${n ? `這台已經記的另外 ${n} 個人，也會一起存進去。` : ''}${FACCT}</p><button class="fbtn b2 fwide" data-fa="go:1">📱 只${ed ? '存' : '記'}在這台${see}</button>`;
  return `<button class="fbtn fwide" data-fa="go:1">${ed ? '💾 存好' : '📌 記住'}${see}</button><p class="fsub fctr">會先存在這台裝置。${st === 'out' ? '記好以後家長登入，就能存進帳號。' : st === 'wait' ? '帳號核准後，就能存進帳號。' : ''}</p>`;
}
function fAskWhere() { // 問要不要存進帳號（登入的人才問；沒選之前都只存這台）
  const s = fmGet(), a = fAcct(), st = fmSt(); if (!a || st !== 'ok' || s.mode[a] || !s.L.length) return '';
  return `<div class="fcard fask"><h3>名單要存在哪裡？</h3><p>現在只存在這台。存進帳號的話，手機、平板登入同一個帳號都看得到，家人的小名、生日和測驗結果會存到雲端。</p><p class="fsub">${FACCT}</p><button class="fbtn fwide" data-fa="tocloud"${fNet === 'busy' ? ' disabled' : ''}>☁️ ${fNet === 'busy' ? '存檔中…' : '存進我的帳號'}</button><button class="fbtn b2 fwide" data-fa="stay">📱 只存這台</button>${fmBad()}</div>`;
}
const fmBad = () => (fNet === 'deny' ? '<p class="ftip">⚠️ 雲端還沒開放存生日，所以先留在這台。網站的管理者更新設定後就可以存。</p>' : fNet === 'net' ? '<p class="ftip">⚠️ 現在連不上雲端，先留在這台，等一下會再試。</p>' : '');
function fStore() { // 家人名單頁：存在哪裡
  const s = fmGet(), a = fAcct(), st = fmSt(), acc = fmAcc(s), b = acc && s.acc[acc];
  if (acc) return `<div class="fcard"><h3>☁️ 存在帳號裡</h3><p><b>${esc(a)}</b><br>登入這個帳號的手機、平板都看得到。${fNet === 'busy' ? '存檔中…' : b && b.dirty ? '有新的還沒存上去，連上網路會自動存。' : fNet === 'ok' ? '✅ 都存好了。' : ''}</p>${b && b.dirty ? fmBad() : ''}<p class="fsub">${FACCT}</p>${s.L.length ? `<div class="ftip">📱 這台另外記了 ${s.L.length} 個人：${s.L.map(p => p.e + ' ' + esc(p.n)).join('、')}<br><button class="fln" data-fa="tocloud">放進帳號</button>　<button class="fln" data-fa="dropdev">${fAskDel === 'dev' ? '再按一次，從這台刪掉' : '不要了，從這台刪掉'}</button></div>` : ''}<button class="fbtn b3 fwide" data-fa="leave">${fAskDel === 'leave' ? '再按一次：帳號裡的刪掉，只留在這台' : '📱 改成只存這台'}</button></div>`;
  const ask = fAskWhere(); if (ask) return ask;
  const no = s.L.length ? '' : '還沒有記任何人。';
  return `<div class="fcard"><h3>📱 存在這台裝置裡</h3><p>${no}名單只在這台看得到，換一台要再填一次。${a && st === 'ok' ? '' : st === 'wait' ? '你的帳號還在等核准，核准後就可以選擇存進帳號。' : !a && st === 'out' ? '家長用 Google 登入，就可以選擇存進帳號，手機和平板一起用。' : a && st === 'none' ? '想存進帳號，請把網頁整個關掉，再打開一次。' : ''}</p>${a && st === 'ok' && s.L.length ? `<p class="fsub">${FACCT}</p><button class="fbtn fwide" data-fa="tocloud">☁️ 存進我的帳號</button>${fmBad()}` : !a && st === 'out' ? '<button class="fbtn b2 fwide" data-fa="login">👤 登入</button>' : ''}</div>`;
}
const fDate = f => !+f.y ? '還沒填生日' : `${f.cal === 'lunar' ? '農曆' : '國曆'} ${+f.y}/${+f.m}/${+f.d}${+f.leap ? '（閏月）' : ''}${f.h === '' || f.h == null ? '・時辰不知道' : `・${+f.h}:${String(+f.mi || 0).padStart(2, '0')}`}・${esc(f.city || '')}`;
FVIEW.fam = () => {
  const L = fmList(); let h = fTop('👨‍👩‍👧 家人名單') + (L.length ? `<div class="flist">${L.map(p => `<div class="fcard fper"><div class="fpn"><i>${p.e}</i><span><b>${esc(p.n)}</b><small>${fDate(p.f)}</small>${p.q[0] ? `<small>🌈 ${fqName(p.q[0])}・${fqDay(p.q[0].t)}</small>` : ''}</span></div>${fAskDel === p.id ? `<p class="ftip">真的要刪掉嗎？${fmAcc(fmGet()) ? '帳號和別台裝置裡的也會一起刪掉。' : ''}</p><div class="frow"><button class="fbtn b3 red" data-fa="del:${p.id}">🗑️ 刪掉</button><button class="fbtn b3" data-fa="nodel">不要刪</button></div>` : `<div class="frow"><button class="fbtn b2" data-fa="see:${p.id}">🔮 看結果</button><button class="fbtn b3" data-fa="edit:${p.id}">✏️ 改</button><button class="fbtn b3" data-fa="ask:${p.id}">🗑️ 刪</button></div>`}</div>`).join('')}</div>` : '<div class="fcard"><p>把家人的生日記下來，點一下就能換人看。可以寫小名，像「媽媽」「小寶」。</p></div>');
  return h + (L.length < FMAXP ? '<button class="fbtn fwide" data-fa="addp">➕ 加一位家人</button>' : `<p class="fnote">最多可以記 ${FMAXP} 個人。</p>`) + fStore();
};
function fSubmit(keep) { // 表格送出：記住（keep=1）或只看這次
  const f = fF, r = fBuild(f), bare = keep && fEd && !f.y && !f.m && !f.d; if (r.err && !bare) { S.no(); return toast(r.err); } const L = fmList(), n = fName(f.nick);
  if (keep) {
    if (n && L.some(p => p.n === n && p.id !== fEd)) { S.no(); return toast('That name is already used.|名單裡已經有這個名字，換一個小名'); } if (!fEd && L.length >= FMAXP) { S.no(); return toast('The list is full.|名單滿了'); }
    const id = fEd || fmId(), now = Date.now(), ff = {}; FFK.forEach(k => (ff[k] = f[k]));
    fmEdit(L2 => { let p = L2.find(x => x.id === id); if (!p) L2.push((p = { id, v: {}, q: [], dq: [], c: now })); else if (['cal', 'y', 'm', 'd', 'leap', 'h', 'mi'].some(k => String(p.f[k]) !== String(ff[k]))) p.v = {}; let nn = n || (L2.length > 1 ? '家人' : '我'), i = 2; const has = x => L2.some(q => q !== p && q.n === x); if (!n) while (has(nn)) nn = '家人' + i++; Object.assign(p, { n: nn, e: f.e || FEMO[7], f: ff, t: now }); });
    fmSel(id); fmUse(fmList().find(p => p.id === id));
  } else { fmUse(null); fMe = Object.assign(r.me, { nick: n, e: f.e || '', demo: !!f.demo, f: Object.assign({}, f) }); }
  fEd = null; fW = null; S.win(); confetti(['🔮', '✨', '⭐', '🌙']); fGoTo(nuBd1 ? nuHome() : hgBd1 ? hgHome() : zsHome()); if (keep === 2) fmGo();
}
function fmClick(a, x) { // 名單的按鈕；回傳 true 表示處理好了
  if (a !== 'ask' && a !== 'leave' && a !== 'dropdev' && a !== 'qdel') fAskDel = null; if (fqClick(a, x)) return true; const L = fmList(), p = L.find(q => q.id === x);
  const form = f => { fF = Object.assign(fDef(), f); fGoTo('form'); };
  if (a === 'who' || a === 'see') { S.tap(); if (!p) return fRender(true), true; fmSel(x); fmUse(p); if (a === 'see') fGoTo('all'); else fRender(true); return true; }
  if (a === 'now') return true;
  if (a === 'addp') { S.tap(); fEd = null; form({ e: fEmoNew(L) }); return true; }
  if (a === 'edit') { S.tap(); if (!p) return fRender(true), true; fEd = x; form(Object.assign({}, p.f, { nick: p.n, e: p.e })); return true; }
  if (a === 'keep') { S.tap(); fEd = null; form(Object.assign({}, fMe.f, { e: fMe.f.e || FEMO[7] })); return true; }
  if (a === 'emo') { S.tap(); fF.e = FEMO[+x]; fRender(true); return true; }
  if (a === 'ask') { S.tap(); fAskDel = x; fRender(true); return true; } if (a === 'nodel') { S.tap(); fRender(true); return true; }
  if (a === 'del') { S.ok(); fmEdit((L2, b) => { const i = L2.findIndex(q => q.id === x); if (i >= 0) { L2.splice(i, 1); if (b.del) b.del[x] = Date.now(); } }); if (fPid === x) fmUse(fmList()[0]); toast('Deleted.|刪掉了'); fRender(true); return true; }
  if (a === 'tocloud') { S.tap(); fmGo(); return true; } if (a === 'stay') { S.tap(); const s = fmGet(); s.mode[fAcct()] = 'dev'; fmPut(s); fNet = ''; fRender(true); return true; }
  if (a === 'leave' || a === 'dropdev') { const k = a === 'leave' ? a : 'dev'; if (fAskDel !== k) { S.tap(); fAskDel = k; fRender(true); return true; } fAskDel = null; if (a === 'leave') { fmLeave(); return true; } const s = fmGet(); s.L = []; fmPut(s); S.ok(); fRender(true); return true; }
  if (a === 'login') { S.tap(); try { fmApi().open(); } catch (e) {} return true; }
  return false;
}

/* ---------- 16 型測驗的紀錄：記在做測驗的那個人身上 ---------- */
const fqDay = t => { const d = new Date(t); return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`; };
const fqName = q => (q.k === 'ie' ? `${q.ty} 型：${FMBL[0][q.ty === 'I' ? 2 : 3]}` : `${FMB[q.ty].e} ${FMB[q.ty].n}`);
const fqPct = q => `<span class="fqp">${q.s.map((v, i) => `<b>${v > 50 ? FMBL[i][0] : FMBL[i][1]}</b> ${v > 50 ? v : 100 - v}%`).join('　')}</span>`;
const fmPer = () => fmList().find(p => p.id === fPid);
function fqLine() { const p = fmPer(), q = p && p.q[0]; return q ? `<button class="fqline" data-fv="mbh"><i>🌈</i><span><small>MBTI 風格測驗・${fqDay(q.t)}</small><b>${fqName(q)}</b></span><u>›</u></button>` : ''; }
function fqAdd(pid, rec) { fmEdit(L => { const p = L.find(x => x.id === pid); if (p) p.q = fqClean([rec].concat(p.q), p.dq); }); }
function fqDrop(pid, i) { fmEdit(L => { const p = L.find(x => x.id === pid); if (p) { p.dq = p.dq.concat(i).slice(-30); p.q = p.q.filter(x => x.i !== i); } }); }
function fqDone(P) { // 測驗做完：現在選著誰，就記在誰身上；沒有名單就問
  const sc = fMbSc(P.a), s = (P.s ? [sc[0]] : sc).map(v => Math.round(v * 100)); P.rec = { i: 'q' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t: Date.now(), k: P.s ? 'ie' : '16', ty: P.s ? (sc[0] > .5 ? 'I' : 'E') : FMBL.map((x, k) => (sc[k] > .5 ? x[0] : x[1])).join(''), s };
  P.at = ''; if (fmPer()) { fqAdd(fPid, P.rec); P.at = fPid; }
}
const fqWho = (a, cur) => fmList().map(p => `<button data-fa="${a}:${p.id}" aria-pressed="${p.id === cur}"><i>${p.e}</i>${esc(p.n)}</button>`).join('');
function fqStart() { // 第一題上面：現在是誰在做
  const p = fmPer(); if (!fmList().length) return ''; return `<div class="fcard fqw"><p class="fsub">${p ? `現在是 <b>${p.e} ${esc(p.n)}</b> 在做，做完會記在名單裡。換人做就點一下：` : '誰要做？點一下，做完會記在他的名單裡。'}</p><div class="fwho big" role="group" aria-label="誰在做測驗">${fqWho('who', fPid)}</div></div>`;
}
function fqCard() { // 結果頁：記在誰身上、換人、新加一個人
  const P = fP, p = P.at && fmList().find(x => x.id === P.at); if (!P.rec) return '';
  const add = `<div class="fqn"><input type="text" data-fq="nn" maxlength="10" value="${esc(P.nn || '')}" placeholder="新的人，寫小名" aria-label="新的人的小名" autocomplete="off" autocorrect="off" spellcheck="false"><button class="fbtn b2" data-fa="qnew">📌 記下來</button></div>`, full = fmList().length >= FMAXP;
  if (p && !P.mv) return `<div class="fcard fqw ok"><p>✅ 已經記在 <b>${p.e} ${esc(p.n)}</b> 的紀錄裡（${fqDay(P.rec.t)}，${fWhere()}）。</p><div class="frow"><button class="fbtn b2" data-fa="qsee:${p.id}">📈 看紀錄</button><button class="fbtn b3" data-fa="qmv">不是${esc(p.n)}？換人</button></div></div>`;
  return `<div class="fcard fqw"><h3>📌 ${p ? '改記在誰身上？' : '要記下來嗎？是誰做的？'}</h3>${fmList().length ? `<div class="fwho big" role="group" aria-label="記在誰身上">${fqWho('qto', P.at)}</div>` : ''}${full ? '' : add}${p ? `<button class="fln" data-fa="qno:${P.rec.i}">不要記這一次</button>` : '<p class="fsub">不記的話，離開這一頁就沒有了。</p>'}</div>`;
}
FVIEW.mbh = () => { // 一個人的測驗紀錄
  const p = fmPer(); let h = fTop('📈 測驗紀錄'); if (!p) return h + '<div class="fcard"><p>先選一個人，或做一次測驗。</p></div>' + fqGo(); if (!p.q.length) return h + `<div class="fcard"><p>${p.e} ${esc(p.n)}還沒有做過 MBTI 風格測驗。</p></div>` + fqGo();
  const full = p.q.find(q => q.k === '16'), chg = (q, b) => { if (!b) return ''; const d = [...q.ty].filter((c, i) => c !== b.ty[i]); return d.length ? `跟前一次比，${[...q.ty].map((c, i) => (c !== b.ty[i] ? `${b.ty[i]} 變成 ${c}` : '')).filter(Boolean).join('、')}` : '跟前一次一樣'; };
  h += `<div class="fcard"><h3>${p.e} ${esc(p.n)}做過 ${p.q.length} 次</h3><p class="fsub">百分比越接近 50%，表示兩邊都會用，下次很可能會換。</p><div class="fqh">${p.q.map((q, i) => { const b = p.q.slice(i + 1).find(x => x.k === q.k); return `<div><p><b>${fqName(q)}</b><small>${fqDay(q.t)}・${q.k === 'ie' ? '7 題快測' : '完整測驗'}</small></p>${fqPct(q)}${b ? `<small>${chg(q, b)}</small>` : ''}<button class="fln" data-fa="qdel:${q.i}">${fAskDel === q.i ? '再按一次就刪掉' : '🗑️ 刪掉這次'}</button></div>`; }).join('')}</div>${p.q.length >= FQMAX ? `<p class="fsub">最多留最近 ${FQMAX} 次。</p>` : ''}</div>` + fqGo();
  return h + (full ? fMbCard(full.ty, '最近一次的 16 型') : '') + '<p class="ffoot">個性會慢慢變，結果不一樣很正常。這是我們自己寫的練習版，不是官方的 MBTI® 測驗。</p>';
};
const fqGo = () => '<div class="frow"><button class="fbtn" data-fp="mb:28">🌈 測 16 型（28 題）</button><button class="fbtn b2" data-fp="mb:7">🔋 I 型還是 E 型</button></div>';
function fqClick(a, x) {
  const P = fP; if (a === 'qsee') { S.tap(); const p = fmList().find(q => q.id === x); if (p) { fmSel(x); fmUse(p); } fpReset(); fGoTo('mbh'); return true; }
  if (a === 'qmv') { S.tap(); P.mv = 1; fRender(true); return true; }
  if (a === 'qto') { S.ok(); if (P.at !== x) { if (P.at) fqDrop(P.at, P.rec.i); P.rec = Object.assign({}, P.rec, { i: P.rec.i.slice(0, 20) + Math.random().toString(36).slice(2, 5) }); fqAdd(x, P.rec); P.at = x; } P.mv = 0; fmSel(x); fmUse(fmPerBy(x)); fRender(true); return true; }
  if (a === 'qno') { S.ok(); if (P.at) fqDrop(P.at, P.rec.i); P.at = ''; P.mv = 0; toast('Not saved.|這一次不記'); fRender(true); return true; }
  if (a === 'qnew') { const n = fName(P.nn), L = fmList(); if (!n) { S.no(); toast('Write a name first.|先寫小名'); return true; } if (L.some(p => p.n === n)) { S.no(); toast('That name is already used.|名單裡已經有這個名字，點上面的就好'); return true; }
    const id = fmId(), now = Date.now(); fmEdit(L2 => L2.push({ id, n, e: fEmoNew(L), f: { cal: 'solar', y: '', m: '', d: '', h: '', city: '臺北市' }, v: {}, q: [], dq: [], c: now, t: now })); P.nn = ''; return fqClick('qto', id); }
  if (a === 'qdel') { if (fAskDel !== x) { S.tap(); fAskDel = x; fRender(true); return true; } fAskDel = null; fqDrop(fPid, x); S.ok(); toast('Deleted.|刪掉了'); fRender(true); return true; }
  return false;
}
const fmPerBy = id => fmList().find(p => p.id === id);
