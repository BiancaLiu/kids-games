/* 【kit-table.js】週期表：照題目去找元素。格子可以左右滑，上面會放大你點的那一格 */
{
const { $, $$, S, W, fmt } = CF, { EL, BY, CAT } = window.CFD;
const FACT = { H: '宇宙裡最多的元素。', He: '讓氣球飄起來，不會燒。', Li: '手機電池裡就有它。', C: '鑽石和鉛筆芯都是它做的。', N: '空氣裡大約五分之四是它。', O: '我們呼吸需要它。', F: '最會搶電子的元素。', Ne: '霓虹燈發出紅橘色光的就是它。', Na: '軟得可以用刀切，碰到水會激烈反應。', Mg: '燒起來有很亮的白光。', Al: '鋁箔和易開罐。', Si: '晶片和沙子裡都有它。', P: '骨頭和牙齒裡有它。', S: '黃色的固體，火山口常常看得到。', Cl: '自來水消毒會用到它的化合物。', Ar: '燈泡裡常常灌這種氣體。', K: '香蕉裡有它的離子。', Ca: '骨頭、蛋殼和貝殼裡都有它。', Fe: '人類用得最多的金屬。', Cu: '電線裡面紅紅的金屬。', Zn: '鍍在鐵的外面，可以防鏽。', Br: '在室溫下是液體的非金屬。', Ag: '導電最好的金屬。', I: '紫黑色的固體，優碘裡有它。', Au: '不容易生鏽，所以一直亮亮的。', Hg: '在室溫下是液體的金屬，有毒。', Pb: '很重的金屬，有毒。', U: '核能發電的燃料。', Kr: '有些燈泡會灌這種氣體。', Xe: '有些車子的大燈會用它。' };
CF.elTile = (e, big) => `<span class="etl c-${e.c}${big ? ' big' : ''}"><small>${e.z}</small><b>${e.s}</b><em>${e.n}</em></span>`;

/* table：o = { find: [{ q: 題目, s: 'Na' }｜{ q, cat: 'h', n: 3 }｜{ q, g: 1, n: 2 }｜{ q, p: 3, n: 2 }], rows: 只放前幾週期 } */
W.table = (host, o, api) => {
  const rows = o.rows || 7, F = o.find; let i = 0, got = [], won = 0; const cell = e => `<button type="button" class="pc c-${e.c}" data-s="${e.s}" style="grid-column:${e.f ? e.f + 3 : e.g};grid-row:${e.f ? e.p + 3 : e.p}" aria-label="${e.z} 號 ${e.n}"><small>${e.z}</small><b>${e.s}</b><em>${e.n}</em></button>`;
  host.innerHTML = `<div class="tq"><p id="tq"></p><div id="tz"></div></div><div class="ptw" tabindex="0" role="group" aria-label="週期表，可以左右滑"><div class="pt">${EL.filter(e => e.p <= rows && !e.f).map(cell).join('')}${rows > 5 ? `<span class="fb1" style="grid-row:6;grid-column:3">57–71</span><span class="fb1" style="grid-row:7;grid-column:3">89–103</span>` + EL.filter(e => e.f).map(cell).join('') : ''}</div></div><div class="lgd">${Object.entries(CAT).filter(([k]) => EL.some(e => e.c === k && e.p <= rows)).map(([k, n]) => `<span class="c-${k}">${n}</span>`).join('')}</div>`;
  const ask = () => { const f = F[i]; $('#tq', host).innerHTML = `<b>${i + 1}／${F.length}</b> ${fmt(f.q)}${f.n ? `<small>找到 ${got.length}，要 ${f.n} 個</small>` : ''}`; };
  const fits = (e, f) => f.s ? e.s === f.s : f.cat ? (f.cat.includes(e.c)) : f.g ? e.g === f.g && !e.f && !(f.not || []).includes(e.s) : e.p === f.p;
  $('.pt', host).onclick = ev => {
    const b = ev.target.closest('.pc'); if (!b) return; const e = BY[b.dataset.s], f = F[i]; $('#tz', host).innerHTML = CF.elTile(e, 1) + `<span>${CAT[e.c]}・第 ${e.p} 週期${e.f ? '' : `・第 ${e.g} 族`}<br>${FACT[e.s] || ''}</span>`; if (won) return S.tap();
    if (!fits(e, f)) { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return api.no(f.no ? f.no : f.s ? `這是${e.n}，再找找 ${f.s}。` : `${e.n}是第 ${e.p} 週期${e.f ? '' : `、第 ${e.g} 族`}的${CAT[e.c]}，不是這一題要的。`, f.no || '不是這一格，再找找看。'); }
    if (got.includes(e.s)) return; got.push(e.s); b.classList.add('hit'); S.put(); if (got.length >= (f.n || 1)) { i++; got = []; if (i >= F.length) { won = 1; $('#tq', host).textContent = '全部找到了'; api.win(); } else setTimeout(() => { $$('.pc.hit', host).forEach(x => x.classList.remove('hit')); ask(); api.say(F[i].q); }, 650); } if (!won) ask();
  };
  ask(); setTimeout(() => api.say(F[0].q), 0); { const t = EL.find(e => e.p === 2 && e.g === 1); if (t) $('#tz', host).innerHTML = CF.elTile(BY.H, 1) + '<span>點任何一格，這裡會放大給你看。</span>'; }
  return { solve() { const f = () => { if (won || !host.isConnected) return; const e = EL.find(x => x.p <= rows && fits(x, F[i]) && !got.includes(x.s)); $(`.pc[data-s="${e.s}"]`, host).click(); setTimeout(f, 700); }; f(); } };
};
}
