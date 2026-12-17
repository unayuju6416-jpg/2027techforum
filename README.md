# 2027 未來科技論壇（Vite + Bootstrap）

單頁式宣傳網站：導覽列、主視覺、議程、講者、活動資訊、聯絡表單、頁尾。

## 本機開發

需要 Node.js 20.19 以上。

```
npm install
npm run dev      # 開發預覽
npm run build    # 打包到 dist/
```

## 部署到 GitHub Pages

1. 在 GitHub 建立 repo，名稱 `2027techforum`（Public）。
2. 在專案資料夾執行：

```
git init
git add .
git commit -m "init"
git branch -M main
git remote add origin https://github.com/<你的帳號>/2027techforum.git
git push -u origin main
```

3. Repo → Settings → Pages → Source 選 **GitHub Actions**。
4. 到 Actions 分頁等部署完成。若是先 push 才設定 Pages，按 Re-run 重跑一次。
5. 網址：`https://<你的帳號>.github.io/2027techforum/`

## 備註

- `vite.config.js` 的 `base` 必須等於 repo 名稱。
- 聯絡表單為前端示範，尚未串接後端；可改接 Formspree 等服務。
- 議程、講者與活動資訊皆為示意內容，請依實際需求替換。
