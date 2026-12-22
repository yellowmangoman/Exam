# 經紀人 AI 解析（Claude 撰寫）批次工具

在 Claude 對話裡由 Claude 直接撰寫經紀人題目的 AI 解析，再上傳到 Vercel Blob（explain/<id>.json），全站共用。

1. 在 repo 根目錄執行 `python3 tools/next.py 16`：列出下 16 題還沒有存檔的題目（115→101 年、科目 0→3、題號順序），含題目、選項、考選部答案。
2. 寫成 JSON 檔 `[{"id":"115-0-1","text":"答案：(C)\n…"}, …]`。格式：第一行「答案：(X)」（一律給分寫「答案：本題一律給分」）、關鍵觀念、**相關法條**、**選項解析**逐項、最後「記憶口訣：…」；400–900 字、不用 LaTeX。
3. `ADMIN_KEY=… python3 tools/up.py batch.json`：檢查答案行與題庫答案一致、無 LaTeX、長度、含記憶口訣，通過才上傳（每次 ≤50 題）。成功的題號記在 tools/uploaded.txt。
   ADMIN_KEY 在 Vercel 專案環境變數（encrypted，可用 Vercel MCP filter_project_envs decrypt 取得）。
4. /api/upload 只寫入尚未存檔的題目；force 也絕不覆蓋 Gemini 存檔。
