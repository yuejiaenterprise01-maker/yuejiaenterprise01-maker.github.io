# 岳佳印刷設計｜官網首頁第一版

這是一份可部署至 GitHub Pages 的靜態網站首頁原型。

## 目前包含
- 繁體中文 / English 切換
- 桌機、平板、手機響應式版型
- 首頁、關於、服務、工藝、作品、聯絡區塊
- 不含伺服器端程式或資料庫

## 尚待岳佳確認
1. 正式英文公司名稱與品牌標誌。
2. 各項服務目前是否仍承作，以及分類名稱。
3. 實際產品照片與作品案例（目前使用 CSS 示意視覺）。
4. 最新電話、Email、LINE、地址及營業資訊。
5. 公司自有網域名稱與 DNS 管理權限。
6. 舊網站的重要頁面、文章及圖片是否需要完整移轉。

## 本機預覽
直接以瀏覽器開啟 `index.html` 即可預覽。正式上線前建議以桌面與手機各測試一次。

## GitHub Pages 部署
1. 建立 GitHub Repository，例如 `yuejia-company-website`。
2. 上傳本資料夾內的 `index.html`、`styles.css`、`script.js` 與 `assets` 資料夾。
3. 進入 Repository → Settings → Pages。
4. 在 Build and deployment 選擇 Deploy from a branch。
5. 選擇 `main` 與 `/ (root)`，儲存。
6. 等待 GitHub Pages 部署完成，於 Pages 頁面開啟網站網址。

## 自有網域注意事項
目前 `yuejia.jimdofree.com` 是 Jimdo 子網域，並非可直接移轉到 GitHub Pages 的自有網域。
建議先註冊或確認公司持有的獨立網域，再於 GitHub Pages 設定 Custom domain，並依網域註冊商 DNS 設定指示新增記錄。不要在新站測試完成前停用舊 Jimdo 網站。

## 圖片替換
將正式圖片放入 `assets`，並在 `styles.css` 將下列示意圖路徑替換為真實檔案：
- `assets/hero-placeholder.jpg`
- `assets/craft-placeholder.jpg`
服務卡及作品區目前採 CSS 色塊示意，正式版應改用岳佳實際作品照片。

## 重要
GitHub Pages 公開網站的內容可被任何人瀏覽。請勿上傳客戶個資、報價、登入憑證、內部文件或其他機密資料。聯絡資訊目前刻意以待確認文字呈現，不會直接公開舊站電話或電子郵件。
