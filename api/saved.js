// GET /api/saved → { ids: [...] }：已有共用 AI 解析／擬答的題號（repo 靜態檔 explain/claude.json ＋ Vercel Blob）
const { list } = require("@vercel/blob");
const STATIC = process.env.STATIC_URL || "https://cdn.jsdelivr.net/gh/yellowmangoman/exam@b116467e6b61f9e5b9485af63d59613ccfdb89a8/explain/claude.json";
module.exports = async (req, res) => {
  const ids = new Set();
  try {
    const r = await fetch(STATIC);
    if (r.ok) Object.keys((await r.json()).t || {}).forEach(i => ids.add(i));
  } catch (e) { console.error("靜態解析讀取失敗", e.message); }
  try {
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      let cursor;
      do {
        const r = await list({ prefix: "explain/", limit: 1000, cursor });
        r.blobs.forEach(b => { const m = b.pathname.match(/^explain\/(.+)\.json$/); if (m) ids.add(m[1]); });
        cursor = r.hasMore ? r.cursor : undefined;
      } while (cursor);
    }
  } catch (e) { console.error("Blob 清單讀取失敗", e.message); }
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  return res.status(200).json({ ids: [...ids] });
};
