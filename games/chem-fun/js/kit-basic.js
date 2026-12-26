/* 【kit-basic.js】基本玩法：選一選 pick、分一分 sort、算一算 num。
   每種玩法都是 W.名字(host, o, api)，做對了叫 api.win(說明)，還沒對叫 api.no(提示)。回傳 { stop() } 可以省略。 */
{
const { $, $$, fmt, mix, S, W } = CF;

/* pick：o = { a: [選項], c: 對的是第幾個, no: { 第幾個: 為什麼不是 }, keep: 1 不洗牌, pic: 圖 } */
W.pick = (host, o, api) => {
  const ord = o.keep ? o.a.map((_, i) => i) : mix(o.a.map((_, i) => i));
  host.innerHTML = `${o.pic ? `<div class="pic">${o.pic}</div>` : ''}<div class="opts ${o.a.every(x => x.length < 7) ? 'two' : ''}">${ord.map(i => `<button type="button" class="opt" data-i="${i}">${fmt(o.a[i])}</button>`).join('')}</div>`;
  let end = 0; $('.opts', host).onclick = e => {
    const b = e.target.closest('.opt'); if (!b || b.disabled || end) return; const i = +b.dataset.i;
    if (i === o.c) { end = 1; b.classList.add('yes'); $$('.opt', host).forEach(x => { x.disabled = true; }); api.win(); }
    else { b.classList.add('nah'); b.disabled = true; api.no((o.no && o.no[i]) || ''); }
  };
  return { solve() { const b = $(`.opt[data-i="${o.c}"]`, host); if (b) b.click(); } };
};

/* sort：一次一張，放進籃子。o = { bins: [籃子], items: [[字, 第幾個籃子, 為什麼]] } */
W.sort = (host, o, api) => {
  const L = mix(o.items); let i = 0, busy = 0;
  const draw = () => {
    host.innerHTML = `<div class="srt"><div class="card" id="crd">${fmt(L[i][0])}</div><p class="cnt">第 ${i + 1} 張，共 ${L.length} 張</p><div class="bins n${o.bins.length}">${o.bins.map((b, k) => `<button type="button" class="bin" data-b="${k}"><b>${fmt(b)}</b><span>${L.slice(0, i).filter(x => x[1] === k).map(x => `<i>${fmt(x[0])}</i>`).join('')}</span></button>`).join('')}</div></div>`;
    $('.bins', host).onclick = e => {
      const b = e.target.closest('.bin'); if (!b || busy || i >= L.length) return; const k = +b.dataset.b;
      if (k !== L[i][1]) { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return api.no(L[i][2] || ''); }
      busy = 1; S.put(); const why = L[i][2]; $('#crd', host).classList.add('go'); setTimeout(() => { busy = 0; i++; if (i < L.length) { draw(); if (why) api.tip(why, 1); } else { i = L.length; host.querySelector('.srt').classList.add('fin'); $('#crd', host).remove(); $('.cnt', host).textContent = '全部分好了'; api.win(); } }, CF.still() ? 0 : 260);
    };
  };
  draw(); return { solve() { const t = () => { const b = $(`.bin[data-b="${L[i] && L[i][1]}"]`, host); if (b && i < L.length) { b.click(); setTimeout(t, 300); } }; t(); } };
};

/* num：按數字鍵。o = { a: 答案, tol: 可以差多少, u: 單位, pic } */
W.num = (host, o, api) => {
  let v = ''; const K = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '.', '0', '⌫'];
  host.innerHTML = `${o.pic ? `<div class="pic">${o.pic}</div>` : ''}<div class="npad"><output class="nout" id="nout" aria-live="polite">&nbsp;</output><div class="keys">${K.map(k => `<button type="button" data-k="${k}" aria-label="${k === '⌫' ? '刪掉' : k === '.' ? '小數點' : k}">${k}</button>`).join('')}</div><button type="button" class="chk" id="nk" disabled>對答案</button></div>`;
  const show = () => { $('#nout', host).innerHTML = (v || '&nbsp;') + (o.u ? ` <small>${fmt(o.u)}</small>` : ''); $('#nk', host).disabled = !v || v === '.'; };
  const press = k => { S.tap(); if (k === '⌫') v = v.slice(0, -1); else if (k === '.') { if (!v.includes('.')) v += v ? '.' : '0.'; } else if (v.length < 8) v += k; show(); };
  $('.keys', host).onclick = e => { const b = e.target.closest('[data-k]'); if (b) press(b.dataset.k); };
  $('#nk', host).onclick = () => { const d = Math.abs(+v - o.a); if (d <= (o.tol || 1e-9)) { $$('button', host).forEach(b => { b.disabled = true; }); $('#nout', host).classList.add('yes'); api.win(); } else api.no(o.near ? o.near(+v) : (+v > o.a ? '再小一點。' : '再大一點。')); };
  const kd = e => { if (!host.isConnected) return removeEventListener('keydown', kd); if (/^[0-9.]$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('⌫'); else if (e.key === 'Enter' && !$('#nk', host).disabled) { e.preventDefault(); $('#nk', host).click(); } };
  addEventListener('keydown', kd); show(); return { stop() { removeEventListener('keydown', kd); }, solve() { v = String(o.a); show(); $('#nk', host).click(); } };
};
}
