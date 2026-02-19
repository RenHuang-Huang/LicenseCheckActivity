# License Generator Web (網頁版授權產生器)

一個基於網頁的授權碼產生工具，原本是 Java Android 應用程式邏輯的移植版本。此工具允許使用者輸入 Device ID 與 AES Key，並在本地端產生加密後的授權碼。

## 特色

- **現代化 UI**: 簡潔的介面，支援 **淺色模式 (預設)** 與 **深色模式** 切換。
- **全繁體中文**: 針對台灣使用者優化的用語。
- **高安全性**: 所有運算皆在瀏覽器端透過 JavaScript 完成，**不傳送任何資料到伺服器**。
- **可自訂 AES Key**: 允許使用者輸入用於加密的 16-byte AES Key (預設: `Format2044153997`)。
- **無外部依賴**: 使用 `crypto-js` 進行加密，所有依賴皆已打包，無需外部 CDN 即可運作。
- **一鍵複製**: 方便的一鍵複製功能。
- **PWA Ready**: (未來規劃) 可作為 PWA 安裝。

## 使用方法

1.  開啟 `web/index.html` (建議使用 VS Code Live Server 或類似工具，也可直接開啟)。
2.  輸入 **Device ID** (例如: `12345`)。
3.  (選填) 修改 **AES Key** (預設已填入)。
4.  (選填) 輸入 **過期時間** (Timestamp, 毫秒)。
5.  點擊 **產生授權碼**。
6.  點擊右側的 **複製** 按鈕將結果複製到剪貼簿。

## 開發與建置

本專案使用 NPM 管理依賴。

### 安裝依賴

```bash
cd web
npm install
```

### 建置 (Production)

```bash
npm run build
```

產出的檔案位於 `web/dist` 目錄。

## 技術棧

- **HTML5 / CSS3**: 原生架構與樣式 (使用 CSS Variables 實作主題切換)。
- **JavaScript (ES6+)**: 核心邏輯。
- **Crypto-js**: AES-128-ECB 加密實作。
- **Vite**: 前端建置工具。

## 授權

MIT License
