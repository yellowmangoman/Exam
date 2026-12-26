# 經紀人解析批次工具

預先寫好的解析存在 `explain/claude.json`（`{"model":..., "t": {題號: 解析}}`），由 jsDelivr 依 commit 提供；
`api/explain.js` 先查這個檔，查不到才查 Vercel Blob（Gemini 存檔）或問 Gemini。

1. `python3 tools/next.py 17`：列出下 17 題還沒有解析的題目。
2. 寫成 `batch.json`（`[{"id","text"}]`），`python3 tools/up.py batch.json` 檢查格式並併入 `explain/claude.json`。
3. commit、push 後，把 `api/explain.js`、`api/saved.js` 裡 `STATIC` 的 commit sha 換成新的，再部署到 Vercel。

格式：第一行「答案：(X)」、關鍵觀念、**相關法條**、**選項解析**、最後一行「記憶口訣：」；不用 LaTeX、不用表格。

## 法規變動提醒（tools/changes/build.py）
編輯 build.py 裡的項目後執行 `python3 tools/changes/build.py`，產生 `changes.json`。App 的首頁卡片、`#n-chg` 頁、講義章節提示、舊題提示都讀這個檔。重新核對法規後要改 `AS`（最後核對日），超過 90 天 App 會自動提醒使用者內容可能過時。
