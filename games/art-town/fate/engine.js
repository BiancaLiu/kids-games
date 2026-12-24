/* 【fate/engine.js】命運好好玩：怎麼算（八字六柱、紫微、人類圖、星盤、生肖、靈數、九星、馬雅曆）；只有計算，沒有畫面 */
/* 太陽、月亮、行星的位置用 fate/sky-lib.js（Astronomy Engine，MIT）。生日只在這台裝置裡算，不傳出去。
   有好幾種算法的地方：
   - 一天從哪裡開始：預設晚上 11 點（子時）就算隔天；zi:'mid' 改成半夜 12 點才換日
   - 時間：先扣掉日光節約時間；solar:true 再依出生地經度和太陽換成「真太陽時」
   - 紫微閏月：15 日以前算上個月，16 日以後算下個月；四化：庚年用太陽、武曲、太陰、天同 */
const FTE = (() => {
  const A = window.Astronomy, md = (a, n) => ((a % n) + n) % n;
  const GAN = '甲乙丙丁戊己庚辛壬癸', ZHI = '子丑寅卯辰巳午未申酉戌亥';
  /* ---------- 日期 ---------- */
  const jdn = (y, m, d) => { const t = new Date(0); t.setUTCFullYear(y, m - 1, d); return Math.round(t.getTime() / 864e5) + 2440588; };
  const fromJdn = j => { const t = new Date((j - 2440588) * 864e5); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };
  const DTF = {};
  function offAt(zone, ms) { // 這個地方在那一刻比格林威治快幾分鐘（瀏覽器內建各國的歷史時區）
    const f = DTF[zone] = DTF[zone] || new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', era: 'short' });
    const p = {}; for (const x of f.formatToParts(new Date(ms))) p[x.type] = x.value;
    return Math.round((Date.UTC(+p.year, p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - Math.floor(ms / 1000) * 1000) / 6e4);
  }
  function toUtc(zone, y, m, d, h, mi) { const w = Date.UTC(y, m - 1, d, h, mi); let o = offAt(zone, w); o = offAt(zone, w - o * 6e4); return [w - o * 6e4, o]; }
  function stdOff(zone, y, o) { // 扣掉日光節約時間以後的時差
    if (zone === 'Asia/Taipei') return 480; // 台灣：1937～1945 用過快一小時的時間，也一起換回現在的時間
    return Math.min(o, offAt(zone, Date.UTC(y, 0, 2)), offAt(zone, Date.UTC(y, 6, 2)));
  }
  const at = ms => A.MakeTime(new Date(ms));
  /* ---------- 天上的位置（黃經，當天的春分點） ---------- */
  const sunLon = ms => A.SunPosition(at(ms)).elon;
  const BODIES = ['Sun', 'Earth', 'Moon', 'NNode', 'SNode', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  const ecl = (v, t) => A.SphereFromVector(A.RotateVector(A.Rotation_EQJ_ECT(t), v)).lon;
  function node(t) { // 月亮軌道和黃道相交的地方（真北交點）
    const s = A.RotateState(A.Rotation_EQJ_ECT(t), A.GeoMoonState(t)), hx = s.y * s.vz - s.z * s.vy, hy = s.z * s.vx - s.x * s.vz;
    return md(Math.atan2(hx, -hy) * 180 / Math.PI, 360);
  }
  function sky(ms) {
    const t = at(ms), o = {}; o.Sun = A.SunPosition(t).elon; o.Earth = md(o.Sun + 180, 360); o.Moon = md(A.EclipticGeoMoon(t).lon, 360); o.NNode = node(t); o.SNode = md(o.NNode + 180, 360);
    for (const b of BODIES.slice(5)) o[b] = md(ecl(A.GeoVector(b, t, true), t), 360); return o;
  }
  function angles(ms, lat, lon) { // 上升點、天頂
    const t = at(ms), e = A.e_tilt(t).tobl * Math.PI / 180, th = md(A.SiderealTime(t) * 15 + lon, 360) * Math.PI / 180, p = lat * Math.PI / 180;
    const asc = Math.atan2(Math.cos(th), -(Math.sin(th) * Math.cos(e) + Math.tan(p) * Math.sin(e))), mc = Math.atan2(Math.sin(th), Math.cos(th) * Math.cos(e));
    return { asc: md(asc * 180 / Math.PI, 360), mc: md(mc * 180 / Math.PI, 360) };
  }
  /* ---------- 節氣 ---------- */
  const TCACHE = {};
  const termMs = (y, k) => { // 西元 y 年的第 k 個「節」（0 小寒、1 立春、2 驚蟄…11 大雪）是哪一刻
    const id = y + ':' + k; if (TCACHE[id]) return TCACHE[id];
    const r = A.SearchSunLongitude(md(285 + 30 * k, 360), at(Date.UTC(y, k, 1)), 20); return TCACHE[id] = r.date.getTime();
  };
  /* ---------- 農曆（1900～2100）：每年一個數字：閏月大小、12 個月大小、閏幾月 ---------- */
  const LT = '11d4 n4w 1aa8 zad jw0 xio 2c84 h40 zv4 10v6 n4w 174m z80 wj4 2b3p 8gg h4g i1e 1768 2omf 1a1s 15jk 15n9 wo0 8kg 2ct0 lkw 1ac0 1cbm 1a1s l0m gc0 wog 282t zvk lkw 21w3 n0w 2dkn xf4 gc0 1upi xqo h40 2lp0 10sg zo0 160i xg0 xqv ggw xqo 2co5 i00 174g 2otf 1600 hnc xgw gv4 h92 y8g lk0 n6c 1aa8 jvk jxv xio yav h40 1028 10yt zs0 z80 zas wj4 xq0 8gg h5c 1wgm 1768 16w0 1a38 15jk 197e wo0 8kg 9cm llc 1ac0 1cf9 1a1s 15k0 gdf wog y94 alc llc 102d n0w ks0 xis gc0 wq8 xr6 h40 17pz 10sg zo0 1645 xg0 gcw gyc xu8 10vd ie8 174g 2oiu 1600 13rk xk4 gv4 xu8 yaq lk0 ndi mkw jw0 k1h 141c gww h5v 1028 1cff zs0 z80 2jsm wj4 er4 8mt hxs 102o 176q 16w0 1aaf 15jk wnk 2b4l ew0 i1c 204j 1aq8 1d7s 1a1s 15k0 1una wog fa8 1pas n68 n0w n1v ks0 xpz gc0 wq8 xwl h40 100g 10v8 zog 16xk xg0 gcw h5i xu8 hwg ifo 174g 1600 1977 13s0 14h3 gv4 xu8 2crp lk0 1aa8 mn8 kog ku0 er4 gxc 1vfq 102o n4w 10lw zm8 xbk wky er4'.split(' ').map(x => parseInt(x, 36)), L0 = jdn(1900, 1, 31);
  const lyMonths = y => { const v = LT[y - 1900], lp = v & 15, o = []; for (let m = 1; m <= 12; m++) { o.push([m, 0, v >> (m + 3) & 1 ? 30 : 29]); if (m === lp) o.push([m, 1, v >> 16 ? 30 : 29]); } return o; };
  const LY = (() => { const o = [L0]; for (let y = 1900; y <= 2100; y++) o.push(o[y - 1900] + lyMonths(y).reduce((n, x) => n + x[2], 0)); return o; })(); // 每年正月初一
  function lunar(j) { if (j < L0 || j >= LY[201]) return null; let i = 0; while (LY[i + 1] <= j) i++; let r = j - LY[i]; for (const [m, lp, n] of lyMonths(1900 + i)) { if (r < n) return { y: 1900 + i, m, leap: lp, d: r + 1, n }; r -= n; } return null; }
  const newYear = y => fromJdn(LY[y - 1900]);
  /* ---------- 干支 ---------- */
  const gz = i => ({ i: md(i, 60), g: md(i, 10), z: md(i, 12) }), gzOf = (g, z) => { for (let i = g; i < 60; i += 10) if (i % 12 === z) return gz(i); return null; };
  const gzName = p => GAN[p.g] + ZHI[p.z];
  const elG = g => g >> 1, elZ = z => [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4][z]; // 0 木 1 火 2 土 3 金 4 水
  const HID = [[9], [5, 9, 7], [0, 2, 4], [1], [4, 1, 9], [2, 6, 4], [3, 5], [5, 3, 1], [6, 8, 4], [7], [4, 7, 3], [8, 0]]; // 地支裡面藏的天干（第一個是主氣）
  /* 十神：0 比肩 1 劫財 2 食神 3 傷官 4 偏財 5 正財 6 七殺 7 正官 8 偏印 9 正印 */
  const ten = (me, x) => md(elG(x) - elG(me), 5) * 2 + ((me ^ x) & 1);
  const yearGz = y => gz(y - 4);
  function yearOf(ms, y) { return ms >= termMs(y, 1) ? y : y - 1; } // 八字的一年從立春開始
  const monthGz = (yg, k) => { const g = (yg % 5) * 2 + 2 + k; return gzOf(md(g, 10), md(2 + k, 12)); }; // k：0 寅月…11 丑月

  /* b = { y, m, d, h, mi, noHour, zone, lat, lon, sex: 'm'|'f'|'' , zi: 'late'|'mid', solar } */
  function base(b) {
    const h = b.noHour ? 12 : b.h, mi = b.noHour ? 0 : b.mi, [utc, off] = toUtc(b.zone, b.y, b.m, b.d, h, mi), so = stdOff(b.zone, b.y, off);
    let loc = utc + so * 6e4; // 排盤用的當地時間
    if (b.solar && !b.noHour) { const t = at(utc), eq = A.Equator('Sun', t, new A.Observer(b.lat, b.lon, 0), true, true), ha = md(A.SiderealTime(t) + b.lon / 15 - eq.ra + 12, 24), day0 = Math.floor((utc + b.lon * 240e3) / 864e5) * 864e5, c = day0 + ha * 36e5, near = [c - 864e5, c, c + 864e5].sort((p, q) => Math.abs(p - utc - b.lon * 240e3) - Math.abs(q - utc - b.lon * 240e3))[0]; loc = near; }
    const L = new Date(loc), H = L.getUTCHours(), M = L.getUTCMinutes(), j0 = jdn(L.getUTCFullYear(), L.getUTCMonth() + 1, L.getUTCDate());
    const late = !b.noHour && H === 23, jDay = late && b.zi !== 'mid' ? j0 + 1 : j0;
    return { utc, off, std: so, dst: off - so, loc, H, M, j0, jDay, late, hz: b.noHour ? null : Math.floor((H + 1) / 2) % 12, noHour: !!b.noHour };
  }
  function bazi(b, B = base(b)) {
    const Y = yearOf(B.utc, b.y), yp = yearGz(Y), k = Math.floor(md(sunLon(B.utc) - 315, 360) / 30), mp = monthGz(yp.g, k), dp = gz(B.jDay + 49);
    const hd = B.late && b.zi === 'mid' ? gz(dp.i + 1) : dp, hp = B.hz == null ? null : gzOf(md((hd.g % 5) * 2 + B.hz, 10), B.hz), P = [yp, mp, dp, hp];
    const cnt = [0, 0, 0, 0, 0]; for (const p of P) if (p) { cnt[elG(p.g)]++; cnt[elZ(p.z)]++; }
    const o = { Y, P, k, me: dp.g, cnt, B, tai: gzOf(md(mp.g + 1, 10), md(mp.z + 3, 12)) };
    if (hp) { const a = md(mp.z - 2, 12) + 1, c = md(hp.z - 2, 12) + 1; let s = a + c; s = (s >= 14 ? 26 : 14) - s; o.ming = gzOf(md((yp.g % 5) * 2 + 2 + s - 1, 10), md(s + 1, 12)); } // 命宮（子平）
    if (b.sex) { // 大運：到下一個（或上一個）節的時間，3 天換 1 歲
      const fw = (yp.g % 2 === 0) === (b.sex === 'm'), kk = k + 1, ms1 = termMs(Y + (kk >= 12 ? 1 : 0), kk % 12), n = k + 2, ms2 = termMs(Y + (n >= 12 ? 1 : 0), n % 12);
      const days = Math.abs((fw ? ms2 : ms1) - B.utc) / 864e5, yrs = days / 3, st = B.utc + yrs * 365.2422 * 864e5; o.run = { fw, yrs, start: st, list: [] };
      for (let i = 0; i < 9; i++) { const t0 = st + i * 10 * 365.2422 * 864e5; o.run.list.push({ p: gz(mp.i + (fw ? 1 : -1) * (i + 1)), t0, y0: new Date(t0).getUTCFullYear(), a0: yrs + i * 10 }); }
    }
    return o;
  }
  const runAt = (o, ms) => (o.run ? o.run.list.filter(r => r.t0 <= ms).pop() || null : null);
  /* 流年的 12 個流月（節氣月）：k 0 寅月（立春）…11 丑月 */
  const flowMonths = y => { const yp = yearGz(y), o = []; for (let k = 0; k < 12; k++) { const kk = k + 1; o.push({ k, p: monthGz(yp.g, k), t0: termMs(y + (kk >= 12 ? 1 : 0), kk % 12), t1: termMs(y + (kk + 1 >= 12 ? 1 : 0), (kk + 1) % 12) }); } return o; };

  /* ---------- 紫微斗數 ---------- */
  const ZW = ['紫微', '天機', '太陽', '武曲', '天同', '廉貞', '天府', '太陰', '貪狼', '巨門', '天相', '天梁', '七殺', '破軍'];
  const PAL = ['命宮', '兄弟', '夫妻', '子女', '財帛', '疾厄', '遷移', '僕役', '官祿', '田宅', '福德', '父母'];
  const HUA = { 0: '廉貞 破軍 武曲 太陽', 1: '天機 天梁 紫微 太陰', 2: '天同 天機 文昌 廉貞', 3: '太陰 天同 天機 巨門', 4: '貪狼 太陰 右弼 天機', 5: '武曲 貪狼 天梁 文曲', 6: '太陽 武曲 太陰 天同', 7: '巨門 太陽 文曲 文昌', 8: '天梁 紫微 左輔 武曲', 9: '破軍 巨門 太陰 貪狼' };
  const hua = g => HUA[g].split(' ');
  function ziwei(b, B = base(b), hz = B.hz) {
    if (hz == null) return null; const L = lunar(B.jDay); if (!L) return null;
    const m = L.leap && L.d > 15 ? L.m + 1 : L.m, M = md(m - 1, 12), yp = yearGz(L.y), g = yp.g, z = yp.z, d = L.d;
    const ming = md(2 + M - hz, 12), body = md(2 + M + hz, 12), stemOf = q => md((g % 5) * 2 + 2 + md(q - 2, 12), 10);
    const mg = stemOf(ming); let s = (mg >> 1) + 1 + [1, 1, 2, 2, 3, 3][ming % 6]; if (s > 5) s -= 5; const ju = [0, 3, 4, 2, 6, 5][s]; // 木三 金四 水二 火六 土五
    let q = Math.ceil(d / ju), x = q * ju - d, zp = md(2 + q - 1 + (x % 2 ? -x : x), 12), tf = md(4 - zp, 12);
    const at2 = Array.from({ length: 12 }, () => []), aux = Array.from({ length: 12 }, () => []), put2 = (n, p) => at2[md(p, 12)].push(n), pa = (n, p) => aux[md(p, 12)].push(n);
    [['紫微', 0], ['天機', -1], ['太陽', -3], ['武曲', -4], ['天同', -5], ['廉貞', -8]].forEach(([n, i]) => put2(n, zp + i));
    [['天府', 0], ['太陰', 1], ['貪狼', 2], ['巨門', 3], ['天相', 4], ['天梁', 5], ['七殺', 6], ['破軍', 10]].forEach(([n, i]) => put2(n, tf + i));
    pa('文昌', 10 - hz); pa('文曲', 4 + hz); pa('左輔', 4 + M); pa('右弼', 10 - M);
    const [ku, yu] = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [6, 2], [3, 5], [3, 5]][g]; pa('天魁', ku); pa('天鉞', yu);
    const lu = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0][g]; pa('祿存', lu); pa('擎羊', lu + 1); pa('陀羅', lu - 1);
    const gp = z % 4; pa('火星', [2, 3, 1, 9][gp] + hz); pa('鈴星', [10, 10, 3, 10][gp] + hz); pa('地劫', 11 + hz); pa('地空', 11 - hz); pa('天馬', [2, 11, 8, 5][gp]);
    const H = hua(g), pals = [];
    const fw = b.sex ? (g % 2 === 0) === (b.sex === 'm') : null;
    for (let i = 0; i < 12; i++) { const p = md(ming - i, 12), st = fw == null ? null : ju + 10 * md(fw ? p - ming : ming - p, 12); pals.push({ i, n: PAL[i], z: p, g: stemOf(p), main: at2[p], aux: aux[p], age: st == null ? null : [st, st + 9], body: p === body }); }
    const hs = H.map((n, i) => ({ n, h: '祿權科忌'[i], p: pals.find(p => p.main.includes(n) || p.aux.includes(n)) }));
    return { L, m, yp, ming, body, ju, juN: { 2: '水二局', 3: '木三局', 4: '金四局', 5: '土五局', 6: '火六局' }[ju], pals, hua: hs, hz, byZ: q2 => pals.find(p => p.z === q2) };
  }
  /* 流年命宮＝那一年地支所在的宮；流月：流年命宮逆數到出生月、再順數到出生時辰＝正月（斗君），之後一個月一宮 */
  function zwFlow(c, y, lm) { const yp = yearGz(y), yy = c.byZ(yp.z), dou = md(yp.z - (c.m - 1) + c.hz, 12), mg = md((yp.g % 5) * 2 + 2 + lm - 1, 10); return { year: yy, yhua: huaAt(c, yp.g), month: c.byZ(md(dou + lm - 1, 12)), mhua: huaAt(c, mg), dou, mg }; }
  const huaAt = (c, g) => hua(g).map((n, i) => ({ n, h: '祿權科忌'[i], p: c.pals.find(p => p.main.includes(n) || p.aux.includes(n)) }));

  /* ---------- 人類圖 ---------- */
  const WHEEL = [41, 19, 13, 49, 30, 55, 37, 63, 22, 36, 25, 17, 21, 51, 42, 3, 27, 24, 2, 23, 8, 20, 16, 35, 45, 12, 15, 52, 39, 53, 62, 56, 31, 33, 7, 4, 29, 59, 40, 64, 47, 6, 46, 18, 48, 57, 32, 50, 28, 44, 1, 43, 14, 34, 9, 5, 26, 11, 10, 58, 38, 54, 61, 60];
  const gate = lon => { const x = md(lon - 302, 360) / 5.625, i = Math.floor(x); return { g: WHEEL[i], l: Math.floor((x - i) * 6) + 1 }; };
  const CEN = { head: [64, 61, 63], ajna: [47, 24, 4, 17, 11, 43], throat: [62, 23, 56, 35, 12, 45, 33, 8, 31, 20, 16], g: [1, 13, 25, 46, 2, 15, 10, 7], heart: [21, 40, 26, 51], spleen: [48, 57, 44, 50, 32, 28, 18], sacral: [34, 5, 14, 29, 59, 9, 3, 42, 27], solar: [6, 37, 30, 55, 49, 22, 36], root: [53, 60, 52, 19, 39, 41, 58, 38, 54] };
  const GC = {}; for (const c in CEN) for (const g of CEN[c]) GC[g] = c;
  const CH = '1-8 2-14 3-60 4-63 5-15 6-59 7-31 9-52 10-20 10-34 10-57 11-56 12-22 13-33 16-48 17-62 18-58 19-49 20-34 20-57 21-45 23-43 24-61 25-51 26-44 27-50 28-38 29-46 30-41 32-54 34-57 35-36 37-40 39-55 42-53 47-64'.split(' ').map(s => s.split('-').map(Number));
  function hdFrom(P, D) {
    const on = new Set([...Object.values(P), ...Object.values(D)].map(x => x.g)), ch = CH.filter(([a, b2]) => on.has(a) && on.has(b2)), def = new Set(ch.flatMap(([a, b2]) => [GC[a], GC[b2]]));
    const reach = from => { const seen = new Set(from.filter(c => def.has(c))), q = [...seen]; while (q.length) { const c = q.shift(); for (const [a, b2] of ch) { const x = GC[a], y = GC[b2]; for (const [u, v] of [[x, y], [y, x]]) if (u === c && !seen.has(v)) { seen.add(v); q.push(v); } } } return seen; };
    const mt = reach(['sacral', 'heart', 'solar', 'root']).has('throat');
    const type = !def.size ? 'R' : def.has('sacral') ? (mt ? 'MG' : 'G') : mt ? 'M' : 'P';
    const auth = !def.size ? 'moon' : def.has('solar') ? 'solar' : def.has('sacral') ? 'sacral' : def.has('spleen') ? 'spleen' : def.has('heart') ? 'heart' : def.has('g') && reach(['g']).has('throat') ? 'self' : 'mind';
    let grp = 0; const left = new Set(def); while (left.size) { grp++; for (const c of reach([[...left][0]])) left.delete(c); }
    return { P, D, gates: on, ch, def, type, auth, prof: P.Sun.l + '/' + D.Sun.l, grp };
  }
  function design(ms) { const want = md(sunLon(ms) - 88, 360); let t = ms - 89.3 * 864e5; for (let i = 0; i < 8; i++) { const e = md(want - sunLon(t) + 180, 360) - 180; t += e / .98564736 * 864e5; if (Math.abs(e) < 1e-7) break; } return t; } // 出生前，太陽在 88 度以前的那一刻
  const gates = ms => { const s = sky(ms), o = {}; for (const b of BODIES) o[b] = gate(s[b]); return o; };
  const humanDesign = ms => { const dm = design(ms); return Object.assign(hdFrom(gates(ms), gates(dm)), { dm }); };

  /* ---------- 其他 ---------- */
  const digits = n => String(n).split('').reduce((a, c) => a + +c, 0), red = (n, keep = true) => { while (n > 9 && !(keep && (n === 11 || n === 22 || n === 33))) n = digits(n); return n; };
  const lifeNo = (y, m, d) => { const sum = digits(y) + digits(m) + digits(d); return { sum, n: red(sum), r: red(sum, false) }; }; // 西元生日每個數字全部加起來
  const yearNo = (m, d, y) => red(digits(m) + digits(d) + digits(y), false), monthNo = (m, d, y, mm) => red(yearNo(m, d, y) + mm, false);
  const nine = Y => 9 - md(Y - 2, 9); // 九星：一年一顆，從立春換
  const maya = j => ({ num: md(j - 584283 + 3, 13) + 1, sign: md(j - 584283 + 19, 20), n: md(j - 584283 + 159, 260) + 1 });
  /* 不知道時辰：一整天掃過去，看人類圖、月亮星座會不會變 */
  function dayScan(b) { // 每 6 小時真的算一次，中間用比例補（一天裡行星走得很平均）
    const [t0] = toUtc(b.zone, b.y, b.m, b.d, 0, 0), T = {}, PF = {}, MO = {}, N = 48, KN = 4, at3 = f => Array.from({ length: KN + 1 }, (_, i) => f(t0 + i * 864e5 / KN)), PS = at3(sky), DS = at3(ms => sky(design(ms)));
    const mixAt = (S, x) => { const i = Math.min(KN - 1, Math.floor(x * KN)), f = x * KN - i, o = {}; for (const k of BODIES) { const d = md(S[i + 1][k] - S[i][k] + 180, 360) - 180; o[k] = md(S[i][k] + d * f, 360); } return o; }, G = s => { const o = {}; for (const k of BODIES) o[k] = gate(s[k]); return o; };
    for (let i = 0; i < N; i++) { const p = mixAt(PS, (i + .5) / N), h = hdFrom(G(p), G(mixAt(DS, (i + .5) / N))), mo = Math.floor(p.Moon / 30); T[h.type] = (T[h.type] || 0) + 1; PF[h.prof] = (PF[h.prof] || 0) + 1; MO[mo] = (MO[mo] || 0) + 1; }
    const top = o => Object.entries(o).sort((a, c) => c[1] - a[1]).map(([k, n]) => [k, Math.round(n / N * 100)]); return { type: top(T), prof: top(PF), moon: top(MO) };
  }
  return { GAN, ZHI, ZW, PAL, CEN, CH, GC, WHEEL, BODIES, md, jdn, fromJdn, offAt, toUtc, sunLon, sky, angles, termMs, lunar, lyMonths, newYear, gz, gzName, elG, elZ, HID, ten, yearGz, monthGz, yearOf, base, bazi, runAt, flowMonths, ziwei, zwFlow, huaAt, gate, humanDesign, hdFrom, design, digits, lifeNo, yearNo, monthNo, nine, maya, dayScan };
})();
