/* 【chess/chess.js】下棋好好玩：小鎮上的入口，打開 games/chess-fun/（棋和教學都在那個資料夾） */
TOWN.push('qifun'); PLACES.qifun = ['♟️', '下棋好好玩', 'Chess fun', '#4f8a5b']; TSLOT.push([168, 354, 14]);
const openChess = () => { location.href = '../chess-fun/?from=town'; };
