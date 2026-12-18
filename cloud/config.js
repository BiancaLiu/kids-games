/* 金幣雲端存檔的 Firebase 設定（家長的 Firebase 專案 kids-games-coins）。
   這些值本來就會出現在網頁上，安全是靠 Firestore 規則（只有登入的家長能讀寫自己家的資料）。
   改成 null 就會關掉雲端存檔，遊戲照舊只存在這台電腦。 */
window.CLOUD_CONFIG = {
  apiKey: "AIzaSyBgOekZQjGAQ34fycldjDSMJ753KYvUWZw",
  authDomain: "kids-games-coins.firebaseapp.com",
  projectId: "kids-games-coins",
  storageBucket: "kids-games-coins.firebasestorage.app",
  messagingSenderId: "1063654454158",
  appId: "1:1063654454158:web:1a6c69337dfcb1ea30aadf",
  // 寄信通知：家長自己的 Google 小程式（有人申請時寄給管理者，核准時寄給申請的人）
  notifyUrl: "https://script.google.com/macros/s/AKfycbzUNRMDPS2EXFbXkpTZ1b_IAFTcJLyG1-kro7oosVqOoaOOlMHLO0f4OxlnoqOVcxYNaA/exec"
};
