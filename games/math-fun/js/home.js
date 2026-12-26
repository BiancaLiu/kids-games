/* 【home.js】開始畫面：選年級、選難度（看例題選「這個我會」）、幫我找起點，還有每個年級的單元和數寶圖鑑 */
{
const { $, $$, S, say, hush, UNITS, best, buddy, buddyName, cfg, setCfg, allCoins, W } = MF;
const GN = ['', '一', '二', '三', '四', '五', '六']; const app = () => $('#app');
const inHub = () => { try { return window.parent !== window; } catch (e) { return true; } };
const town = /[?&]from=town\b/.test(location.search);
const out = () => { if (town) return void (location.href = '../art-town/'); if (inHub()) { try { parent.postMessage({ type: 'kg-home' }, location.origin); } catch (e) {} } else location.href = '../../'; };
const top = (t, back) => `<header class="bar"><button type="button" class="ib" id="bk" aria-label="${back ? '上一頁' : town ? '回小鎮' : '回樂園'}">${back ? '←' : town ? '🏡' : '🎮'}</button><h1>${t}</h1><button type="button" class="ib" id="vol" aria-label="念題目的聲音">${cfg().quiet ? '🔇' : '🔊'}</button><span class="coin">💰 <b id="cn">${allCoins()}</b></span><span id="kg-cloud-slot"></span></header>`;
function wire(back) { $('#bk').onclick = () => { S.tap(); back ? back() : out(); }; $('#vol').onclick = () => { setCfg({ quiet: cfg().quiet ? 0 : 1 }); $('#vol').textContent = cfg().quiet ? '🔇' : '🔊'; if (cfg().quiet) hush(); }; scrollTo(0, 0); }
const live = u => !!u.make;

function start() {
  hush(); document.body.className = 'home'; const last = UNITS.find(u => u.id === cfg().last && live(u)), n = UNITS.filter(u => best(u.id)).length, show = UNITS.filter(u => best(u.id)).slice(-3); while (show.length < 3) { const u = UNITS.filter(x => !show.includes(x))[show.length * 5 % UNITS.length] || UNITS[show.length]; if (!u || show.includes(u)) break; show.push(u); }
  app().innerHTML = top('數學好好玩') + `<main class="wrap"><section class="cover"><div class="trio">${show.map(u => buddy(u, Math.max(best(u.id), n ? 0 : 3), 'joy')).join('')}</div><h2>你想從哪裡開始？</h2><p>不用照順序，選你會的先玩。想變難，隨時可以換。</p></section>
    ${last ? `<button type="button" class="cont" id="cont">${buddy(last, best(last.id), 'joy')}<span><b>接著上次玩</b><small>${GN[last.g]}年級・${last.n}</small></span><i>▶</i></button>` : ''}
    <h3>選年級</h3><div class="books">${[1, 2, 3, 4, 5, 6].map(g => { const L = UNITS.filter(u => u.g === g), d = L.filter(u => best(u.id)).length; return `<button type="button" class="book g${g}" data-g="${g}"><em>${GN[g]}</em><span>年級</span><small>${d ? `孵出 ${d}／${L.length}` : MF.GD[g]}</small></button>`; }).join('')}</div>
    <h3>選難度</h3><p class="sm">從上往下越來越難。看到「這個我會」，就從那裡開始。</p><div class="ladder">${MF.LADDER.map((x, i) => { const u = UNITS.find(v => v.id === x[0]); return `<button type="button" data-l="${i}" ${u && live(u) ? '' : 'disabled'}><b>${i + 1}</b><span>${x[2]}</span><small>${u && live(u) ? u.n : '準備中'}</small></button>`; }).join('')}</div>
    <button type="button" class="find" id="find"><b>🧭 不知道選哪個？</b><span>先玩幾題，我幫你找最適合的地方</span></button>
    <button type="button" class="find alb" id="alb"><b>🥚 我的數寶</b><span>${n ? `已經孵出 ${n} 隻` : '每學一個單元，就會孵出一隻'}</span></button>
    <button type="button" class="find up" id="up"><b>🚇 國中、高中數學</b><span>國一到高三，看圖一步一步學</span></button><p class="foot">內容依照 108 課綱國小數學。手寫的字只在這台裝置上認，不會傳出去。</p></main>`;
  wire(); if (last) $('#cont').onclick = () => { S.tap(); MF.begin(last.id); }; $('#find').onclick = () => { S.tap(); probe(); }; $('#alb').onclick = () => { S.tap(); album(); }; $('#up').onclick = () => { S.tap(); location.href = '../math-hs/' + (town ? '?from=town' : ''); };
  $('.books').onclick = e => { const b = e.target.closest('[data-g]'); if (b) { S.tap(); home(+b.dataset.g); } }; $('.ladder').onclick = e => { const b = e.target.closest('[data-l]'); if (!b || b.disabled) return; S.tap(); const x = MF.LADDER[+b.dataset.l]; MF.begin(x[0], x[1]); };
}
const FEEL = [['easy', '🌱', '輕鬆', '從最簡單的開始'], ['mid', '💪', '剛剛好', '跟課本差不多'], ['hard', '🔥', '挑戰', '直接玩難的']];
function home(g) {
  if (!g) return start(); hush(); document.body.className = 'grade g' + g; const L = UNITS.filter(u => u.g === g), f = cfg().feel || 'easy';
  app().innerHTML = top(GN[g] + '年級', 1) + `<main class="wrap"><div class="feel" role="group" aria-label="難度">${FEEL.map(x => `<button type="button" data-f="${x[0]}" aria-pressed="${f === x[0]}"><b>${x[1]} ${x[2]}</b><small>${x[3]}</small></button>`).join('')}</div><div class="units">${L.map(u => { const b = best(u.id); return `<button type="button" class="unit" data-u="${u.id}" ${live(u) ? '' : 'disabled'}>${buddy(u, b, b ? 'joy' : '')}<span><b>${u.n}</b><small>${live(u) ? u.d : '準備中'}</small><span class="dots5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= b ? 'on' : ''}"></i>`).join('')}</span></span></button>`; }).join('')}</div></main>`;
  wire(start); $('.feel').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; S.tap(); setCfg({ feel: b.dataset.f }); $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  $('.units').onclick = e => { const b = e.target.closest('[data-u]'); if (b && !b.disabled) { S.tap(); MF.begin(b.dataset.u); } };
}
function album() {
  hush(); document.body.className = 'home'; const ST = n => n < 1 ? '' : n < 3 ? '寶寶' : n < 5 ? '長大了' : '高手';
  app().innerHTML = top('我的數寶', 1) + `<main class="wrap">${[1, 2, 3, 4, 5, 6].map(g => { const L = UNITS.filter(u => u.g === g); return L.length ? `<h3>${GN[g]}年級 <small>${L.filter(u => best(u.id)).length}／${L.length}</small></h3><div class="alb-g">${L.map(u => { const b = best(u.id); return `<button type="button" data-u="${u.id}" ${live(u) ? '' : 'disabled'} class="${b ? 'got' : ''}">${buddy(u, b, b ? 'joy' : '')}<b>${b ? buddyName(u) : '？'}</b><small>${b ? ST(b) : u.n}</small></button>`; }).join('')}</div>` : ''; }).join('')}</main>`;
  wire(start); $('main').onclick = e => { const b = e.target.closest('[data-u]'); if (b && !b.disabled) { S.tap(); MF.begin(b.dataset.u); } };
}
/* 幫我找：從中間往上或往下試，每題都可以說「這個還沒學過」，不算錯 */
function probe() {
  const L = MF.LADDER.map((x, i) => [i, x]).filter(([, x]) => { const u = UNITS.find(v => v.id === x[0]); return u && live(u); }); let lo = -1, hi = L.length, at = Math.min(L.length - 1, Math.floor(L.length / 3)), n = 0, w = null;
  function ask() {
    if (w && w.destroy) w.destroy(); if (hi - lo <= 1 || n >= 5) return fin(); n++; const [, x] = L[at], u = UNITS.find(v => v.id === x[0]), q = u.make(Math.min(x[1], 3)); let miss = 0;
    document.body.className = 'playing g' + u.g; app().innerHTML = top('找找看', 1) + `<main class="stage"><div class="ask"><button type="button" class="who" id="rep" aria-label="再念一次">${buddy(u, 3, '')}<i>🔊</i></button><div class="q"><span class="tagl">試試看</span><p>${q.q}</p></div></div><div class="host" id="host"></div><div class="fb" id="fb" hidden></div></main><footer class="act"><button type="button" class="hint" id="no">還沒學過</button><button type="button" class="ok" id="ok" disabled>好了</button></footer>`;
    wire(start); say(q.say || q.q); $('#rep').onclick = () => say(q.say || q.q, 1); { const pic = q.pic || (q.w === 'num' || q.w === 'pick' ? '' : q.p.pic); if (pic) $('#host').insertAdjacentHTML('beforeend', `<div class="pic">${pic}</div>`); } w = W[q.w]($('#host'), q, { changed() { $('#ok').disabled = !w || !w.ready(); }, tip() {}, say, u, done() { $('#ok').click(); } });
    const step = up => { if (up) lo = at; else hi = at; at = up ? Math.min(hi - 1, at + Math.max(1, Math.ceil((hi - at) / 2))) : Math.max(lo + 1, at - Math.max(1, Math.ceil((at - lo) / 2))); setTimeout(ask, 700); };
    $('#no').onclick = () => { S.tap(); step(false); }; $('#ok').onclick = () => { if (w.before && w.before()) return; const r = w.check(); if (r.ok) { S.ok(); w.freeze(); step(true); } else if (!miss++) { S.hmm(); const f = $('#fb'); f.hidden = false; f.className = 'fb tip'; f.textContent = r.msg || '再想一次看看。'; } else { S.tap(); w.freeze(); step(false); } };
  }
  function fin() { const x = L[Math.max(0, lo)][1], up = L[Math.min(L.length - 1, lo + 1)][1], u = UNITS.find(v => v.id === x[0]), u2 = UNITS.find(v => v.id === up[0]); app().innerHTML = top('找到了', 1) + `<main class="stage end"><div class="hero">${buddy(u, 3, 'joy')}</div><h2>從這裡開始最好玩</h2><p class="say">${u2 === u ? `從「${u.n}」開始，一步一步來。` : `先玩你已經會的「${u.n}」熱身，再試試${GN[u2.g]}年級的「${u2.n}」。`}</p><div class="ebt"><button type="button" class="go" id="a">玩「${u.n}」</button>${u2 !== u ? `<button type="button" class="sec" id="b">玩「${u2.n}」</button>` : ''}<button type="button" class="lnk" id="c">自己選</button></div></main>`; wire(start); say('從這裡開始最好玩'); $('#a').onclick = () => MF.begin(u.id); if ($('#b')) $('#b').onclick = () => MF.begin(u2.id); $('#c').onclick = () => home(u2.g); }
  ask();
}
Object.assign(MF, { home, start, album });
}
/* 右上角的登入牌子（cloud.js 只放一次）：換頁會重畫標頭，所以記住它，回到首頁再放回去；作答時收起來，不擋按鈕 */
(() => {
  let host, seated;
  new MutationObserver(() => {
    const h = document.getElementById('kg-cloud'), s = document.getElementById('kg-cloud-slot');
    if (h && h !== host) { host = h; seated = h.parentNode !== document.body; }
    if (!host) return;
    if (!seated) { const d = s ? '' : 'none'; if (host.style.display !== d) host.style.display = d; } else if (s && !s.contains(host)) s.appendChild(host);
  }).observe(document.body, { childList: true, subtree: true });
})();
