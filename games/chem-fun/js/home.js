/* 【home.js】首頁：四瓶溶液就是四個階段，亮了幾格就裝多滿；下面是單元表（長得像週期表） */
{
const { $, $$, S, say, hush, best, cfg, setCfg, STG, LIST } = CF; const app = () => $('#app');
const inHub = () => { try { return window.parent !== window; } catch (e) { return true; } }, town = /[?&]from=town\b/.test(location.search);
const out = () => { if (town) return void (location.href = '../art-town/'); if (inHub()) { try { parent.postMessage({ type: 'kg-home' }, location.origin); } catch (e) {} } else location.href = '../../'; };
const LQ = { e: '#ffcf1f', j: '#0b6fc2', s: '#7a1f8f', x: '#e0257f' }, DK = { e: '#e0a800', j: '#07508f', s: '#571267', x: '#a8145b' };
/* 四種瓶子：錐形瓶、圓底燒瓶、量筒、試管架上的大試管。y 從瓶底往上算液面 */
const BOT = {
  e: ['M34 26V74L8 138Q3 152 18 152H82Q97 152 92 138L66 74V26', 'M28 22H72'],
  j: ['M38 26V66A44 44 0 1062 66V26', 'M32 22H68'],
  s: ['M26 20V152H74V20', 'M20 20H80'],
  x: ['M30 22V130A20 20 0 0070 130V22', 'M24 20H76']
};
function shelf(cur) {
  const x = { e: 8, j: 116, s: 222, x: 322 };
  return `<svg class="shelf" viewBox="0 0 430 214" role="group" aria-label="選一個階段"><defs>${Object.keys(BOT).map(k => `<clipPath id="cp${k}"><path d="${BOT[k][0]}Z"/></clipPath>`).join('')}</defs><rect x="0" y="152" width="430" height="62" fill="#17202b"/><rect x="0" y="152" width="430" height="7" fill="#3a4a5e"/>
  ${Object.keys(BOT).map(k => { const L = LIST.filter(u => u.st === k), f = L.filter(u => best(u.id)).length / L.length, y = 128 - f * 74; return `<g class="bt ${cur === k ? 'on' : ''}" data-st="${k}" tabindex="0" role="button" aria-label="${STG[k][0]}，亮了 ${Math.round(f * L.length)} 格，共 ${L.length} 格" transform="translate(${x[k]} 0)"><rect x="-4" y="0" width="108" height="214" fill="transparent"/><ellipse cx="50" cy="156" rx="46" ry="5" fill="#0a0f16" opacity=".5"/><path d="${BOT[k][0]}Z" fill="#eef4f9"/><g clip-path="url(#cp${k})"><rect x="0" y="${y}" width="100" height="160" fill="${LQ[k]}"/><path d="M62 ${y}H100V160H52Q74 130 62 ${y}Z" fill="${DK[k]}" opacity=".55"/><ellipse cx="50" cy="${y}" rx="60" ry="4" fill="#fff" opacity=".35"/>${[[34, 12], [46, 26], [58, 16], [40, 40]].map(([a, b], i) => `<circle class="bb" style="animation-delay:${i * .7}s" cx="${a}" cy="${y + b}" r="${2 + i % 3}" fill="#fff" opacity=".7"/>`).join('')}</g><path d="${BOT[k][0]}" fill="none" stroke="#17202b" stroke-width="3.6" stroke-linejoin="round"/><path d="${BOT[k][1]}" stroke="#17202b" stroke-width="6" stroke-linecap="round"/><path d="${k === 'e' ? 'M20 132L40 82' : k === 'j' ? 'M20 100Q18 118 30 132' : 'M35 60V126'}" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/><text x="50" y="184" text-anchor="middle">${STG[k][0]}</text><text x="50" y="203" text-anchor="middle" class="s">${Math.round(f * L.length)}／${L.length} 格</text></g>`; }).join('')}</svg>`;
}
function home(st) {
  CF.stopPlay(); st = st || cfg().st || 'e'; setCfg({ st }); document.body.className = 'home st-' + st; const L = LIST.filter(u => u.st === st), last = LIST.find(u => u.id === cfg().last && u.steps), subs = st === 'x' ? [...new Set(L.map(u => u.sub))] : [''];
  app().innerHTML = CF.bar('<h1>化學好好玩</h1><span id="kg-cloud-slot"></span>', town ? '回小鎮' : '回樂園') + `<div class="hero"><div class="in"><p class="ask">你想打開哪一瓶？</p>${shelf(st)}</div></div><main class="wrap"><div class="hd"><h2>${STG[st][0]}</h2><p>${STG[st][1]}${st === 'e' ? '。溶解、酸鹼變色、燃燒和生鏽在「自然好好玩」' : ''}</p></div>${last && !best(last.id) ? `<button type="button" class="cont" data-u="${last.id}">接著玩「${last.n}」</button>` : ''}${subs.map(s => `${s ? `<h3>${s}</h3>` : ''}<div class="grid">${L.filter(u => !s || u.sub === s).map(u => { const b = best(u.id); return `<button type="button" class="tile ${b ? 'on' : ''} ${u.steps ? '' : 'soon'}" data-u="${u.id}"><small>${u.no}</small><b>${u.c}</b><em>${u.n}</em>${u.steps ? (b ? CF.stars(b) : '<i></i>') : '<i>準備中</i>'}</button>`; }).join('')}</div>`).join('')}<p class="foot">實驗都在畫面裡做，看看就好，不要在家照著做。家裡的清潔劑不可以混在一起用。<br>內容依照教育部十二年國教自然科學領域課綱。</p></main>`;
  $('#bk').onclick = () => { S.tap(); out(); }; $('#snd').onclick = CF.sndTap; CF.paint(); if (home.on) scrollTo(0, 0); home.on = 1;
  const sel = e => { const g = e.target.closest('[data-st]'); if (!g) return; S.pop(); home(g.dataset.st); say(STG[g.dataset.st][0] + '，' + STG[g.dataset.st][1] + '。'); }; $('.shelf').onclick = sel; $('.shelf').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sel(e); } };
  $('.wrap').onclick = e => { const b = e.target.closest('[data-u]'); if (b) { S.tap(); CF.open(b.dataset.u); } };
}
CF.home = home;
CF.boot = () => { const q = new URLSearchParams(location.search), id = q.get('u'), st = q.get('st'); if (id && LIST.some(u => u.id === id && u.steps)) CF.open(id); else home(STG[st] ? st : id && STG[id[0]] ? id[0] : null); };
}
/* 右上角的登入牌子（cloud.js 只放一次）：換頁會重畫標頭，所以記住它，回到首頁再放回去；玩的時候收起來 */
(() => {
  let host, seated;
  new MutationObserver(() => {
    const h = document.getElementById('kg-cloud'), s = document.getElementById('kg-cloud-slot');
    if (h && h !== host) { host = h; seated = h.parentNode !== document.body; }
    if (!host) return;
    if (!seated) { const d = s ? '' : 'none'; if (host.style.display !== d) host.style.display = d; } else if (s && !s.contains(host)) s.appendChild(host);
  }).observe(document.body, { childList: true, subtree: true });
})();
