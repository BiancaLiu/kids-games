/* 【town/park.js】公園 */
function openPark() {
  const w = world(), pets = w.animals.filter(a => find(ANIMALS, a.k)[4] === 'pet');
  showPlace(placeHead('🌳', '公園', 'Park', 'park') + `<p class="lead">Let's play in the park! Tap things to hear the English.${pets.length ? ' Your pets came for a walk too.' : ''}<span class="zb">來公園玩！點東西聽英文${pets.length ? '，你的寵物也來散步了' : ''}。</span></p><div class="parkfield">${PARK.map(p => `<button data-say="${p[0]}" data-en="${esc(p[3])}" data-zh="${esc(p[2])}" data-e="${p[1]}" class="pk">${p[1]}<small>${esc(p[3])}</small></button>`).join('')}${pets.map(a => { const A = find(ANIMALS, a.k); return `<button data-say="${A[0]}" data-en="${esc(A[7])}" data-zh="${esc(A[2])}" data-e="${A[1]}" class="pk pet">${A[1]}<small>${esc(A[7])}</small></button>`; }).join('')}<span class="kidp">🧒</span></div>`);
}
