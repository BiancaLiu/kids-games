/* 【petpark/petroom.js】寵物房裡：各種寵物需要的環境、新用品模型和玩法 */
/* ===== 寵物公園（帶寵物去玩學習遊戲）＋寵物房依寵物類型的環境和用品（petpark/pp.js） ===== */
const kgEv = t => { try { const U = window.top && window.top.KGUse; if (U && U.ev) return U.ev(t); } catch (e) {} try { if (window.KGUse && window.KGUse.ev) window.KGUse.ev(t); } catch (e) {} };
const PP_SAY = {}; // 代號 → 英文句子（錄音和自動檢查用）
const ppS = (key, en) => { PP_SAY[key] = en; return key; };
const ppTx = (x, y, z, e, fs) => { const p = P(x, y, z); return `<text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}" font-size="${fs}" text-anchor="middle">${e}</text>`; };
const ppF = n => n.toFixed(1);
const ppArc = (cx, cy, r, z, c) => { const a = P(cx - r, cy, z), b = P(cx + r, cy, z), rx = r * TW * .72; return `<path d="M${ppF(a[0])} ${ppF(a[1])}A${ppF(rx)} ${ppF(rx / 2)} 0 0 0 ${ppF(b[0])} ${ppF(b[1])}" stroke="${c}" stroke-width="2" fill="none"/>`; };

/* --- 寵物房：新的用品（立體圖、位置、玩法） --- */
const PP_HOME = Object.fromEntries(PP_GEAR.map(g => [g[0], g[5]]));
PP_GEAR.forEach(g => { PR_DEF[g[0]] = g[11]; SPOT[g[0]] = g[10]; ACTS[g[6]] = [g[7], g[8], g[9], g[0]]; GEAR_ACT[g[0]] = g[6]; });
Object.assign(PR_MODELS, {
  pg_hayrack: (x, y) => { let s = box(x + .12, x + .88, y + .1, y + .22, 0, 58, '#b57b45') + box(x + .12, x + .88, y + .22, y + .62, 0, 14, '#c98d55', { t: '#f0d27a' }); for (let i = 0; i < 6; i++) { const a = x + .18 + i * .12; s += ln(P(a, y + .22, 54), P(a, y + .5, 16), '#8a5a2b', 3); } for (let i = 0; i < 9; i++) { const a = x + .18 + i * .08; s += ln(P(a, y + .32, 16 + (i % 3) * 8), P(a + .05, y + .26, 40 + (i % 2) * 10), '#e8c96a', 2.5); } return s; },
  pg_hurdle: (x, y) => { let s = ''; for (const a of [.25, .7]) { s += box(x + a - .03, x + a + .03, y + .15, y + .21, 0, 30, '#f4f4f8') + box(x + a - .03, x + a + .03, y + .79, y + .85, 0, 30, '#f4f4f8') + box(x + a - .03, x + a + .03, y + .15, y + .85, 23, 29, '#e5533d'); for (const b of [.33, .5, .67]) s += box(x + a - .031, x + a + .031, y + b, y + b + .07, 23, 29.5, '#fff'); } return s; },
  pg_leafpile: (x, y, cx, cy) => { const c = P(cx, cy, 0); return `<ellipse cx="${ppF(c[0])}" cy="${ppF(c[1] - 5)}" rx="36" ry="16" fill="#a8582a"/><ellipse cx="${ppF(c[0])}" cy="${ppF(c[1] - 10)}" rx="27" ry="12" fill="#d9822b"/>` + ppTx(cx - .22, cy, 12, '🍂', 18) + ppTx(cx + .18, cy - .12, 18, '🍁', 18) + ppTx(cx + .05, cy + .22, 8, '🍂', 16); },
  pg_snuffle: (x, y) => { let s = box(x + .1, x + .9, y + .15, y + .85, 0, 4, '#7cc95b'); const C = ['#ff8fab', '#ffd23f', '#5b8def', '#ffffff']; for (let i = 0; i < 12; i++) { const p = P(x + .22 + (i % 4) * .19, y + .27 + Math.floor(i / 4) * .22, 6); s += `<circle cx="${ppF(p[0])}" cy="${ppF(p[1])}" r="5" fill="${C[i % 4]}" stroke="rgba(0,0,0,.15)"/>`; } return s; },
  pg_baskrock: (x, y, cx, cy) => cyl(cx, cy, .42, 0, 10, '#8d8d99', '#b3b3bf') + cyl(cx + .06, cy - .06, .27, 10, 20, '#9a9aa6', '#c8c8d2'),
  pg_heatlamp: (x, y, cx, cy) => { const g = P(cx, cy, 0), h = P(cx, cy, 71); return `<ellipse cx="${ppF(g[0])}" cy="${ppF(g[1])}" rx="40" ry="18" fill="rgba(255,200,60,.35)"/>` + box(x + .08, x + .16, y + .08, y + .16, 0, 96, '#5a5a66') + ln(P(x + .12, y + .12, 96), P(cx, cy, 90), '#5a5a66', 4) + poly([P(cx - .2, cy, 72), P(cx + .2, cy, 72), P(cx + .1, cy, 92), P(cx - .1, cy, 92)], '#e5533d', EDGE) + `<ellipse cx="${ppF(h[0])}" cy="${ppF(h[1])}" rx="11" ry="5" fill="#fff3a0"/>`; },
  pg_waterplant: (x, y, cx, cy) => { let s = cyl(cx, cy, .32, 0, 6, '#7a8a99', '#a9b8c4'); for (const [a, h, c] of [[-.15, 50, '#3cb44b'], [0, 62, '#2e9e3e'], [.15, 44, '#56c86a'], [.07, 34, '#3cb44b']]) { const b = P(cx + a, cy, 6), t = P(cx + a, cy, h); s += `<path d="M${ppF(b[0])} ${ppF(b[1])}Q${ppF(b[0] - 9)} ${ppF((b[1] + t[1]) / 2)} ${ppF(t[0])} ${ppF(t[1])}" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`; } return s; },
  pg_bell: (x, y, cx, cy) => box(cx - .22, cx + .22, cy - .22, cy + .22, 0, 5, '#c98d55') + box(cx - .04, cx + .04, cy - .04, cy + .04, 5, 72, '#8a5a2b') + ln(P(cx, cy, 72), P(cx + .36, cy, 72), '#8a5a2b', 4) + ln(P(cx + .36, cy, 72), P(cx + .36, cy, 54), '#555', 1.5) + ppTx(cx + .36, cy, 38, '🔔', 20),
  pg_forage: (x, y) => box(x + .2, x + .8, y + .2, y + .8, 0, 24, '#ffd23f', { l: '#f4a261', r: '#e5533d' }) + [[.35, .4], [.62, .36], [.5, .64]].map(([a, b]) => { const p = P(x + a, y + b, 24.5); return `<ellipse cx="${ppF(p[0])}" cy="${ppF(p[1])}" rx="6" ry="3" fill="#5a3a1a"/>`; }).join('') + ppTx(x + .72, y + .55, 26, '🌰', 12),
  pg_cattree: (x, y) => box(x + .06, x + .94, y + .06, y + .94, 0, 8, '#c4a3f0') + cyl(x + .3, y + .3, .1, 8, 64, '#d9b37a', '#e8c99a') + box(x + .05, x + .6, y + .05, y + .55, 64, 70, '#c4a3f0') + cyl(x + .32, y + .3, .18, 70, 77, '#ff8fab', '#ffb3c7') + cyl(x + .7, y + .66, .1, 8, 42, '#d9b37a', '#e8c99a') + box(x + .48, x + .95, y + .42, y + .94, 42, 48, '#c4a3f0') + ln(P(x + .9, y + .9, 48), P(x + .9, y + .9, 28), '#555', 1.5) + (() => { const p = P(x + .9, y + .9, 25); return `<circle cx="${ppF(p[0])}" cy="${ppF(p[1])}" r="5" fill="#ffd23f" stroke="#e5a800"/>`; })(),
  pg_scratcher: (x, y, cx, cy) => { let s = box(x + .15, x + .85, y + .15, y + .85, 0, 6, '#c4a3f0') + cyl(cx, cy, .14, 6, 70, '#d9b37a', '#e8c99a'); for (let z = 14; z < 68; z += 8) s += ppArc(cx, cy, .14, z, '#b98d55'); return s + box(cx - .24, cx + .24, cy - .24, cy + .24, 70, 75, '#c4a3f0'); },
  pg_catbox: (x, y) => box(x + .15, x + .85, y + .15, y + .85, 0, 30, '#c9a06a', { t: '#7a5530' }) + poly([P(x + .15, y + .85, 30), P(x + .85, y + .85, 30), P(x + .85, y + 1.02, 42), P(x + .15, y + 1.02, 42)], '#d8b07a', EDGE) + poly([P(x + .85, y + .15, 30), P(x + .85, y + .85, 30), P(x + 1.02, y + .85, 42), P(x + 1.02, y + .15, 42)], '#c39a62', EDGE),
  pg_doghouse: (x, y, cx, cy) => box(x + .1, x + .9, y + .12, y + .88, 0, 40, '#e5533d') + poly([P(x + .9, y + .1, 38), P(x + .9, y + .9, 38), P(x + .9, cy, 64)], '#c4473a', EDGE) + poly([P(x + .06, y + .92, 38), P(x + .94, y + .92, 38), P(x + .94, cy, 64), P(x + .06, cy, 64)], '#8a5a2b', EDGE) + poly([P(cx - .16, y + .88, 0), P(cx + .16, y + .88, 0), P(cx + .16, y + .88, 24), P(cx - .16, y + .88, 24)], '#3a2412') + ppTx(cx, y + .88, 28, '🦴', 11),
  pg_hoop: (x, y, cx, cy) => { const pt = []; for (let t = 0; t < 24; t++) { const a = t / 24 * Math.PI * 2; pt.push(P(cx, cy + Math.cos(a) * .3, 32 + Math.sin(a) * 22)); } return box(cx - .03, cx + .03, y + .14, y + .2, 0, 34, '#f4f4f8') + box(cx - .03, cx + .03, y + .8, y + .86, 0, 34, '#f4f4f8') + `<polygon points="${pts(pt)}" fill="none" stroke="#ff8f1f" stroke-width="5"/><polygon points="${pts(pt)}" fill="none" stroke="#fff3c4" stroke-width="1.5" stroke-dasharray="5 6"/>`; },
  pg_tugrope: (x, y, cx, cy) => { const a = P(x + .1, cy - .12, 3), m = P(cx, cy + .2, 3), b = P(x + .9, cy - .05, 3), d = `M${ppF(a[0])} ${ppF(a[1])}Q${ppF(m[0])} ${ppF(m[1])} ${ppF(b[0])} ${ppF(b[1])}`; return `<path d="${d}" stroke="#f4a261" stroke-width="7" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#fff3c4" stroke-width="2.5" fill="none" stroke-dasharray="4 5"/><circle cx="${ppF(a[0])}" cy="${ppF(a[1])}" r="7" fill="#e76f51"/><circle cx="${ppF(b[0])}" cy="${ppF(b[1])}" r="7" fill="#e76f51"/>`; }
});
// 每個新動作的動畫：回傳 false 表示畫面換掉了，停下來
const PP_DO = {
  pa_munch: async c => { c.pf.classList.add('eat'); for (let n = 0; n < 4; n++) { await wait(500); if (!c.alive()) return false; fxAt('🌾', c.X, c.Y, 30); } c.pf.classList.remove('eat'); fxAt('😋', c.X, c.Y, 40); S.ok(); c.done('Munch munch! Hay keeps rabbit teeth healthy.|咔滋咔滋！吃乾草可以讓兔子的牙齒健康。'); return true; },
  pa_hop: async c => { const { it } = c; for (const [a, z] of [[.25, 34], [.47, 0], [.7, 34], [1.02, 0]]) { if (!await c.go(it.x + a, it.y + .5, z, 420)) return false; } fxAt('🎉', it.x + 1, it.y + .5, 40); S.win(); c.done('Hop, hop! What a great jumper!|跳過欄杆，跳得好高！'); return true; },
  pa_burrow: async c => { const { it } = c; if (!await c.go(it.x + .5, it.y + .5, 0, 700)) return false; c.el.classList.add('hid'); for (let n = 0; n < 4; n++) { await wait(600); if (!c.alive()) return false; fxAt(n % 2 ? '🍁' : '🍂', it.x + .3 + Math.random() * .4, it.y + .5, 24); } c.el.classList.remove('hid'); fxAt('👀', it.x + .5, it.y + .5, 40); S.ok(); c.done('Peekaboo! Hedgehogs love leafy hiding spots.|躲貓貓！刺蝟最喜歡躲在落葉裡。'); await c.go(c.X, c.Y + .3, 0); return true; },
  pa_sniff: async c => { const { it } = c; c.pf.classList.add('dig'); for (const a of [.3, .5, .7, .85]) { if (!await c.go(it.x + a, it.y + .5, 4, 500)) return false; fxAt('👃', it.x + a, it.y + .5, 34); } c.pf.classList.remove('dig'); fxAt('🐛', it.x + .85, it.y + .5, 30); S.win(); c.done('Sniff sniff! Found a yummy treat!|聞一聞，找到好吃的點心了！'); return true; },
  pa_bask: async c => { const { it } = c; if (!await c.go(it.x + .5, it.y + .5, 20, 900)) return false; for (let n = 0; n < 4; n++) { await wait(650); if (!c.alive()) return false; fxAt(n % 2 ? '✨' : '☀️', it.x + .5, it.y + .5, 60); } S.ok(); c.done('Warm and cozy on the rock!|在石頭上曬太陽，暖呼呼！'); await c.go(c.X, c.Y, 0, 900); return true; },
  pa_warm: async c => { const { it } = c; if (!await c.go(it.x + .5, it.y + .5, 0, 800)) return false; for (let n = 0; n < 4; n++) { await wait(600); if (!c.alive()) return false; fxAt(n % 2 ? '🔆' : '✨', it.x + .5, it.y + .5, 40); } S.ok(); c.done('The lamp is warm, like the sun!|燈好溫暖，像太陽一樣！'); return true; },
  pa_nibble: async c => { c.pf.classList.add('eat'); for (let n = 0; n < 4; n++) { await wait(500); if (!c.alive()) return false; fxAt('🌿', c.X, c.Y, 30); } c.pf.classList.remove('eat'); S.ok(); c.done('Nibble nibble! Yummy plants.|咬咬水草，好好吃！'); return true; },
  pa_ring: async c => { const { it } = c; c.pf.classList.add('bob'); for (let n = 0; n < 5; n++) { await wait(450); if (!c.alive()) return false; S.tap(); fxAt(n % 2 ? '🎵' : '🔔', it.x + .8, it.y + .5, 64); } S.win(); c.done('Ding ding! What a fun sound!|叮叮噹，好好聽！'); return true; },
  pa_forage: async c => { const { it } = c; c.pf.classList.add('dig'); for (let n = 0; n < 4; n++) { await wait(550); if (!c.alive()) return false; fxAt(n % 2 ? '✨' : '🔍', it.x + .5, it.y + .5, 40); } c.pf.classList.remove('dig'); fxAt('🌰', it.x + .5, it.y + .5, 50); S.win(); c.done('Found the seeds! Smart bird!|找到種子了，好聰明！'); return true; },
  pa_climbhigh: async c => { const { it } = c; c.pf.classList.add('walk'); if (!await c.go(it.x + .7, it.y + .66, 48, 900)) return false; if (!await c.go(it.x + .32, it.y + .3, 78, 900)) return false; c.pf.classList.remove('walk'); fxAt('👀', it.x + .32, it.y + .3, 116); S.win(); await wait(1300); if (!c.alive()) return false; if (!await c.go(c.X, c.Y, 0, 1100)) return false; c.done('So high! Cats love to watch from up top.|爬得好高！貓咪喜歡在高高的地方往下看。'); return true; },
  pa_scratch: async c => { const { it } = c; c.pf.classList.add('dig'); for (let n = 0; n < 5; n++) { await wait(450); if (!c.alive()) return false; fxAt(n % 2 ? '✨' : '🐾', it.x + .5, it.y + .5, 44); } c.pf.classList.remove('dig'); S.ok(); c.done('Scratch scratch! Healthy claws!|抓抓抓，爪子保持健康！'); return true; },
  pa_boxhide: async c => { const { it } = c; if (!await c.go(it.x + .5, it.y + .5, 8, 700)) return false; c.el.classList.add('hid'); await wait(900); if (!c.alive()) return false; c.el.classList.remove('hid'); fxAt('👀', it.x + .5, it.y + .5, 44); await wait(700); if (!c.alive()) return false; c.el.classList.add('hid'); fxAt('📦', it.x + .5, it.y + .5, 50); await wait(900); if (!c.alive()) return false; c.el.classList.remove('hid'); S.ok(); c.done('Cats love boxes! They feel safe inside.|貓咪最愛紙箱，躲在裡面很安心！'); await c.go(c.X, c.Y, 0); return true; },
  pa_kennel: async c => { const { it } = c; if (!await c.go(it.x + .5, it.y + .6, 0, 700)) return false; c.el.classList.add('hid'); for (let n = 0; n < 3; n++) { await wait(800); if (!c.alive()) return false; fxAt('💤', it.x + .5, it.y + .5, 70); } c.el.classList.remove('hid'); S.ok(); c.done('A cozy rest in the dog house!|在狗屋裡好好休息了！'); await c.go(c.X, c.Y, 0); return true; },
  pa_hoopjump: async c => { const { it } = c; if (!await c.go(it.x + .5, it.y + .5, 34, 500)) return false; fxAt('🎉', it.x + .5, it.y + .5, 70); if (!await c.go(it.x + 1.05, it.y + .5, 0, 500)) return false; S.win(); c.done('Through the hoop! Good job!|跳過圈圈，好棒！'); return true; },
  pa_tug: async c => { const { it } = c; c.gEl.classList.add('rocking'); c.pf.classList.add('bob'); for (let n = 0; n < 5; n++) { await wait(500); if (!c.alive()) return false; fxAt(n % 2 ? '💪' : '🐾', it.x + .9, it.y + .5, 34); } c.gEl.classList.remove('rocking'); S.win(); c.done('Pull, pull! Tug is fun!|拉呀拉，拔河好好玩！'); return true; }
};
const ppActLog = (k, A) => { const a = ACTS[k]; if (a && A) kgEv(`寵物房：${A[1]} ${A[2]} ${a[1]}`); };
// 用品買了放進牠那一種寵物的房間（貓跳台放貓咪小窩）
let ppLastHome = null; // 剛買的專用用品放進哪一間（買到的訊息要說對房間）
{ const add0 = prAddGear; prAddGear = (w, k) => { const home = PP_HOME[k]; ppLastHome = home && !prGearIn(w, k) ? home : null; if (!ppLastHome) return add0(w, k); const keep = prRoom; prRoom = home; try { add0(w, k); } finally { prRoom = keep; } }; }
const ppRoomNameFor = w => { const h = ppLastHome; ppLastHome = null; return h && PR_ROOMS[h] ? PR_ROOMS[h][1] : prRoomName(w); };

/* --- 寵物房：每種寵物需要的環境（環境檢查表）、適合的用品、適合的食物 --- */
// [用品, 英文為什麼, 中文為什麼]
const PP_NEEDS = {
  ham: [
 ['bedding', 'Hamsters love to dig in deep, soft bedding.', '三線鼠喜歡在厚厚的木屑裡挖洞。'],
 ['hideout', 'Hamsters sleep in the day, so they need a quiet hiding place.', '三線鼠白天睡覺，需要一個安靜的小屋。'],
 ['wheel', 'Hamsters run a lot at night. A wheel keeps them healthy.', '三線鼠晚上很愛跑步，滾輪讓牠們健康。'],
 ['bottle', 'Pets need fresh, clean water every day.', '寵物每天都要喝乾淨的新鮮水。']
],
  rabbit: [
 ['pg_hayrack', 'Hay is the most important food for rabbits. It keeps their teeth healthy.', '乾草是兔子最重要的食物，可以讓牙齒健康。'],
 ['hideout', 'Rabbits feel safe when they have a place to hide.', '兔子有地方躲起來，才會覺得安心。'],
 ['tunnel', 'Rabbits love to run through tunnels, like a burrow.', '兔子喜歡鑽隧道，像在地洞裡一樣。'],
 ['bottle', 'Pets need fresh, clean water every day.', '寵物每天都要喝乾淨的新鮮水。']
],
  hedgehog: [
 ['pg_leafpile', 'Hedgehogs like to hide and sleep in piles of leaves.', '刺蝟喜歡躲在落葉堆裡睡覺。'],
 ['pg_snuffle', 'Hedgehogs use their noses to sniff for bugs to eat.', '刺蝟會用鼻子到處聞，找蟲蟲吃。'],
 ['wheel', 'Hedgehogs walk a long way at night. A wheel helps them exercise.', '刺蝟晚上會走很遠的路，滾輪讓牠們運動。'],
 ['bowl', 'A food bowl keeps their food clean.', '用食盆裝食物比較乾淨。']
],
  turtle: [
 ['pool', 'Turtles need clean water to swim in.', '烏龜需要乾淨的水可以游泳。'],
 ['pg_baskrock', 'Turtles climb on a rock to dry off and rest.', '烏龜會爬上石頭把身體曬乾、休息。'],
 ['pg_heatlamp', 'A warm lamp helps turtles stay warm and healthy, like the sun.', '保暖燈像太陽一樣，讓烏龜暖暖的、很健康。'],
 ['pg_waterplant', 'Water plants give turtles a snack and a place to hide.', '水草可以當點心，也可以讓烏龜躲起來。']
],
  parrot: [
 ['perch', 'Parrots stand on perches all day, even when they sleep.', '鸚鵡整天站在樹枝上，連睡覺也是。'],
 ['pg_bell', 'Parrots love toys that make sounds.', '鸚鵡喜歡會發出聲音的玩具。'],
 ['pg_forage', 'Parrots are smart. Finding seeds keeps their brains busy.', '鸚鵡很聰明，找種子可以讓頭腦動一動。'],
 ['bowl', 'A food bowl keeps their food clean.', '用食盆裝食物比較乾淨。']
],
  cat: [
 ['pg_cattree', 'Cats like to sit up high and watch everything.', '貓咪喜歡待在高高的地方看四周。'],
 ['pg_scratcher', 'Cats scratch to keep their claws healthy.', '貓咪抓東西可以讓爪子保持健康。'],
 ['pg_catbox', 'Cats love boxes because small spaces feel safe.', '貓咪喜歡紙箱，因為小小的空間讓牠們覺得安全。'],
 ['bowl', 'A food bowl keeps their food clean.', '用食盆裝食物比較乾淨。']
],
  dog: [
 ['pg_doghouse', 'Dogs need a cozy place to rest.', '狗狗需要一個舒服的地方休息。'],
 ['pg_hoop', 'Dogs need exercise every day. Play and run with them!', '狗狗每天都要運動，陪牠們玩、陪牠們跑！'],
 ['pg_tugrope', 'Dogs love to play tug with their friends.', '狗狗喜歡和朋友玩拔河。'],
 ['bowl', 'A food bowl keeps their food clean.', '用食盆裝食物比較乾淨。']
]
};
Object.entries(PP_NEEDS).forEach(([r, L]) => L.forEach((n, i) => ppS(`pp_need_${r}_${i}`, n[1])));
ppS('pp_home_ok', 'Perfect home! Your pet loves it!');
const PP_FIT = { // 每間房間適合的用品（用品清單會排在前面、打 👍）
  ham: ['bowl', 'bottle', 'bedding', 'wheel', 'hideout', 'tunnel', 'ladder', 'hamball', 'sandbath', 'hammaze', 'hambed', 'bridge'],
  rabbit: ['pg_hayrack', 'pg_hurdle', 'bottle', 'bowl', 'hideout', 'tunnel', 'bridge', 'tent'],
  hedgehog: ['pg_leafpile', 'pg_snuffle', 'wheel', 'bowl', 'bottle', 'hideout', 'tunnel', 'tent'],
  turtle: ['pool', 'pg_baskrock', 'pg_heatlamp', 'pg_waterplant', 'bridge'],
  parrot: ['perch', 'pg_bell', 'pg_forage', 'swing', 'ladder', 'bowl', 'bottle'],
  cat: ['pg_cattree', 'pg_scratcher', 'pg_catbox', 'bowl', 'tunnel', 'hambed', 'hamsofa'],
  dog: ['pg_doghouse', 'pg_hoop', 'pg_tugrope', 'bowl', 'bottle', 'pool', 'tunnel']
};
const PP_EAT = { // 適合的食物（餵食清單打 👍）
  ham: ['seeds', 'pellets', 'peanut', 'mealworm', 'hamcookie', 'driedcarrot', 'pumpkinseed', 'driedstrawberry', 'carrot', 'apple', 'berry'],
  rabbit: ['hay', 'chew', 'driedcarrot', 'carrot', 'cabbage', 'apple'],
  hedgehog: ['mealworm', 'pf_catfood', 'apple'],
  turtle: ['pf_turtlefood', 'mealworm', 'cabbage', 'berry'],
  parrot: ['pf_birdseed', 'seeds', 'pumpkinseed', 'apple', 'banana', 'orange', 'grapes', 'corn', 'berry', 'carrot'],
  cat: ['pf_fishsnack', 'pf_catfood'],
  dog: ['pf_dogbiscuit', 'carrot', 'apple', 'banana']
};
const PP_NOEAT = { dog: { grapes: ['Grapes can make dogs very sick. Never give them grapes!', '葡萄會讓狗狗生重病，千萬不能給狗狗吃！'] }, cat: { grapes: ['Grapes are not good for cats. Give them cat food.', '葡萄對貓咪不好，給牠們吃貓咪的食物就好。'] } };
Object.entries(PP_NOEAT).forEach(([p, o]) => Object.entries(o).forEach(([f, t]) => ppS(`pp_noeat_${p}_${f}`, t[0])));
const PP_TIP = { // 放了不適合的用品時的小知識（還是可以放）
  ham: { pool: ['Hamsters do not swim. They keep clean with a sand bath.', '三線鼠不會游泳，牠們用沙浴把身體弄乾淨。'] },
  rabbit: { pool: ['Rabbits do not like baths. They clean themselves, like cats.', '兔子不喜歡洗澡，牠們會像貓咪一樣自己舔乾淨。'] },
  hedgehog: { pool: ['Hedgehogs do not need a pool. A shallow dish of water is enough.', '刺蝟不需要游泳池，一小盤水就夠了。'] }
};
Object.entries(PP_TIP).forEach(([p, o]) => Object.entries(o).forEach(([g, t]) => ppS(`pp_tip_${p}_${g}`, t[0])));
// 房間裡多畫一點適合那種寵物的環境
const PP_SCENE = {
  ham: () => { const c = P(.75, .7, 0); let s = `<ellipse cx="${ppF(c[0])}" cy="${ppF(c[1])}" rx="46" ry="20" fill="#e7c07a"/><ellipse cx="${ppF(c[0] + 6)}" cy="${ppF(c[1] - 3)}" rx="11" ry="6" fill="#5a3a1a"/>`; for (let i = 0; i < 9; i++) { const p = P(6.1 + (i % 3) * .15, 4.2 + Math.floor(i / 3) * .15, 1); s += `<ellipse cx="${ppF(p[0])}" cy="${ppF(p[1])}" rx="3" ry="2" fill="#5a4a3a"/>`; } return s; },
  rabbit: () => { let s = ''; for (const [x, y] of [[1.2, 1.4], [4.6, .8], [5.6, 3.2], [2.4, 3.9], [.6, 3], [3.6, 2.2]]) s += poly([P(x - .45, y, 0), P(x, y - .3, 0), P(x + .45, y, 0), P(x, y + .3, 0)], 'rgba(90,170,60,.45)'); for (let i = 0; i < 8; i++) s += ln(P(6.3 + i * .06, .5, 0), P(6.35 + i * .05, .4, 10 + (i % 3) * 4), '#e8c96a', 2.5); return s; },
  hedgehog: () => { const a = P(4.2, 4.6, 8), b = P(6.4, 4.6, 8); return ln(a, b, '#8a5a2b', 18) + `<ellipse cx="${ppF(b[0])}" cy="${ppF(b[1])}" rx="7" ry="9" fill="#d9b37a" stroke="#8a5a2b" stroke-width="2"/>`; },
  turtle: () => { const g = P(5.4, .9, 0); return poly([P(.2, 2.1, .3), P(2.9, 2.1, .3), P(2.9, 4.9, .3), P(.2, 4.9, .3)], 'rgba(243,214,150,.55)') + `<ellipse cx="${ppF(g[0])}" cy="${ppF(g[1])}" rx="70" ry="30" fill="rgba(255,214,90,.22)"/>`; },
  parrot: () => { let s = ''; for (const a of [.8, 2.2, 4.6, 6.2]) { const t = P(a, 0, PWH), b = P(a, 0, PWH - 40 - (a * 7 % 20)); s += ln(t, b, '#3cb44b', 3); s += `<text x="${ppF(b[0])}" y="${ppF(b[1] + 6)}" font-size="14" text-anchor="middle">🍃</text>`; } return s; },
  cat: () => { const r = P(3.5, 2.6, 0); return poly([P(2.6, 0, 0), P(4.4, 0, 0), P(5, 2.2, 0), P(3.2, 2.2, 0)], 'rgba(255,236,140,.35)') + `<ellipse cx="${ppF(r[0])}" cy="${ppF(r[1])}" rx="62" ry="28" fill="#ffb3c7" opacity=".55"/>`; },
  dog: () => { let s = ''; for (const [x, y] of [[1, 2], [5.2, 2.8], [3, 4.3], [6.2, 1.2]]) s += poly([P(x - .5, y, 0), P(x, y - .35, 0), P(x + .5, y, 0), P(x, y + .35, 0)], 'rgba(90,170,60,.4)'); const p = P(.8, 4.3, 0); return s + `<ellipse cx="${ppF(p[0])}" cy="${ppF(p[1])}" rx="20" ry="9" fill="#9fd6ff" stroke="#5b8def" stroke-width="2"/>`; }
};
{ const sc0 = prScene; prScene = () => { const x = PP_SCENE[prRoom]; return x ? sc0().replace('<g class="prscene" pointer-events="none">', '<g class="prscene" pointer-events="none">' + x()) : sc0(); }; }
const ppHomeDone = r => Object.values(ledger()).some(e => e.why === 'prhome' && e.ref === r);
function ppRoomExtras() {
  const box0 = $('petRoom'); if (!box0) return; const w = world(), L = prItems(w), here = new Set(L.map(o => o.k)), need = PP_NEEDS[prRoom] || [], A = find(ANIMALS, prRoom), fit = new Set(PP_FIT[prRoom] || []);
  const have = need.filter(n => here.has(n[0])).length, gi = k => HAMGEAR.find(x => x[0] === k);
  const card = document.createElement('div'); card.className = 'card pphab'; card.id = 'ppHab';
  card.innerHTML = `<h3>🏡 What a ${esc(A[7].toLowerCase())} needs <span class="zh">${A[2]}需要什麼</span> <span class="pphcnt">${have} / ${need.length}</span></h3><div class="pphabs">${need.map((n, i) => { const g = gi(n[0]), ok = here.has(n[0]); return `<button class="${ok ? 'ok' : ''}" data-pp="need:${i}"><b>${g[1]}</b><span>${esc(g[3])}<small class="zb">${g[2]}</small></span><i>${ok ? '✅' : (w.things[n[0]] > 0 ? '👆' : '🛒')}</i></button>`; }).join('')}</div>`
    + `<p class="pphnote">${have === need.length ? `🌟 Perfect home! <span class="zb">環境滿分！${A[2]}住得好開心</span>` : `Tap one to learn why. <span class="zb">點一點，學學為什麼需要。✅ 放好了　👆 買了，在下面點一下放進來　🛒 去寵物店買</span>`}</p>`;
  const anchor = $('hamFood'); if (anchor) anchor.after(card); else box0.appendChild(card);
  const acts = box0.querySelector('.acts'); if (acts) { const bs = [...acts.querySelectorAll('[data-act]')], keep = bs.filter(b => ACTS[b.dataset.act] && here.has(ACTS[b.dataset.act][3])); if (keep.length) { bs.forEach(b => { if (!keep.includes(b)) b.remove(); }); if (keep.length < bs.length) acts.insertAdjacentHTML('beforeend', `<span class="ppmore">Put more things in the room to play more. <span class="zb">把更多東西放進房間，就有更多玩法</span></span>`); } }
  const pal = box0.querySelector('.prpal'); if (pal) { const bs = [...pal.querySelectorAll('button[data-tog]')]; bs.forEach(b => { if (fit.has(b.dataset.tog)) { b.classList.add('fit'); b.insertAdjacentHTML('beforeend', `<em>👍 ${A[2]}</em>`); } }); bs.filter(b => b.classList.contains('fit')).reverse().forEach(b => pal.prepend(b)); }
  if (have === need.length && need.length && !ppHomeDone(prRoom)) { addLed('prhome', { coin: 20 }, prRoom); S.win(); confetti(['🏡', '🌟', A[1]]); toast(`Perfect ${A[7].toLowerCase()} home! +20 coins|${A[2]}的環境滿分！送你 20 金幣`); speak(PP_SAY.pp_home_ok, 'pp_home_ok'); kgEv(`寵物房：${A[2]}的環境滿分 💰+20`); }
}
{ const o0 = openPetRoom; openPetRoom = keep => { o0(keep); ppRoomExtras(); }; window.openPetRoom = openPetRoom; }
{ const t0 = petClick; petClick = b => { if (b.dataset.tog) { const k = b.dataset.tog, tip = (PP_TIP[prRoom] || {})[k], placed = prItems(world()).some(o => o.k === k); if (tip && !placed) setTimeout(() => { teach({ e: '💡', n: tip[1], en: tip[0], sor: `pp_tip_${prRoom}_${k}` }); }, 900); } return t0(b); }; }
{ const a0 = hamAct; hamAct = async k => { const r = await a0(k); if (k === 'eat') { const box = $('hamFood'), q = prPets[prSel], ok = new Set((q && PP_EAT[q.k]) || []); if (box && q) { const L = box.querySelector('.hamfoods'), bs = L ? [...L.querySelectorAll('button[data-food]')] : []; bs.forEach(b => { const id = b.dataset.food.slice(2); if (ok.has(id)) { b.classList.add('fit'); b.insertAdjacentHTML('beforeend', '<em>👍</em>'); } else if ((PP_NOEAT[q.k] || {})[id]) b.insertAdjacentHTML('beforeend', '<em>⚠️</em>'); }); bs.filter(b => b.classList.contains('fit')).reverse().forEach(b => L.prepend(b)); } } return r; }; }
{ const e0 = hamEat; hamEat = async k => { const q = prPets[prSel], id = k.slice(2), bad = q && (PP_NOEAT[q.k] || {})[id]; if (bad) { S.no(); $('hamFood').hidden = true; const A = find(ANIMALS, q.k); fxAt('🙅', q.x, q.y, 50); return teach({ e: '⚠️', n: bad[1], en: bad[0], sor: `pp_noeat_${q.k}_${id}` }); } return e0(k); }; }
