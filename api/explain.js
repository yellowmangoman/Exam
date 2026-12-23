// GET /api/explain?id=115-0-17  → { text, model, shared }（不動產經紀人測驗題）
// GET /api/explain?id=d115-0-1   → 地政士申論題參考擬答
// 題庫從 jsDelivr（GitHub yellowmangoman/exam）讀取。
// 預先寫好的解析放在 repo 的 explain/claude.json（jsDelivr 提供，不吃 Vercel 額度），優先使用。
// 其餘（Gemini 產生的）存在 Vercel Blob（explain/<id>.json），所有使用者共用：同一題只問 Gemini 一次。
// 加 &r=任意值（App 的「重新解析」）才會重新問 Gemini，並覆蓋共用的那份。
const { get, put } = require("@vercel/blob");
const DATA = process.env.DATA_URL || "https://cdn.jsdelivr.net/gh/yellowmangoman/exam@b1271091be8814447c020d23dc3e0b0b30891ebe/questions.json";
const MODELS = ["gemini-3.5-flash", "gemini-flash-latest", "gemini-3.5-flash-lite", "gemini-flash-lite-latest"];
const DS_DATA = process.env.DS_URL || "https://cdn.jsdelivr.net/gh/yellowmangoman/exam@ac1063c6a530a8ac1db1bdf9f60f10ab19b51b16/ds/questions.json";
const STATIC = process.env.STATIC_URL || "https://cdn.jsdelivr.net/gh/yellowmangoman/exam@b116467e6b61f9e5b9485af63d59613ccfdb89a8/explain/claude.json";
let DB = null, DS = null, ST = null;
async function loadStatic() {
  if (ST) return ST;
  try {
    const r = await fetch(STATIC);
    if (r.ok) { const d = await r.json(); ST = { model: d.model, t: d.t || {} }; }
  } catch (e) { console.error("靜態解析讀取失敗", e.message); }
  return ST || { t: {} };
}
async function loadDS() {
  if (DS) return DS;
  const r = await fetch(DS_DATA);
  if (!r.ok) throw new Error("地政士題庫讀取失敗");
  DS = await r.json();
  return DS;
}
async function loadImage(path) {
  const r = await fetch(DATA.replace(/questions\.json$/, "") + path);
  if (!r.ok) throw new Error("原卷圖片讀取失敗");
  return Buffer.from(await r.arrayBuffer()).toString("base64");
}
async function loadDB() {
  if (DB) return DB;
  const r = await fetch(DATA);
  if (!r.ok) throw new Error("題庫讀取失敗");
  DB = await r.json();
  return DB;
}
function keys() {
  return [process.env.GEMINI_API_KEY, process.env.GEMINI_API_KEY_2].filter(Boolean);
}
async function ask(prompt, image, maxTokens = 4096) {
  const deadline = Date.now() + 55000;
  let last = "";
  for (const m of MODELS) {
    for (const k of keys()) {
      const left = deadline - Date.now();
      if (left < 4000) throw new Error(last || "逾時");
      const ctl = new AbortController();
      // 第一個模型最多等 25 秒，卡住時留時間給備用模型
      const t = setTimeout(() => ctl.abort(), m === MODELS[0] ? Math.min(25000, left - 1500) : left - 1500);
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
          method: "POST", signal: ctl.signal,
          headers: { "Content-Type": "application/json", "x-goog-api-key": k },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: prompt }, ...(image ? [{ inlineData: { mimeType: "image/png", data: image } }] : [])] }],
            generationConfig: { temperature: 0.3, maxOutputTokens: maxTokens, ...(m.startsWith("gemini-3") ? { thinkingConfig: { thinkingLevel: "low" } } : {}) },
          }),
        });
        const d = await r.json().catch(() => ({}));
        if (!r.ok) { last = `${m} ${r.status}`; if (r.status === 429) continue; break; }
        const c = d.candidates?.[0] || {};
        const text = (c.content?.parts || []).filter(p => !p.thought).map(p => p.text || "").join("").trim();
        // 被截斷（MAX_TOKENS）或被擋（SAFETY 等）的回應不採用、不存檔，改試下一個模型
        if (c.finishReason && c.finishReason !== "STOP") { last = `${m} 回應不完整（${c.finishReason}）`; break; }
        if (text) return { text, model: m };
        last = `${m} 空白回應`;
      } catch (e) { last = `${m} ${e.name === "AbortError" ? "逾時" : e.message}`; }
      finally { clearTimeout(t); }
    }
  }
  throw new Error(last || "Gemini 無法回應");
}
const hasBlob = () => !!process.env.BLOB_READ_WRITE_TOKEN;
async function loadSaved(id) {
  const st = await loadStatic();
  if (st.t[id]) return { text: st.t[id], model: st.model };
  if (!hasBlob()) return null;
  try {
    const r = await get(`explain/${id}.json`, { access: "public" });
    if (!r || r.statusCode !== 200) return null;
    const d = await new Response(r.stream).json();
    return d && d.text ? d : null;
  } catch (e) { return null; }
}
async function save(id, out) {
  if (!hasBlob()) return;
  try {
    await put(`explain/${id}.json`, JSON.stringify({ ...out, at: new Date().toISOString() }), {
      access: "public", addRandomSuffix: false, allowOverwrite: true,
      contentType: "application/json; charset=utf-8", cacheControlMaxAge: 60,
    });
  } catch (e) { console.error("blob 儲存失敗", id, e.message); }
}
module.exports = async (req, res) => {
  try {
    const id = String(req.query.id || "");
    const m = id.match(/^(\d{3})-([0-3])-(\d{1,2})$/), dm = id.match(/^d(\d{3})-([0-3])-([1-4])$/);
    if (!m && !dm) return res.status(400).json({ error: "題號格式錯誤" });
    const force = req.query.r != null;
    if (!force) {
      const saved = await loadSaved(id);
      if (saved) {
        res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
        return res.status(200).json({ text: saved.text, model: saved.model, shared: true });
      }
    }
    if (!keys().length) return res.status(500).json({ error: "伺服器尚未設定 Gemini 金鑰" });
    if (dm) {
      const ds = await loadDS();
      const q = ds.q.find(x => x[0] === +dm[1] && x[1] === +dm[2] && x[2] === +dm[3]);
      if (!q) return res.status(404).json({ error: "找不到這一題" });
      const prompt = `你是台灣地政士普考的補習班老師。請用繁體中文（台灣用語）為下面這題申論題寫一份「參考擬答」，給考生對照自己的作答。考選部不公布申論題答案，請依現行法規作答。

題目：民國 ${q[0]} 年專技普考地政士「${ds.subjects[q[1]]}」第 ${q[2]} 題（${q[4]} 分）
${q[3]}

要求：
1. 第一段用「**答題架構：**」列出 2–4 個重點，讓考生知道要寫哪幾段。
2. 擬答依題目的小題（⑴⑵⑶）分段作答；沒有小題就依爭點分段。每段先寫結論，再寫理由。
3. 引用相關法條（法規名稱與條號），寫出條文重點；有實務見解或函釋可簡短帶到。不確定的條號、字號不要編造。
4. 涉及計算（例如稅額、應繼分、特留分）要列出算式。
5. 法規若在考試後有修正，簡短提醒以現行規定為準。
6. 最後一行用「**得分關鍵：**」說明閱卷重點或常見失分處。
7. 全文 900 字以內，用簡單的 Markdown（**粗體**、條列），不要用表格。
8. 不要用 LaTeX（不要出現 $、\\frac、\\div 等反斜線指令），算式直接用一般文字與 × ÷ ≈ ≒ % 等符號，分數寫成 a/b。`;
      const out = await ask(prompt, null, 8192);
      await save(id, out);
      res.setHeader("Cache-Control", force ? "no-store" : "public, s-maxage=3600, stale-while-revalidate=86400");
      return res.status(200).json({ ...out, shared: false });
    }
    const db = await loadDB();
    const q = db.q.find(x => x[0] === +m[1] && x[1] === +m[2] && x[2] === +m[3]);
    if (!q) return res.status(404).json({ error: "找不到這一題" });
    const ans = q[5] === "*" ? "本題考選部公告一律給分" : "考選部公告答案：" + q[5].split("").join(" 或 ");
    const opts = q[4].map((o, i) => `(${"ABCD"[i]}) ${o || "（原卷為圖片，未能轉成文字）"}`).join("\n");
    const image = q[6] ? await loadImage(q[6]) : null;
    const prompt = `你是台灣不動產經紀人普考的補習班老師。請用繁體中文（台灣用語）解析下面這題考古題，給考生看。
${image ? "\n※ 這題原卷含公式或數字圖片，下面的文字轉換可能缺漏數字或符號。題目與四個選項請一律以附上的考選部原卷截圖為準。\n" : ""}
題目：民國 ${q[0]} 年專技普考不動產經紀人「${db.subjects[q[1]]}」第 ${q[2]} 題
${q[3]}
${opts}
${ans}

要求：
1. 第一行寫「答案：(X)」，接著用一兩句說明關鍵觀念。
2. 引用相關法條（法規名稱與條號），寫出條文重點；不確定的條號不要編造。
3. 逐一說明每個選項對或錯的理由，每個選項一到兩句。
4. 最後一行用「記憶口訣：」給一個好記的重點。
5. 如果題目涉及計算，列出算式。法規若在考試後有修正，簡短提醒。
6. 全文 400 字以內，用簡單的 Markdown（**粗體**、條列），不要用表格。
7. 不要用 LaTeX（不要出現 $、\\frac、\\div 等反斜線指令），算式直接用一般文字與 × ÷ ≈ ≒ % 等符號，分數寫成 a/b。`;
    const out = await ask(prompt, image);
    await save(id, out);
    res.setHeader("Cache-Control", force ? "no-store" : "public, s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).json({ ...out, shared: false });
  } catch (e) {
    res.setHeader("Cache-Control", "no-store");
    const msg = String(e.message || e);
    const status = /429/.test(msg) ? 429 : /503|逾時/.test(msg) ? 503 : 502;
    return res.status(status).json({ error: msg });
  }
};
