/* 【funpark/funpark.js】兒童遊樂園：8 種遊戲 */
/* ===== 兒童遊樂園：每個設施真的能玩，玩一次扣金幣 ===== */
const RIDES = [
  ['carousel', '🎠', '旋轉木馬', 'Carousel', 5, 'Find the animal I say!', '聽英文，點對的動物'],
  ['ferris', '🎡', '摩天輪', 'Ferris wheel', 8, 'Go up high and tap everything you see.', '坐到高高的地方，點你看到的東西'],
  ['coaster', '🎢', '雲霄飛車', 'Roller coaster', 10, 'Tap the letters in order to spell the word.', '照順序點字母，拼出英文字'],
  ['bumper', '🚗', '碰碰車', 'Bumper cars', 6, 'Bump the car with the color I say!', '聽顏色，去撞那台車'],
  ['magic', '🎩', '魔術杯', 'Magic cups', 6, 'Watch the cups move. Find the prize!', '眼睛盯著杯子，找出獎品藏在哪裡'],
  ['ringtoss', '⭕', '套圈圈', 'Ring toss', 5, 'Tap to drop the ring on a prize.', '看準時機點一下，把圈圈套到獎品上'],
  ['balloons', '🎈', '射氣球', 'Balloon pop', 5, 'Pop the number I say!', '聽數字，戳破那顆氣球'],
  ['bouncy', '🏰', '充氣城堡', 'Bouncy castle', 5, 'Tap to jump. Count to twenty!', '點一下跳一下，用英文數到 20'],
];
const FUNSEE = [
 ['fp_ticket', '🎟️', '門票', 'Ticket'],
 ['fp_circus', '🎪', '馬戲團帳篷', 'Circus tent'],
 ['fp_fireworks', '🎆', '煙火', 'Fireworks'],
 ['balloon', '🎈', '氣球', 'Balloon'],
 ['fp_mascot', '🐻', '吉祥物', 'Mascot'],
 ['fp_bench', '🪑', '長椅', 'Bench'],
 ['fp_gate', '🚪', '大門', 'Gate'],
 ['fp_map', '🗺️', '園區地圖', 'Park map']
];
const NUMW = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'];
const NUMZ = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十'];
const CAR_COL = [['red', '#e53935', '紅色'], ['blue', '#1e88e5', '藍色'], ['green', '#43a047', '綠色'], ['yellow', '#fdd835', '黃色'], ['orange', '#fb8c00', '橘色'], ['purple', '#8e24aa', '紫色']];
const CAROUSEL = [['horse', '🐎', '馬', 'Horse'], ['unicorn', '🦄', '獨角獸', 'Unicorn'], ['zebra', '🦓', '斑馬', 'Zebra'], ['lion', '🦁', '獅子', 'Lion'], ['tiger', '🐯', '老虎', 'Tiger'], ['elephant', '🐘', '大象', 'Elephant'], ['giraffe', '🦒', '長頸鹿', 'Giraffe'], ['deer', '🦌', '鹿', 'Deer']];
const SKY = [['sky_cloud', '☁️', '雲', 'Cloud'], ['sky_bird', '🐦', '小鳥', 'Bird'], ['sky_plane', '✈️', '飛機', 'Airplane'], ['sky_rainbow', '🌈', '彩虹', 'Rainbow'], ['sky_sun', '☀️', '太陽', 'Sun'], ['sky_heli', '🚁', '直升機', 'Helicopter'], ['sky_butterfly', '🦋', '蝴蝶', 'Butterfly'], ['kite', '🪁', '風箏', 'Kite']];
const CWORDS = [['cw_fun', 'FUN', '好玩'], ['cw_fast', 'FAST', '快'], ['cw_loop', 'LOOP', '繞圈'], ['cw_high', 'HIGH', '高'], ['cw_ride', 'RIDE', '搭乘'], ['cw_zoom', 'ZOOM', '咻'], ['cw_wind', 'WIND', '風'], ['cw_wow', 'WOW', '哇']];
const RINGPRIZE = ['teddy', 'robot', 'rocket', 'kite', 'yoyo', 'dice', 'ufo', 'sailboat', 'doll', 'soccer', 'toycar', 'train'];
var RIDE = null; // 正在玩的設施：{ stop }
function stopRide() { if (RIDE) { try { RIDE.stop(); } catch (e) {} RIDE = null; } }
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];

function openFunPark(keep) {
  if (!keep) buyQty = 1;
  stopRide(); curShop = 'snack'; const c = coins(), S2 = shopOf('snack');
  showPlace(placeHead('🎢', '兒童遊樂園', 'Amusement park', 'funpark') + `<p class="lead">Pick a ride and really play it! Rides are free. Finish a ride to win coins! You have 💰 ${c} coins.<span class="zb">選一個設施真的玩！免費玩，玩完還可以拿金幣。你有 ${c} 金幣。</span></p>
    <div class="rides">${RIDES.map(r => `<div class="ride"><button class="rpic" data-say="ride_${r[0]}" data-en="${esc(r[3])}" data-zh="${r[2]}" data-e="${r[1]}" aria-label="Listen">${r[1]}</button><strong>${esc(r[3])}</strong><span class="en">${r[2]}</span><small>${esc(r[5])}<span class="zb">${r[6]}</span></small><button class="btn small" data-ride="${r[0]}">▶️ Play <span class="zh">玩</span> · +💰${r[4]}</button></div>`).join('')}</div>
    <h3>🍿 Snack stand <span class="zh">點心攤</span></h3><div class="goods">${S2[5].map(it => `<div class="good"><button class="pic" data-say="${it[0]}" data-en="${esc(it[3])}" data-zh="${esc(it[2])}" data-e="${it[1]}" aria-label="Listen">${it[1]}</button><strong>${esc(it[3])}</strong><span class="en">${it[2]}</span><span class="have">You have ${ownCount(it)} <span class="zh">已經有</span></span><button class="btn small" data-buy="${it[0]}" ${c >= it[4] ? '' : 'disabled'}>💰 ${it[4]} Buy <span class="zh">買</span></button></div>`).join('')}</div>
    <h3>👀 Look around <span class="zh">逛逛看</span></h3><div class="parkfield funfield">${FUNSEE.map(p => `<button data-say="${p[0]}" data-en="${esc(p[3])}" data-zh="${esc(p[2])}" data-e="${p[1]}" class="pk">${p[1]}<small>${esc(p[3])}</small></button>`).join('')}<span class="kidp">🧒</span></div>`, keep);
}

function rideShell(r, html) {
  showPlace(`<div class="row" style="margin-bottom:8px"><button class="btn ghost small" id="rideBack">⬅️ Park <span class="zh">回遊樂園</span></button><strong style="font-size:21px">${r[1]} ${esc(r[3])} <span class="zh">${r[2]}</span></strong></div>
    <p class="lead rtask" id="rtask">${esc(r[5])}<span class="zb">${r[6]}</span></p><div class="rhud" id="rhud"></div><div class="rstage rs-${r[0]}" id="rst">${html || ''}</div>`);
  return $('rst');
}
const hud = h => { const e = $('rhud'); if (e) e.innerHTML = h; };
const task = (en, zh, key) => { const e = $('rtask'); if (e) e.innerHTML = `${esc(en)} <button class="btn ghost small rsay" data-rsay="${key || ''}" data-ren="${esc(en)}">🔊</button><span class="zb">${zh}</span>`; };
function loop(fn) { let on = true, last = performance.now(); const f = t => { if (!on) return; const R = $('rst'); if (!R) { on = false; return; } if (R.offsetParent === null) { last = t; requestAnimationFrame(f); return; } const dt = Math.min(50, t - last); last = t; fn(dt); requestAnimationFrame(f); }; requestAnimationFrame(f); return () => (on = false); }
function rideDone(r, en, zh) {
  stopRide(); const st = $('rst'); if (!st || st.querySelector('.rdone')) return;
  addLed('ride', { coin: r[4] }, r[0]); S.win(); confetti([r[1], '🎉', '⭐', '💰']); speak('That was fun!', 'ride_fun');
  const d = document.createElement('div'); d.className = 'rdone';
  d.innerHTML = `<div class="big">${r[1]}</div><p><b>${esc(en || 'That was fun!')}</b><span class="zb">${zh || '太好玩了！'}</span></p><p class="rwin">+💰 ${r[4]} coins! <span class="zh">拿到 ${r[4]} 金幣！</span></p><div class="row" style="justify-content:center"><button class="btn" data-ride="${r[0]}">🔁 Play again <span class="zb">再玩一次</span></button><button class="btn ghost" id="rideBack2">🎢 Park <span class="zb">回遊樂園</span></button></div>`;
  st.appendChild(d);
}
async function startRide(k) {
  const r = find(RIDES, k); if (!r) return;
  stopRide(); S.ok();
  speak(r[3], 'ride_' + k); setTimeout(() => { if ($('rst')) GAMES[k](r); }, 0);
  rideShell(r);
}
const GAMES = {
  carousel(r) { // 旋轉木馬：動物繞圈圈，點英文說的那一隻
    const st = $('rst'); st.innerHTML = '<div class="cmat"></div><div class="cpole">🎪</div>';
    const an = shuffle(CAROUSEL), els = an.map((a, i) => { const b = document.createElement('button'); b.className = 'cani'; b.textContent = a[1]; b.dataset.k = a[0]; st.appendChild(b); return b; });
    let ang = 0, round = 0, ok = 0, want = null, wait = false; const N = 6;
    const ask = () => { want = pick(an); const W = 'find_' + want[0]; task(`Find the ${want[3].toLowerCase()}!`, `找到${want[2]}！`, W); speak(`Find the ${want[3].toLowerCase()}!`, W); hud(`⭐ ${ok} / ${N}`); };
    const stop = loop(dt => { ang += dt * .0006; const W = st.clientWidth, H = st.clientHeight; els.forEach((b, i) => { const a = ang + i * Math.PI * 2 / els.length, x = W / 2 + Math.cos(a) * W * .36, y = H * .5 + Math.sin(a) * H * .3, s = .75 + (Math.sin(a) + 1) * .2; b.style.transform = `translate(${x - 34}px,${y - 34}px) scale(${s})`; b.style.zIndex = Math.round(s * 10); b.classList.toggle('up', Math.sin(ang * 6 + i) > 0); }); });
    RIDE = { stop };
    st.onclick = e => {
      const b = e.target.closest('.cani'); if (!b || wait) return; const a = find(CAROUSEL, b.dataset.k);
      if (a[0] === want[0]) { S.ok(); ok++; round++; b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 600); wait = true; if (round >= N) return setTimeout(() => rideDone(r, `You found ${ok} animals!`, `找到 ${ok} 隻動物！`), 700); setTimeout(() => { wait = false; ask(); }, 900); }
      else { S.no(); speak(a[3], a[0]); toast(`That is a ${a[3].toLowerCase()}.|這是${a[2]}`); }
    };
    ask();
  },
  ferris(r) { // 摩天輪：慢慢升高，天空出現東西，全部點過就下來
    const st = $('rst'); st.innerHTML = '<div class="fwheel">🎡</div><div class="fcab">🚡</div><div class="fheight"><i id="fh"></i></div>';
    const items = shuffle(SKY), found = new Set(); let t = 0, shown = 0;
    hud(`👀 0 / ${items.length}`);
    const els = items.map((s, i) => { const b = document.createElement('button'); b.className = 'skyit'; b.innerHTML = `${s[1]}<small>${esc(s[3])}</small>`; b.dataset.k = s[0]; b.style.top = (8 + (i * 37) % 60) + '%'; b.style.left = (110) + '%'; b.dataset.v = (.012 + Math.random() * .01); st.appendChild(b); return b; });
    const stop = loop(dt => {
      t += dt; const fh = $('fh'); if (fh) fh.style.height = Math.min(100, t / 250) + '%';
      if (shown < els.length && t > shown * 2600 + 800) { els[shown].style.left = '100%'; els[shown].dataset.on = 1; shown++; }
      els.forEach(b => { if (!b.dataset.on) return; let x = parseFloat(b.style.left) - dt * b.dataset.v; if (x < -18) x = 104; b.style.left = x + '%'; });
    });
    RIDE = { stop };
    st.onclick = e => {
      const b = e.target.closest('.skyit'); if (!b) return; const s = find(SKY, b.dataset.k); S.tap(); speak(s[3], s[0]);
      toast(`${s[3]}|${s[2]}`); if (!found.has(s[0])) { found.add(s[0]); b.classList.add('got'); hud(`👀 ${found.size} / ${items.length}`); }
      if (found.size === items.length) setTimeout(() => rideDone(r, 'You saw the whole town from the top!', '從最高的地方看到整個小鎮！'), 900);
    };
    task('Look! Tap everything you see in the sky.', '你看！點天空裡看到的東西', 'ride_ferris_look'); speak('Look! Tap everything you see in the sky.', 'ride_ferris_look');
  },
  coaster(r) { // 雲霄飛車：字母飛過來，照順序點
    const st = $('rst'); st.innerHTML = '<svg class="ctrack" viewBox="0 0 400 200" preserveAspectRatio="none"><path d="M0 150 C60 60 110 60 150 140 S250 210 290 90 S370 40 400 120" fill="none" stroke="#8d6e63" stroke-width="10"/><path d="M0 150 C60 60 110 60 150 140 S250 210 290 90 S370 40 400 120" fill="none" stroke="#ffd54f" stroke-width="3" stroke-dasharray="6 10"/></svg><div class="ccart">🎢</div><div class="cword" id="cword"></div>';
    const words = shuffle(CWORDS).slice(0, 3); let wi = 0, li = 0, flying = [], spawnT = 0, tt = 0;
    const paint = () => { const w = words[wi]; $('cword').innerHTML = w[1].split('').map((c, i) => `<b class="${i < li ? 'ok' : i === li ? 'now' : 'todo'}">${c}</b>`).join('') + `<small>${w[2]}</small>`; hud(`🎢 Word ${wi + 1} / ${words.length} <span class="zh">第 ${wi + 1} 個字</span>`); };
    const spawn = () => {
      if (wi >= words.length) return; const w = words[wi][1], need = w[li], AB = 'ABCDEFGHIKLMNOPRSTUWYZ'; const ch = Math.random() < .5 || !flying.some(f => f.c === need) ? need : AB[Math.floor(Math.random() * AB.length)];
      const b = document.createElement('button'); b.className = 'clet'; b.textContent = ch; b.dataset.c = ch; b.style.left = '102%'; b.style.top = (14 + Math.random() * 46) + '%'; st.appendChild(b); flying.push({ b, x: 102, c: ch, v: .016 + Math.random() * .008 });
    };
    const stop = loop(dt => { tt += dt; spawnT += dt; if (spawnT > 900) { spawnT = 0; spawn(); } flying = flying.filter(f => { f.x -= dt * f.v; f.b.style.left = f.x + '%'; if (f.x < -12) { f.b.remove(); return false; } return true; }); const cc = st.querySelector('.ccart'); if (cc) { const p = (tt / 4000) % 1; cc.style.left = (p * 92) + '%'; cc.style.top = (60 + Math.sin(p * Math.PI * 4) * 18) + '%'; } });
    RIDE = { stop };
    st.onclick = e => {
      const b = e.target.closest('.clet'); if (!b) return; const w = words[wi];
      if (b.dataset.c === w[1][li]) { S.ok(); b.classList.add('hit'); setTimeout(() => b.remove(), 300); flying = flying.filter(f => f.b !== b); li++; paint();
        if (li >= w[1].length) { speak(w[1].toLowerCase(), w[0]); toast(`${w[1]}!|${w[2]}`); confetti(['⭐', '✨']); wi++; li = 0; if (wi >= words.length) return setTimeout(() => rideDone(r, 'You spelled 3 words on the roller coaster!', '在雲霄飛車上拼好 3 個字！'), 900); setTimeout(paint, 900); } }
      else { S.no(); b.classList.add('miss'); }
    };
    paint(); spawn();
  },
  bumper(r) { // 碰碰車：聽顏色，點那台車撞過去
    const st = $('rst'); st.innerHTML = '<div class="barena"></div>';
    const carSvg = c => `<svg viewBox="0 0 60 40" width="64" height="44"><rect x="4" y="6" width="52" height="28" rx="12" fill="${c}" stroke="#333" stroke-width="2"/><rect x="18" y="11" width="20" height="18" rx="5" fill="#cfe8ff" stroke="#333" stroke-width="1.5"/><circle cx="12" cy="36" r="4" fill="#333"/><circle cx="48" cy="36" r="4" fill="#333"/><circle cx="12" cy="4" r="4" fill="#333"/><circle cx="48" cy="4" r="4" fill="#333"/></svg>`;
    const cars = CAR_COL.map(c => { const b = document.createElement('button'); b.className = 'bcar'; b.innerHTML = carSvg(c[1]); b.dataset.k = c[0]; st.appendChild(b); return { b, c, x: Math.random() * 70 + 10, y: Math.random() * 60 + 15, vx: (Math.random() - .5) * .03, vy: (Math.random() - .5) * .03, spin: 0 }; });
    const me = document.createElement('div'); me.className = 'bme'; me.innerHTML = carSvg('#fff') + '<span>🧒</span>'; st.appendChild(me); let mx = 45, my = 75;
    let round = 0, ok = 0, want = null, wait = false; const N = 6;
    const ask = () => { want = pick(CAR_COL); const K = 'bump_' + want[0]; task(`Bump the ${want[0]} car!`, `去撞${want[2]}的車！`, K); speak(`Bump the ${want[0]} car!`, K); hud(`💥 ${ok} / ${N}`); };
    const stop = loop(dt => { cars.forEach(o => { o.x += o.vx * dt; o.y += o.vy * dt; if (o.x < 2 || o.x > 86) o.vx *= -1; if (o.y < 4 || o.y > 82) o.vy *= -1; o.x = Math.max(2, Math.min(86, o.x)); o.y = Math.max(4, Math.min(82, o.y)); if (o.spin > 0) o.spin -= dt; o.b.style.left = o.x + '%'; o.b.style.top = o.y + '%'; o.b.style.transform = `rotate(${o.spin > 0 ? o.spin * .7 : Math.atan2(o.vy, o.vx) * 57}deg)`; }); me.style.left = mx + '%'; me.style.top = my + '%'; });
    RIDE = { stop };
    st.onclick = e => {
      const b = e.target.closest('.bcar'); if (!b || wait) return; const o = cars.find(x => x.b === b); wait = true; mx = o.x; my = o.y;
      setTimeout(() => {
        if (o.c[0] === want[0]) { S.ok(); ok++; o.spin = 720; o.vx = -o.vx * 1.4; o.vy = -o.vy * 1.4; b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 500); }
        else { S.no(); speak(o.c[0][0].toUpperCase() + o.c[0].slice(1), 'col_' + o.c[0]); toast(`That is the ${o.c[0]} car.|這是${o.c[2]}的車`); }
        round++; setTimeout(() => { mx = 45; my = 75; }, 300);
        if (round >= N) return setTimeout(() => rideDone(r, `You bumped ${ok} cars!`, `撞對了 ${ok} 台車！`), 700);
        setTimeout(() => { wait = false; ask(); }, 900);
      }, 350);
    };
    ask();
  },
  magic(r) { // 魔術杯：獎品藏在杯子下，杯子交換位置，找出獎品在哪
    const st = $('rst'), prizes = shuffle(RINGPRIZE).map(k => THINGS.find(t => t[0] === k)).filter(Boolean), N = 5, X = [17, 50, 83];
    st.innerHTML = `<div class="mtable"></div>${[0, 1, 2].map(i => `<button class="mcup" data-c="${i}" style="left:${X[i]}%" aria-label="Cup ${i + 1}"><i class="mp"></i><b></b></button>`).join('')}`;
    const cups = [...st.querySelectorAll('.mcup')], slot = [0, 1, 2]; let round = 0, ok = 0, busy = true, at = 0, P = null, alive = true;
    RIDE = { stop: () => { alive = false; } };
    const W = ms => new Promise(res => setTimeout(res, ms)), lift = (c, on) => cups[c].classList.toggle('up', on);
    const play = async () => {
      if (!alive) return; P = prizes[round % prizes.length]; at = Math.floor(Math.random() * 3); busy = true;
      cups.forEach((c, i) => { c.classList.remove('up', 'good', 'bad'); c.querySelector('.mp').textContent = i === at ? P[1] : ''; });
      hud(`🎩 ${round + 1} / ${N} · ⭐ ${ok}`); task(`Watch the ${P[3].toLowerCase()}!`, `看好${P[2]}藏在哪個杯子！`, P[0]);
      lift(at, true); speak(P[3], P[0]); await W(1300); if (!alive) return; lift(at, false); await W(500);
      const n = 3 + round, sp = Math.max(260, 620 - round * 80);
      for (let k = 0; k < n && alive; k++) {
        let a = Math.floor(Math.random() * 3), b = (a + 1 + Math.floor(Math.random() * 2)) % 3; [slot[a], slot[b]] = [slot[b], slot[a]];
        [a, b].forEach(c => { cups[c].style.transition = `left ${sp}ms ease-in-out`; cups[c].style.left = X[slot[c]] + '%'; });
        cups[a].classList.add('hop'); cups[b].classList.add('hop'); await W(sp + 60); cups[a].classList.remove('hop'); cups[b].classList.remove('hop');
      }
      if (!alive) return; task('Where is it? Tap a cup!', '在哪裡？點一個杯子！', 'ride_magic_go'); speak('Where is it? Tap a cup!', 'ride_magic_go'); busy = false;
    };
    st.onclick = async e => {
      const b = e.target.closest('.mcup'); if (!b || busy) return; busy = true; const c = +b.dataset.c; lift(c, true);
      if (c === at) { ok++; S.ok(); b.classList.add('good'); speak(P[3], P[0]); toast(`You found the ${P[3].toLowerCase()}!|找到${P[2]}了！`); }
      else { S.no(); b.classList.add('bad'); await W(400); lift(at, true); cups[at].classList.add('good'); speak(P[3], P[0]); toast(`It was here!|在這裡喔！`); }
      round++; hud(`🎩 ${round} / ${N} · ⭐ ${ok}`); await W(1500);
      if (!alive) return; if (round >= N) return rideDone(r, `You found ${ok} prize${ok === 1 ? "" : "s"}!`, `找到 ${ok} 個獎品！`); play();
    };
    play();
  },
  ringtoss(r) { // 套圈圈：圈圈左右移動，點一下往下丟
    const st = $('rst'); const prizes = shuffle(RINGPRIZE).slice(0, 5).map(k => THINGS.find(t => t[0] === k)).filter(Boolean);
    st.innerHTML = `<div class="rring" id="rring">⭕</div><div class="rpegs">${prizes.map(p => `<div class="rpeg" data-k="${p[0]}"><b>${p[1]}</b><i></i></div>`).join('')}</div>`;
    let x = 10, dir = 1, rings = 5, wins = 0, falling = false; hud(`⭕ ${rings} left <span class="zh">還有 ${rings} 個圈</span>`);
    const stop = loop(dt => { if (falling) return; x += dir * dt * .045; if (x > 90) { x = 90; dir = -1; } if (x < 4) { x = 4; dir = 1; } const g = $('rring'); if (g) { g.style.left = x + '%'; g.style.top = '4%'; } });
    RIDE = { stop };
    st.onclick = () => {
      if (falling || rings <= 0) return; falling = true; rings--; const g = $('rring'); g.style.transition = 'top .5s ease-in'; g.style.top = '66%';
      setTimeout(() => {
        const R = g.getBoundingClientRect(), cx = R.left + R.width / 2; let hit = null;
        st.querySelectorAll('.rpeg').forEach(p => { const P = p.getBoundingClientRect(); if (Math.abs(P.left + P.width / 2 - cx) < P.width * .32 && !p.classList.contains('won')) hit = p; });
        if (hit) { const p = THINGS.find(t => t[0] === hit.dataset.k); wins++; hit.classList.add('won'); S.ok(); confetti([p[1], '⭐']); speak(p[3], p[0]); toast(`You got the ${p[3].toLowerCase()}!|套中${p[2]}了！`); }
        else { S.no(); toast('Oops! Try again.|差一點！再試一次'); }
        hud(`⭕ ${rings} left <span class="zh">還有 ${rings} 個圈</span> · 🏆 ${wins}`);
        setTimeout(() => { g.style.transition = 'none'; falling = false; if (!rings) rideDone(r, `You won ${wins} prize${wins === 1 ? '' : 's'}!`, `套中 ${wins} 個獎品！`); }, 600);
      }, 520);
    };
    task('Tap to drop the ring!', '點一下把圈圈丟下去', 'ride_ringtoss_go'); speak('Tap to drop the ring!', 'ride_ringtoss_go');
  },
  balloons(r) { // 射氣球：聽數字，戳破那顆
    const st = $('rst'); const COL = ['#ef5350', '#42a5f5', '#66bb6a', '#ffca28', '#ab47bc', '#ff7043', '#ec407a', '#26c6da'];
    let bs = [], round = 0, ok = 0, want = 0; const N = 8;
    const mk = n => { const b = document.createElement('button'); b.className = 'bln'; b.innerHTML = `<b style="background:${pick(COL)}">${n}</b><i></i>`; b.dataset.n = n; st.appendChild(b); const o = { b, n, x: 4 + Math.random() * 82, y: 100 + Math.random() * 60, v: .006 + Math.random() * .006 }; bs.push(o); return o; };
    const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 9); nums.forEach(mk);
    const ask = () => { const live = bs.map(o => o.n); want = pick(live); const K = 'pop_' + want; task(`Pop number ${NUMW[want].toLowerCase()}!`, `戳破 ${want} 號！`, K); speak(`Pop number ${NUMW[want].toLowerCase()}!`, K); hud(`🎈 ${ok} / ${N}`); };
    const stop = loop(dt => { bs.forEach(o => { o.y -= o.v * dt; if (o.y < -22) { o.y = 104; o.x = 4 + Math.random() * 82; } o.b.style.left = o.x + '%'; o.b.style.top = o.y + '%'; }); });
    RIDE = { stop };
    st.onclick = e => {
      const b = e.target.closest('.bln'); if (!b) return; const o = bs.find(x => x.b === b);
      if (o.n === want) { S.ok(); ok++; round++; b.classList.add('pop'); bs = bs.filter(x => x !== o); setTimeout(() => b.remove(), 300); const nn = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(n => !bs.some(x => x.n === n)); mk(pick(nn)); if (round >= N) return setTimeout(() => rideDone(r, `You popped ${ok} balloons!`, `戳破 ${ok} 顆氣球！`), 600); setTimeout(ask, 500); }
      else { S.no(); speak(NUMW[o.n], 'num_' + o.n); toast(`That is ${NUMW[o.n].toLowerCase()}.|這是 ${o.n}`); }
    };
    ask();
  },
  bouncy(r) { // 充氣城堡：點一下跳一下，數到 20
    const st = $('rst'); st.innerHTML = '<div class="bcastle">🏰</div><div class="bkid" id="bkid">🧒</div><div class="bcount" id="bcount">0</div>';
    let n = 0, busy = false; const GOAL = 20; hud(`🦘 0 / ${GOAL}`);
    RIDE = { stop() {} };
    st.onclick = () => {
      if (busy || n >= GOAL) return; busy = true; n++; const k = $('bkid'); k.classList.remove('jmp'); void k.offsetWidth; k.classList.add('jmp');
      speak(NUMW[n], 'num_' + n); $('bcount').innerHTML = `${n}<small>${NUMW[n]}</small>`; hud(`🦘 ${n} / ${GOAL} <span class="zh">${NUMZ[n]}</span>`);
      setTimeout(() => { busy = false; if (n >= GOAL) rideDone(r, 'You jumped twenty times!', '跳了二十下！'); }, 520);
    };
    task('Tap to jump! Count with me.', '點一下跳一下，一起數', 'ride_bouncy_go'); speak('Tap to jump! Count with me.', 'ride_bouncy_go');
  },
};
function funClick(e) {
  const b = e.target.closest('button'); if (!b) return false;
  if (b.dataset.ride) { startRide(b.dataset.ride); return true; }
  if (b.id === 'rideBack' || b.id === 'rideBack2') { S.tap(); stopRide(); $('say').hidden = true; openFunPark(); return true; }
  if (b.dataset.rsay != null) { S.tap(); speak(b.dataset.ren, b.dataset.rsay || null); return true; }
  if (deptClick(b)) return true;
  if (astroClick(b)) return true;
  if (techClick(b)) return true;
  if (makeClick(b)) return true;
  if (b.closest('#rst')) return true; // 遊戲裡的按鈕由遊戲自己處理
  return false;
}
