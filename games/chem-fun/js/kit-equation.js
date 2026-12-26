/* 【kit-equation.js】平衡反應式：按加減改係數，兩邊的原子一樣多，天平就平了 */
{
const { $, $$, S, W, chem, fmt } = CF, { RX, atoms, col, BY } = window.CFD;
const gcd = (a, b) => b ? gcd(b, a % b) : a;
/* eq：o = { list: [反應代號] } */
W.eq = (host, o, api) => {
  let n = 0, K = [], end = 0; const L = o.list;
  function draw() {
    const [l, r, ans, t] = RX[L[n]]; K = ans.map(() => 1); end = 0; const box = (f, i) => `<div class="tm"><div class="mols" data-m="${i}"></div><div class="stp"><button type="button" data-d="-1" data-i="${i}" aria-label="少一個">−</button><output id="k${i}">1</output><button type="button" data-d="1" data-i="${i}" aria-label="多一個">＋</button></div><b>${chem(f)}</b><small>${CF.NAME[f] || ''}</small></div>`;
    host.innerHTML = `<p class="cnt">${L.length > 1 ? `第 ${n + 1} 個，共 ${L.length} 個・` : ''}${fmt(t)}</p><div class="eqn"><div class="sd">${l.map((f, i) => box(f, i)).join('<i>＋</i>')}</div><div class="arw" aria-label="變成"><svg viewBox="0 0 40 20"><path d="M2 10h30M25 3l9 7l-9 7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="sd">${r.map((f, i) => box(f, i + l.length)).join('<i>＋</i>')}</div></div><div class="tally" id="tly"></div>`;
    host.onclick = e => { const b = e.target.closest('[data-d]'); if (!b || end) return; const i = +b.dataset.i, v = K[i] + +b.dataset.d; if (v < 1 || v > 9) return; K[i] = v; +b.dataset.d > 0 ? S.put() : S.take(); show(); }; show();
  }
  function show() {
    const [l, r, ans] = RX[L[n]], F = [...l, ...r], T = {}; F.forEach((f, i) => { Object.entries(atoms(f)).forEach(([e, q]) => { T[e] = T[e] || [0, 0]; T[e][i < l.length ? 0 : 1] += q * K[i]; }); $('#k' + i, host).textContent = K[i]; const pc = CF.molPic(f, K[i] > 3 ? .55 : .8); $(`[data-m="${i}"]`, host).innerHTML = pc ? pc.repeat(K[i]) : ''; });
    const E = Object.entries(T), ok = E.every(([, [a, b]]) => a === b), mx = Math.max(...E.flatMap(([, x]) => x)); $('#tly', host).innerHTML = E.map(([e, [a, b]]) => `<div class="tl ${a === b ? 'eq' : ''}"><b style="--c:${col(e)[0]};--t:${col(e)[1]}">${e}</b><span class="lb"><i style="width:${a / mx * 100}%;background:${col(e)[0]}"></i></span><em>${a}</em><u>${a === b ? '＝' : a > b ? '＞' : '＜'}</u><em>${b}</em><span><i style="width:${b / mx * 100}%;background:${col(e)[0]}"></i></span></div>`).join('');
    if (!ok) return; const g = K.reduce(gcd); if (g > 1) return api.tip(`兩邊一樣多了！不過每個數字都可以再除以 ${g}，用最小的整數比較好。`, 0, '兩邊一樣多了，不過可以用更小的整數。');
    end = 1; S.ok(); $$('[data-d]', host).forEach(b => { b.disabled = true; }); if (n + 1 >= L.length) return api.win(); setTimeout(() => { if (!host.isConnected) return; n++; draw(); }, 1500);
  }
  draw(); return { solve() { const f = () => { if (!host.isConnected || (end && n + 1 >= L.length)) return; if (!end) { K = RX[L[n]][2].slice(); show(); } setTimeout(f, 1600); }; f(); } };
};
}
