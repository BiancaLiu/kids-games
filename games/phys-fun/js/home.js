/* 【home.js】實驗室大廳：選階段（國小、國中、高中必修、高中選修），每個單元的小圖就是那個實驗的畫面。 */
{
const { $, $$, S, hush, press, btn, read, UNITS, best, cfg, setCfg, TH, pen } = PF;
const ST = { e: ['國小', '玩具裡的物理', '玩具、遊樂場和太空裡，都藏著物理。先猜，再動手試。'], j: ['國中', '理化裡的物理', '每個單元先做實驗，再看公式。數字都是照公式算出來的。'], s: ['高中必修', '每個高中生都會學', '從原子到行星，看看物理怎麼解釋這個世界。'], x: ['高中選修', '加深加廣選修物理', '五門選修，用模擬把公式變成看得到的東西。'] };
PF.STAGES = ST;
const town = /[?&]from=town\b/.test(location.search), inHub = () => { try { return window.parent !== window; } catch (e) { return true; } };
const out = () => { if (town) return void (location.href = '../art-town/'); if (inHub()) { try { parent.postMessage({ type: 'kg-home' }, location.origin); } catch (e) {} } else location.href = '../../'; };
/* 小圖：直接用那個實驗畫一張 */
PF.thumb = (cv, u) => { try { const s = u.sim(); if (u.pose) u.pose(s); if (s.step) for (let i = 0; i < (u.warm || 40); i++) s.step(1 / 30); const k = cv.width / 360; cv.height = Math.round(s.H * k); const c = cv.getContext('2d'), P = TH[u.st]; c.setTransform(k, 0, 0, k, 0, 0); c.fillStyle = P.bg; c.fillRect(0, 0, 360, s.H); s.draw(pen(c, P)); if (s.off) s.off(); } catch (e) { console.error(u.id, e); } };
let io = null;
function home(st) {
  hush(); st = ST[st] ? st : ST[cfg().st] ? cfg().st : 'e'; setCfg({ st }); document.body.className = st + ' hall'; const L = UNITS.filter(u => u.st === st), last = UNITS.find(u => u.id === cfg().last), secs = [...new Set(L.map(u => u.sec))], got = L.filter(u => best(u.id)).length;
  const hero = last && last.st === st ? last : L.find(u => !best(u.id)) || L[0];
  $('#app').innerHTML = `<header class="bar"><button type="button" class="ib" id="bk">${town ? '回小鎮' : '回樂園'}</button><h1></h1><button type="button" class="vo" id="vo" hidden></button><span class="coin"><i></i><b id="cn">${PF.allCoins()}</b></span><span id="kg-cloud-slot"></span></header>
  <main class="wrap"><section class="hero"><div><h2 data-r>物理好好玩</h2><p data-r>${ST[st][2]}</p></div>${hero ? `<button type="button" class="big" data-u="${hero.id}"><canvas width="720" data-c="${hero.id}"></canvas><span><b>${hero === last ? '接著做：' : '先做這個：'}${hero.n}</b><small>${hero.d}</small></span></button>` : ''}</section>
  <nav class="tabs" aria-label="選階段">${Object.keys(ST).map(k => `<button type="button" data-t="${k}" aria-pressed="${k === st}"><b>${ST[k][0]}</b><small>${ST[k][1]}</small></button>`).join('')}</nav>
  ${secs.map(z => { const M = L.filter(u => u.sec === z); return `<h3>${z}<small>${M.filter(u => best(u.id)).length}／${M.length}</small></h3><div class="units">${M.map(u => `<button type="button" class="unit" data-u="${u.id}"><canvas width="300" height="216" data-c="${u.id}"></canvas><b>${u.n}</b><small>${u.d}</small><span class="s3" aria-label="${best(u.id)} 顆星">${[1, 2, 3].map(i => PF.star(i <= best(u.id))).join('')}</span></button>`).join('')}</div>`; }).join('')}
  ${st === 'e' ? '<p class="foot">國小的自然課單元放在「自然好好玩」。這裡是課本以外的物理遊戲。</p>' : '<p class="foot">內容依照十二年國教課綱。學校用的版本，順序可能不一樣。</p>'}</main>`;
  $('#bk').hidden = !!window.PFPV; $('#bk').onclick = () => { S.tap(); out(); }; $('#vo').onclick = press; btn(); $('.tabs').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { S.tap(); home(b.dataset.t); } }; $('.wrap').addEventListener('click', e => { const b = e.target.closest('[data-u]'); if (b) { S.tap(); PF.begin(b.dataset.u); } });
  if (io) io.disconnect(); io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); PF.thumb(e.target, UNITS.find(u => u.id === e.target.dataset.c)); } }), { rootMargin: '200px' }); $$('canvas[data-c]').forEach(c => io.observe(c)); scrollTo(0, 0); read();
}
PF.home = home;
PF.boot = () => { const od = u => 'ejsx'.indexOf(u.st) * 1e4 + u.id.charCodeAt(0) * 100 + +u.id.slice(1); UNITS.sort((a, b) => od(a) - od(b)); const h = new URLSearchParams(location.search), id = h.get('u') || (/^#[a-z]\d+$/.test(location.hash) ? location.hash.slice(1) : ''); if (id && UNITS.some(u => u.id === id)) return PF.begin(id, +h.get('p') || 0); home(h.get('st')); };
}
/* 右上角的登入牌子（cloud.js 只放一次）：換頁會重畫標頭，所以記住它，回到大廳再放回去；做實驗時收起來 */
(() => {
  let host, seated;
  new MutationObserver(() => {
    const h = document.getElementById('kg-cloud'), s = document.getElementById('kg-cloud-slot'); if (h && h !== host) { host = h; seated = h.parentNode !== document.body; } if (!host) return;
    if (!seated) { const d = s ? '' : 'none'; if (host.style.display !== d) host.style.display = d; } else if (s && !s.contains(host)) s.appendChild(host);
  }).observe(document.body, { childList: true, subtree: true });
})();
