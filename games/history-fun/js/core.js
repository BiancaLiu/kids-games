/* 【core.js】共用：存檔、金幣、音效、朗讀、郵票、烏龜郵差久久、對話小框。
   存檔：過關紀錄放 kg_best（hs-…，雲端本來就會合併取最大），金幣加進 kg_coins，設定和「看過的郵票」放 kg_hist（只在這台）。 */
window.HS = window.HS || {};
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const cfg = () => obj(get('kg_hist', {})), setCfg = o => set('kg_hist', Object.assign(cfg(), o));
  const best = k => +obj(get('kg_best', {}))['hs-' + k] || 0;
  const num = v => Math.max(0, Math.trunc(+v || 0));
  const coins = () => { const P = obj(get('phx2', {})); return num(get('kg_coins', 0)) + ['6', '8', '11', '12'].reduce((t, a) => t + num((P[a] || {}).coins), 0); };
  /* 過關：第一次才給金幣 → 給了幾枚 */
  function done(k, star, pay) { const b = obj(get('kg_best', {})), id = 'hs-' + k, old = +b[id] || 0; if (star > old) { b[id] = star; set('kg_best', b); } if (!old && pay) { set('kg_coins', num(get('kg_coins', 0)) + pay); $$('.cn').forEach(c => (c.textContent = coins())); return pay; } return 0; }
  const seen = id => !!obj(cfg().seen)[id], see = id => { const s = obj(cfg().seen); if (!s[id]) { s[id] = 1; setCfg({ seen: s }); } };
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches, wait = ms => new Promise(r => setTimeout(r, still() ? Math.min(ms, 80) : ms));

  /* ---------- 音效 ---------- */
  let ac = null;
  function tone(q) {
    if (cfg().mute) return; try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); let t = ac.currentTime;
      for (const [f, d, type = 'triangle', v = .14] of q) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d); o.start(t); o.stop(t + d + .02); t += d * .8; }
    } catch (e) {}
  }
  const S = { tap: () => tone([[620, .06, 'sine', .08]]), tick: () => tone([[1500, .025, 'square', .025]]), ok: () => tone([[523, .1], [659, .1], [784, .2]]), no: () => tone([[330, .12, 'sine', .1], [294, .18, 'sine', .1]]), stamp: () => tone([[150, .09, 'square', .12], [90, .14, 'sine', .2]]), go: () => tone([[392, .08], [494, .08], [587, .08], [784, .22]]), win: () => tone([[523, .12], [659, .12], [784, .12], [1047, .34]]) };

  /* ---------- 朗讀：每一頁自己從頭念到尾，右上只有一顆按鈕 ----------
     錄好的聲音：voice/idx.js 給 HSV = { v 版本, k { 句子代號: [包, 從第幾個位元組, 多長] } }，voice/<包>.mp3 是好幾段 mp3 接在一起。還沒錄時不出聲，也不用裝置的聲音代替。 */
  const key = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
  const cln = s => String(s).replace(/<[^>]+>/g, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
  /* 長的話切成一小段一小段（一段一個錄音）：照句號、問號、驚嘆號切，太短的跟下一句接在一起 */
  const seg = s => { const o = []; let b = ''; for (const x of cln(s).match(/[^。！？]*[。！？]+[」』）]*|[^。！？]+$/g) || []) { b += x; if (b.replace(/[^\u4e00-\u9fff0-9]/g, '').length >= 9) { o.push(b.trim()); b = ''; } } if (b.trim()) { if (o.length && b.trim().length < 6) o[o.length - 1] += b; else o.push(b.trim()); } return o; };
  const V = { q: [], tok: 0, packs: {}, last: [], on: () => !!window.HSV, auto: () => !cfg().quiet, src: null };
  const VOX = location.hostname === 'biancaliu.github.io' ? '/kids-games-audio/games/history-fun/' : ''; // 朗讀檔在第二個網站（說明在 kids-games 的 README「朗讀檔放在哪裡」）；試玩版和自己電腦上用旁邊的資料夾
  const pack = p => V.packs[p] = V.packs[p] || fetch(`${VOX}voice/${p}.mp3?v=${HSV.v}`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(e => { delete V.packs[p]; throw e; });
  function hush() { V.tok++; try { V.src && V.src.stop(); } catch (e) {} V.src = null; V.busy = false; vbtn(); }
  async function speak(list) {
    hush(); const me = V.tok, L = [].concat(list).flatMap(seg).filter(Boolean); V.last = L; if (!V.on()) return true; V.busy = true; vbtn();
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      for (const s of L) { const at = HSV.k[key(s)]; if (!at) { console.warn('沒有錄音', s); continue; } const u = (await pack(at[0])).slice(at[1], at[1] + at[2]); if (me !== V.tok) return false; const buf = await new Promise((ok, no) => ac.decodeAudioData(u, ok, no)); if (me !== V.tok) return false; await new Promise(ok => { const n = ac.createBufferSource(); n.buffer = buf; n.connect(ac.destination); n.onended = ok; n.start(); V.src = n; }); if (me !== V.tok) return false; await new Promise(r => setTimeout(r, 280)); if (me !== V.tok) return false; }
    } catch (e) {} if (me === V.tok) { V.busy = false; vbtn(); } return me === V.tok;
  }
  const say = list => { V.last = [].concat(list).flatMap(seg).filter(Boolean); (HS.heard || (() => {}))(V.last); return V.auto() ? speak(list) : (hush(), Promise.resolve(true)); };
  const vbtn = () => { const b = $('#vo'); if (!b) return; b.innerHTML = V.busy ? IC.stop : IC.vol; b.setAttribute('aria-label', V.busy ? '停' : '念給我聽'); };
  const vtap = () => { if (V.busy) { hush(); setCfg({ quiet: 1 }); } else { setCfg({ quiet: 0 }); speak(V.last); } };
  document.addEventListener('visibilitychange', () => document.hidden && hush()); addEventListener('kgrest', hush);

  /* ---------- 小圖示 ---------- */
  const ic = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, sk = 'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
  const IC = { back: ic(`<path d="M15 5l-7 7l7 7" ${sk}/>`), next: ic(`<path d="M9 5l7 7l-7 7" ${sk}/>`), vol: ic(`<path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8.500a5 5 0 0 1 0 7M18.800 5.800a9 9 0 0 1 0 12.400" ${sk}/>`), stop: ic('<rect x="6" y="6" width="12" height="12" rx="2.500" fill="currentColor"/>'), link: ic(`<circle cx="5" cy="17" r="3" fill="currentColor"/><circle cx="19" cy="7" r="3" fill="currentColor"/><path d="M8 15Q12 6 16 7.500" ${sk} stroke-dasharray="1 4.500"/>`), find: ic(`<circle cx="10.500" cy="10.500" r="6.500" ${sk}/><path d="M15.500 15.500L21 21" ${sk}/>`), adult: ic(`<circle cx="8" cy="7" r="3.600" fill="currentColor"/><path d="M2 21v-4q0-5 6-5t6 5v4z" fill="currentColor"/><circle cx="18" cy="12" r="2.600" fill="currentColor"/><path d="M14.800 21v-2q0-3.600 3.200-3.600t3.600 3.600v2z" fill="currentColor"/>`), x: ic(`<path d="M6 6l12 12M18 6L6 18" ${sk}/>`), home: ic(`<path d="M3 12L12 4l9 8M6 10v10h12V10" ${sk}/>`), map: ic(`<path d="M3 6l6-2l6 2l6-2v14l-6 2l-6-2l-6 2zM9 4v14M15 6v14" ${sk}/>`), grid: ic(`<path d="M4 5h16M4 12h16M4 19h16M9 5v14M15 5v14" ${sk}/>`), ok: ic(`<path d="M5 13l5 5l9-11" ${sk}/>`), coin: ic('<circle cx="12" cy="12" r="9" fill="#f2b632"/><circle cx="12" cy="12" r="6" fill="none" stroke="#b67a10" stroke-width="1.800"/>'), up: ic(`<path d="M12 19V5M6 11l6-6l6 6" ${sk}/>`), hint: ic(`<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900q1 .8 1 2.100h5q0-1.300 1-2.100A6 6 0 0 0 12 3z" ${sk}/>`) };

  /* ---------- 地區 ---------- */
  const LANE = { tw: ['台灣', '#23875f', '#cdeadb'], cn: ['中國', '#c43a2c', '#f9d8d0'], jk: ['日本・韓國', '#c94b7c', '#fadbe7'], se: ['南亞・東南亞', '#c96d10', '#fde3c2'], me: ['西亞・北非', '#8a7010', '#f5eab8'], af: ['非洲', '#8b4a26', '#ecd8c6'], eu: ['歐洲', '#2c5fc0', '#d3e0f9'], us: ['北美洲', '#5c4ab8', '#dfd9f8'], la: ['中南美洲', '#0f7f7c', '#c9ecea'], oc: ['大洋洲', '#0f7fb5', '#cbebfa'] };

  /* ---------- 郵票：HS.stamp(事件, 選項) ---------- */
  const edge = (w, h, q = 4) => { let d = 'M0 0'; const nx = Math.round(w / (q * 2)), ny = Math.round(h / (q * 2)), sx = w / nx, sy = h / ny, a = (x, y) => `A${q * .5} ${q * .5} 0 0 0 ${x.toFixed(1)} ${y.toFixed(1)}`; const g = q * .5; for (let i = 0; i < nx; i++) d += `L${(i * sx + sx / 2 - g).toFixed(1)} 0${a(i * sx + sx / 2 + g, 0)}`; d += `L${w} 0`; for (let i = 0; i < ny; i++) d += `L${w} ${(i * sy + sy / 2 - g).toFixed(1)}${a(w, i * sy + sy / 2 + g)}`; d += `L${w} ${h}`; for (let i = nx; i > 0; i--) d += `L${(i * sx - sx / 2 + g).toFixed(1)} ${h}${a(i * sx - sx / 2 - g, h)}`; d += `L0 ${h}`; for (let i = ny; i > 0; i--) d += `L0 ${(i * sy - sy / 2 + g).toFixed(1)}${a(0, i * sy - sy / 2 - g)}`; return d + 'Z'; };
  const E1 = edge(72, 72), E2 = edge(72, 88), WAVY = '<g fill="none" stroke="#2b2a3a" stroke-width="1.600" opacity=".62"><circle cx="54" cy="56" r="13"/><circle cx="54" cy="56" r="9.500"/><path d="M6 50q5-4 10 0t10 0t10 0t6 0M6 56q5-4 10 0t10 0t10 0t6 0M6 62q5-4 10 0t10 0t10 0t6 0"/></g>';
  /* o.cap 下面要寫的字（年份）；o.mark 蓋過郵戳 */
  const stamp = (icon, lane, o = {}) => { const L = LANE[lane] || LANE.oc, h = o.cap ? 88 : 72; return `<svg class="stp" viewBox="-1 -1 75 ${h + 3}" aria-hidden="true"><path d="${o.cap ? E2 : E1}" transform="translate(1.500 1.500)" fill="#0b2a5533"/><path d="${o.cap ? E2 : E1}" fill="#fff"/><svg x="6" y="6" width="60" height="60" viewBox="0 0 64 64"><rect width="64" height="64" fill="${L[2]}"/>${HS.art(icon)}</svg>${o.cap ? `<text x="36" y="80.500" text-anchor="middle" font-size="${o.cap.length > 7 ? 9.500 : 11.500}" font-weight="700" fill="${L[1]}">${esc(o.cap)}</text>` : ''}${o.mark ? WAVY : ''}</svg>`; };

  /* ---------- 久久：背著郵包的老烏龜 ---------- */
  const jiu = (m = '') => `<svg class="jiu ${m}" viewBox="0 0 150 130" aria-hidden="true"><ellipse cx="72" cy="121" rx="58" ry="6" fill="#0b2a5522"/><path d="M26 112V96h16v18H30zM88 114V98h16v14l-3 4H91z" fill="#7fb36a"/><path d="M12 92Q2 94 4 102Q14 106 24 98z" fill="#7fb36a"/><path d="M16 98Q16 44 64 44T112 98Z" fill="#a8703a"/><path d="M16 98Q16 44 64 44T112 98Z" fill="none" stroke="#6d4420" stroke-width="3"/><path d="M50 50h28l8 20l-12 18H54L42 70zM42 70L20 74M54 88l-6 10M74 88l6 10M86 70l22 6" fill="none" stroke="#6d4420" stroke-width="3" stroke-linejoin="round"/><circle cx="64" cy="69" r="12" fill="#fff"/><path d="M64 61v8l6 4" fill="none" stroke="#e0402f" stroke-width="2.600" stroke-linecap="round"/><path d="M12 97h104q4 0 4 5t-5 5H14q-5 0-5-5t3-5" fill="#c98f52" stroke="#6d4420" stroke-width="2.600"/><path d="M104 100Q104 78 112 66l20 6q-4 20-10 32Z" fill="#8fc278"/><ellipse cx="124" cy="54" rx="21" ry="19" fill="#8fc278"/><g class="eyes"><circle cx="119" cy="52" r="4" fill="#23304f"/><circle cx="135" cy="52" r="4" fill="#23304f"/><circle cx="120.400" cy="50.600" r="1.300" fill="#fff"/><circle cx="136.400" cy="50.600" r="1.300" fill="#fff"/></g><path d="${m === 'no' ? 'M122 64q5-4 10 0' : 'M120 61q7 7 14 0'}" fill="none" stroke="#3f6a34" stroke-width="2.600" stroke-linecap="round"/><path d="M102 42Q104 20 126 22T147 42Q124 34 102 42Z" fill="#1d4fa3"/><path d="M118 42Q138 36 149 45Q136 47 118 42Z" fill="#12356f"/><circle cx="125" cy="30" r="4.500" fill="#f2b632"/><path d="M60 52L100 96" stroke="#e0402f" stroke-width="5"/><rect x="82" y="88" width="30" height="22" rx="4" fill="#e0402f"/><path d="M82 92l15 10l15-10" fill="none" stroke="#fff" stroke-width="2.400"/></svg>`;

  function toast(t) { let d = $('#toast'); if (!d) { d = document.createElement('div'); d.id = 'toast'; d.setAttribute('role', 'status'); document.body.appendChild(d); } d.textContent = t; d.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => (d.className = ''), 2600); }
  function confetti() { if (still()) return; const c = ['#e0402f', '#1d4fa3', '#f2b632', '#23875f', '#fff'], d = document.createElement('div'); d.className = 'conf'; d.innerHTML = Array.from({ length: 28 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${c[i % 5]};animation-delay:${Math.random() * .3}s;animation-duration:${1.2 + Math.random()}s"></i>`).join(''); document.body.appendChild(d); setTimeout(() => d.remove(), 2600); }
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  /* 上面那一條：左邊返回、中間標題、右邊朗讀和金幣 */
  const bar = (t, home) => `<header class="bar"><button class="ib" id="bk" aria-label="${home ? '離開' : '上一頁'}">${home ? IC.home : IC.back}</button><h1>${t}</h1>${V.on() ? `<button class="ib" id="vo" aria-label="念給我聽">${IC.vol}</button>` : ''}<span class="coin">${IC.coin}<b class="cn">${coins()}</b></span><span id="kg-cloud-slot"></span></header>`;
  const page = (cls, html, back) => { hush(); document.body.className = cls; $('#app').innerHTML = html; const b = $('#bk'); if (b) b.onclick = () => { S.tap(); back(); }; const v = $('#vo'); if (v) v.onclick = vtap; scrollTo(0, 0); };
  Object.assign(HS, { $, $$, esc, fmt, get, set, cfg, setCfg, best, done, coins, seen, see, R, mix, still, wait, S, V, key, cln, seg, say, hush, IC, LANE, stamp, jiu, toast, confetti, bar, page });
})();
