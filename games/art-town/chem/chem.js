/* 【chem/chem.js】化學好好玩：小鎮上的入口，打開 games/chem-fun/（單元和玩法都在那個資料夾） */
TOWN.push('chem'); PLACES.chem = ['⚗️', '化學好好玩', 'Chemistry', '#4b8fd6']; TSLOT.push([635, 52, 1]);
const openChem = () => { location.href = '../chem-fun/?from=town'; };
