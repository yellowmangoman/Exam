// POST /api/upload   header: x-admin-key: <ADMIN_KEY 環境變數>
// body: { items: [{ id: "115-0-3", text: "答案：(B)…", model: "claude-opus-5-5" }, …], force?: true }
// 用途：把在 Claude 對話裡預先寫好的經紀人解析存進 Vercel Blob（explain/<id>.json），全站共用。
// 規則：
//   - 只收經紀人題號（年-科目序-題號），每次最多 50 題。
//   - 已有存檔的題目預設不覆蓋；force 也絕不覆蓋 Gemini 產生的存檔（只用來修正自己上傳的）。
const { get, put } = require("@vercel/blob");

async function existing(id) {
  try {
    const r = await get(`explain/${id}.json`, { access: "public" });
    if (!r || r.statusCode !== 200) return null;
    const d = await new Response(r.stream).json();
    return d && d.text ? d : null;
  } catch (e) { return null; }
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "只接受 POST" });
  const key = process.env.ADMIN_KEY;
  if (!key || req.headers["x-admin-key"] !== key) return res.status(401).json({ error: "金鑰錯誤" });
  let b = req.body || {};
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { return res.status(400).json({ error: "JSON 格式錯誤" }); } }
  const items = Array.isArray(b.items) ? b.items : [];
  if (!items.length || items.length > 50) return res.status(400).json({ error: "items 需 1–50 筆" });
  const results = [];
  for (const it of items) {
    const id = String((it && it.id) || "");
    const text = it && typeof it.text === "string" ? it.text.trim() : "";
    if (!/^\d{3}-[0-3]-\d{1,2}$/.test(id)) { results.push({ id, ok: false, err: "題號格式錯誤" }); continue; }
    if (text.length < 80 || text.length > 4000) { results.push({ id, ok: false, err: "內容長度不合理" }); continue; }
    const old = await existing(id);
    if (old && (!b.force || /^gemini/i.test(old.model || ""))) { results.push({ id, ok: false, err: "已有存檔（" + (old.model || "?") + "），不覆蓋" }); continue; }
    try {
      await put(`explain/${id}.json`, JSON.stringify({ text, model: String(it.model || "claude"), at: new Date().toISOString() }), {
        access: "public", addRandomSuffix: false, allowOverwrite: true,
        contentType: "application/json; charset=utf-8", cacheControlMaxAge: 60,
      });
      results.push({ id, ok: true });
    } catch (e) { results.push({ id, ok: false, err: "儲存失敗：" + e.message }); }
  }
  return res.status(200).json({ results });
};
