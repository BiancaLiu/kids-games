/* 金幣雲端存檔（自動產生：coin-sync/build.sh，請改 sync-core.js / zip.js / cloud-engine.js） */
/* 金幣雲端存檔：合併規則（和後端無關，瀏覽器與 Node 都能用）
   一個孩子一份資料（child doc）。每台電腦有自己的 deviceId，只會「加大」自己那一格的累計數字，
   合併時每格取最大值，所以同一份資料送兩次、兩台電腦同時上傳，都不會重複計算。
   餘額 = 各台電腦「搬進來的舊金幣」＋「登入後賺的金幣」加總 − 每款用金幣打開的遊戲 × 30。 */
(function (root) {
  const PRICE = 30;
  const AGES = ['6', '8', '11', '12'];
  const num = v => (typeof v === 'number' && isFinite(v) && v > 0 ? Math.floor(v) : 0);
  const RANK = { parent: 1, coin: 2, legacy: 3 }; // 同一款被不同方式打開：舊的（已付過）優先，不重複扣

  function emptyChild(id, name, emoji) {
    return { v: 1, id, name: name || '', emoji: emoji || '🙂', dev: {}, kg: { open: {}, stickers: [], best: {} }, ph: {}, books: {}, set: {} };
  }
  const phAge = (c, a) => (c.ph[a] = c.ph[a] || { open: {}, st: [] });
  const devOf = (c, d) => (c.dev[d] = c.dev[d] || { kgLegacy: 0, kgEarn: 0, ph: {} });
  const devPh = (dv, a) => (dv.ph[a] = dv.ph[a] || { legacy: 0, earn: 0 });

  function mergeOpen(a = {}, b = {}) {
    const o = { ...a };
    for (const k in b) if (!o[k] || (RANK[b[k]] || 0) > (RANK[o[k]] || 0)) o[k] = b[k];
    return o;
  }
  const union = (a = [], b = []) => [...new Set([...a, ...b])];
  function maxMap(a = {}, b = {}) { const o = { ...a }; for (const k in b) o[k] = Math.max(num(o[k]), num(b[k])); return o; }
  function lastWrite(a, b) { return !a ? b : !b ? a : (b.t || 0) > (a.t || 0) ? b : a; }

  /* 兩份同一個孩子的資料合併成一份。交換順序、重複合併，結果都一樣。 */
  function merge(a, b) {
    if (!a) return clone(b); if (!b) return clone(a);
    const c = emptyChild(a.id || b.id, a.name, a.emoji);
    const meta = lastWrite({ t: a.metaT || 0, name: a.name, emoji: a.emoji, pin: a.pin }, { t: b.metaT || 0, name: b.name, emoji: b.emoji, pin: b.pin });
    Object.assign(c, { name: meta.name, emoji: meta.emoji, pin: meta.pin, metaT: meta.t });
    for (const d of union(Object.keys(a.dev || {}), Object.keys(b.dev || {}))) {
      const x = (a.dev || {})[d] || {}, y = (b.dev || {})[d] || {}, z = devOf(c, d);
      z.kgLegacy = Math.max(num(x.kgLegacy), num(y.kgLegacy));
      z.kgEarn = Math.max(num(x.kgEarn), num(y.kgEarn));
      if (x.legacyDone || y.legacyDone) z.legacyDone = true;
      for (const g of AGES) {
        const p = (x.ph || {})[g] || {}, q = (y.ph || {})[g] || {};
        if (p.legacy || q.legacy || p.earn || q.earn) Object.assign(devPh(z, g), { legacy: Math.max(num(p.legacy), num(q.legacy)), earn: Math.max(num(p.earn), num(q.earn)) });
      }
    }
    c.kg.open = mergeOpen(a.kg && a.kg.open, b.kg && b.kg.open);
    c.kg.stickers = union(a.kg && a.kg.stickers, b.kg && b.kg.stickers);
    c.kg.best = maxMap(a.kg && a.kg.best, b.kg && b.kg.best);
    for (const g of union(Object.keys(a.ph || {}), Object.keys(b.ph || {}))) {
      const p = (a.ph || {})[g] || {}, q = (b.ph || {})[g] || {}, z = phAge(c, g);
      z.open = mergeOpen(p.open, q.open); z.st = union(p.st, q.st);
      const mi = lastWrite(p.mi, q.mi); if (mi) z.mi = mi;
    }
    for (const k of union(Object.keys(a.books || {}), Object.keys(b.books || {}))) {
      const p = (a.books || {})[k] || {}, q = (b.books || {})[k] || {};
      c.books[k] = { n: Math.max(num(p.n), num(q.n)), best: Math.max(num(p.best), num(q.best)) };
    }
    for (const k of union(Object.keys(a.set || {}), Object.keys(b.set || {}))) c.set[k] = lastWrite((a.set || {})[k], (b.set || {})[k]);
    return c;
  }

  /* 餘額：學習遊戲樂園一個數字；Phonics 每個年齡各一個 */
  function kgCoins(c) {
    let s = 0; for (const d in c.dev) s += num(c.dev[d].kgLegacy) + num(c.dev[d].kgEarn);
    const spent = Object.values(c.kg.open).filter(v => v === 'coin').length * PRICE;
    return Math.max(0, s - spent);
  }
  function phCoins(c, a) {
    let s = 0; for (const d in c.dev) { const p = (c.dev[d].ph || {})[a]; if (p) s += num(p.legacy) + num(p.earn); }
    const spent = Object.values((c.ph[a] || {}).open || {}).filter(v => v === 'coin').length * PRICE;
    return s - spent; // 先不擋負數：別的年齡或樂園搬來的錢記在帳本，加上去才是餘額（畫面上的數字最後才擋負數）
  }
  function totals(c) { const o = { kg: kgCoins(c), ph: {} }; for (const a of AGES) o.ph[a] = phCoins(c, a); return o; }

  /* 讀這台電腦現在的 localStorage（只讀需要的鍵） */
  function readLocal(ls) {
    const j = (k, d) => { try { const v = ls.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
    const phx = j('phx2', {}) || {};
    const ph = {};
    for (const a of AGES) { const m = phx[a] || {}; ph[a] = { coins: num(m.coins), un: Array.isArray(m.un) ? m.un : [], st: Array.isArray(m.st) ? m.st : [], mi: m.mi }; }
    return {
      kgCoins: num(j('kg_coins', 0)), kgOpen: (Array.isArray(j('kg_open', [])) ? j('kg_open', []) : []),
      kgHow: j('kg_open_how', {}) || {}, kgStickers: j('kg_stickers', []) || [], kgBest: j('kg_best', {}) || {},
      ph, phAllOpen: !!phx.allOpen, books: j('pb_books', {}) || {}
    };
  }

  /* 第一次在這台電腦登入：把這台原本的金幣、已打開的遊戲、貼紙搬進這個孩子的帳號。
     每台電腦只搬一次（legacyDone），同一台電腦的舊金幣也只會給一個孩子（由呼叫端記在這台電腦上）。 */
  function adoptLegacy(c, deviceId, L, t) {
    c = clone(c); const dv = devOf(c, deviceId);
    if (dv.legacyDone) return c;
    dv.kgLegacy = Math.max(num(dv.kgLegacy), L.kgCoins);
    for (const g of L.kgOpen) c.kg.open = mergeOpen(c.kg.open, { [g]: 'legacy' });
    c.kg.stickers = union(c.kg.stickers, L.kgStickers); c.kg.best = maxMap(c.kg.best, L.kgBest);
    for (const a of AGES) {
      const p = L.ph[a]; if (!p) continue;
      if (p.coins) devPh(dv, a).legacy = Math.max(num(devPh(dv, a).legacy), p.coins);
      const z = phAge(c, a);
      for (const g of p.un) z.open = mergeOpen(z.open, { [g]: 'legacy' });
      z.st = union(z.st, p.st); if (p.mi) z.mi = lastWrite(z.mi, { t: t || 0, list: p.mi });
    }
    for (const k in L.books) c.books[k] = { n: Math.max(num((c.books[k] || {}).n), num(L.books[k].n)), best: Math.max(num((c.books[k] || {}).best), num(L.books[k].best)) };
    dv.legacyDone = true;
    return c;
  }

  /* 登入後：比較「上次同步寫回的畫面」和「現在」，把這段時間賺的金幣記到這台電腦自己的格子。
     賺的 = 餘額變化 + 這段時間用金幣打開的遊戲 × 30（打開遊戲會扣錢，要加回來才是賺的）。 */
  function absorbLocal(c, deviceId, before, now, t) {
    c = clone(c); const dv = devOf(c, deviceId);
    const newKg = now.kgOpen.filter(g => !before.kgOpen.includes(g));
    let coinOpens = 0;
    for (const g of newKg) { const how = now.kgHow[g] === 'parent' ? 'parent' : 'coin'; if (how === 'coin') coinOpens++; c.kg.open = mergeOpen(c.kg.open, { [g]: how }); }
    dv.kgEarn = num(dv.kgEarn) + Math.max(0, now.kgCoins - before.kgCoins + coinOpens * PRICE);
    c.kg.stickers = union(c.kg.stickers, now.kgStickers); c.kg.best = maxMap(c.kg.best, now.kgBest);
    for (const a of AGES) {
      const b = before.ph[a] || { coins: 0, un: [] }, n = now.ph[a]; if (!n) continue;
      const newUn = n.un.filter(g => !b.un.includes(g)); const z = phAge(c, a);
      const paid = now.phAllOpen ? 0 : newUn.length; // 家長全開時打開的不算花錢
      for (const g of newUn) z.open = mergeOpen(z.open, { [g]: now.phAllOpen ? 'parent' : 'coin' });
      const gain = n.coins - b.coins + paid * PRICE;
      if (gain > 0) devPh(dv, a).earn = num(devPh(dv, a).earn) + gain;
      z.st = union(z.st, n.st);
      if (JSON.stringify(n.mi) !== JSON.stringify(b.mi)) z.mi = { t: t || Date.now(), list: n.mi };
    }
    for (const k in now.books) c.books[k] = { n: Math.max(num((c.books[k] || {}).n), num(now.books[k].n)), best: Math.max(num((c.books[k] || {}).best), num(now.books[k].best)) };
    return c;
  }

  /* 合併後寫回這台電腦，讓遊戲照舊讀 kg_coins / kg_open / phx2，不用改遊戲本身 */
  function writeLocal(ls, c) {
    const j = (k, d) => { try { const v = ls.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
    const s = (k, v) => ls.setItem(k, JSON.stringify(v));
    const T = totals(c);
    s('kg_coins', T.kg); s('kg_open', Object.keys(c.kg.open));
    s('kg_open_how', c.kg.open); s('kg_stickers', c.kg.stickers); s('kg_best', c.kg.best);
    const phx = j('phx2', {}) || {};
    for (const a of AGES) {
      const z = c.ph[a] || { open: {}, st: [] }; phx[a] = phx[a] || {};
      phx[a].coins = T.ph[a]; phx[a].un = Object.keys(z.open).filter(g => z.open[g] !== 'parent'); phx[a].st = z.st.slice();
      if (z.mi) phx[a].mi = z.mi.list || []; else delete phx[a].mi;
    }
    s('phx2', phx); s('pb_books', c.books);
    return readLocal(ls);
  }

  function clone(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }
  const api = { PRICE, AGES, emptyChild, merge, totals, kgCoins, phCoins, readLocal, adoptLegacy, absorbLocal, writeLocal, clone };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CoinSync = api;
})(typeof window !== 'undefined' ? window : globalThis);
/* 畫畫小鎮（畫圖、拼圖、寶箱、房子、農場）的存檔，接在 coin-sync/sync-core.js 後面載入。
   沿用同一個孩子帳號、同一套合併規則：
   - 金幣還是 kg_coins。花金幣（例如 300 做拼圖）和寶箱給的金幣，記在 kg_ledger，雲端合併後不會「退回」也不會重複。
   - 寶石、黃金、寶藏只存在 kg_ledger：每筆有獨一無二的 id，合併取聯集，餘額 = 全部加總。
   - 畫了幾張（kg_art_n）：每台電腦各自累計，合併取最大值再加總，用來算寶箱。
   - 房子、農場（kg_world）：每一項（田地、動物、寵物房…）各自看最後改的時間；
     菜籃、食材、料理、買的東西這些「數量」用每台電腦各自的加減記錄合併，兩台電腦同時玩也不會少。
   - 畫作圖片本身（kg_art）太大，只留在這台電腦，不上雲端。 */
(function (root) {
  const C = root.CoinSync || (typeof require !== 'undefined' ? require('../coin-sync/sync-core.js') : null);
  const num = v => (typeof v === 'number' && isFinite(v) ? Math.trunc(v) : 0);
  const pos = v => Math.max(0, num(v));
  const base = { merge: C.merge, readLocal: C.readLocal, adoptLegacy: C.adoptLegacy, absorbLocal: C.absorbLocal, writeLocal: C.writeLocal, emptyChild: C.emptyChild, kgCoins: C.kgCoins, totals: C.totals };
  const lastWrite = (a, b) => (!a ? b : !b ? a : (b.t || 0) > (a.t || 0) ? b : a);
  const ledSum = (led, key) => { let s = 0; for (const id in led || {}) s += num(((led[id] || {}).d || {})[key]); return s; };
  const coinOf = led => ledSum(led, 'coin');
  const artTotal = c => { let s = 0; for (const d in c.dev || {}) s += pos(c.dev[d].art); return s; };

  /* ---- 房子、農場（kg_world）的合併 ----
     以前整份最後寫入的為準：另一台電腦舊的存檔只要晚一點存，就會把這台剛採收的菜蓋掉。
     現在：
     - 數量（菜籃、食材、料理、買的東西）：wb 是開始用新規則時的數量，wc[電腦] 記這台加了多少（p）、用掉多少（m），
       合併每格取最大值；數量 = wb + 各台（p − m）。
     - 其他項目（田地、動物、房子、寵物房…）：tt[項目] 是那一項最後改的時間，合併時每一項各自取比較新的。 */
  const CNT = ['basket', 'pantry', 'dishes', 'things'];
  const META = new Set(['t', 'tt', 'wb', 'wbT', 'wc'].concat(CNT));
  const cp = v => (v == null ? v : JSON.parse(JSON.stringify(v)));
  const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);
  const cntOf = w => { const o = {}; for (const m of CNT) { const x = (w || {})[m] || {}; o[m] = {}; for (const k in x) if (pos(x[k])) o[m][k] = pos(x[k]); } return o; };
  function ensure(w) { // 舊存檔補上 tt、wb、wc（不改原本的物件）
    w = cp(w); w.tt = w.tt || {}; w.wc = w.wc || {};
    for (const f in w) if (!META.has(f) && w.tt[f] == null) w.tt[f] = num(w.t);
    if (!w.wb) { w.wb = cntOf(w); w.wbT = num(w.t); }
    return w;
  }
  function settleCnt(w) { // 數量 = wb + 各台（p − m）
    for (const m of CNT) {
      const o = {}, b = (w.wb || {})[m] || {};
      for (const k in b) o[k] = pos(b[k]);
      for (const d in w.wc) { const c = w.wc[d] || {}; for (const key in c.p || {}) if (key.startsWith(m + '.')) { const k = key.slice(m.length + 1); o[k] = (o[k] || 0) + pos(c.p[key]); } for (const key in c.m || {}) if (key.startsWith(m + '.')) { const k = key.slice(m.length + 1); o[k] = (o[k] || 0) - pos(c.m[key]); } }
      w[m] = {}; for (const k in o) if (o[k] > 0) w[m][k] = o[k];
    }
    return w;
  }
  const tOf = (w, f) => (w.tt[f] != null ? num(w.tt[f]) : num(w.t));
  function mergeWorld(a, b) {
    if (!a) return b ? settleCnt(ensure(b)) : (b || null); if (!b) return settleCnt(ensure(a));
    const hadA = !!a.wb, hadB = !!b.wb, A = ensure(a), B = ensure(b);
    const newer = (num(B.t) > num(A.t) || (num(B.t) === num(A.t) && JSON.stringify(B) > JSON.stringify(A))) ? B : A;
    const W = { t: Math.max(num(A.t), num(B.t)), tt: {}, wc: {} };
    // 起點數量：有一邊已經用新規則，就用那一邊；都是或都不是，取比較新的那一份
    let base = hadA && !hadB ? A : hadB && !hadA ? B : null;
    if (!base) base = (num(B.wbT) > num(A.wbT) || (num(B.wbT) === num(A.wbT) && JSON.stringify(B.wb) > JSON.stringify(A.wb))) ? B : A;
    if (!hadA && !hadB) base = newer;
    W.wb = cp(base.wb); W.wbT = num(base.wbT);
    for (const f of new Set(Object.keys(A).concat(Object.keys(B)))) {
      if (META.has(f)) continue;
      const ta = tOf(A, f), tb = tOf(B, f);
      const pick = tb > ta || (tb === ta && JSON.stringify(B[f]) > JSON.stringify(A[f])) ? B : A;
      if (pick[f] !== undefined) W[f] = cp(pick[f]); W.tt[f] = Math.max(ta, tb);
    }
    for (const d of new Set(Object.keys(A.wc).concat(Object.keys(B.wc)))) {
      const x = A.wc[d] || {}, y = B.wc[d] || {}, z = (W.wc[d] = { p: {}, m: {} });
      for (const s of ['p', 'm']) for (const k of new Set(Object.keys(x[s] || {}).concat(Object.keys(y[s] || {})))) z[s][k] = Math.max(pos((x[s] || {})[k]), pos((y[s] || {})[k]));
    }
    return settleCnt(W);
  }
  function absorbWorld(cur, dev, before, now, t) { // 這台上次同步後改了什麼，就只把那些記進去
    if (!now) return cur || null;
    if (!cur) return settleCnt(ensure(now));
    if (!before) return mergeWorld(cur, now);
    const W = ensure(cur), B = before, at = Math.max(num(now.t) || num(t), 1);
    for (const f of new Set(Object.keys(now).concat(Object.keys(B)))) {
      if (META.has(f) || same(now[f], B[f])) continue;
      if (now[f] === undefined) delete W[f]; else W[f] = cp(now[f]);
      W.tt[f] = Math.max(at, num(W.tt[f]) + 1);
    }
    const c = (W.wc[dev] = W.wc[dev] || { p: {}, m: {} }); c.p = c.p || {}; c.m = c.m || {};
    const nb = cntOf(B), nn = cntOf(now);
    for (const m of CNT) for (const k of new Set(Object.keys(nb[m]).concat(Object.keys(nn[m])))) {
      const d = (nn[m][k] || 0) - (nb[m][k] || 0), key = m + '.' + k;
      if (d > 0) c.p[key] = pos(c.p[key]) + d; else if (d < 0) c.m[key] = pos(c.m[key]) - d;
    }
    W.t = Math.max(num(W.t), num(now.t));
    return settleCnt(W);
  }

  function bag(led) {
    const b = { gem: 0, gold: 0, tr: {} };
    for (const id in led || {}) { const d = (led[id] || {}).d || {}; for (const k in d) { if (k === 'gem' || k === 'gold') b[k] += num(d[k]); else if (k.startsWith('tr:')) b.tr[k.slice(3)] = (b.tr[k.slice(3)] || 0) + num(d[k]); } }
    b.gem = Math.max(0, b.gem); b.gold = Math.max(0, b.gold); return b;
  }

  C.emptyChild = (id, name, emoji) => Object.assign(base.emptyChild(id, name, emoji), { led: {}, world: null });
  C.merge = (a, b) => {
    const c = base.merge(a, b); if (!a || !b) return Object.assign({ led: {}, world: null }, c);
    c.led = Object.assign({}, a.led || {}, b.led || {});
    c.world = mergeWorld(a.world, b.world) || null;
    for (const d in c.dev) c.dev[d].art = Math.max(pos(((a.dev || {})[d] || {}).art), pos(((b.dev || {})[d] || {}).art));
    return c;
  };
  C.kgCoins = c => { const spent = Object.values(c.kg.open).filter(v => v === 'coin').length * C.PRICE; let s = 0; for (const d in c.dev) s += pos(c.dev[d].kgLegacy) + pos(c.dev[d].kgEarn); return Math.max(0, s - spent + coinOf(c.led)); };
  // Phonics 金幣搬進畫畫小鎮：帳本記 { coin:+N, 'ph:<年齡>': -N }，Phonics 那個年齡的餘額要扣掉
  const phAdj = (c, a) => Math.max(0, base.totals(c).ph[a] + ledSum(c.led, 'ph:' + a));
  C.phCoins = (c, a) => phAdj(c, a);
  C.totals = c => { const t = base.totals(c); for (const a of C.AGES) t.ph[a] = phAdj(c, a); t.kg = C.kgCoins(c); t.bag = bag(c.led); t.art = artTotal(c); return t; };
  const phBack = (L, led) => { const ph = {}; for (const a in L.ph || {}) ph[a] = Object.assign({}, L.ph[a], { coins: num(L.ph[a].coins) - ledSum(led, 'ph:' + a) }); return ph; };
  C.readLocal = ls => {
    const j = (k, d) => { try { const v = ls.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
    const L = base.readLocal(ls); L.led = j('kg_ledger', {}) || {}; L.art = pos(j('kg_art_n', 0)); L.world = j('kg_world', null); return L;
  };
  C.adoptLegacy = (c, dev, L, t) => {
    const done = c && c.dev && c.dev[dev] && c.dev[dev].legacyDone;
    const coinLed = coinOf(L.led || {}); // kg_coins 已經包含帳本的金幣，舊金幣要扣掉，帳本另外算
    const out = base.adoptLegacy(c, dev, Object.assign({}, L, { kgCoins: pos(L.kgCoins - coinLed), ph: phBack(L, L.led || {}) }), t);
    if (done) return out;
    out.led = Object.assign({}, out.led || {}, L.led || {});
    out.dev[dev].art = Math.max(pos(out.dev[dev].art), pos(L.art));
    out.world = mergeWorld(out.world, L.world) || null; return out;
  };
  C.absorbLocal = (c, dev, before, now, t) => {
    const newLed = {}; for (const id in now.led || {}) if (!(before.led || {})[id]) newLed[id] = now.led[id];
    const adj = Object.assign({}, now, { kgCoins: now.kgCoins - coinOf(newLed), ph: phBack(now, newLed) }); // 帳本裡的金幣變化不算「賺的」；搬走的 Phonics 金幣也不算「花掉」
    const out = base.absorbLocal(c, dev, before, adj, t);
    out.led = Object.assign({}, out.led || {}, newLed);
    const dv = out.dev[dev]; dv.art = pos(dv.art) + Math.max(0, pos(now.art) - pos(before.art));
    if (JSON.stringify(now.world) !== JSON.stringify(before.world)) out.world = absorbWorld(out.world, dev, before.world, now.world, t) || null;
    return out;
  };
  C.writeLocal = (ls, c) => {
    base.writeLocal(ls, c); const s = (k, v) => ls.setItem(k, JSON.stringify(v));
    s('kg_coins', C.kgCoins(c)); s('kg_ledger', c.led || {}); s('kg_art_n', artTotal(c)); s('kg_bag', bag(c.led));
    if (c.world) s('kg_world', c.world);
    const T = C.totals(c); let phx = {}; try { phx = JSON.parse(ls.getItem('phx2') || '{}') || {}; } catch (e) {}
    for (const a of C.AGES) { phx[a] = phx[a] || {}; phx[a].coins = T.ph[a]; } s('phx2', phx);
    return C.readLocal(ls);
  };
  C.bag = bag; C.artTotal = artTotal; C.mergeWorld = mergeWorld; C.absorbWorld = absorbWorld;
  C.TOWN_KEYS = ['kg_ledger', 'kg_art_n', 'kg_world', 'kg_bag', 'kg_art'];
  if (typeof module !== 'undefined' && module.exports) module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
/* 存檔壓縮（zip.js）：孩子的存檔太長時，先壓縮再存上雲端，內容一個字都不少。
   Firestore 規則限制一份存檔少於 200000 字；不到 ZIP_FROM 的照原樣存。讀的時候兩種都懂。
   壓縮用 lz-string（Pieroxy，自由授權），原始碼原樣放在下面。 */
(function (root) {
// Copyright (c) 2013 Pieroxy <pieroxy@pieroxy.net>
// This work is free. You can redistribute it and/or modify it
// under the terms of the WTFPL, Version 2
// For more information see LICENSE.txt or http://www.wtfpl.net/
//
// For more information, the home page:
// http://pieroxy.net/blog/pages/lz-string/testing.html
//
// LZ-based compression algorithm, version 1.4.5
var LZString = (function() {

// private property
var f = String.fromCharCode;
var keyStrBase64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
var keyStrUriSafe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$";
var baseReverseDic = {};

function getBaseValue(alphabet, character) {
  if (!baseReverseDic[alphabet]) {
    baseReverseDic[alphabet] = {};
    for (var i=0 ; i<alphabet.length ; i++) {
      baseReverseDic[alphabet][alphabet.charAt(i)] = i;
    }
  }
  return baseReverseDic[alphabet][character];
}

var LZString = {
  compressToBase64 : function (input) {
    if (input == null) return "";
    var res = LZString._compress(input, 6, function(a){return keyStrBase64.charAt(a);});
    switch (res.length % 4) { // To produce valid Base64
    default: // When could this happen ?
    case 0 : return res;
    case 1 : return res+"===";
    case 2 : return res+"==";
    case 3 : return res+"=";
    }
  },

  decompressFromBase64 : function (input) {
    if (input == null) return "";
    if (input == "") return null;
    return LZString._decompress(input.length, 32, function(index) { return getBaseValue(keyStrBase64, input.charAt(index)); });
  },

  compressToUTF16 : function (input) {
    if (input == null) return "";
    return LZString._compress(input, 15, function(a){return f(a+32);}) + " ";
  },

  decompressFromUTF16: function (compressed) {
    if (compressed == null) return "";
    if (compressed == "") return null;
    return LZString._decompress(compressed.length, 16384, function(index) { return compressed.charCodeAt(index) - 32; });
  },

  //compress into uint8array (UCS-2 big endian format)
  compressToUint8Array: function (uncompressed) {
    var compressed = LZString.compress(uncompressed);
    var buf=new Uint8Array(compressed.length*2); // 2 bytes per character

    for (var i=0, TotalLen=compressed.length; i<TotalLen; i++) {
      var current_value = compressed.charCodeAt(i);
      buf[i*2] = current_value >>> 8;
      buf[i*2+1] = current_value % 256;
    }
    return buf;
  },

  //decompress from uint8array (UCS-2 big endian format)
  decompressFromUint8Array:function (compressed) {
    if (compressed===null || compressed===undefined){
        return LZString.decompress(compressed);
    } else {
        var buf=new Array(compressed.length/2); // 2 bytes per character
        for (var i=0, TotalLen=buf.length; i<TotalLen; i++) {
          buf[i]=compressed[i*2]*256+compressed[i*2+1];
        }

        var result = [];
        buf.forEach(function (c) {
          result.push(f(c));
        });
        return LZString.decompress(result.join(''));

    }

  },


  //compress into a string that is already URI encoded
  compressToEncodedURIComponent: function (input) {
    if (input == null) return "";
    return LZString._compress(input, 6, function(a){return keyStrUriSafe.charAt(a);});
  },

  //decompress from an output of compressToEncodedURIComponent
  decompressFromEncodedURIComponent:function (input) {
    if (input == null) return "";
    if (input == "") return null;
    input = input.replace(/ /g, "+");
    return LZString._decompress(input.length, 32, function(index) { return getBaseValue(keyStrUriSafe, input.charAt(index)); });
  },

  compress: function (uncompressed) {
    return LZString._compress(uncompressed, 16, function(a){return f(a);});
  },
  _compress: function (uncompressed, bitsPerChar, getCharFromInt) {
    if (uncompressed == null) return "";
    var i, value,
        context_dictionary= {},
        context_dictionaryToCreate= {},
        context_c="",
        context_wc="",
        context_w="",
        context_enlargeIn= 2, // Compensate for the first entry which should not count
        context_dictSize= 3,
        context_numBits= 2,
        context_data=[],
        context_data_val=0,
        context_data_position=0,
        ii;

    for (ii = 0; ii < uncompressed.length; ii += 1) {
      context_c = uncompressed.charAt(ii);
      if (!Object.prototype.hasOwnProperty.call(context_dictionary,context_c)) {
        context_dictionary[context_c] = context_dictSize++;
        context_dictionaryToCreate[context_c] = true;
      }

      context_wc = context_w + context_c;
      if (Object.prototype.hasOwnProperty.call(context_dictionary,context_wc)) {
        context_w = context_wc;
      } else {
        if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate,context_w)) {
          if (context_w.charCodeAt(0)<256) {
            for (i=0 ; i<context_numBits ; i++) {
              context_data_val = (context_data_val << 1);
              if (context_data_position == bitsPerChar-1) {
                context_data_position = 0;
                context_data.push(getCharFromInt(context_data_val));
                context_data_val = 0;
              } else {
                context_data_position++;
              }
            }
            value = context_w.charCodeAt(0);
            for (i=0 ; i<8 ; i++) {
              context_data_val = (context_data_val << 1) | (value&1);
              if (context_data_position == bitsPerChar-1) {
                context_data_position = 0;
                context_data.push(getCharFromInt(context_data_val));
                context_data_val = 0;
              } else {
                context_data_position++;
              }
              value = value >> 1;
            }
          } else {
            value = 1;
            for (i=0 ; i<context_numBits ; i++) {
              context_data_val = (context_data_val << 1) | value;
              if (context_data_position ==bitsPerChar-1) {
                context_data_position = 0;
                context_data.push(getCharFromInt(context_data_val));
                context_data_val = 0;
              } else {
                context_data_position++;
              }
              value = 0;
            }
            value = context_w.charCodeAt(0);
            for (i=0 ; i<16 ; i++) {
              context_data_val = (context_data_val << 1) | (value&1);
              if (context_data_position == bitsPerChar-1) {
                context_data_position = 0;
                context_data.push(getCharFromInt(context_data_val));
                context_data_val = 0;
              } else {
                context_data_position++;
              }
              value = value >> 1;
            }
          }
          context_enlargeIn--;
          if (context_enlargeIn == 0) {
            context_enlargeIn = Math.pow(2, context_numBits);
            context_numBits++;
          }
          delete context_dictionaryToCreate[context_w];
        } else {
          value = context_dictionary[context_w];
          for (i=0 ; i<context_numBits ; i++) {
            context_data_val = (context_data_val << 1) | (value&1);
            if (context_data_position == bitsPerChar-1) {
              context_data_position = 0;
              context_data.push(getCharFromInt(context_data_val));
              context_data_val = 0;
            } else {
              context_data_position++;
            }
            value = value >> 1;
          }


        }
        context_enlargeIn--;
        if (context_enlargeIn == 0) {
          context_enlargeIn = Math.pow(2, context_numBits);
          context_numBits++;
        }
        // Add wc to the dictionary.
        context_dictionary[context_wc] = context_dictSize++;
        context_w = String(context_c);
      }
    }

    // Output the code for w.
    if (context_w !== "") {
      if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate,context_w)) {
        if (context_w.charCodeAt(0)<256) {
          for (i=0 ; i<context_numBits ; i++) {
            context_data_val = (context_data_val << 1);
            if (context_data_position == bitsPerChar-1) {
              context_data_position = 0;
              context_data.push(getCharFromInt(context_data_val));
              context_data_val = 0;
            } else {
              context_data_position++;
            }
          }
          value = context_w.charCodeAt(0);
          for (i=0 ; i<8 ; i++) {
            context_data_val = (context_data_val << 1) | (value&1);
            if (context_data_position == bitsPerChar-1) {
              context_data_position = 0;
              context_data.push(getCharFromInt(context_data_val));
              context_data_val = 0;
            } else {
              context_data_position++;
            }
            value = value >> 1;
          }
        } else {
          value = 1;
          for (i=0 ; i<context_numBits ; i++) {
            context_data_val = (context_data_val << 1) | value;
            if (context_data_position == bitsPerChar-1) {
              context_data_position = 0;
              context_data.push(getCharFromInt(context_data_val));
              context_data_val = 0;
            } else {
              context_data_position++;
            }
            value = 0;
          }
          value = context_w.charCodeAt(0);
          for (i=0 ; i<16 ; i++) {
            context_data_val = (context_data_val << 1) | (value&1);
            if (context_data_position == bitsPerChar-1) {
              context_data_position = 0;
              context_data.push(getCharFromInt(context_data_val));
              context_data_val = 0;
            } else {
              context_data_position++;
            }
            value = value >> 1;
          }
        }
        context_enlargeIn--;
        if (context_enlargeIn == 0) {
          context_enlargeIn = Math.pow(2, context_numBits);
          context_numBits++;
        }
        delete context_dictionaryToCreate[context_w];
      } else {
        value = context_dictionary[context_w];
        for (i=0 ; i<context_numBits ; i++) {
          context_data_val = (context_data_val << 1) | (value&1);
          if (context_data_position == bitsPerChar-1) {
            context_data_position = 0;
            context_data.push(getCharFromInt(context_data_val));
            context_data_val = 0;
          } else {
            context_data_position++;
          }
          value = value >> 1;
        }


      }
      context_enlargeIn--;
      if (context_enlargeIn == 0) {
        context_enlargeIn = Math.pow(2, context_numBits);
        context_numBits++;
      }
    }

    // Mark the end of the stream
    value = 2;
    for (i=0 ; i<context_numBits ; i++) {
      context_data_val = (context_data_val << 1) | (value&1);
      if (context_data_position == bitsPerChar-1) {
        context_data_position = 0;
        context_data.push(getCharFromInt(context_data_val));
        context_data_val = 0;
      } else {
        context_data_position++;
      }
      value = value >> 1;
    }

    // Flush the last char
    while (true) {
      context_data_val = (context_data_val << 1);
      if (context_data_position == bitsPerChar-1) {
        context_data.push(getCharFromInt(context_data_val));
        break;
      }
      else context_data_position++;
    }
    return context_data.join('');
  },

  decompress: function (compressed) {
    if (compressed == null) return "";
    if (compressed == "") return null;
    return LZString._decompress(compressed.length, 32768, function(index) { return compressed.charCodeAt(index); });
  },

  _decompress: function (length, resetValue, getNextValue) {
    var dictionary = [],
        next,
        enlargeIn = 4,
        dictSize = 4,
        numBits = 3,
        entry = "",
        result = [],
        i,
        w,
        bits, resb, maxpower, power,
        c,
        data = {val:getNextValue(0), position:resetValue, index:1};

    for (i = 0; i < 3; i += 1) {
      dictionary[i] = i;
    }

    bits = 0;
    maxpower = Math.pow(2,2);
    power=1;
    while (power!=maxpower) {
      resb = data.val & data.position;
      data.position >>= 1;
      if (data.position == 0) {
        data.position = resetValue;
        data.val = getNextValue(data.index++);
      }
      bits |= (resb>0 ? 1 : 0) * power;
      power <<= 1;
    }

    switch (next = bits) {
      case 0:
          bits = 0;
          maxpower = Math.pow(2,8);
          power=1;
          while (power!=maxpower) {
            resb = data.val & data.position;
            data.position >>= 1;
            if (data.position == 0) {
              data.position = resetValue;
              data.val = getNextValue(data.index++);
            }
            bits |= (resb>0 ? 1 : 0) * power;
            power <<= 1;
          }
        c = f(bits);
        break;
      case 1:
          bits = 0;
          maxpower = Math.pow(2,16);
          power=1;
          while (power!=maxpower) {
            resb = data.val & data.position;
            data.position >>= 1;
            if (data.position == 0) {
              data.position = resetValue;
              data.val = getNextValue(data.index++);
            }
            bits |= (resb>0 ? 1 : 0) * power;
            power <<= 1;
          }
        c = f(bits);
        break;
      case 2:
        return "";
    }
    dictionary[3] = c;
    w = c;
    result.push(c);
    while (true) {
      if (data.index > length) {
        return "";
      }

      bits = 0;
      maxpower = Math.pow(2,numBits);
      power=1;
      while (power!=maxpower) {
        resb = data.val & data.position;
        data.position >>= 1;
        if (data.position == 0) {
          data.position = resetValue;
          data.val = getNextValue(data.index++);
        }
        bits |= (resb>0 ? 1 : 0) * power;
        power <<= 1;
      }

      switch (c = bits) {
        case 0:
          bits = 0;
          maxpower = Math.pow(2,8);
          power=1;
          while (power!=maxpower) {
            resb = data.val & data.position;
            data.position >>= 1;
            if (data.position == 0) {
              data.position = resetValue;
              data.val = getNextValue(data.index++);
            }
            bits |= (resb>0 ? 1 : 0) * power;
            power <<= 1;
          }

          dictionary[dictSize++] = f(bits);
          c = dictSize-1;
          enlargeIn--;
          break;
        case 1:
          bits = 0;
          maxpower = Math.pow(2,16);
          power=1;
          while (power!=maxpower) {
            resb = data.val & data.position;
            data.position >>= 1;
            if (data.position == 0) {
              data.position = resetValue;
              data.val = getNextValue(data.index++);
            }
            bits |= (resb>0 ? 1 : 0) * power;
            power <<= 1;
          }
          dictionary[dictSize++] = f(bits);
          c = dictSize-1;
          enlargeIn--;
          break;
        case 2:
          return result.join('');
      }

      if (enlargeIn == 0) {
        enlargeIn = Math.pow(2, numBits);
        numBits++;
      }

      if (dictionary[c]) {
        entry = dictionary[c];
      } else {
        if (c === dictSize) {
          entry = w + w.charAt(0);
        } else {
          return null;
        }
      }
      result.push(entry);

      // Add w+entry[0] to the dictionary.
      dictionary[dictSize++] = w + entry.charAt(0);
      enlargeIn--;

      w = entry;

      if (enlargeIn == 0) {
        enlargeIn = Math.pow(2, numBits);
        numBits++;
      }

    }
  }
};
  return LZString;
})();

  const C = root.CoinSync || (typeof require !== 'undefined' ? require('./sync-core.js') : null);
  const MARK = 'LZ1:', ZIP_FROM = 120000;
  C.zip = x => {
    const s = JSON.stringify(x); if (s.length < ZIP_FROM) return s;
    const z = LZString.compressToUTF16(s);
    return LZString.decompressFromUTF16(z) === s ? MARK + z : s; // 解得回一模一樣的才用
  };
  C.unzip = t => { t = String(t); return JSON.parse(t.startsWith(MARK) ? LZString.decompressFromUTF16(t.slice(MARK.length)) : t); };
  C.SAVE_MAX = 200000;
  if (typeof module !== 'undefined' && module.exports) module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
/* ---------- 金幣雲端存檔：登入畫面與同步（Firebase 版） ----------
   放在 /kids-games/cloud/cloud.js，學習遊戲樂園首頁、Phonics 首頁和繪本頁在自己的程式「之前」載入。
   沒有設定 window.CLOUD_CONFIG（Firebase 設定）時什麼都不做，遊戲照舊只存在這台電腦。
   - 家長在每台電腦用 Google 登入一次；第一次登入的帳號要等管理者（Ferrey）在管理頁核准，核准後才會存金幣。
   - 孩子點自己的暱稱（可設 4 位數密碼）。資料存在 users/{Google 帳號}/kids/{孩子}，使用紀錄在 users/{帳號}/log。
   - 沒登入孩子時玩到的金幣，在下次選孩子時會問要不要放進他的帳號（第一次就是電腦裡原本的舊金幣）。
   - 遊戲本身不用改：一樣讀寫 kg_coins、kg_open、phx2…，這裡在背後把變化記到孩子的帳號。 */
(function () {
  const C = window.CoinSync, CFG = window.CLOUD_CONFIG;
  if (!C || !CFG || !CFG.apiKey) return;
  if (window.KG_ADMIN) return;
  const INFRAME = window.top !== window; // 在樂園的框框裡打開的遊戲：由外面的樂園負責同步，這裡只在右上角顯示是誰在玩
  const VER = '13.4.0', FB = `https://www.gstatic.com/firebasejs/${VER}/`;
  const GCID = (CFG.googleClientId || '1063654454158-aiavvf54ovmqfvchtr7e6ukeer1qtfd6.apps.googleusercontent.com'); // Firebase 給 Google 登入用的網頁用戶端
  const BACK = CFG.googleBack || 'https://biancaliu.github.io/kids-games/cloud/back.html'; // 整頁登入完 Google 送回來的小頁（要先在 Google Cloud 主控台登記這個網址）
  const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); // iPad 的 Safari 會假裝是 Mac
  const WAIT = (() => { try { return new URL('wait.html', document.currentScript.src).href; } catch (e) { return '/kids-games/cloud/wait.html'; } })(); // 按登入時先開的「正在打開 Google 登入…」小頁
  const BOBA = `<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='15' cy='17' r='9' fill='%23cfc6b8'/%3E%3Ccircle cx='49' cy='17' r='9' fill='%23cfc6b8'/%3E%3Ccircle cx='15' cy='17' r='5' fill='%23f3a9b6'/%3E%3Ccircle cx='49' cy='17' r='5' fill='%23f3a9b6'/%3E%3Cellipse cx='32' cy='37' rx='26' ry='23' fill='%23cfc6b8'/%3E%3Cellipse cx='32' cy='46' rx='15' ry='11' fill='%23fbf7f0'/%3E%3Cpath d='M32 15 Q34.5 22 32 30' stroke='%236b6258' stroke-width='5' stroke-linecap='round' fill='none'/%3E%3Ccircle cx='22' cy='35' r='3.8' fill='%232b2620'/%3E%3Ccircle cx='42' cy='35' r='3.8' fill='%232b2620'/%3E%3Ccircle cx='23.3' cy='33.7' r='1.3' fill='%23fff'/%3E%3Ccircle cx='43.3' cy='33.7' r='1.3' fill='%23fff'/%3E%3Cellipse cx='14.5' cy='43' rx='4.5' ry='2.8' fill='%23f6a6b6' opacity='.75'/%3E%3Cellipse cx='49.5' cy='43' rx='4.5' ry='2.8' fill='%23f6a6b6' opacity='.75'/%3E%3Cellipse cx='32' cy='42' rx='3' ry='2.2' fill='%23e2778c'/%3E%3Cpath d='M28.5 46 Q32 49 32 44.5 Q32 49 35.5 46' stroke='%236b4f45' stroke-width='1.4' fill='none' stroke-linecap='round'/%3E%3Cpath d='M26 43 H16 M26 45 L17 48 M38 43 H48 M38 45 L47 48' stroke='%238a8073' stroke-width='.9' opacity='.7'/%3E%3C/svg%3E" alt="粉圓" style="width:1.25em;height:1.25em;vertical-align:-.28em">`; // 三線鼠粉圓頭像（孩子圖案選 🐹 時用這張圖）
  const avh = (h) => String(h).replace(/🐹/g, BOBA); // 已經轉義過的字裡，把 🐹 換成粉圓的圖
  const LS = localStorage;
  const j = (k, d) => { try { const v = LS.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const w = (k, v) => { try { v == null ? LS.removeItem(k) : LS.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const GAME_KEYS = ['kg_coins', 'kg_open', 'kg_open_how', 'kg_stickers', 'kg_best', 'phx2', 'pb_books', 'kg_ledger', 'kg_art_n', 'kg_world', 'kg_bag']; // 後四個是畫畫小鎮（畫作圖片 kg_art 太大，只留本機）
  const dev = j('cloud_dev', null) || (() => { const d = 'd' + Math.random().toString(36).slice(2, 10); w('cloud_dev', d); return d; })();
  const docKey = id => 'cloud_doc_' + id;
  const kidId = () => j('cloud_kid', null);
  const lock = fn => (navigator.locks ? navigator.locks.request('kg-cloud', fn) : fn());
  const hasStuff = L => L.kgCoins || L.kgOpen.length || L.kgStickers.length || Object.keys(L.kgBest).length || Object.keys(L.books).length ||
    C.AGES.some(a => L.ph[a] && (L.ph[a].coins || L.ph[a].un.length || L.ph[a].st.length));
  const rawGame = () => Object.fromEntries(GAME_KEYS.map(k => [k, LS.getItem(k)]));
  const putRaw = r => GAME_KEYS.forEach(k => { try { r[k] == null ? LS.removeItem(k) : LS.setItem(k, r[k]); } catch (e) {} });

  const coinTotal = () => { const ph = j('phx2', {}) || {}; return (+j('kg_coins', 0) || 0) + C.AGES.reduce((n, a) => n + (+(ph[a] && ph[a].coins) || 0), 0); }; // 跟畫畫小鎮同一套：樂園＋Phonics
  if (INFRAME) { // 遊戲頁在樂園框框裡：放了 <span id="kg-cloud-slot"> 才顯示，只讀這台存的資料，點了打開外面樂園的帳號畫面
    const mini = () => {
      const slot = document.getElementById('kg-cloud-slot'); if (!slot) return;
      const h = document.createElement('span'); h.id = 'kg-cloud'; slot.appendChild(h); const r = h.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>:host{all:initial}button{font-family:"Noto Sans TC",system-ui,sans-serif;display:inline-flex;flex-direction:column;align-items:flex-end;justify-content:center;line-height:1.25;min-height:42px;max-width:min(62vw,300px);padding:4px 12px;border-radius:18px;border:2px solid #2f9a3c;background:#fff;color:#1d2a1a;font-size:15px;font-weight:700;cursor:pointer;text-align:right}span{display:block;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.l2{font-size:12px;font-weight:500;color:#5b6656}button:focus-visible{outline:3px solid #0a5cff;outline-offset:2px}</style><button type="button" id="b"></button>`;
      const b = r.getElementById('b'), e = v => String(v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
      const paint = () => {
        const kids = j('cloud_kids', []) || [], id = kidId(), k = kids.find(x => x.id === id) || (id && j(docKey(id), null)), acct = j('cloud_acct', '');
        const t = k ? `${k.emoji || ''} ${k.name || ''}　💰 ${coinTotal()}` : '👤 Sign in', t2 = k ? (acct || 'Not signed in 還沒登入 Google') : (acct || '登入選孩子');
        b.innerHTML = `<span>${avh(e(t))}</span>${t2 ? `<span class="l2">${e(t2)}</span>` : ''}`;
        b.setAttribute('aria-label', k ? `現在是 ${k.name} 在玩，有 ${coinTotal()} 個金幣${acct ? '，登入的帳號是 ' + acct : ''}。按這裡看帳號或換人` : '這台還沒登入。家長按這裡用 Google 登入，就能選孩子、存金幣');
      };
      b.onclick = () => { try { window.top.KGCloud.open(); } catch (er) {} };
      paint(); window.addEventListener('storage', paint); setInterval(paint, 1500);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mini); else mini();
    return;
  }

  /* 1) 一載入就先做（同步、在遊戲程式之前）：把上次之後在這台玩的變化記進孩子的資料，再寫回最新的數字 */
  function settle(doc) {
    const id = kidId(); if (!id) return null;
    doc = doc || j(docKey(id), null); if (!doc) return null;
    const snap = j('cloud_snap', null);
    if (snap) doc = C.absorbLocal(doc, dev, snap, C.readLocal(LS), Date.now());
    if (!saveAll(id, () => { LS.setItem(docKey(id), JSON.stringify(doc)); LS.setItem('cloud_snap', JSON.stringify(C.writeLocal(LS, doc))); })) throw new Error('storage-full');
    return doc;
  }
  /* 這幾樣要嘛一起存好，要嘛全部維持原樣。這台空間滿的時候如果只存進一半（金幣改了、帳本沒改），下次會把同一筆錢又算一次。 */
  function saveAll(id, fn) {
    const keys = GAME_KEYS.concat(docKey(id), 'cloud_snap'), old = keys.map(k => LS.getItem(k));
    try { fn(); return true; } catch (e) {
      keys.forEach(k => { try { LS.removeItem(k); } catch (e2) {} });
      keys.forEach((k, i) => { if (old[i] != null) try { LS.setItem(k, old[i]); } catch (e2) {} });
      return false;
    }
  }
  try { settle(); } catch (e) {}

  /* 2) Firebase（之後才載入；沒網路也不影響遊戲） */
  let fb = null, user = null, state = 'idle', status = j('cloud_status', null), admin = false, meErr = false, pendingN = 0;
  const getMods = () => Promise.all([import(FB + 'firebase-app.js'), import(FB + 'firebase-auth.js'), import(FB + 'firebase-firestore.js')]);
  let early = window.__KG_FB_MOCK ? null : getMods(); if (early) early.catch(() => {}); // 一打開網頁就先下載，不用等遊戲都載入好
  async function loadFb() {
    if (fb) return fb;
    if (window.__KG_FB_MOCK) return (fb = await window.__KG_FB_MOCK(CFG)); // 測試用
    let M; try { M = await (early || getMods()); } catch (e) { early = null; M = await getMods(); } const [app, auth, fs] = M;
    const a = app.initializeApp(CFG); let au = null;
    // getAuth 在 iPad、iPhone、Safari 會先等 Google 登入的小框框載入好，才說是誰登入。整頁登入（IOS）用不到它，登入過的裝置也用不到，所以先不載入；要跳小視窗時才給（popRes）
    if ((IOS || j('cloud_acct', '')) && auth.initializeAuth && auth.browserPopupRedirectResolver) try { au = auth.initializeAuth(a, { persistence: [auth.indexedDBLocalPersistence, auth.browserLocalPersistence, auth.browserSessionPersistence] }); } catch (e) {}
    fb = { auth, fs, au: au || auth.getAuth(a), db: fs.getFirestore(a) };
    return fb;
  }
  const kidsCol = () => fb.fs.collection(fb.db, 'users', user.uid, 'kids');
  const kidRef = id => fb.fs.doc(fb.db, 'users', user.uid, 'kids', id);
  const meRef = () => fb.fs.doc(fb.db, 'users', user.uid);
  const setStatus = v => { status = v; w('cloud_status', v); pill(); };
  async function checkMe() { // 第一次登入：建立帳號資料，狀態是「等待核准」；之後更新最後上線時間
    const isAdm = fb.fs.getDocs(fb.fs.query(fb.fs.collection(fb.db, 'users'), fb.fs.limit(1))).then(() => true, () => false); // 和下面同時問，不用一個等一個
    const s = await fb.fs.getDoc(meRef()), now = Date.now();
    let isNew = false;
    const info = { email: user.email || '', name: user.displayName || '', lastSeen: now };
    if (!s.exists()) { await fb.fs.setDoc(meRef(), { ...info, status: 'pending', created: now }); setStatus('pending'); isNew = true; }
    else { const d = s.data(); setStatus(d.status); if (now - (d.lastSeen || 0) > 3600000) { fb.fs.setDoc(meRef(), { ...info, status: d.status, created: d.created || now }).catch(() => {}); if (d.status === 'approved') log('signin'); } }
    { // 管理者自己不用等：讀得到全部帳號名單的就是管理者
      if (await isAdm) try { admin = true; countPending();
        if (status !== 'approved') { await fb.fs.setDoc(meRef(), { ...info, status: 'approved', created: now }); setStatus('approved'); } } catch (e) {}
      w('cloud_admin', admin ? user.email || '1' : null); // 只用來決定下次一打開要不要先畫出「管理」按鈕；能不能讀別人的資料由 Firestore 規則決定
    }
    if (isNew && !admin) notify('apply', user.uid); // 管理者自己第一次登入不用寄
    if (!admin && status === 'approved' && s.exists() && now - (s.data().created || 0) < 14 * 864e5 && !j('cloud_mail_ok_' + user.uid, null)) { // 剛被核准的人：如果管理者那邊的開通信沒寄成，這裡補寄一次（小程式同一件事只寄一次）
      w('cloud_mail_ok_' + user.uid, '1'); notify('approved', user.uid); }
    meErr = false; pill(); return status;
  }
  let meP = null, meT = 0; // 一分鐘內查過（或正在查）就用同一次的結果；還沒核准、查不到的，下次一定重查
  const me = () => { if (!meP || Date.now() - meT > 60000) { meT = Date.now(); const p = meP = checkMe().then(st => { if (st !== 'approved' && meP === p) meP = null; return st; }, e => { if (meP === p) meP = null; throw e; }); } return meP; };
  async function notify(type, uid) { // 寄信（家長自己做的 Google Apps Script）：apply＝有人申請加入，寄給管理者；approved＝核准了，寄給申請的人
    if (!CFG.notifyUrl || !/^https:\/\/script\.google\.com\//.test(CFG.notifyUrl) || !user) return 'off';
    let body;
    try { const token = user.getIdToken ? await user.getIdToken() : ''; // 信箱和名字由那邊用這把鑰匙去 Firebase 讀，不信任這裡送的
      body = JSON.stringify({ type, uid, token }); } catch (e) { return 'error'; }
    try { // 先試著讀小程式的回答（ok／already／skip…），讓管理者知道信有沒有寄出
      const r = await fetch(CFG.notifyUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body });
      const t = ((await r.text()) || '').trim(); return /^(ok|already|skip|denied|bad|error)$/.test(t) ? t : 'sent';
    } catch (e) { // 讀不到回答（瀏覽器擋）：照樣送出，只是不知道結果
      try { await fetch(CFG.notifyUrl, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body }); return 'sent'; } catch (e2) { return 'error'; } }
  }
  let lastCount = 0, usersP = null, usersT = 0; // 剛讀過的帳號名單，馬上打開管理頁時直接用
  async function countPending() { // 管理者：數有幾個帳號在等核准，右上角會提醒
    if (!admin) return; lastCount = Date.now();
    try { usersT = Date.now(); const s = await (usersP = fb.fs.getDocs(fb.fs.collection(fb.db, 'users'))); pendingN = s.docs.filter(d => d.data().status === 'pending').length; } catch (e) {}
    pill(); return pendingN;
  }
  let lastLog = 0;
  function log(kind) { // 使用紀錄：誰、什麼時候、哪個孩子、金幣多少（給管理頁看）
    if (!user || status !== 'approved') return;
    const d = kidId() && j(docKey(kidId()), null), T = d ? C.totals(d) : { kg: 0, ph: {} };
    if (kind === 'sync') { if (Date.now() - lastLog < 600000) return; lastLog = Date.now(); }
    return fb.fs.addDoc(fb.fs.collection(fb.db, 'users', user.uid, 'log'), { t: Date.now(), kind, kid: d ? `${d.emoji || ''} ${d.name || ''}`.trim() : '', kg: T.kg, ph: T.ph, phAll: C.AGES.reduce((n, a) => n + (T.ph[a] || 0), 0) }).catch(() => {});
  }
  let flushing = false;
  async function flushUse() { // 使用時間：rest.js 在這台記好的每一段（kg_use_q），送進帳號的使用紀錄給管理頁看
    if (flushing || !user || status !== 'approved') return; const q = j('kg_use_q', []);
    if (!Array.isArray(q) || !q.length) return; flushing = true; w('kg_use_q', []);
    const kids = j('cloud_kids', []) || [], fail = [];
    for (const e of q) {
      const k = e.k && (kids.find(x => x.id === e.k) || j(docKey(e.k), null));
      try { await fb.fs.addDoc(fb.fs.collection(fb.db, 'users', user.uid, 'log'), { t: +e.t || Date.now(), kind: 'play', kidId: String(e.k || '').slice(0, 40), kid: k ? `${k.emoji || ''} ${k.name || ''}`.trim() : '', item: String(e.i || '').slice(0, 60), seg: +e.s || 0, sec: Math.max(0, Math.min(3600, Math.round(+e.n || 0))), ev: (Array.isArray(e.e) ? e.e : []).slice(0, 160).map(x => String(x).slice(0, 80)) }); }
      catch (er) { fail.push(e); }
    }
    if (fail.length) w('kg_use_q', fail.concat(j('kg_use_q', []) || []).slice(-600));
    flushing = false;
  }
  const pack = d => ({ data: C.zip(d), // 太長的存檔會壓縮（zip.js）
    name: d.name, emoji: d.emoji, pin: !!d.pin, updated: Date.now() });

  async function listKids() {
    const s = await fb.fs.getDocs(kidsCol());
    const kids = s.docs.map(x => ({ id: x.id, name: x.data().name, emoji: x.data().emoji, pin: x.data().pin })).sort((a, b) => a.name.localeCompare(b.name, 'zh-Hant'));
    w('cloud_kids', kids); return kids;
  }
  async function pushMerge(local) { // 交易：讀雲端 → 合併 → 寫回；重送也不會重複算
    let merged = null;
    await fb.fs.runTransaction(fb.db, async t => {
      const s = await t.get(kidRef(local.id));
      const remote = s.exists() ? C.unzip(s.data().data) : null;
      merged = C.merge(remote, local);
      t.set(kidRef(local.id), pack(merged));
    });
    return merged;
  }
  let lastSent = '', lastPull = 0, lastLogged = '', syncErr = '';
  async function syncNow(force) {
    const id = kidId(); if (!id || !user || status !== 'approved') return;
    try {
      const local = await lock(async () => settleQuiet());
      if (!local) return setState('ok');
      const str = JSON.stringify(local);
      if (!force && str === lastSent && Date.now() - lastPull < 120000) return; // 沒新東西就不用一直存
      setState('sync');
      const merged = await pushMerge(local); lastSent = str; lastPull = Date.now();
      await lock(async () => {
        const before = C.totals(j(docKey(id), merged));
        const doc = C.merge(j(docKey(id), null), merged); // 等待網路時又玩到的也留著
        const now = settle(doc);
        if (now && JSON.stringify(C.totals(now)) !== JSON.stringify(before)) window.dispatchEvent(new CustomEvent('cloud-updated'));
        if (str !== lastLogged) { lastLogged = str; log('sync'); }
      });
      setState('ok');
    } catch (e) { syncErr = String((e && (e.code || e.message)) || '不明').slice(0, 60); setState(navigator.onLine === false ? 'offline' : 'err'); }
  }
  function settleQuiet() { // 只把這台的變化記進去，不改畫面上的數字
    const id = kidId(); if (!id) return null; let doc = j(docKey(id), null); if (!doc) return null;
    const snap = j('cloud_snap', null), now = C.readLocal(LS);
    if (snap) doc = C.absorbLocal(doc, dev, snap, now, Date.now());
    saveAll(id, () => { LS.setItem(docKey(id), JSON.stringify(doc)); LS.setItem('cloud_snap', JSON.stringify(now)); }); return doc; // 沒存進這台也沒關係：照樣送上雲端，下次從同一個起點再算，不會重複
  }

  /* 3) 換孩子：先存好目前的，再換成另一個孩子的資料（重新整理頁面讓遊戲讀到新數字） */
  const pickErr = e => (e && e.message === 'storage-full' ? '這台的儲存空間滿了，沒有換人，原本的進度都還在。' : '沒有存成功，請再試一次。');
  async function chooseKid(id, takeGuest) {
    const cur = kidId();
    if (cur) { await syncNow(true); }
    else if (takeGuest === false) w('cloud_guest', rawGame());           // 先不要：沒登入時的金幣先收起來
    const s = await fb.fs.getDoc(kidRef(id));
    let doc = s.exists() ? C.unzip(s.data().data) : C.emptyChild(id, '孩子', '🙂');
    const kept = j(docKey(id), null); if (kept && kept.id === id) doc = C.merge(doc, kept); // 這台留著、上次沒存上去的進度也要算進來
    const fromGuest = !cur && takeGuest; if (fromGuest) doc = C.adoptLegacy(doc, dev + '-' + Date.now().toString(36), C.readLocal(LS), Date.now());
    const keep = () => { LS.setItem(docKey(id), JSON.stringify(doc)); LS.setItem('cloud_snap', JSON.stringify(C.writeLocal(LS, doc))); };
    let fits = false; saveAll(id, () => { keep(); fits = true; throw 0; }); // 先試這台放不放得下（試完還原）：放不下就不換，免得換到一半
    if (!fits) throw new Error('storage-full');
    if (fromGuest) w('cloud_guest', null);
    doc = await pushMerge(doc);
    if (!saveAll(id, keep)) throw new Error('storage-full');
    w('cloud_kid', id); await log('kid');
    (window.__KG_RELOAD || (() => location.reload()))();
  }
  async function leaveKid() {
    const id = kidId(); if (!id) return;
    await syncNow(true);
    w('cloud_kid', null); w('cloud_snap', null);
    const g = j('cloud_guest', null); if (g) { putRaw(g); w('cloud_guest', null); } else C.writeLocal(LS, C.emptyChild('guest'));
    (window.__KG_RELOAD || (() => location.reload()))();
  }
  async function addKid(name, emoji, pin) {
    const id = 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    const d = C.emptyChild(id, name, emoji); d.metaT = Date.now();
    if (pin) d.pin = await sha(id + pin);
    await fb.fs.setDoc(kidRef(id), pack(d)); return id;
  }
  async function sha(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return btoa(String.fromCharCode(...new Uint8Array(b))); }

  /* 4) 畫面：左下角一顆小按鈕，按了打開面板（用 shadow DOM，不影響遊戲的樣式） */
  const EMO = ['🐰', '🦖', '🐼', '🦊', '🐳', '🦄', '🐯', '🐸', '🐧', '🦁', '🐹']; // 🐹 畫成繪本裡的三線鼠粉圓（Boba）
  let host, root, panelOpen = false;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function setState(s) { state = s; pill(); kidMsg(); }
  function mount() {
    const slot = document.getElementById('kg-cloud-slot'); // 頁面右上角留的位置；沒有就固定在右上角
    host = document.createElement('div'); host.id = 'kg-cloud'; (slot || document.body).appendChild(host);
    const r1 = host.attachShadow({ mode: 'open' }); let r2 = r1;
    if (slot) { // 標頭常有 backdrop-filter，固定位置的帳號畫面放在標頭裡會被裁掉，所以畫面另外放在 body
      const h2 = document.createElement('div'); h2.id = 'kg-cloud-pane'; document.body.appendChild(h2); r2 = h2.attachShadow({ mode: 'open' });
    }
    const rs = r1 === r2 ? [r1] : [r1, r2];
    root = { getElementById: id => rs.map(r => r.getElementById(id)).find(Boolean) || null,
      querySelector: q => rs.map(r => r.querySelector(q)).find(Boolean) || null,
      querySelectorAll: q => rs.flatMap(r => [...r.querySelectorAll(q)]) };
    const css = `<style>
      :host{all:initial}*{box-sizing:border-box;font-family:"Noto Sans TC",system-ui,sans-serif}
      .pill.hot{background:#ffcf3a !important;border-color:#c98a00;color:#1d2a1a !important;animation:kgpulse 1.6s ease-in-out 3}
      @keyframes kgpulse{50%{transform:scale(1.08)}}@media (prefers-reduced-motion:reduce){.pill.hot{animation:none}}
      .who{font-size:14px;color:#5b6656;margin:0 0 8px}
      .pill{position:fixed;right:10px;top:calc(10px + env(safe-area-inset-top));z-index:2147483000;min-height:44px;padding:5px 14px;border-radius:18px;border:2px solid #2f9a3c;background:#fff;color:#1d2a1a;font-size:16px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.15);cursor:pointer;display:inline-flex;flex-direction:column;align-items:flex-end;justify-content:center;line-height:1.25;max-width:min(62vw,300px);text-align:right}
      .pill.inl{position:static;box-shadow:none;font-size:15px;min-height:42px;padding:4px 12px}
      .pill span{display:block;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .pill .l2{font-size:12px;font-weight:500;color:#5b6656}
      .wrap{position:fixed;inset:0;z-index:2147483001;background:rgba(20,30,15,.45);display:flex;align-items:center;justify-content:center;padding:16px}
      .box{background:#fffaf0;color:#1d2a1a;border-radius:24px;max-width:460px;width:100%;max-height:90vh;overflow:auto;padding:20px;box-shadow:0 20px 50px rgba(0,0,0,.3)}
      h2{margin:0 0 6px;font-size:24px}p{margin:6px 0 12px;line-height:1.55}.mut{color:#5b6656;font-size:14px}
      button{font:inherit;font-weight:700;min-height:44px;border-radius:14px;border:0;padding:8px 16px;cursor:pointer;background:#ffcf3a;color:#1d2a1a}
      button.g{background:#2f9a3c;color:#fff}button.w{background:transparent;border:2px solid #e2dac4}
      button:focus-visible,input:focus-visible{outline:3px solid #0a5cff;outline-offset:2px}
      .row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
      .kids{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px;margin:10px 0}
      .kid{display:flex;flex-direction:column;align-items:center;padding:12px 6px;background:#eef8ea;border:2px solid #d7ecd0}.kid b{font-size:40px;line-height:1.1}
      input{font:inherit;font-size:16px;min-height:44px;border-radius:12px;border:2px solid #e2dac4;padding:6px 12px;width:100%;background:#fff;color:#1d2a1a}
      .emo{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.emo button{font-size:24px;padding:4px 8px;background:#fff;border:2px solid #e2dac4}.emo button[aria-pressed=true]{border-color:#2f9a3c;background:#eef8ea}
      .err{color:#b3261e;min-height:1.4em;margin:6px 0 0}.okm{color:#2f7a32;font-weight:700;min-height:1.4em;margin:6px 0 0}
      .box.wide{max-width:760px}.use{background:#fff;border:2px solid #efe6cf;border-radius:14px;padding:10px 12px;margin:8px 0}.use .uh{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:baseline}.use .uh>b{font-size:18px;margin-right:auto}.use .big{font-size:15px;color:#555}.use .big b{font-size:19px;color:#1f5130}
      .use .cap{margin:10px 0 4px;font-weight:700;font-size:14px;color:#7a5a10}.use .bar{display:flex;align-items:center;gap:8px;margin:3px 0;font-size:14px}.use .bl{flex:0 0 66px;color:#555;white-space:nowrap}.use .bl.il{flex:0 0 40%;color:#222;white-space:normal;line-height:1.3}.use .bt{flex:1;height:12px;background:#f3eddc;border-radius:6px;overflow:hidden;min-width:30px}.use .bt i{display:block;height:100%;background:#4caf6a;border-radius:6px}.use .bt i.o{background:#ffb74d}.use .bv{flex:0 0 auto;min-width:76px;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
      .uf{display:flex;flex-wrap:wrap;gap:8px 14px;margin:4px 0 6px}.uf label{font-size:14px;color:#555}.uf select{font:inherit;font-size:16px;padding:6px 8px;border-radius:10px;border:2px solid #e2dac4;background:#fff;max-width:62vw}
      .use details.day>summary{display:flex;align-items:center;gap:8px;margin:2px 0;font-size:14px;cursor:pointer;list-style:none;padding:5px 2px;border-radius:8px}.use details.day>summary::-webkit-details-marker,.use details.ses>summary::-webkit-details-marker{display:none}.use details.day>summary::before{content:'▸';color:#b08a2e;flex:0 0 auto}.use details.day[open]>summary::before{content:'▾'}.use details.day[open]>summary{background:#fff7e0}
      .use details.ses{margin:0 0 0 14px;border-top:1px dashed #eadfc4}.use details.ses>summary{display:flex;align-items:baseline;gap:8px;padding:6px 0;font-size:14px;cursor:pointer;list-style:none}.use details.ses>summary::before{content:'＋';color:#b08a2e}.use details.ses[open]>summary::before{content:'－'}
      .use .evs{margin:0 0 8px 20px;padding:0;list-style:none;font-size:13px;line-height:1.45;color:#333}.use .evs li{padding:2px 0;border-bottom:1px dotted #efe6cf}.use .evs b{color:#7a5a10;font-weight:600;margin-right:4px}.use .sm{font-size:13px;margin:4px 0 6px 20px}.oldlog{margin:12px 0}.oldlog>summary{cursor:pointer;font-weight:700;color:#555;padding:6px 0}
      .use .rec{display:flex;align-items:baseline;gap:8px;padding:5px 0;border-top:1px dashed #eadfc4;font-size:14px}.use .rt{color:#666;flex:0 0 auto;font-size:13px;white-space:nowrap}.use .ri{flex:1 1 auto;min-width:0;line-height:1.3}.use .rv{font-weight:700;flex:0 0 auto;white-space:nowrap}.u{border:2px solid #e2dac4;border-radius:16px;padding:12px;margin:10px 0}.u .top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}
      .st{display:inline-block;font-size:13px;font-weight:700;border-radius:999px;padding:2px 10px;border:2px solid currentColor;margin-left:6px}.st.pending{color:#a15c00}.st.approved{color:#2f9a3c}.st.blocked{color:#b3261e}
      table{border-collapse:collapse;width:100%;margin:8px 0;font-size:14px}th,td{text-align:left;padding:6px 8px;border-bottom:1px solid #e2dac4;vertical-align:top}th{color:#5b6656;font-weight:600}h3{margin:12px 0 4px;font-size:17px}
      .gv{border:2px solid #e2dac4;border-radius:14px;padding:10px 12px;margin:8px 0}.gv .gh{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;justify-content:space-between}.gv .gh b{font-size:17px}.gv p{margin:8px 0 0}.gv .err:empty,.gv .okm:empty{display:none}.gv input{margin-top:6px}.gv button:disabled{opacity:.55;cursor:default}
      .adm{display:inline-flex;align-items:center;min-height:44px;padding:8px 16px;border-radius:14px;border:2px solid #e2dac4;color:inherit;font-weight:700;text-decoration:none}
      @media (prefers-color-scheme:dark){.gv .okm{color:#8fd694}.gv .err{color:#ffb4a9}.box{background:#1f2419;color:#f1f5ea}.mut{color:#b7c2b0}.kid{background:#1c2a19;border-color:#343b2c;color:#f1f5ea}.pill{background:#1f2419;color:#f1f5ea}.pill .l2{color:#b7c2b0}.pill.hot{background:#ffcf3a;color:#1d2a1a}.who{color:#b7c2b0}input,.emo button{background:#14170f;color:#f1f5ea;border-color:#343b2c}button.w{color:#f1f5ea;border-color:#343b2c}}
    </style>`;
    if (r1 === r2) r1.innerHTML = css + '<button class="pill" id="pill" type="button"></button><div id="pane"></div>';
    else { r1.innerHTML = css + '<button class="pill" id="pill" type="button"></button>'; r2.innerHTML = css + '<div id="pane"></div>'; }
    root.getElementById('pill').onclick = () => openPanel();
    if (slot) root.getElementById('pill').classList.add('inl');
    pill();
  }
  function coinsNow() { // 跟畫畫小鎮同一套算法：樂園金幣 kg_coins ＋ Phonics 各年齡金幣加總
    return `💰 ${coinTotal()}`;
  }
  function pill() {
    if (!root) return; const p = root.getElementById('pill');
    const kids = j('cloud_kids', []), k = kids.find(x => x.id === kidId()), doc = kidId() && j(docKey(kidId()), null);
    const who = k || doc;
    const mark = state === 'sync' ? '⏳' : state === 'offline' ? '📴' : state === 'err' ? '⚠️' : '☁️';
    const acct = user ? (user.email || user.displayName || '') : '';
    let t, a, hot = false, t2 = acct;
    if (who) { const c = coinsNow(); t = `${who.emoji} ${who.name}　${c} ${mark}`; t2 = acct || 'Not signed in 還沒登入 Google'; a = `現在是 ${who.name} 在玩，有 ${c.slice(2)} 個金幣${acct ? `，登入的帳號是 ${acct}` : '，還沒登入 Google'}。按這裡看金幣或換人`; }
    else if (!user) { t = '👤 Sign in'; t2 = '登入選孩子'; a = '這台還沒登入。家長按這裡用 Google 登入，就能選孩子、存金幣'; }
    else if (meErr) { t = '⚠️ Can’t save yet 還不能存金幣'; a = '已經登入，但還不能存金幣，按這裡看原因'; hot = true; }
    else if (!status) { t = '☁️ Connecting… 連線中'; a = '正在確認帳號'; }
    else if (status === 'pending') { t = '⏳ Waiting 等待核准'; a = '已經登入，等管理者核准'; }
    else if (status === 'blocked') { t = '🚫 Not open 帳號沒有開放'; a = '這個帳號目前沒有開放'; }
    else { t = '👉 Who’s playing? 選誰在玩'; a = '已經登入，請選誰在玩，金幣才會存進那個孩子的帳號'; hot = true; }
    if (admin && pendingN) { t2 = `🔔 ${pendingN} 人申請加入`; a += `。有 ${pendingN} 個帳號申請加入，等你核准`; hot = true; }
    p.innerHTML = `<span class="l1">${avh(esc(t))}</span>${t2 ? `<span class="l2">${esc(t2)}</span>` : ''}`; p.setAttribute('aria-label', a + (acct && !who ? `（${acct}）` : '')); p.classList.toggle('hot', hot);
  }
  function show(html, wide) { panelOpen = true; seq++; root.getElementById('pane').innerHTML = `<div class="wrap" role="dialog" aria-modal="true"><div class="box${wide ? ' wide' : ''}">${html}</div></div>`; const f = root.querySelector('.box button, .box input'); if (f) f.focus(); }
  function close() { panelOpen = false; root.getElementById('pane').innerHTML = ''; root.getElementById('pill').focus(); }
  const $ = id => root.getElementById(id);
  let seq = 0; // 第幾個畫面：背後確認完時，如果已經換到別的畫面就不要蓋掉
  const cachedOk = () => kidId() && j(docKey(kidId()), null) && j('cloud_acct', '') && status === 'approved' && !meErr;
  async function openPanel() {
    if (cachedOk() && !wantAdmin) { kidView(); return confirmMe(seq); }
    show(`<p>連線中…</p>`);
    try { await loadFb(); await known; if (!user) await authReady; } catch (e) { return show(`<h2>現在連不上</h2><p>可能沒有網路。遊戲照常可以玩，金幣先存在這台電腦，連上網路後會自動存進帳號。</p><div class="row"><button class="g" id="x">好</button></div>`), $('x').onclick = close; }
    if (!user) return signInView();
    try { await me(); } catch (e) { meErr = true; pill(); return errView(e); }
    if (status !== 'approved') return waitView();
    if (admin && wantAdmin) { wantAdmin = false; return adminView('', false, true); }
    if (admin) countPending();
    if (kidId()) return kidView();
    return pickView();
  }
  async function confirmMe(my) { // 畫面已經先打開了：在背後確認登入和核准。有變才換畫面
    const still = () => panelOpen && seq === my;
    try { await loadFb(); await known; if (!user) await authReady; } catch (e) { return kidMsg(); }
    if (user) try { await me(); } catch (e) { if (navigator.onLine === false) return setState('offline'); meErr = true; pill(); if (still()) errView(e); return; }
    if (!still()) return;
    if (!user) return signInView();
    if (status !== 'approved') return waitView();
    if (!admin && root.getElementById('adm') || admin && !root.getElementById('adm')) return kidView(); // 管理按鈕要出現或拿掉
    kidMsg();
  }
  /* 要動到雲端的按鈕（管理、換人、存一次）：等登入和核准確認好才做。回傳可不可以繼續 */
  async function needCloud(txt, all) { // all：連打開頁面時的那一次對進度也要等完（換人、存一次）
    show(`<p>${txt || '連線中…'}</p>`);
    try { await loadFb(); await known; if (all || !user) await authReady; if (user) await me(); } catch (e) { show(`<h2>現在連不上</h2><p>可能沒有網路。遊戲照常可以玩，進度先存在這台，連上後會自動存進帳號。</p><div class="row"><button class="g" id="x">好</button></div>`); $('x').onclick = close; return false; }
    if (!user) { signInView(); return false; } if (status !== 'approved') { waitView(); return false; } return true;
  }
  const goAdmin = async () => { if (await needCloud()) admin ? adminView('', false, true) : openPanel(); };
  const whoLine = () => `<p class="who">登入的家長：${esc(user ? user.email || user.displayName || '' : j('cloud_acct', '') || '')}</p>`;
  function errView(e) {
    const offline = navigator.onLine === false, denied = e && /permission/i.test((e.code || '') + (e.message || ''));
    show(`<h2>還不能存金幣</h2>${whoLine()}<p>${offline ? '現在沒有網路。' : denied ? 'Firebase 拒絕讀寫：多半是 Firestore 的規則還沒換成新的那一段。' : '連不上 Firebase，請稍後再試。'}</p>
      <p class="mut">遊戲照常可以玩，金幣先存在這台電腦。${denied ? '換好規則後，按「再試一次」。' : ''}</p>
      <div class="row"><button class="g" id="re">再試一次</button><button class="w" id="out">登出</button><button class="w" id="x">關閉</button></div>`);
    $('x').onclick = close; $('re').onclick = () => openPanel();
    $('out').onclick = async () => { await fb.auth.signOut(fb.au); user = null; meErr = false; setStatus(null); close(); };
  }
  let warm = null, usePage = IOS; // 先把 Google 登入需要的小框框準備好：Safari（iPad、iPhone、Mac）只要按下去和開視窗之間要等東西，就會把視窗擋掉
  const popRes = () => fb.auth.browserPopupRedirectResolver;
  function warmUp() {
    if (!warm) warm = Promise.race([
      Promise.resolve(fb.auth.getRedirectResult ? fb.auth.getRedirectResult(fb.au, popRes()) : null).catch(() => null),
      new Promise(r => setTimeout(r, 8000))
    ]).then(() => true);
    return warm;
  }
  function signInErr(e) {
    const c = (e && e.code || '').replace('auth/', '');
    if (c === 'popup-blocked') { usePage = true; return '這個瀏覽器沒有打開 Google 登入的小視窗。請再按一次「家長用 Google 登入」，這次會直接在這一頁打開 Google 登入。'; }
    if (c === 'popup-closed-by-user' || c === 'cancelled-popup-request' || c === 'user-cancelled') return 'Google 視窗被關掉了，還沒登入。再按一次，在 Google 視窗裡點家長的帳號就好。';
    if (c === 'network-request-failed') return '連不上網路，請確認有網路後再按一次。';
    if (c === 'unauthorized-domain') return 'Firebase 還沒把這個網址加進「已授權網域」。';
    if (c === 'web-storage-unsupported' || c === 'operation-not-supported-in-this-environment') return '這個瀏覽器不讓網頁記住登入（可能是無痕視窗，或封鎖了 Cookie）。請用一般的 Chrome 或 Edge 視窗再試。';
    return '沒有登入成功，請再按一次。（代碼：' + (c || '不明') + '）';
  }
  /* 整頁登入（iPad、iPhone，和擋掉小視窗的瀏覽器）：這一頁直接換成 Google 登入，登入完 Google 送回 back.html，再回到原本那一頁。
     不用 Firebase 的 signInWithRedirect：它要靠 firebaseapp.com 的框框記住結果，Safari 會擋，登入會默默失敗。 */
  const rnd = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
  const shaHex = async t => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t))), b => b.toString(16).padStart(2, '0')).join('');
  async function pageSignIn() {
    const raw = rnd(), st = rnd(), nh = await shaHex(raw);
    w('kg_g_req', { t: Date.now(), st, raw, nh, back: location.href });
    const q = new URLSearchParams({ client_id: GCID, redirect_uri: BACK, response_type: 'id_token', scope: 'openid email profile', nonce: nh, state: st, prompt: 'select_account' });
    (window.__KG_GO || (u => location.assign(u)))('https://accounts.google.com/o/oauth2/v2/auth?' + q); // __KG_GO：測試用
  }
  async function pageBack() { // 從 Google 回來：用 Google 給的身分證明登入 Firebase
    const b = j('kg_g_back', null), req = j('kg_g_req', null);
    if (!b) return null;
    w('kg_g_back', null); w('kg_g_req', null);
    if (!req || Date.now() - (b.t || 0) > 600000 || Date.now() - (req.t || 0) > 1800000) return { msg: '登入等太久了，請再按一次「家長用 Google 登入」。' };
    if (b.error) return { msg: b.error === 'access_denied' ? '在 Google 那邊按了取消，還沒登入。' : '沒有登入成功，請再按一次。（代碼：' + String(b.error).slice(0, 40) + '）' };
    const tok = String(b.id_token || ''); let pl = null;
    try { pl = JSON.parse(atob(tok.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))); } catch (e) {}
    if (!pl || pl.aud !== GCID || pl.nonce !== req.nh || !(pl.exp * 1000 > Date.now() - 60000)) return { msg: '沒有登入成功，請再按一次。（代碼：token）' };
    try { await fb.auth.signInWithCredential(fb.au, fb.auth.GoogleAuthProvider.credential(tok)); }
    catch (e) {
      if (!/nonce/i.test((e && e.code) || '')) return { msg: signInErr(e) };
      try { await fb.auth.signInWithCredential(fb.au, new fb.auth.OAuthProvider('google.com').credential({ idToken: tok, rawNonce: req.raw })); } catch (e2) { return { msg: signInErr(e2) }; }
    }
    user = fb.au.currentUser; return { ok: true };
  }
  function preOpen() {
    if (navigator.standalone) return null; // 加到主畫面的 iPhone 小程式：Firebase 用自己的方法開
    let w = null;
    const W = 480, H = 640, L = Math.max(((screen.availWidth || W) - W) / 2, 0), T = Math.max(((screen.availHeight || H) - H) / 2, 0);
    try { w = window.open(WAIT, 'kg_google_signin', `width=${W},height=${H},left=${L},top=${T},location=yes,resizable=yes,scrollbars=yes,status=yes`); } catch (e) { w = null; }
    return w;
  }
  function signInView(msg) {
    show(`<h2>這台還沒登入</h2><p>每台電腦、手機都要由家長用 Google 登入一次（在手機登入過，這台也要登入一次）。登入後會記住，孩子選自己的名字，右上角就會顯示名字和金幣。</p>
      <p class="mut">只會存孩子的暱稱、圖案、金幣、打開的遊戲和貼紙，不需要孩子的 email。</p><p class="err">${esc(msg || '')}</p>
      <div class="row"><button class="g" id="go">家長用 Google 登入</button><button class="w" id="x">先不用</button></div>`);
    $('x').onclick = close;
    const go = $('go');
    const goPage = () => {
      show(`<h2>正在打開 Google 登入…</h2><p>選家長的帳號，登入完會自動回到這裡。</p>`);
      pageSignIn().catch(() => signInView('打不開 Google 登入，請確認有網路後再按一次。'));
    };
    if (usePage) { go.onclick = goPage; return; } // iPad、iPhone：整頁換成 Google 登入，不開小視窗
    let ready = false;
    warmUp().then(() => { ready = true; if (go.isConnected) { go.disabled = false; go.textContent = '家長用 Google 登入'; } });
    if (!ready) { go.disabled = true; go.textContent = '準備登入中…'; }
    go.onclick = () => {
      // 按下去的當下先自己開一個「正在打開 Google 登入…」小視窗（這一步瀏覽器通常允許），等 Firebase 要開 Google 登入時，把它導到這個視窗。
      // 連這個都開不起來（瀏覽器擋掉小視窗），就改成整頁登入。
      const pre = preOpen(), realOpen = window.open;
      if (!pre && !navigator.standalone) { usePage = true; return goPage(); }
      if (pre) window.open = function (url) { window.open = realOpen; try { pre.location.replace(url); } catch (e) { pre.location.href = url; } return pre; };
      let p; try { p = fb.auth.signInWithPopup(fb.au, new fb.auth.GoogleAuthProvider(), popRes()); } catch (e) { p = Promise.reject(e); }
      p.then(() => {}, () => { try { if (pre && !pre.closed) pre.close(); } catch (e) {} }).then(() => { if (window.open !== realOpen) window.open = realOpen; });
      show(`<h2>登入中…</h2><p>請在跳出來的 Google 視窗選家長的帳號。</p><p class="mut">沒看到 Google 視窗？它可能在這個視窗後面。</p><div class="row"><button class="w" id="x">取消</button></div>`);
      $('x').onclick = close;
      p.then(() => { user = fb.au.currentUser; openPanel(); }).catch(e => signInView(signInErr(e)));
    };
  }
  function waitView() {
    const blocked = status === 'blocked';
    show(`<h2>${blocked ? '這個帳號目前沒有開放' : '等待核准'}</h2><p>${blocked ? '請找管理者確認。' : `已經登入 ${esc(user.email || '')}，要等管理者核准後，金幣才會存進帳號。遊戲照常可以玩，金幣先存在這台電腦。`}</p>${blocked ? '' : '<p class="mut">如果你就是管理者，請確認 Firestore 規則裡寫的 email 就是上面這個帳號。</p>'}
      <div class="row">${blocked ? '' : '<button class="g" id="re">再檢查一次</button>'}<button class="w" id="out">登出</button><button class="w" id="x">關閉</button></div>`);
    $('x').onclick = close; if ($('re')) $('re').onclick = () => openPanel();
    $('out').onclick = async () => { await fb.auth.signOut(fb.au); user = null; setStatus(null); close(); };
  }
  async function pickView(msg) {
    show(`<p>讀取中…</p>`);
    let kids; try { kids = await listKids(); } catch (e) { return show(`<h2>讀不到孩子名單</h2><p>請確認 Firestore 規則已經發布。</p><div class="row"><button class="g" id="x">好</button></div>`), $('x').onclick = close; }
    if (!kids.length) return addView('', true);
    show(`<h2>誰在玩？</h2>${whoLine()}<p class="mut">點自己的名字，金幣就會存進自己的帳號。</p><p class="err">${esc(msg || '')}</p><div class="kids">${kids.map(k => `<button class="kid" data-id="${esc(k.id)}"><b>${avh(esc(k.emoji))}</b>${esc(k.name)}${k.pin ? ' 🔑' : ''}</button>`).join('') || '<p class="mut">還沒有孩子，先新增一個。</p>'}</div>
      <div class="row"><button class="w" id="add">＋ 新增孩子</button><button class="w" id="out">家長登出</button>${admBtn()}<button class="w" id="x">關閉</button></div>`);
    $('x').onclick = close; $('add').onclick = () => addView(); // 不能直接給 addView：點擊事件會被當成紅字訊息
    if ($('adm')) $('adm').onclick = goAdmin;
    $('out').onclick = async () => { await fb.auth.signOut(fb.au); user = null; setStatus(null); w('cloud_kids', null); close(); pill(); };
    root.querySelectorAll('.kid').forEach(b => b.onclick = () => { const k = kids.find(x => x.id === b.dataset.id); k.pin ? pinView(k) : guestView(k); });
  }
  function pinView(k, msg) {
    show(`<h2>${avh(esc(k.emoji))} ${esc(k.name)}</h2><p>請輸入 4 位數密碼</p><input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="4 位數密碼"><p class="err">${esc(msg || '')}</p>
      <div class="row"><button class="g" id="ok">好了</button><button class="w" id="bk">回上一步</button></div>`);
    $('bk').onclick = () => pickView();
    $('ok').onclick = async () => {
      let d; try { const s = await fb.fs.getDoc(kidRef(k.id)); d = C.unzip(s.data().data); } catch (e) { return pinView(k, '現在連不上，請確認有網路再試一次。'); }
      if (d.pin !== await sha(k.id + $('pin').value.trim())) return pinView(k, '密碼不對，再試一次。');
      guestView(k);
    };
  }
  function guestView(k) {
    const L = C.readLocal(LS);
    if (kidId() || !hasStuff(L)) return chooseKid(k.id, false).catch(e => pickView(pickErr(e)));
    const g = L.kgOpen.length + C.AGES.reduce((n, a) => n + L.ph[a].un.length, 0);
    const phN = C.AGES.reduce((n, a) => n + (L.ph[a].coins || 0), 0); // 金幣不分年齡，Phonics 合成一個數字
    show(`<h2>這台電腦原本有金幣</h2><p>學習遊戲樂園 ${L.kgCoins} 個金幣${phN ? `、Phonics ${phN} 個金幣` : ''}${g ? `，還有 ${g} 款已打開的遊戲` : ''}。</p>
      <p>要放進 <b>${avh(esc(k.emoji))} ${esc(k.name)}</b> 的帳號嗎？這些只能給一個孩子。</p>
      <div class="row"><button class="g" id="yes">放進來</button><button class="w" id="no">先不要</button></div>`);
    const go = take => { root.querySelectorAll('.box button').forEach(b => b.disabled = true); chooseKid(k.id, take).catch(e => pickView(pickErr(e))); };
    $('yes').onclick = () => go(true); $('no').onclick = () => go(false);
  }
  function addView(msg, first) {
    let emo = EMO[j('cloud_kids', []).length % EMO.length];
    show(`<h2>${first ? '先新增第一個孩子' : '新增孩子'}</h2>${first ? whoLine() + '<p>登入好了！幫在玩的孩子建一個名字，金幣就會存在他的帳號裡。</p>' : ''}<p class="mut">用暱稱就好，不用真名。</p><input id="nm" maxlength="12" placeholder="暱稱，例如 小美" aria-label="暱稱">
      <div class="emo" role="group" aria-label="選一個圖案">${EMO.map(e => `<button type="button" aria-pressed="${e === emo}" data-e="${e}" aria-label="${e === '🐹' ? '三線鼠粉圓' : e}">${avh(e)}</button>`).join('')}</div>
      <input id="pin" type="password" inputmode="numeric" maxlength="4" placeholder="4 位數密碼（可以不設）" aria-label="4 位數密碼，可以不設" autocomplete="off"><p class="err">${esc(msg || '')}</p>
      <div class="row"><button class="g" id="ok">新增</button><button class="w" id="bk">回上一步</button></div>`);
    root.querySelectorAll('.emo button').forEach(b => b.onclick = () => { emo = b.dataset.e; root.querySelectorAll('.emo button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('bk').textContent = first ? '先不用' : '回上一步'; $('bk').onclick = () => first ? close() : pickView();
    $('ok').onclick = async () => {
      const n = $('nm').value.trim(), p = $('pin').value.trim();
      if (!n) return addView('請先打暱稱。'); if (p && !/^\d{4}$/.test(p)) return addView('密碼要剛好 4 個數字，或是空著。');
      let id; try { id = await addKid(n, emo, p); } catch (e) { return addView('沒有新增成功，請再試一次。', first); }
      if (kidId()) return pickView();
      guestView({ id, name: n, emoji: emo }); // 新增好直接用這個孩子玩（有舊金幣會先問要不要放進來）
    };
  }
  const admBtn = () => (admin || (j('cloud_admin', null) && j('cloud_admin', null) === j('cloud_acct', ''))) ? `<button class="w" id="adm">${pendingN ? `🔔 管理（${pendingN} 人申請）` : '管理'}</button>` : '';
  const when = t => t ? new Date(t).toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';
  const ST = { pending: '等待核准', approved: '已核准', blocked: '已停用' }, KIND = { kid: '選了孩子', sync: '玩遊戲、存了金幣', signin: '登入' };
  const coinsTxt = (kg, ph) => `樂園 💰 ${kg || 0}、Phonics 🪙 ${Object.values(ph || {}).reduce((n, v) => n + (+v || 0), 0)}`;
  async function adminView(msg, good, quick) { // 管理：核准申請、停用帳號、看每個帳號的孩子和紀錄（都在同一頁）
    show('<p>讀取中…</p>', true);
    const { fs, db } = fb; let users;
    const got = quick && usersP && Date.now() - usersT < 30000 ? await usersP.catch(() => null) : null;
    try { users = (got || await fs.getDocs(fs.collection(db, 'users'))).docs.map(d => ({ id: d.id, ...d.data() })); }
    catch (e) { return show(`<h2>管理</h2><p class="err">讀不到帳號名單，請確認有網路，或 Firebase 規則是新的。</p><div class="row"><button class="w" id="bk">回上一步</button></div>`, true), $('bk').onclick = () => openPanel(); }
    const order = { pending: 0, approved: 1, blocked: 2 };
    users.sort((a, b) => (order[a.status] ?? 3) - (order[b.status] ?? 3) || (b.lastSeen || 0) - (a.lastSeen || 0));
    pendingN = users.filter(u => u.status === 'pending').length; pill();
    show(`<h2>管理</h2>${whoLine()}<p>${pendingN ? `<b>🔔 ${pendingN} 個帳號申請加入，等你核准。</b>` : '沒有等待核准的帳號。'}</p><p class="${good ? 'okm' : 'err'}">${esc(msg || '')}</p>
      ${users.map(u => `<section class="u" data-id="${esc(u.id)}"><div class="top"><div><b>${esc(u.name || '（沒有名字）')}</b><span class="st ${esc(u.status)}">${ST[u.status] || esc(u.status)}</span><br><span class="mut">${esc(u.email)}・第一次登入 ${when(u.created)}・最近 ${when(u.lastSeen)}</span></div>
        <div class="row">${u.status !== 'approved' ? '<button class="g" data-set="approved">核准</button>' : ''}${u.status === 'approved' && u.id !== user.uid ? '<button class="w" data-set="blocked">停用</button>' : ''}<button class="w" data-more>看孩子和使用時間</button></div></div><div class="more"></div></section>`).join('')}
      <div class="row"><button class="w" id="rf">重新整理</button><button class="w" id="bk">回上一步</button><button class="w" id="x">關閉</button></div>`, true);
    $('x').onclick = close; $('rf').onclick = () => adminView(); $('bk').onclick = () => kidId() ? kidView() : pickView();
    root.querySelectorAll('.u').forEach(sec => {
      const u = users.find(x => x.id === sec.dataset.id);
      sec.querySelectorAll('[data-set]').forEach(b => b.onclick = async () => {
        b.disabled = true; const { id, ...data } = u;
        try { await fs.setDoc(fs.doc(db, 'users', u.id), { ...data, status: b.dataset.set }); } catch (e) { return adminView('沒有改成功，請再試一次。'); }
        if (b.dataset.set !== 'approved' || u.status !== 'pending') return adminView();
        b.textContent = '寄開通信中…'; const res = await notify('approved', u.id), who = u.email || u.name || '對方';
        adminView(...({ ok: [`已核准，開通信寄給 ${who} 了。`, 1], sent: [`已核准，已請小程式寄開通信給 ${who}。`, 1], already: [`已核准。開通信之前已經寄過給 ${who}。`, 1], off: ['已核准。'] }[res] || [`已核准，但開通信沒有寄出（${res}）。請把這段字告訴 Claude。`]));
      });
      sec.querySelector('[data-more]').onclick = () => adminMore(u, sec.querySelector('.more'));
      if (u.id === user.uid) adminMore(u, sec.querySelector('.more')); // 自己的帳號直接打開（孩子的使用時間）
    });
  }
  /* 使用時間報表：今天、這週（星期一開始）、每一天（點開看那天每一段和做了什麼）、這週各項目；可以篩選孩子和項目、往前看更早 */
  const day0 = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const addDays = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); };
  const weekStart = t => { const d = new Date(day0(t)); return addDays(d.getTime(), -((d.getDay() + 6) % 7)); };
  const useSince = (days = 7) => Math.min(weekStart(Date.now()), addDays(day0(Date.now()), -(days - 1)));
  const dur = sec => { const m = Math.round(sec / 60); if (sec > 0 && m < 1) return '不到 1 分'; return m >= 60 ? `${Math.floor(m / 60)} 小時${m % 60 ? ` ${m % 60} 分` : ''}` : `${m} 分`; };
  const WD = '日一二三四五六', hm = t => new Date(t).toLocaleTimeString('zh-TW', { hour: 'numeric', minute: '2-digit' });
  const hmr = (s, e) => { const a = hm(s), b = hm(e); return a + '–' + (a.slice(0, 2) === b.slice(0, 2) && /^[上下]午/.test(b) ? b.slice(2) : b); };
  const md = t => `${new Date(t).getMonth() + 1}/${new Date(t).getDate()}`;
  const TOWN_ALL = '畫畫小鎮（全部）';
  function useRuns(p) { // 5 分鐘一小段接回整段；同一個項目、中間停不到 3 分鐘也接起來；每段帶著它的「做了什麼」
    const seg = {}, start = l => l.t - (+l.sec || 0) * 1000;
    p.forEach(l => { const key = (l.seg || start(l)) + '|' + l.item; const x = seg[key] || (seg[key] = { s: l.seg || start(l), e: 0, item: l.item, sec: 0, ev: [] }); x.sec += +l.sec || 0; x.e = Math.max(x.e, l.t);
      (l.ev || []).forEach(v => { const m = /^(\d+)\|(.*)$/.exec(String(v)); if (m) x.ev.push([start(l) + (+m[1]) * 1000, m[2]]); }); });
    const runs = []; Object.values(seg).sort((a, b) => a.s - b.s).forEach(x => { const q = runs[runs.length - 1]; if (q && q.item === x.item && x.s - q.e < 180000) { q.sec += x.sec; q.e = Math.max(q.e, x.e); q.ev = q.ev.concat(x.ev); } else runs.push({ ...x, ev: x.ev.slice() }); });
    runs.forEach(r => r.ev.sort((a, b) => a[0] - b[0])); return runs;
  }
  function useHtml(kids, plays, since, f) {
    f = f || {}; const now = Date.now(), today = day0(now), wk = weekStart(now);
    const groups = kids.map(k => ({ ...k, p: [] })), other = { id: '', name: '沒選孩子時', emoji: '👤', p: [] };
    plays.forEach(l => { const g = groups.find(k => k.id && k.id === l.kidId) || (l.kidId ? null : other) || groups.find(k => l.kid && l.kid === `${k.emoji || ''} ${k.name || ''}`.trim()); if (g) g.p.push(l); });
    if (other.p.length) groups.push(other);
    const items = [...new Set(plays.map(l => l.item))].sort((a, b) => a.localeCompare(b, 'zh-Hant'));
    const okItem = l => !f.item || (f.item === TOWN_ALL ? /^畫畫小鎮/.test(l.item) : l.item === f.item);
    const opts = (v, list) => list.map(([k, n]) => `<option value="${esc(k)}"${k === v ? ' selected' : ''}>${esc(n)}</option>`).join('');
    const bar = `<div class="uf"><label>孩子 <select data-f="kid">${opts(f.kid || '', [['', '全部孩子'], ...groups.map((g, i) => [g.id || '_none', `${g.emoji || ''} ${g.name || ''}`.trim()])])}</select></label>
      <label>項目 <select data-f="item">${opts(f.item || '', [['', '全部項目'], ...(items.some(i => /^畫畫小鎮/.test(i)) ? [[TOWN_ALL, TOWN_ALL]] : []), ...items.map(i => [i, i])])}</select></label></div>`;
    if (!plays.length) return bar + '<p class="mut">還沒有使用時間的紀錄。孩子在這版之後玩的時間才會算進來。</p>';
    const ndays = Math.round((today - day0(since)) / 864e5) + 1;
    const cards = groups.filter(g => !f.kid || (g.id || '_none') === f.kid).map(g => {
      const P = g.p.filter(okItem), start = l => l.t - (+l.sec || 0) * 1000, sum = fn => P.filter(fn).reduce((n, l) => n + (+l.sec || 0), 0);
      const tSec = sum(l => start(l) >= today), wSec = sum(l => start(l) >= wk);
      const days = [...Array(ndays)].map((_, i) => { const d = addDays(today, -i), e = addDays(d, 1); const p = P.filter(l => start(l) >= d && start(l) < e); return { d, p, sec: p.reduce((n, l) => n + (+l.sec || 0), 0) }; }).filter((x, i) => i < 7 || x.p.length);
      const mx = Math.max(60, ...days.map(x => x.sec)), it = {};
      P.filter(l => start(l) >= wk).forEach(l => { it[l.item] = (it[l.item] || 0) + (+l.sec || 0); });
      const its = Object.entries(it).sort((a, b) => b[1] - a[1]), imx = its.length ? its[0][1] : 1;
      const dayHtml = x => { const runs = useRuns(x.p).reverse();
        return `<details class="day"${x.d === today && x.p.length ? ' open' : ''}><summary><span class="bl">${md(x.d)} ${WD[new Date(x.d).getDay()]}</span><span class="bt"><i style="width:${Math.round(x.sec / mx * 100)}%"></i></span><span class="bv">${x.sec ? dur(x.sec) : '—'}</span></summary>
          ${runs.length ? runs.map(r => `<details class="ses"><summary><span class="rt">${hmr(r.s, r.e)}</span><span class="ri">${esc(r.item)}</span><span class="rv">${dur(r.sec)}</span></summary>${r.ev.length ? `<ul class="evs">${r.ev.map(v => `<li><b>${hm(v[0])}</b> ${esc(v[1])}</li>`).join('')}</ul>` : '<p class="mut sm">這一段沒有記到點了什麼（這版之前的紀錄只有時間）。</p>'}</details>`).join('') : '<p class="mut sm">這天沒有玩。</p>'}</details>`; };
      return `<div class="use"><div class="uh"><b>${avh(esc(g.emoji || ''))} ${esc(g.name || '')}</b><span class="big">今天 <b>${dur(tSec)}</b></span><span class="big">這週 <b>${dur(wSec)}</b></span></div>
        <p class="cap">每天（點一天看那天每一段，再點一段看做了什麼）</p>${days.map(dayHtml).join('')}
        ${its.length ? `<p class="cap">這週玩了什麼</p>${its.map(([n, sec]) => `<div class="bar"><span class="bl il">${esc(n)}</span><span class="bt"><i class="o" style="width:${Math.round(sec / imx * 100)}%"></i></span><span class="bv">${dur(sec)}</span></div>`).join('')}` : ''}</div>`;
    }).join('');
    return bar + cards;
  }
  /* 送金幣：在孩子的帳本加一筆 { why:'give', d:{coin} }。每次送有自己的 id，同一次重按、重試都只算一次；
     孩子那台下次同步會合併進去（帳本取聯集），不動別的進度。 */
  const GIVE_MAX = 1000000, fmt = n => (+n || 0).toLocaleString('en-US');
  const allCoins = T => (T.kg || 0) + C.AGES.reduce((n, a) => n + (T.ph[a] || 0), 0);
  const giveId = () => 'give-' + Date.now().toString(36) + rnd().slice(0, 10);
  const giveNum = v => { const t = String(v || '').normalize('NFKC').replace(/[,\s]/g, ''); return /^\d{1,9}$/.test(t) ? +t : 0; };
  async function giveCoins(uid, kid, id, n) {
    const { fs, db } = fb, ref = fs.doc(db, 'users', uid, 'kids', kid); let out = null, step = '讀取', size = 0;
    try { await fs.runTransaction(db, async t => {
      step = '讀取'; const s = await t.get(ref); if (!s.exists()) throw new Error('no-kid');
      const row = s.data(), x = C.unzip(row.data), led = x.led || {}, had = !!led[id];
      const y = had ? x : { ...x, led: { ...led, [id]: { t: Date.now(), why: 'give', d: { coin: n } } } };
      const old = { ...led }; delete old[id];
      out = { x: y, before: allCoins(C.totals({ ...x, led: old })), after: allCoins(C.totals(y)) };
      if (!had) { step = '寫入'; const data = C.zip(y); size = data.length; t.set(ref, { ...row, data, updated: Date.now() }); }
    }); } catch (e) { const er = new Error((e && e.message) || ''); er.code = (e && e.code) || ''; er.info = `${step}，${er.code || String(er.message).slice(0, 40) || '不明'}${size ? `，存檔 ${fmt(size)} 字` : ''}`; throw er; } // 只說哪一步、什麼原因，不放孩子的資料
    return out;
  }
  function giveUi(u, kids, box, onDone) { // 每個孩子一格：填數量 → 確認名字和數量 → 送出 → 顯示送之前和送之後
    box.querySelectorAll('.gv').forEach(el => {
      const k = kids.find(z => z.id === el.dataset.kid), who = () => `${avh(esc(k.x.emoji || ''))} ${esc(k.x.name || '')}`, q = s => el.querySelector(s);
      const head = btn => `<div class="gh"><span><b>${who()}</b>　💰 ${fmt(allCoins(k.T))}</span>${btn ? '<button class="g" data-give>送金幣</button>' : ''}</div>`;
      const idle = (msg, good) => { el.innerHTML = head(true) + `<p class="${good ? 'okm' : 'err'}" role="status">${msg || ''}</p>`; q('[data-give]').onclick = () => ask(); };
      const ask = (msg, v) => {
        el.innerHTML = head() + `<p>要送幾個金幣？</p><input inputmode="numeric" maxlength="12" autocomplete="off" placeholder="例如 100" aria-label="要送幾個金幣" value="${esc(v || '')}"><p class="err" role="alert">${esc(msg || '')}</p><div class="row"><button class="g" data-next>下一步</button><button class="w" data-no>取消</button></div>`;
        const inp = q('input'), next = () => { const n = giveNum(inp.value); if (!n) return ask('請填數字，例如 100。', inp.value); if (n > GIVE_MAX) return ask(`一次最多送 ${fmt(GIVE_MAX)} 個。`, inp.value); sure(n, giveId()); };
        q('[data-next]').onclick = next; inp.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); next(); } }; q('[data-no]').onclick = () => idle(); inp.focus();
      };
      const sure = (n, id, msg) => { // id 在這裡就定好：沒送成功再按一次，還是同一筆
        el.innerHTML = head() + `<p>要送 <b>${who()}</b> <b>${fmt(n)}</b> 個金幣嗎？</p><p class="err" role="alert">${esc(msg || '')}</p><div class="row"><button class="g" data-yes>${msg ? '再試一次' : `送 ${fmt(n)} 個`}</button><button class="w" data-no>${msg ? '關閉' : '取消'}</button></div>`;
        let busy = false; const yes = q('[data-yes]'), no = q('[data-no]');
        no.onclick = () => msg ? onDone() : idle(); // 剛剛沒把握有沒有送到：重新讀一次，看到的才是真的數字
        yes.onclick = async () => {
          if (busy) return; busy = true; yes.disabled = no.disabled = true; yes.textContent = '送出中…';
          let r; try { r = await giveCoins(u.id, k.id, id, n); }
          catch (e) { return sure(n, id, e && e.message === 'no-kid' ? '找不到這個孩子的資料，沒有送出。' : /permission/i.test((e && e.code || '') + (e && e.message || '')) ? `Firebase 不讓存，沒有送出。請把這段字告訴 Claude。（${e.info}）` : `沒有確定送到。確認有網路後按「再試一次」，不會重複送。（${(e && e.info) || '不明'}）`); }
          k.x = r.x; k.T = C.totals(r.x);
          if (!el.isConnected) return onDone(); // 送的時候換了篩選，畫面重畫過：重新讀一次
          idle(`送好了！${who()} 原本 ${fmt(r.before)} 個，現在 ${fmt(r.after)} 個。`, true);
          const cell = [...box.querySelectorAll('[data-coins]')].find(c => c.dataset.coins === k.id); if (cell) cell.textContent = coinsTxt(k.T.kg, k.T.ph);
          if (u.id === user.uid && kidId() === k.id) syncNow(true); // 這台現在就是這個孩子在玩：馬上更新
        };
        yes.focus();
      };
      idle();
    });
  }
  /* 英文好好玩的錄音：每一句只有第一次（~f）和最近一次（~l），和金幣存檔分開放；~idx 是目錄。只有這個帳號和管理者讀得到（Firestore 規則擋） */
  const voDoc = (uid, id) => fb.fs.doc(fb.db, 'users', uid, 'voice', id), voSid = s => String(s).replace(/[^A-Za-z0-9.]/g, '').slice(0, 40);
  const voIdx = async (uid, kid) => { const s = await fb.fs.getDoc(voDoc(uid, `${kid}~idx`)); return s.exists() ? s.data() : {}; };
  const voGet = async (uid, kid, sid, w) => { const s = await fb.fs.getDoc(voDoc(uid, `${kid}~${voSid(sid)}~${w}`)); if (!s.exists()) return null; const d = s.data(); return { b: d.b.toUint8Array(), s: d.s, t: d.t }; };
  const voice = {
    ok: () => !!(fb && user && status === 'approved' && kidId()),
    index: () => voIdx(user.uid, kidId()),
    get: (sid, w) => voGet(user.uid, kidId(), sid, w === 'f' ? 'f' : 'l'),
    async put(sid, w, v) { // 'ok' 存好了；'have' 雲端已經有第一次；'no' 沒存成（之後再試）
      if (!voice.ok() || !v || !v.b || v.b.length > 88000) return 'no'; const kid = kidId(), id = voSid(sid); w = w === 'f' ? 'f' : 'l';
      try {
        if (w === 'f' && (await fb.fs.getDoc(voDoc(user.uid, `${kid}~${id}~f`))).exists()) return 'have';
        const t = Math.floor(+v.t || Date.now()), str = String(v.s || '').slice(0, 160); await fb.fs.setDoc(voDoc(user.uid, `${kid}~${id}~${w}`), { b: fb.fs.Bytes.fromUint8Array(new Uint8Array(v.b)), s: str, t });
        await fb.fs.setDoc(voDoc(user.uid, `${kid}~idx`), { [id]: { s: str, [w]: t } }, { merge: true }); return 'ok';
      } catch (e) { return 'no'; }
    }
  };
  /* 錄音的格式（IMA ADPCM，和遊戲的 takes.js 一樣）→ wav */
  function voWav(b) {
    const IX = [-1, -1, -1, -1, 2, 4, 6, 8], ST = [7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767];
    const n = b[4] | b[5] << 8 | b[6] << 16, o = new DataView(new ArrayBuffer(44 + n * 2)), t = (p, x) => [...x].forEach((c, i) => o.setUint8(p + i, c.charCodeAt(0))); let p = 0, x = 0;
    t(0, 'RIFF'); o.setUint32(4, 36 + n * 2, true); t(8, 'WAVEfmt '); o.setUint32(16, 16, true); o.setUint16(20, 1, true); o.setUint16(22, 1, true); o.setUint32(24, 16000, true); o.setUint32(28, 32000, true); o.setUint16(32, 2, true); o.setUint16(34, 16, true); t(36, 'data'); o.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) { const c = b[8 + (i >> 1)] >> (i & 1 ? 4 : 0) & 15, s = ST[x]; let d = s >> 3; if (c & 1) d += s >> 2; if (c & 2) d += s >> 1; if (c & 4) d += s; p = Math.max(-32768, Math.min(32767, p + (c & 8 ? -d : d))); x = Math.max(0, Math.min(88, x + IX[c & 7])); o.setInt16(44 + i * 2, p, true); }
    return new Blob([o.buffer], { type: 'audio/wav' });
  }
  /* 管理頁：聽和刪每個孩子的英文錄音。打開才讀目錄，按了才拿那一段 */
  let voAu = null;
  function voiceUi(u, box) {
    box.querySelectorAll('[data-vo]').forEach(el => { el.ontoggle = () => { if (el.open && !el.dataset.on) { el.dataset.on = 1; load(); } };
      const kid = el.dataset.vo, bd = el.querySelector('.vb'), load = async msg => {
        bd.innerHTML = '<p class="mut">讀取中…</p>'; let L; try { L = Object.entries(await voIdx(u.id, kid)).filter(([, v]) => v && ((v.f || 0) > (v.d || 0) || (v.l || 0) > (v.d || 0))).sort((a, b) => (b[1].l || 0) - (a[1].l || 0)); } catch (e) { bd.innerHTML = '<p class="err">讀不到錄音，請再試一次。</p>'; el.dataset.on = ''; return; }
        const btn = (k, v, w, n) => (v[w] || 0) > (v.d || 0) ? `<button class="w" data-pl="${esc(k)}" data-w="${w}">▶ ${n} ${md(v[w])}</button>` : '';
        bd.innerHTML = `${msg ? `<p class="okm" role="status">${esc(msg)}</p>` : ''}${L.length ? `${L.map(([k, v]) => `<div class="vt"><p lang="en"><b>${esc(v.s || k)}</b></p><div class="row">${btn(k, v, 'f', '第一次')}${v.l !== v.f ? btn(k, v, 'l', '最近一次') : ''}<button class="w" data-dl="${esc(k)}">刪除</button></div></div>`).join('')}<div class="row"><button class="w" data-dl="*">刪除這個孩子的全部錄音</button></div>` : '<p class="mut">還沒有錄音。</p>'}<p class="err" role="alert"></p>`;
        const err = t => { bd.querySelector('.err').textContent = t; };
        bd.onclick = async e => {
          const p = e.target.closest('[data-pl]'), d = e.target.closest('[data-dl]'); if (p) { voAu = voAu || new Audio(); try { const v = await voGet(u.id, kid, p.dataset.pl, p.dataset.w); if (!v) return err('這一段已經不在了。'); voAu.src = URL.createObjectURL(voWav(v.b)); await voAu.play(); err(''); } catch (x) { err('現在放不出來，請再按一次。'); } return; }
          if (!d) return; if (!d.dataset.sure) { d.dataset.sure = 1; d.textContent = d.dataset.dl === '*' ? '確定全部刪除？刪了就聽不到了' : '確定刪除？'; return; }
          let ks = [d.dataset.dl]; bd.querySelectorAll('button').forEach(b => (b.disabled = true)); d.textContent = '刪除中…'; if (d.dataset.dl === '*') try { ks = Object.entries(await voIdx(u.id, kid)).filter(([, v]) => v && Math.max(v.f || 0, v.l || 0) > (v.d || 0)).map(x => x[0]); } catch (x) { ks = L.map(x => x[0]); }
          try { for (const k of ks) { await fb.fs.deleteDoc(voDoc(u.id, `${kid}~${k}~f`)); await fb.fs.deleteDoc(voDoc(u.id, `${kid}~${k}~l`)); await fb.fs.setDoc(voDoc(u.id, `${kid}~idx`), { [k]: { d: Date.now() } }, { merge: true }); } await load(`刪好了 ${ks.length} 句。`); } catch (x) { await load(); err('有些沒有刪成功，請再試一次。'); }
        };
      };
    });
  }
  async function adminMore(u, box, days = 7, f = {}) {
    const { fs, db } = fb; box.innerHTML = '<p class="mut">讀取中…</p>';
    try {
      const kidsP = fs.getDocs(fs.collection(db, 'users', u.id, 'kids')); kidsP.catch(() => {}); // 孩子和紀錄一起讀，不用一個等一個
      const kidDocs = d => { const x = C.unzip(d.data().data); return { id: d.id, x, T: C.totals(x) }; };
      const since = useSince(days), logCol = fs.collection(db, 'users', u.id, 'log');
      const all = (await fs.getDocs(fs.where ? fs.query(logCol, fs.where('t', '>=', since), fs.orderBy('t', 'desc'), fs.limit(8000)) : fs.query(logCol, fs.orderBy('t', 'desc'), fs.limit(8000)))).docs.map(d => d.data());
      const kids = (await kidsP).docs.map(kidDocs);
      let logs = all.filter(l => l.kind !== 'play').sort((a, b) => b.t - a.t).slice(0, 30);
      if (logs.length < 10) logs = (await fs.getDocs(fs.query(logCol, fs.orderBy('t', 'desc'), fs.limit(60)))).docs.map(d => d.data()).filter(l => l.kind !== 'play').sort((a, b) => b.t - a.t).slice(0, 30);
      const plays = all.filter(l => l.kind === 'play' && l.t >= since && (+l.sec > 0 || (l.ev && l.ev.length)));
      const kl = kids.map(k => ({ id: k.id, name: k.x.name, emoji: k.x.emoji }));
      const paint = () => {
        box.innerHTML = `${kids.length ? `<h3>送金幣</h3>${kids.map(k => `<div class="gv" data-kid="${esc(k.id)}"></div>`).join('')}` : ''}<h3>使用時間</h3><div class="ubox">${useHtml(kl, plays, since, f)}</div><div class="row"><button class="w" data-older>看更早的紀錄（再往前 7 天，現在從 ${md(since)} 起）</button></div>
        <h3>孩子</h3>${kids.length ? `<table><tr><th>孩子</th><th>金幣</th><th>打開的遊戲</th></tr>${kids.map(({ id, x, T }) => `<tr><td>${avh(esc(x.emoji))} ${esc(x.name)}${x.pin ? ' 🔑' : ''}</td><td data-coins="${esc(id)}">${coinsTxt(T.kg, T.ph)}</td><td>${Object.keys((x.kg && x.kg.open) || {}).length}</td></tr>`).join('')}</table>` : '<p class="mut">還沒有孩子。</p>'}
        ${kids.length ? `<h3>英文錄音</h3>${kids.map(k => `<details class="oldlog" data-vo="${esc(k.id)}"><summary>${avh(esc(k.x.emoji || ''))} ${esc(k.x.name || '')} 的錄音</summary><div class="vb"></div></details>`).join('')}` : ''}
        <details class="oldlog"><summary>登入、選孩子、存金幣的紀錄</summary>${logs.length ? `<table><tr><th>時間</th><th>做了什麼</th><th>孩子</th><th>當時金幣</th></tr>${logs.map(l => `<tr><td>${when(l.t)}</td><td>${KIND[l.kind] || esc(l.kind)}</td><td>${avh(esc(l.kid))}</td><td>${coinsTxt(l.kg, l.ph)}</td></tr>`).join('')}</table>` : '<p class="mut">還沒有紀錄。</p>'}</details>`;
        giveUi(u, kids, box, () => adminMore(u, box, days, f)); voiceUi(u, box);
        box.querySelectorAll('[data-f]').forEach(s => s.onchange = () => { f = { ...f, [s.dataset.f]: s.value }; paint(); });
        box.querySelector('[data-older]').onclick = () => adminMore(u, box, days + 7, f);
      };
      paint();
    } catch (e) { box.innerHTML = '<p class="err">讀不到這個帳號的資料，請再試一次。</p>'; }
  }
  function kidView() {
    const d = j(docKey(kidId()), {}), T = C.totals(d);
    show(`<h2>現在是 ${avh(esc(d.emoji || ''))} ${esc(d.name || '')} 在玩</h2>${whoLine()}<p>金幣總共 💰 ${T.kg + C.AGES.reduce((n, a) => n + (T.ph[a] || 0), 0)}（學習遊戲樂園 ${T.kg}、Phonics ${C.AGES.reduce((n, a) => n + (T.ph[a] || 0), 0)}）</p><p class="mut" id="km">${kidTxt()}</p>
      <div class="row"><button class="g" id="sy">現在存一次</button><button class="w" id="sw">換人／新增孩子</button>${admBtn()}<button class="w" id="x">關閉</button></div>`);
    if ($('adm')) $('adm').onclick = goAdmin;
    $('x').onclick = close; $('sy').onclick = async () => { if (!(await needCloud('存檔中…', true))) return; await syncNow(true); kidView(); };
    $('sw').onclick = async () => { if (!(await needCloud('存檔中…', true))) return; try { await leaveKid(); } catch (e) { kidView(); } };
  }
  const kidMsg = () => { const e = panelOpen && root.getElementById('km'); if (e) e.innerHTML = kidTxt(); };
  const kidTxt = () => state === 'offline' ? '現在沒有網路，金幣先存在這台電腦，連上後會自動存進帳號。' : state === 'err' ? `剛剛沒有存成功，會再自動試，進度先留在這台。${syncErr === 'storage-full' ? '這台的儲存空間滿了，新的金幣還不能顯示，請先不要換人。' : ''}（代碼：${esc(syncErr)}）` : state === 'ok' ? '金幣已經存進帳號。' : '正在跟雲端對進度，先玩沒關係，金幣都留在這台。';

  /* 5) 什麼時候存：打開時、遊戲寫入金幣後幾秒、每 30 秒、離開頁面時 */
  let known, authReady, authDone = false, tm = null, wantAdmin = /^#kg-admin$/.test(location.hash); // 舊的管理頁網址會帶 #kg-admin 過來
  const soon = () => { clearTimeout(tm); tm = setTimeout(syncNow, 3000); };
  function start() {
    mount();
    known = loadFb().then(() => new Promise(res => { let first = true; fb.auth.onAuthStateChanged(fb.au, u => { user = u; w('cloud_acct', u ? (u.email || u.displayName || '') : null); authDone = true; if (!u) { setStatus(null); w('cloud_admin', null); meP = null; admin = false; famOut(); } pill(); if (first) { first = false; res(); } }); }));
    authReady = known.then(async () => {
        if (!user) { // 還沒登入：如果是剛從 Google 整頁登入回來，就完成登入；不然先把 Google 登入準備好
          const r = await pageBack();
          if (r && r.ok) { setTimeout(openPanel); return; } // 打開「誰在玩？」（不能在這裡等，openPanel 會等這一段做完）
          if (r) return signInView(r.msg);
          if (!IOS) warmUp(); return;
        }
        try { await me(); } catch (e) { meErr = true; pill(); return; }
        setTimeout(flushUse, 1500);
        if (wantAdmin && admin && !panelOpen) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} setTimeout(openPanel); }
        if (kidId()) return syncNow(true);
        if (status === 'approved' && !panelOpen) { let seen; try { seen = sessionStorage.getItem('kg_cloud_asked'); sessionStorage.setItem('kg_cloud_asked', '1'); } catch (e) {} if (!seen) openPanel(); } // 登入了還沒選孩子：打開一次「誰在玩？」
      }).catch(() => setState('offline'));
    if (wantAdmin && j('cloud_admin', null) && j('cloud_admin', null) === j('cloud_acct', '')) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} openPanel(); } // 管理頁的網址：先打開畫面再連
    window.addEventListener('storage', e => { if (GAME_KEYS.includes(e.key)) { soon(); pill(); } }); // 樂園框框裡的遊戲寫了金幣
    window.addEventListener('cloud-updated', () => pill());
    let lastC = coinsNow(); setInterval(() => { const c = coinsNow(); if (c !== lastC) { lastC = c; pill(); } }, 1500); // 同一頁的遊戲加減金幣時，右上角跟著變
    setInterval(() => { if (document.visibilityState === 'visible') { syncNow(); flushUse(); if (admin && Date.now() - lastCount > 300000) countPending(); } }, 30000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { syncNow(true); setTimeout(flushUse, 300); } });
    window.addEventListener('online', () => syncNow());
  }
  /* 小鎮一起玩：登入的小朋友在同一張地圖上看到彼此（town/main/players/{帳號}_{孩子}，只存名字、圖案、位置） */
  function townMe() { if (!fb || !user || status !== 'approved') return null; const id = kidId(); if (!id) return null; const d = j(docKey(id), null) || {}; return { pid: (user.uid + '_' + id).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 90), name: String(d.name || '').slice(0, 20), emoji: String(d.emoji || '🧒').slice(0, 8) }; }
  const townCol = () => fb.fs.collection(fb.db, 'town', 'main', 'players');
  function townJoin(cb) { if (!townMe()) return () => {}; try { return fb.fs.onSnapshot(fb.fs.query(townCol(), fb.fs.where('t', '>', Date.now() - 600000)), s => { const out = []; s.forEach(d => out.push(Object.assign({ id: d.id }, d.data()))); cb(out); }, () => cb(null)); } catch (e) { cb(null); return () => {}; } }
  function townMove(p) { const me = townMe(); if (!me) return; const n = v => Math.max(0, Math.min(99, Math.round((+v || 0) * 1000) / 1000)); if (p && p.hide) return fb.fs.setDoc(fb.fs.doc(townCol(), me.pid), { name: '', emoji: '', gx: 0, gy: 0, d: 'S', say: '', t: 0 }).catch(() => {}); /* 躲起來：t=0，別人看不到 */ const nick = String((p && p.nick) || '小朋友').replace(/[^\u4e00-\u9fffA-Za-z ]/g, '').slice(0, 10) || '小朋友', emo = String((p && p.emo) || '🧒').slice(0, 8); /* 只送暱稱，不送帳號名字 */ return fb.fs.setDoc(fb.fs.doc(townCol(), me.pid), { name: nick, emoji: emo, gx: n(p.gx), gy: n(p.gy), d: ['N', 'S', 'E', 'W'].includes(p.d) ? p.d : 'S', say: p.say === 'hi' ? 'hi' : '', t: Date.now() }).catch(() => {}); }
  /* 命運好好玩的家人名單：家長自己選了「存進帳號」才存。單獨放在 users/{帳號}/private/fate，跟孩子的存檔、紀錄分開，規則只讓本人讀寫（管理者帳號也讀不到） */
  const famRef = () => fb.fs.doc(fb.db, 'users', user.uid, 'private', 'fate');
  const famOut = () => { const s = j('kg_fate_fam', null); if (!s || !s.acc) return; let ch = 0; for (const k in s.acc) if (!s.acc[k].dirty) { delete s.acc[k]; ch = 1; } if (ch) w('kg_fate_fam', s); }; // 登出：這台留的帳號名單副本拿掉（還沒存上去的先留著）
  const famParse = s => { try { return s.exists() ? JSON.parse(s.data().data) : null; } catch (e) { return null; } };
  const fam = {
    state: () => (!authDone ? 'load' : !user ? 'out' : status === 'approved' ? 'ok' : status === 'blocked' ? 'off' : 'wait'),
    read: async () => famParse(await fb.fs.getDoc(famRef())),
    sync: async fn => { let out = null; await fb.fs.runTransaction(fb.db, async t => { const s = await t.get(famRef()), str = JSON.stringify(fn(famParse(s))); out = str; if (!s.exists() || s.data().data !== str) t.set(famRef(), { data: str, updated: Date.now() }); }); return JSON.parse(out); }
  };
  window.KGCloud = { syncNow, soon, open: () => openPanel(), fam, voice, town: { me: townMe, join: townJoin, move: townMove } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
