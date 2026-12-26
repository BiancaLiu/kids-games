/* 學習遊戲樂園：玩 30 分鐘休息 20 分鐘（全站共用，Phonics 單字樂園除外）
   放在 /kids-games/rest/rest.js，樂園首頁、每個遊戲頁、Phonics、繪本、國語生字都載入同一支。
   - 三個網站同一個網域，localStorage 共用，所以不管開哪一頁、開幾個分頁，時間都算在一起
   - 只算「畫面看得到、而且最近 5 分鐘內有點或按」的時間；同時開兩頁不會算兩倍
   - 休息結束時間存成時鐘時間：關掉、重新整理、換頁都照樣倒數，不會跳過
   - 離開網站超過 20 分鐘（沒有任何一頁在算時間），回來就當作已經休息過，重新算 20 分鐘
   - 在樂園的遊戲框（iframe）裡不畫畫面，交給外面的樂園首頁畫；裡面只負責停聲音、擋鍵盤
   - 只存在這台裝置，不跟帳號雲端走 */
(function () {
  if (window.KGRest) return;
  var KEY = 'kg_rest', ACT = 'kg_rest_act';
  var CFG = { play: 30 * 60e3, rest: 20 * 60e3, warn: 60e3, idle: 5 * 60e3, maxGap: 5e3 };
  var mem = {};
  function get(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return mem[k] || null; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mem[k] = v; } }
  function load() { var s = get(KEY); if (!s || typeof s !== 'object') s = {}; s.used = +s.used || 0; s.tick = +s.tick || 0; s.until = +s.until || 0; s.warned = !!s.warned; return s; }

  /* 有沒有在外層樂園首頁裡（同網域、外層也有 KGRest 而且會畫畫面） */
  function inHost() { try { return window.parent !== window && !!(window.parent.KGRest && window.parent.KGRest.ui); } catch (e) { return false; } }
  var ui = !inHost();

  /* 最後一次點或按的時間（各頁共用），每 5 秒最多寫一次 */
  var lastActW = 0;
  function act() { var n = Date.now(); if (n - lastActW > 5e3) { lastActW = n; put(ACT, n); } }
  ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function (t) { addEventListener(t, act, { capture: true, passive: true }); });
  act();

  var locked = false, warnShown = false;

  /* 唯一的豁免規則：Phonics 單字樂園（含英文繪本、拼字遊戲）不計時、不提醒休息、不鎖畫面。
     所以休息畫面的「📚 去讀英文繪本」按鈕點進去後，休息時間也能讀繪本，回到別的遊戲才又顯示休息。
     直接開 Phonics 頁，或在樂園首頁的遊戲框裡開 Phonics，都算。
     這段時間不加進其他遊戲的 30 分鐘，也不更新計時點；回到別的遊戲時照原本剩下的時間接著算。 */
  var PH = /\/phonics-word-game\//;
  function exempt() {
    try {
      if (PH.test(location.pathname)) return true;
      var f = document.getElementById('frame'), pl = document.getElementById('player');
      if (f && pl && !pl.hidden) {
        if (PH.test(f.getAttribute('src') || '')) return true;
        try { if (PH.test(f.contentWindow.location.pathname)) return true; } catch (e) {}
      }
    } catch (e) {}
    return false;
  }

  function step() {
    if (exempt()) { setLock(false); hideWarn(); return; }
    var now = Date.now(), s = load(), changed = false;
    if (s.until) {
      if (now < s.until) { setLock(true, s.until - now); if (now - s.tick > 1e3) { s.tick = now; put(KEY, s); } return; }
      s.until = 0; s.used = 0; s.warned = false; s.tick = now; changed = true; done();
    }
    setLock(false);
    var seen = document.visibilityState !== 'hidden';
    var a = +get(ACT) || 0;
    if (seen && now - a < CFG.idle) {
      var gap = now - s.tick;
      if (s.tick && gap >= CFG.rest) { s.used = 0; s.warned = false; }      // 離開夠久＝已經休息過
      else if (gap > 0 && gap <= CFG.maxGap) s.used += gap;                 // 別的分頁剛算過就只補差額
      s.tick = now; changed = true;
      if (s.used >= CFG.play) { s.until = now + CFG.rest; s.len = CFG.rest; s.used = 0; s.warned = false; put(KEY, s); setLock(true, CFG.rest); return; }
      if (CFG.play - s.used <= CFG.warn) { if (!s.warned) { s.warned = true; } warn(CFG.play - s.used); }
      else hideWarn();
    }
    if (changed) put(KEY, s);
  }

  /* ---------- 畫面 ---------- */
  var CSS = '#kgr,#kgw,#kgd{font-family:"Noto Sans TC","Fredoka",system-ui,sans-serif;box-sizing:border-box}#kgr *,#kgw *,#kgd *{box-sizing:border-box}' +
    '#kgr{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;padding:20px;overflow:auto;' +
    'background:radial-gradient(circle at 20% 15%,#fff3c4 0,transparent 40%),radial-gradient(circle at 85% 85%,#d8f3ff 0,transparent 45%),linear-gradient(160deg,#c9f2d6,#bfe6ff);color:#22324a;touch-action:none;user-select:none;-webkit-user-select:none}' +
    '#kgr .box{max-width:460px;width:100%;text-align:center}' +
    '#kgr .ani{font-size:96px;line-height:1;display:inline-block;animation:kgrb 2.4s ease-in-out infinite}' +
    '@keyframes kgrb{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-12px) rotate(4deg)}}' +
    '#kgr h2{margin:10px 0 0;font-size:30px;font-weight:900}#kgr .en{font-family:"Fredoka",system-ui,sans-serif;font-size:17px;color:#3f5a7a;font-weight:600}' +
    '#kgr .ring{position:relative;width:200px;height:200px;margin:16px auto 10px}#kgr .ring svg{width:100%;height:100%;transform:rotate(-90deg)}' +
    '#kgr .ring .t{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}' +
    '#kgr .ring b{font:700 46px/1 "Fredoka",system-ui,sans-serif;letter-spacing:1px}#kgr .ring small{font-size:14px;color:#3f5a7a;margin-top:4px}' +
    '#kgr .tip{background:#fff;border-radius:22px;padding:16px 18px;box-shadow:0 8px 24px rgba(30,80,120,.12);display:flex;gap:14px;align-items:center;text-align:left;min-height:96px}' +
    '#kgr .tip .e{font-size:44px;flex:none}#kgr .tip p{margin:0;font-size:19px;font-weight:700;line-height:1.45}#kgr .tip .en{display:block;font-size:15px;margin-top:2px}' +
    '#kgr .note{margin:14px 0 0;font-size:14px;color:#3f5a7a}' +
    '#kgw{position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147483645;background:#fff7d6;color:#5a3a00;border:3px solid #ffc83d;border-radius:999px;padding:8px 18px;' +
    'font-size:16px;font-weight:700;line-height:1.35;text-align:center;box-shadow:0 6px 18px rgba(0,0,0,.15);display:block;width:max-content;max-width:calc(100vw - 24px);animation:kgrw .4s ease-out}' +
    '#kgw .en{display:block;font-family:"Fredoka",system-ui,sans-serif;font-weight:600;font-size:13px;color:#7a5a10}#kgw .cd{font-family:"Fredoka",system-ui,sans-serif}' +
    '@keyframes kgrw{from{transform:translate(-50%,-30px);opacity:0}to{transform:translate(-50%,0);opacity:1}}' +
    '#kgd{position:fixed;left:50%;top:12px;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 24px);text-align:center;z-index:2147483645;background:#e5fbe8;color:#14532d;border:3px solid #4ccf6a;border-radius:999px;padding:8px 18px;font-size:16px;font-weight:700;box-shadow:0 6px 18px rgba(0,0,0,.15);animation:kgrw .4s ease-out}' +
    '@media (max-height:620px){#kgr .ani{font-size:64px}#kgr .ring{width:150px;height:150px;margin:8px auto}#kgr .ring b{font-size:34px}#kgr h2{font-size:24px}}' +
    '@media (prefers-reduced-motion:reduce){#kgr .ani,#kgw,#kgd{animation:none}}';
  var ANI = ['🐼', '🦊', '🐨', '🐰', '🦉', '🐢', '🐧', '🦁', '🐻', '🐱'];
  var TIPS = [
    ['👀', '看看窗外最遠的地方，慢慢數到 20。', 'Look at something far away.'],
    ['😌', '閉上眼睛，慢慢吸氣、吐氣 5 次。', 'Close your eyes and take 5 slow breaths.'],
    ['🦒', '雙手往上伸，像長頸鹿一樣伸懶腰！', 'Stretch up tall like a giraffe!'],
    ['💧', '去喝幾口水。', 'Go drink some water.'],
    ['🐸', '起來走一走，像青蛙一樣跳 10 下。', 'Stand up and hop 10 times like a frog.'],
    ['🔄', '轉轉脖子、轉轉肩膀，前 5 圈、後 5 圈。', 'Roll your neck and shoulders.'],
    ['😉', '用力眨眨眼睛 10 次。', 'Blink your eyes 10 times.'],
    ['🌳', '看看遠方的樹或天空，找找看有幾種顏色。', 'Find colors in the trees or sky.'],
    ['🤸', '手碰腳尖，慢慢數到 10。', 'Touch your toes and count to 10.'],
    ['🚽', '去上個廁所、洗洗手。', 'Use the bathroom and wash your hands.']
  ];
  function css() { if (document.getElementById('kgr-css')) return; var st = document.createElement('style'); st.id = 'kgr-css'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st); }
  function mmss(ms) { var t = Math.max(0, Math.ceil(ms / 1000)); var m = Math.floor(t / 60), s = t % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
  var R = 88, C = 2 * Math.PI * R, ov = null, tipI = 0, tipT = 0, restLen = CFG.rest;

  function build() {
    css(); hideWarn();
    var s = load(); restLen = s.until && s.len ? s.len : CFG.rest;
    var a = ANI[Math.floor((s.until || Date.now()) / 1000) % ANI.length];
    tipI = Math.floor((s.until || 0) / 1000) % TIPS.length;
    ov = document.createElement('div'); ov.id = 'kgr';
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '休息時間');
    ov.innerHTML = '<div class="box"><div class="ani" aria-hidden="true">' + a + '</div>' +
      '<h2>休息時間到囉！</h2><div class="en">Break time! Rest your eyes.</div>' +
      '<div class="ring"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="' + R + '" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="16"/>' +
      '<circle class="arc" cx="100" cy="100" r="' + R + '" fill="none" stroke="#2fb36b" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="0"/></svg>' +
      '<div class="t"><b class="cd">--:--</b><small>後可以再玩</small></div></div>' +
      '<div class="tip" aria-live="polite"><span class="e"></span><p></p></div>' +
      '<p class="note">已經玩了 ' + Math.round(CFG.play / 60e3) + ' 分鐘，讓眼睛和身體休息一下。時間到會自動打開。</p>' +
      '<p><a class="books" href="/phonics-word-game/books/" style="display:inline-block;margin-top:10px;padding:12px 22px;border-radius:999px;background:#2fb36b;color:#fff;font-weight:900;font-size:18px;text-decoration:none">📚 去讀英文繪本</a></p></div>';
    var block = function (e) { if (e.target && e.target.closest && e.target.closest('a.books')) return; e.preventDefault(); e.stopPropagation(); };
    ['pointerdown', 'click', 'touchstart', 'touchmove', 'wheel', 'contextmenu'].forEach(function (t) { ov.addEventListener(t, block, { passive: false }); });
    (document.body || document.documentElement).appendChild(ov);
    showTip(); tipT = setInterval(function () { tipI = (tipI + 1) % TIPS.length; showTip(); }, 30e3);
    try { ov.tabIndex = -1; ov.focus(); } catch (e) {}
  }
  function showTip() { if (!ov) return; var t = TIPS[tipI]; ov.querySelector('.tip .e').textContent = t[0]; ov.querySelector('.tip p').innerHTML = t[1] + '<span class="en">' + t[2] + '</span>'; }
  function paint(left) {
    if (!ov) return;
    ov.querySelector('.cd').textContent = mmss(left);
    ov.querySelector('.arc').setAttribute('stroke-dashoffset', String(C * (1 - Math.min(1, left / restLen))));
  }

  /* 休息時：停掉這一頁的聲音、擋鍵盤（遊戲框裡也要做） */
  function hush() {
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    try { var m = document.querySelectorAll('audio,video'); for (var i = 0; i < m.length; i++) if (!m[i].paused) m[i].pause(); } catch (e) {}
  }
  function keyBlock(e) { if (locked) { e.preventDefault(); e.stopPropagation(); } }
  addEventListener('keydown', keyBlock, true); addEventListener('keyup', keyBlock, true); addEventListener('keypress', keyBlock, true);

  /* 鎖畫面只在 step() 判斷過「不是 Phonics／繪本」之後才會呼叫（見 exempt()），這裡不用再判斷一次 */
  function setLock(on, left) {
    if (on) {
      if (!locked) { locked = true; hush(); document.documentElement.classList.add('kg-resting'); if (ui) build(); try { dispatchEvent(new CustomEvent('kgrest', { detail: { resting: true } })); } catch (e) {} }
      else hush();
      if (ui) { if (!ov && document.body) build(); paint(left); }
    } else if (locked) {
      locked = false; document.documentElement.classList.remove('kg-resting');
      if (ov) { ov.remove(); ov = null; } clearInterval(tipT);
      try { dispatchEvent(new CustomEvent('kgrest', { detail: { resting: false } })); } catch (e) {}
    }
  }
  var wEl = null;
  function warn(left) {
    if (!ui) return; css();
    if (!wEl) { wEl = document.createElement('div'); wEl.id = 'kgw'; wEl.setAttribute('role', 'status'); (document.body || document.documentElement).appendChild(wEl); }
    wEl.innerHTML = '⏰ 再玩 <span class="cd">' + mmss(left) + '</span> 就要休息囉 <span class="en">Break soon!</span>';
  }
  function hideWarn() { if (wEl) { wEl.remove(); wEl = null; } }
  function done() {
    if (!ui) return; css(); var d = document.createElement('div'); d.id = 'kgd'; d.setAttribute('role', 'status');
    d.textContent = '🎉 休息好了，繼續玩吧！ Break is over!';
    (document.body || document.documentElement).appendChild(d); setTimeout(function () { d.remove(); }, 4000);
  }

  var timer = 0;
  function start() { clearInterval(timer); step(); timer = setInterval(step, 1000); }
  document.addEventListener('visibilitychange', step);
  addEventListener('storage', function (e) { if (e.key === KEY) step(); });
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start); step(); } else start();

  window.KGRest = {
    ui: ui,
    resting: function () { return locked; },
    left: function () { var s = load(); return s.until ? Math.max(0, s.until - Date.now()) : Math.max(0, CFG.play - s.used); },
    /* 試玩版用：改時間長度（只在這一頁的記憶體裡，不會存起來） */
    _config: function (o) { for (var k in o) CFG[k] = o[k]; step(); },
    _reset: function () { put(KEY, { used: 0, tick: 0, until: 0 }); setLock(false); hideWarn(); step(); }
  };
})();

/* ---------- 使用時間紀錄（給家長在「管理」看每個孩子玩多久、玩什麼） ----------
   - 只在最外層的頁面算（樂園首頁算框框裡開著的遊戲），同時開兩個分頁不會算兩次
   - 跟休息計時一樣只算「畫面看得到、最近有點或按」的時間；超過 2 分鐘沒動就停，休息畫面時不算
   - 每一段記成 { 孩子 id、項目、開始時間、秒數 }，先放在這台的 kg_use_q；登入的頁面（cloud.js）再送進帳號的使用紀錄
   - 連續玩同一個項目，每 5 分鐘切一小段送出（中途關掉頁面也只少最後一點點），管理頁會再接回一整段
   - 每一段也記「做了什麼」：點了哪個按鈕（按鈕上的字）、畫畫小鎮帳本的每一筆（買、賣、開寶箱…和金幣寶石黃金的增減）、金幣變多變少
     不記打的字和密碼；同一個按鈕連按會合成一筆「×次數」，每一小段最多 150 筆 */
(function () {
  if (window.top !== window) { // 在樂園的遊戲框裡：點了什麼交給外面記
    try { document.addEventListener('click', function (e) { try { if (window.top.KGUseClick) window.top.KGUseClick(e); } catch (er) {} }, true); } catch (e) {}
    return;
  }
  if (window.KGUse) return;
  var CUR = 'kg_use_cur', Q = 'kg_use_q', ACT = 'kg_rest_act';
  var U = { tick: 5e3, idle: 2 * 60e3, chunk: 5 * 60e3, min: 5e3, grace: 30e3, own: 12e3, maxQ: 600, maxEv: 150 };
  var me = Math.random().toString(36).slice(2, 10);
  function get(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function put(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  var SZ = { zh: '國語生字', tw: '閩南語常用詞', ma: '數學練功房', zr: '自然小科學家', sh: '社會小達人', jk: '健康好習慣' };
  var TOWN = { draw: '畫圖', puzzle: '拼圖', chest: '寶箱', farm: '農場' };
  function clean(t) { return String(t || '').replace(/[｜|].*$/, '').replace(/（.*?）/g, '').replace(/\s+/g, ' ').trim(); }
  /* 現在在玩什麼：樂園首頁開著遊戲就看框框裡那一頁；畫畫小鎮再細分到哪一館 */
  function itemOf() {
    var w = window, d = document, shell = '';
    try {
      var pl = d.getElementById('player'), f = d.getElementById('frame');
      if (pl && f && !pl.hidden) { shell = clean(d.title) || '樂園遊戲'; var fd = f.contentDocument; if (fd && fd.location && /^https?:/.test(fd.location.href)) { w = f.contentWindow; d = fd; } else return shell; }
    } catch (e) { return shell || '樂園遊戲'; }
    var p = w.location.pathname;
    if (/\/games\/art-town\//.test(p)) {
      var h = (w.location.hash || '').slice(1);
      if (TOWN[h]) return '畫畫小鎮・' + TOWN[h];
      var pv = d.getElementById('placeView'), rv = d.getElementById('roomView');
      if (pv && !pv.hidden) { var z = pv.querySelector('strong .zh'); return '畫畫小鎮・' + (z && clean(z.textContent) || '小鎮裡的店'); }
      if (rv && !rv.hidden) return '畫畫小鎮・我的房子';
      return '畫畫小鎮・小鎮地圖';
    }
    if (/\/kids-games\/games\//.test(p)) return clean(d.title) || shell || '樂園遊戲';
    if (/\/phonics-word-game\/books\//.test(p)) return '英文繪本';
    if (/\/phonics-word-game\//.test(p)) return 'Phonics 單字樂園';
    if (/\/chinese-shengzi-game\//.test(p)) { var c = get('sz_cfg') || {}; return SZ[c.sub] || shell || '國語生字'; }
    if (/\/kids-games\/?$/.test(p) || /\/kids-games\/index\.html$/.test(p)) return '樂園首頁（選遊戲）';
    return clean(d.title) || shell || p;
  }

  function queue(c, n) { // 一小段放進待送清單
    if (!c || (n < U.min && !(c.e && c.e.length))) return;
    var q = get(Q); if (!Array.isArray(q)) q = [];
    var e = (c.e || []).map(function (x) { return x[0] + '|' + (x[2] > 1 ? '×' + x[2] + ' ' : '') + x[1]; });
    q.push({ k: c.k || '', i: c.i, s: c.s, t: c.c + n, n: Math.round(n / 1000), e: e });
    if (q.length > U.maxQ) q = q.slice(-U.maxQ);
    put(Q, q);
  }
  function stop(c, trimTo) { // 結束這一段；trimTo＝最後一次有動的時間，後面發呆的時間不算
    if (!c) return; var n = c.n;
    if (trimTo) n = Math.max(0, Math.min(n, n - (c.l - trimTo - U.grace)));
    queue(c, n); put(CUR, null);
  }
  function step() {
    var now = Date.now(), c = get(CUR), mine = c && c.o === me;
    var r = get('kg_rest') || {}, resting = +r.until > now;
    var a = +get(ACT) || 0, seen = document.visibilityState !== 'hidden';
    if (!seen || resting || now - a >= U.idle) {
      if (c && (mine || now - c.l > U.own)) stop(c, !seen || resting ? 0 : a);
      return;
    }
    if (c && !mine && now - c.l <= U.own) return;              // 另一個分頁正在算
    var kid = get('cloud_kid') || '', item = itemOf();
    if (c && (c.k !== kid || c.i !== item || now - c.l > U.idle)) { stop(c, now - c.l > U.idle ? c.l : 0); c = null; }
    if (!c) { put(CUR, { o: me, k: kid, i: item, s: now, c: now, l: now, n: 0 }); return; }
    var gap = now - c.l; if (gap > 0 && gap <= U.tick * 2) c.n += gap;
    c.o = me; c.l = now;
    take(c);
    if (c.n >= U.chunk || (c.e && c.e.length >= U.maxEv)) { queue(c, c.n); c.c = now; c.n = 0; c.e = []; }   // 每 5 分鐘（或事情很多時）先送一小段，同一個開始時間
    put(CUR, c);
  }

  /* ---- 做了什麼 ---- */
  var pend = [];
  function take(c) { // 把剛剛記下的事放進這一段（時間記成離這一小段開始幾秒）
    if (!pend.length) return; c.e = c.e || [];
    pend.forEach(function (p) {
      var off = Math.max(0, Math.round((p[0] - c.c) / 1000)), last = c.e[c.e.length - 1];
      if (last && last[1] === p[1] && off - last[0] < 120) last[2] = (last[2] || 1) + 1; else c.e.push([off, p[1], 1]);
    });
    pend = [];
  }
  function ev(text) {
    text = String(text || '').replace(/\s+/g, ' ').trim(); if (!text) return;
    if (text.length > 44) text = text.slice(0, 43) + '…';
    try { step(); } catch (e) {} // 先看項目有沒有換（例如剛走進另一館），這件事才記在對的那一段
    var c = get(CUR); if (c && c.o !== me && Date.now() - c.l <= U.own) return; // 別的分頁在算
    pend.push([Date.now(), text]); if (pend.length > 300) pend = pend.slice(-300);
    if (c && c.o === me) { take(c); put(CUR, c); }
  }
  var CLICK = 'button,a,[role=button],[data-place],[data-shop],[data-say],[data-v],summary,select,input[type=button],input[type=submit],input[type=checkbox],input[type=radio],label,.cell,.plot';
  function label(t) {
    var b = t && t.closest && t.closest(CLICK); if (!b) return '';
    var d = b.dataset || {}, x = b.getAttribute('aria-label') || '';
    if (!x || /^(listen|聽)/i.test(x)) x = (d.zh ? (d.e || '') + ' ' + d.zh + (d.en ? ' ' + d.en : '') : '') || b.innerText || b.textContent || x;
    if (b.tagName === 'SELECT') x = (x || '') + '：' + ((b.options[b.selectedIndex] || {}).text || '');
    x = String(x).replace(/\s+/g, ' ').trim();
    var box = !d.zh && b.closest('.good,.acard,.card,li,tr'), nm = box && box.querySelector('[data-zh]'); // 商品卡片上的「買」「賣」：前面加上是什麼東西
    if (nm && nm !== b) { var n = ((nm.dataset.e || '') + ' ' + nm.dataset.zh).trim(); if (n && x.indexOf(nm.dataset.zh) < 0) x = n + '・' + x; }
    return x;
  }
  var lastClick = ['', 0];
  function onClick(e) { var x = label(e.target), n = Date.now(); if (!x || (x === lastClick[0] && n - lastClick[1] < 700)) return; lastClick = [x, n]; ev('點：' + x); }
  /* 遊戲框（iframe）裡的頁面也用同一支 rest.js：那邊點的按鈕，交給外面的樂園記 */
  window.KGUseClick = onClick;
  try { document.addEventListener('click', onClick, true); } catch (e) {}

  var WHY = { ps: '心理學好好玩', zw: '紫微學堂', shop: '商店買', market: '農夫市集', sell: '賣', seed: '買種子', plot: '蓋田', house: '蓋房子', animal: '買動物', eat: '吃東西', chest: '開寶箱', chestbuy: '買寶箱', puzzle: '做拼圖', talk: '聊天得獎', school: '學校', astro: '天文館', tech: '科技園區', techq: '科技園區問答', make: '物品建造所', intl: '國際館', santa: '聖誕老公公', ride: '遊樂設施', body: '身體', bizopen: '開店', bizday: '我的店營業', bizpay: '我的店付錢', bizloan: '借錢', bizrepay: '還錢', bizsign: '我的店招牌', bizgoal: '完成目標', bankdep: '銀行存錢', bankwd: '銀行領錢', bankint: '銀行利息', ready: '升級房子', petpark: '寵物公園', prhome: '寵物房環境滿分', petcook: '寵物廚房', gw: '古文好好玩', yi: '易經學堂', hd: '人類圖學堂', nu: '生命靈數學堂', give: '家長送的' };
  function amt(d) { var o = []; for (var k in d) { var v = +d[k]; if (!v || k.indexOf('ph:') === 0) continue; var s = (v > 0 ? '+' : '') + v; if (k === 'coin') o.push('💰' + s); else if (k === 'gem') o.push('💎' + s); else if (k === 'gold') o.push('黃金' + s); else if (k.indexOf('tr:') === 0) o.push(k.slice(3) + s); else o.push(k + s); } return o.join(' '); }
  function curDoc() { try { var pl = document.getElementById('player'), f = document.getElementById('frame'); if (pl && f && !pl.hidden && f.contentDocument) return f.contentDocument; } catch (e) {} return document; }
  function refName(r) { // 帳本只記代號（例如 carrot）：畫面上找得到同一個東西的中文名字就換成中文
    r = String(r); try { var el = curDoc().querySelector('[data-say="' + r.replace(/["\\]/g, '') + '"][data-zh]'); if (el) return ((el.dataset.e || '') + ' ' + el.dataset.zh).trim(); } catch (e) {} return r;
  }
  var COINS = ['6', '8', '11', '12'];
  function coinsNow() { var ph = get('phx2') || {}, n = +get('kg_coins') || 0; COINS.forEach(function (a) { n += +(ph[a] && ph[a].coins) || 0; }); return Math.round(n); }
  var ledLen = -1, ledT = 0, coin0 = null;
  function watch() { // 金幣和畫畫小鎮帳本：有變化就記一筆
    var c = get(CUR), other = c && c.o !== me && Date.now() - c.l <= U.own, raw = '';
    try { raw = localStorage.getItem('kg_ledger') || ''; } catch (e) {}
    var coinFromLed = 0;
    if (raw.length !== ledLen) {
      var L = {}; try { L = JSON.parse(raw || '{}') || {}; } catch (e) {}
      var newT = ledT, list = [];
      for (var id in L) { var x = L[id]; if (!x || !(+x.t > ledT)) continue; newT = Math.max(newT, +x.t); if (ledLen >= 0 && x.why !== 'phx') list.push(x); }
      list.sort(function (a, b) { return a.t - b.t; }).forEach(function (x) { coinFromLed += +(x.d && x.d.coin) || 0; if (!other) ev((WHY[x.why] || x.why) + (x.ref ? ' ' + refName(x.ref) : '') + ' ' + amt(x.d || {})); });
      ledT = newT; ledLen = raw.length;
    }
    var now = coinsNow();
    if (coin0 !== null && now !== coin0) { var d = now - coin0 - coinFromLed; if (d && !other) ev('💰 ' + (d > 0 ? '+' : '') + d + '（共 ' + now + '）'); }
    coin0 = now;
  }
  setInterval(watch, 2000);
  setInterval(step, U.tick);
  document.addEventListener('visibilitychange', step);
  addEventListener('pagehide', function () { var c = get(CUR); if (c && c.o === me) { var now = Date.now(); if (now - c.l <= U.tick * 2) c.n += now - c.l; stop(c, 0); } });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', step); else step();
  watch();
  window.KGUse = { item: itemOf, step: step, ev: ev, watch: watch, _cfg: U };
})();
