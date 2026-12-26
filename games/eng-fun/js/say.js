/* 【say.js】「說說看」的框：聽 → 按麥克風說 → Coco 說哪裡很清楚、哪一個字可以更好 → 聽自己的聲音。單字、句子、對話都用這個 */
{
const { $, $$, esc, S, play, hush, ICON, pick, addCoins, setCfg, cfg } = EF, Z = EF.ZH, T = EF.TIP;
const chips = (t, J) => { let n = 0; return t.replace(/’/g, "'").split(/([A-Za-z']+)/).map((x, i) => { if (i % 2 === 0) return x.trim() ? `<i>${esc(x.trim())}</i>` : ''; const w = J && J.W[n], h = J && J.hint && J.hint.i === n, o = h && J.hint.let; n++; const y = o ? esc(x.slice(0, o[0])) + `<b>${esc(x.slice(o[0], o[0] + o[1]))}</b>` + esc(x.slice(o[0] + o[1])) : esc(x); return `<span class="w ${w ? (h ? 'hint' : 'ok') : ''}">${y}</span>`; }).join(' ').replace(/ (<i>[.,!?])/g, '$1'); };
const tipOf = h => (h.kind === 'miss' ? `${T.miss}再說一次整句。` : h.kind === 'end' ? `「${h.w}」${T.end}` : h.kind === 'alt' && h.P === 'TH' && 'S T F D'.split(' ').includes(h.alt) ? `th 聽起來有點像 ${h.alt.toLowerCase()}。${T.TH}` : T[h.P] || '聽一次，再跟著說。');
EF.tipOf = tipOf;
/* 麥克風打不開時，告訴大人怎麼做 */
async function micHelp(e) {
  const n = (e && e.name) || 'none', LIVE = 'https://biancaliu.github.io/kids-games/games/eng-fun/', app = /; wv\)|FBAN|FBAV|Line\//.test(navigator.userAgent) || (location.hostname !== 'biancaliu.github.io' && n === 'NoMic'); let p = ''; try { p = (await navigator.permissions.query({ name: 'microphone' })).state; } catch (_) {}
  const code = `<small>給大人看的代號：${esc(n)} ${esc(p)}</small>`;
  if (app || (n === 'NotAllowedError' && location.hostname !== 'biancaliu.github.io')) return `<b>這裡開不了麥克風。</b>用手機或電腦的瀏覽器（Chrome、Safari）打開這個網頁，按「允許」就能錄。${location.hostname !== 'biancaliu.github.io' ? '試玩版剛按完「允許」時會重新整理，再進來一次就好。' : ''}${location.hostname === 'biancaliu.github.io' ? `<br><a href="${LIVE}" target="_blank" rel="noopener">到瀏覽器打開</a>` : ''}${code}`;
  if (n === 'NotAllowedError' && p !== 'denied') return `<b>要按「允許」，Coco 才聽得到。</b>再按一次麥克風，出現問題時選「允許」。${code}`;
  if (n === 'NotAllowedError') return `<b>這個網頁的麥克風被關掉了。</b>按網址旁邊的小圖示，把麥克風打開，再重新整理。${code}`;
  return `<b>找不到麥克風，或別的 App 正在用。</b>關掉其他 App 再試一次。${code}`;
}
/* 第一次：下載耳朵 */
function earSheet() {
  return new Promise(res => {
    const d = document.createElement('div'); d.className = 'sheet'; d.innerHTML = `<div class="box" role="dialog" aria-modal="true" aria-label="下載 Coco 的耳朵">${EF.coco('listen')}<h2>Coco 要裝上耳朵</h2><p>第一次要下載約 75 MB，請大人用 Wi-Fi。下載一次，以後都能用。</p><p class="sm">聲音在這台裝置裡比對，不會送給別人聽寫。</p><div class="bar2" hidden><i></i></div><p class="sm pc" hidden></p><button type="button" class="go" data-a="y">下載</button><button type="button" class="sec" data-a="n">先不用，只錄音</button></div>`; document.body.appendChild(d);
    d.onclick = async e => { const b = e.target.closest('[data-a]'); if (!b) return; S.tap(); if (b.dataset.a === 'n') { EF.Ear.E.on = null; d.remove(); return res(false); }
      $('.bar2', d).hidden = $('.pc', d).hidden = false; b.hidden = true; EF.Ear.E.on = p => { $('.bar2 i', d).style.width = p * 100 + '%'; $('.pc', d).textContent = p > .98 ? '快好了…' : `下載 ${Math.round(p * 100)}%`; };
      try { await EF.Ear.ready(); EF.Ear.E.on = null; if (d.isConnected) { d.remove(); res(true); } } catch (err) { b.hidden = false; b.textContent = '再試一次'; $('.pc', d).textContent = '沒有下載成功，看看網路有沒有連上。'; } };
  });
}
/* o: { opts: [{ t 句子, zh, sid }], big, npc, onpick(i), done(結果), auto } */
EF.sayer = (host, o) => {
  const many = o.opts.length > 1, el = document.createElement('div'); el.className = 'say' + (o.big ? ' big' : '') + (many ? ' many' : ''); host.appendChild(el); let cur = many ? -1 : 0, J = null, tries = 0, lost = 0, mine = null, st = 'idle', dead = false, first = null;
  el.innerHTML = `<div class="opts">${o.opts.map((x, i) => `<div class="opt" data-i="${i}"><p class="sent" lang="en">${chips(x.t)}</p>${o.big ? `<p class="kk">${EN_WORDS(x.t).map(w => EN_KK(w.k)).join(' ')}</p>` : ''}<p class="zh">${esc(x.zh || '')}</p><div class="tools"><button type="button" class="t" data-p="1" aria-label="聽">${ICON.play}聽</button><button type="button" class="t" data-p="0.7" aria-label="慢慢聽">${ICON.slow}慢慢聽</button></div></div>`).join('')}</div><div class="dock"><div class="coach" aria-live="polite"><div class="cc">${EF.coco('hi')}</div><div class="bub"></div></div><div class="mic"><button type="button" class="sec me" hidden>${ICON.me}聽我的</button><button type="button" class="rec" aria-label="按一下開始說"><span class="lv"></span>${ICON.mic}</button><button type="button" class="go nx" hidden>${o.nx || '下一個'}${ICON.next}</button></div><p class="lab">按一下，開始說</p></div>`;
  const q = s => $(s, el), mood = (m, h) => { if (dead) return; q('.cc').innerHTML = EF.coco(m); q('.bub').innerHTML = h; q('.coach').className = 'coach ' + m; }, lab = t => { q('.lab').textContent = t; };
  mood('hi', o.hello || (many ? '選一句說說看，都可以喔。' : '先聽一次，再換你說。'));
  const say1 = (i, r) => play(['f|' + o.opts[i].t], r);
  const nextOn = main => { const n = q('.nx'); n.hidden = false; n.className = (main ? 'go' : 'sec') + ' nx'; };
  const choose = i => { cur = i; $$('.opt', el).forEach(x => x.classList.toggle('off', many && +x.dataset.i !== i)); };
  async function recGo() {
    if (st === 'rec') { S.tap(); return EF.Ear.stop(); } if (st !== 'idle') return; hush();
    if (EF.Ear.want() && !EF.Ear.have()) { if (cfg().ear) EF.Ear.ready().catch(() => {}); else if (!(await earSheet())) setCfg({ noear: 1 }); if (dead) return; }
    st = 'rec'; let got; el.classList.add('wait'); lab('等一下，麥克風快好了'); mood('listen', '準備好…'); S.rec();
    try { got = await EF.Ear.start({ open: () => { if (dead || st !== 'rec') return; el.classList.add('on'); lab('說完會自動停，也可以按一下'); mood('listen', `<span class="tk0">請說，我在聽…</span><span class="wv" aria-hidden="true">${'<i></i>'.repeat(16)}</span>`); }, level: (v, heard) => { if (dead) return; const W = $$('.wv i', el); if (!W.length) return; for (let i = 0; i < W.length - 1; i++) W[i].style.height = W[i + 1].style.height; W[W.length - 1].style.height = Math.round(4 + v * 30) + 'px'; q('.lv').style.transform = `scale(${1 + v * .8})`; const t = q('.tk0'); if (heard && t && !t.dataset.h) { t.dataset.h = 1; t.textContent = '聽到你的聲音了！'; } }, max: 9000 }); }
    catch (e) { el.classList.remove('on', 'wait'); st = 'idle'; if (dead) return; mood('think', await micHelp(e)); lab('按一下，再試一次'); q('.nx').innerHTML = '我用嘴巴說好了' + ICON.next; nextOn(false); return; }
    el.classList.remove('on', 'wait'); q('.lv').style.transform = ''; if (dead) return; if (!got) { st = 'idle'; return lab('按一下，開始說'); } tries++; if (!got.quiet) { mine = got.a; q('.me').hidden = false; }
    let r; if (!EF.Ear.want()) r = got.quiet ? { ok: false, why: 'quiet' } : { ok: true, pick: many ? null : 0 };
    else { st = 'think'; mood('listen', got.quiet ? '我聽聽看…' : `錄到 ${(got.a.length / 16000).toFixed(1)} 秒，我聽聽看…${wave(got.a)}`); lab('Coco 正在聽'); try { r = await EF.Ear.hear(got, o.opts.map(x => x.t)); } catch (e) { r = got.quiet ? { ok: false, why: 'quiet' } : { ok: true, pick: many ? null : 0, off: 1 }; } } if (dead) return; st = 'idle'; lab('按一下，再說一次');
    if (!r.ok) { lost++; const no = r.why === 'quiet'; if (lost < 2 || no) { mood('think', `${no ? '沒有聽到聲音。靠近手機一點，再說一次。' : Z.dim + wave(got.a)}<small>給大人看的代號：${no ? 'Q' : 'M'} ${(got.a.length / 16000).toFixed(1)}s ${Math.round((got.peak || 0) * 1000)}/${Math.round((got.max || 0) * 1000)}${r.R ? ' ' + r.R.match.toFixed(1) : ''}</small>`); play('z|' + (no ? Z.again : Z.dim)); q('.nx').innerHTML = '先往下玩' + ICON.next; nextOn(false); return; } r = { ok: true, pick: many ? null : 0, off: 1 }; }
    if (r.pick == null) { mood('hi', '你說的是哪一句？點一下。'); $$('.opt', el).forEach(x => (x.onclick = () => { $$('.opt', el).forEach(y => (y.onclick = null)); S.tap(); choose(+x.dataset.i); keep(got, null); })); return; }
    choose(r.pick); keep(got, r.J);
  }
  async function keep(got, j) {
    const x = o.opts[cur], old = J; J = j; mine = got.a; const sv = await EF.Takes.save(x.sid, x.t, got.a); if (dead) return; if (first === null) { first = cur; addCoins(2); if (o.onpick) o.onpick(cur); }
    $(`.opt[data-i="${cur}"] .sent`, el).innerHTML = chips(x.t, J); q('.me').hidden = false; q('.nx').innerHTML = (o.nx || '下一個') + ICON.next; const h = J && J.hint, better = old && old.hint && (!h || h.i !== old.hint.i), K = h && h.kind !== 'miss' ? h.P : '', lots = K && (EF.hinted[K] || 0) >= 2; if (K) EF.hinted[K] = (EF.hinted[K] || 0) + 1;
    if (!J) { mood('happy', Z.kept); S.ok(); nextOn(true); play(['z|' + Z.kept, 200, EF.Takes.wav(EF.Takes.pack(mine))]); }
    else if (!h) { const t = better ? pick(Z.up) : pick(Z.clear); mood('happy', `<b>${t}</b>${wave(mine)}`); S.ok(); nextOn(true); play('z|' + t); }
    else if (tries > 2 || lots) { mood('happy', `<b>${Z.keep}</b>`); nextOn(true); play('z|' + Z.keep); }
    else { const t = pick(Z.near); mood('hi', `<b>${esc(h.w)}</b> 可以更清楚。${esc(tipOf(h))}${EF.has('f|' + h.w.toLowerCase()) ? `<button type="button" class="t one">${ICON.slow}聽這個字</button>` : ''}`); nextOn(false); play(['z|' + t, 150, EF.has('z|' + (T[h.P] || '')) && h.kind !== 'miss' && h.kind !== 'end' ? 'z|' + T[h.P] : null, h.kind === 'end' ? 'z|' + T.end : null, 'f|' + h.w.toLowerCase()], .8); }
    void sv;
  }
  el.addEventListener('click', e => {
    const p = e.target.closest('[data-p]'); if (p && st === 'idle') { S.tap(); say1(+p.closest('.opt').dataset.i, +p.dataset.p); return; }
    if (e.target.closest('.one') && J && J.hint) { play('f|' + J.hint.w.toLowerCase(), .7); return; } if (e.target.closest('.rec')) return recGo();
    if (e.target.closest('.me') && mine && st === 'idle') { S.tap(); play([EF.Takes.wav(EF.Takes.pack(mine)), 300, 'f|' + o.opts[cur].t]); return; }
    if (e.target.closest('.nx') && st === 'idle') { S.tap(); hush(); const r = { i: cur < 0 ? 0 : cur, spoke: first !== null, J }; api.kill(); o.done(r); }
  });
  const api = { el, kill() { dead = true; EF.Ear.stop(false); }, say1 }; if (o.auto !== false && !many) play([o.auto ? 'z|' + o.auto : null, 'f|' + o.opts[0].t]); return api;
};
EF.hinted = {};
/* 把錄到的聲音畫成小聲波 */
function wave(a) { const n = 28, k = Math.floor(a.length / n) || 1, L = []; for (let i = 0; i < n; i++) { let m = 0; for (let j = i * k; j < (i + 1) * k; j += 4) m = Math.max(m, Math.abs(a[j] || 0)); L.push(m); } const M = Math.max(...L, .01); return `<span class="wv still" aria-hidden="true">${L.map(v => `<i style="height:${Math.round(4 + v / M * 26)}px"></i>`).join('')}</span>`; }
}
