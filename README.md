# 國考考古通 題庫

（原名「經紀人考古通」。收錄不動產經紀人、地政士等國家考試考古題，正式網址 https://realestate-exam.vercel.app）

不動產經紀人普考測驗題（民國 101–115 年，四科，共 1,860 題）。題目與答案來源：考選部考畢試題查詢平臺，已套用更正答案。

- `questions.json`：`{subjects, pdf, q:[[年, 科目序, 題號, 題幹, [選項1-4], 答案, 圖片]]}`；答案 `*` 表示一律給分。
- `img/`：含公式或數字圖片的題目原卷截圖。
- `voice/lessons.json`：經紀人 40 堂語音課程（代碼、標題、科目、週次、秒數、逐句稿與時間、課後題題號）。音檔在 `podcast-audio-1`～`3` 分支（每份小於 50 MB，jsDelivr 上限），`app.js` 的 `VREF` 固定指向各分支的 commit。
- `notes/notes.json`：文字講義 71 章（經紀人 40、地政士 31），由 `tools/notes/r0–r7.txt` 原稿經 `python3 tools/notes/build.py [laws.json]` 編譯。改講義：改原稿 → 編譯 → 推送 → 換外殼 commit → 部署。
- `ds/podcast.json`：地政士 Podcast 31 集清單；`bases` 依科目序固定指向 `ds-podcast-civil`／`land`／`reg`／`tax` 分支的 commit（每份小於 50 MB）。原始音檔在 `podcast-upload` 分支。

## 部署注意

正式站（Vercel，未連 Git）的 `index.html` 是 `deploy/index.html` 這個小外殼，不是根目錄的 `index.html`。外殼用 jsDelivr 固定載入某個 commit 的 `app.css`、`app.js`。

- 改了 `app.js`／`app.css`：推送後，把外殼裡兩處 commit 換成新的，再部署。
- 只改 `api/`：部署時也要帶目前的 `deploy/index.html`，不要用舊部署的外殼，否則畫面會退回舊版（語音課程會消失）。
- `api/` 一律以 repo 裡的檔案為準（2026-12-23 起 `api/explain.js` 先讀 `explain/claude.json` 靜態解析，`api/saved.js` 合併靜態檔與 Blob 清單）。不要沿用舊部署的 api 檔，否則 Claude 解析會讀不到（Vercel Blob 已停權）。
- 2026-12-23 起，靜態解析檔的位置由 Vercel 環境變數 `STATIC_URL`（production）決定，會覆蓋 api 檔裡的 `STATIC` 常數。新增解析或擬答：推送後把 `STATIC_URL` 的 commit 換成新的，再用原本 9 個檔的 sha 重新部署即可，不必改 api 檔。
- 新增地政士擬答：`tools/up_ds.py` 併入同一個 `explain/claude.json`（題號 `d年-科目-題號`），其餘步驟相同。
- 新增 Claude 解析：`tools/up.py` 併入 `explain/claude.json` → 推送 → 把兩個 api 檔裡 `STATIC` 的 commit 換成新的 → 部署。
