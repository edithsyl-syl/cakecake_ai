# 慢焙菓子室 Slowbake Studio — 靜態網站部署指南

## 資料夾結構
- `index.html`：首頁
- `products.html`：手工蛋糕產品及價目頁
- `about.html`：品牌故事及工作室資訊頁
- `css/style.css`：全站共用樣式
- `js/main.js`：手機選單、產品篩選及 GTM `dataLayer` (`whatsapp_click`) 追蹤
- `images/`：蛋糕及工作室圖片
- `sitemap.xml`、`robots.txt`、`vercel.json`：SEO 及 Vercel 部署設定

## 上線前 3 個快速替換項目
1. **更換正式網址**：全域搜尋 `https://www.slowbakestudio.hk` 並替換為你的自訂網域（影響 `canonical`、`og:url`、`og:image`、JSON-LD 及 `sitemap.xml` / `robots.txt`）。
2. **更換 WhatsApp 電話號碼**：全域搜尋 `6542xxxx` 並替換為你的實際 8 位香港電話號碼。
3. **接駁 GTM（Google Tag Manager）**：全域搜尋 `GTM-XXXXXXX` 並替換為你的 GTM 容器編號。

## GTM 設定 GA4 `whatsapp_click` 事件步驟
1. 在 GTM 建立 **自訂事件觸發條件 (Custom Event Trigger)**，事件名稱填入：`whatsapp_click`。
2. （選填）建立 Data Layer 變數：`button_location`、`product_name`、`product_price`、`link_url`。
3. 建立 **Google Analytics: GA4 事件代碼**，事件名稱設為 `whatsapp_click`，並掛載上述觸發條件即可。

## 部署到 Vercel
1. 將整個資料夾推送至 GitHub（或直接執行 `npx vercel`）。
2. 在 Vercel 匯入專案，Framework Preset 選 `Other`，Root Directory 保持預設 `./`，按 Deploy。
3. 於 Vercel Project Settings → Domains 綁定你的自訂網域。
