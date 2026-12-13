# 🇯🇵 2027年1月8日–1月12日 東京・橫濱 5日4夜互動行程網（蛋奶素專屬・手機隨身版＋桌面版）

本專案包含：
- **`mobile.html` / `mobile.css` / `mobile.js`**：📱 **隨身手機專用版 Web App**（專為旅途中單手操作設計：底部五格導航欄、左右滑動切換 Day 1–5、46px 大粒 Google Maps 一鍵導航／Yahoo!乗換即時班次掣、一撳全屏放大「蛋奶素＆買 140 紙箱日文指差し大字卡」、酒店地址複製及同步 Checklist）
- **`index.html` / `styles.css` / `app.js`**：🖥️ **完整桌面／平板／手機自適應總覽版**（電腦大螢幕規劃或列印用，手機打開亦會自動顯示底部導覽列）
- **`manifest.json` / `sw.js` / `images/`**：📲 **PWA 主畫面安裝與離線快取**（放上 GitHub Pages 後，喺手機打開一次即自動快取全套行程及 29 張相片，入地下鐵或 K-Arena 無訊號都照樣開到！）
- **`20270108_日本東京橫濱行程手冊_離線版.pdf`**：📄 26 頁全展開高排版離線 PDF 手冊
- **`20270108_日本東京橫濱行程表.md`**：📝 純文字 Markdown 版行程底稿

---

## 🚀 1 分鐘放上 GitHub Pages（免裝軟件網頁上傳法）

1. 登入 [GitHub](https://github.com/)，按右上角 **`+`** ➔ **`New repository`**。
2. Repository name 輸入例如 `japan-202701`（揀 **Public**，免費開 GitHub Pages），按 **`Create repository`**。
3. 喺新倉庫頁面按 **`uploading an existing file`**。
4. 將本資料夾入面嘅檔案一齊拖拉（Drag & Drop）入網頁：
   - `mobile.html`、`mobile.css`、`mobile.js`
   - `index.html`、`styles.css`、`app.js`、`data.js`
   - `manifest.json`、`sw.js`、`.nojekyll`
   - `images`（**整個相片資料夾**一齊拖入去）
   - `20270108_日本東京橫濱行程手冊_離線版.pdf`
   然後按最底綠色掣 **`Commit changes`**。
5. 上傳完成後，按頂部 **`Settings`** ➔ 左側欄 **`Pages`** ➔ **Build and deployment** 下方 **Branch** 揀 **`main`**（資料夾 `/ (root)`）➔ 按 **`Save`**。
6. 等約 1 分鐘刷新頁面，就會出現你專屬網址：
   - 📱 **手機隨身直入網址（最推薦喺日本用）**：`https://<你嘅GitHub名>.github.io/japan-202701/mobile.html`
   - 🖥️ **主頁總覽網址**：`https://<你嘅GitHub名>.github.io/japan-202701/`

---

## 📲 手機「加至主畫面」變成獨立離線 App 教學

- **iPhone (Safari)**：用 Safari 打開上面個 `.../mobile.html` 網址 ➔ 按底部中間 **「分享」** 圖示 ➔ 揀 **「加至主畫面 (Add to Home Screen)」**。
- **Android (Chrome)**：用 Chrome 打開 `.../mobile.html` 網址 ➔ 按右上角 **`⋮`** ➔ 揀 **「安裝應用程式 / 加至主畫面」**。
- 加好後桌面會有獨立 **「2027日本行程」** App Icon，全螢幕無網址列，而且已自動離線儲存所有景點資料同相片！
