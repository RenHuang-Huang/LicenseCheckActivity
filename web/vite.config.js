import { defineConfig } from 'vite';

export default defineConfig({
    // 設定 base 為 './' 以支援相對路徑部署 (例如 GitHub Pages 非根目錄)
    base: './',
    build: {
        outDir: 'dist',
        assetsDir: 'assets',
    }
});
