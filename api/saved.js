// GET /api/saved → { ids: [...] }：Vercel Blob 裡已存檔（全站共用）的 AI 解析／擬答題號
const { list } = require("@vercel/blob");
module.exports = async (req, res) => {
  try {
    if (!process.env.BLOB_READ_WRITE_TOKEN) return res.status(200).json({ ids: [] });
    const ids = [];
    let cursor;
    do {
      const r = await list({ prefix: "explain/", limit: 1000, cursor });
      r.blobs.forEach(b => { const m = b.pathname.match(/^explain\/(.+)\.json$/); if (m) ids.push(m[1]); });
      cursor = r.hasMore ? r.cursor : undefined;
    } while (cursor);
    res.setHeader("Cache-Control", "public, s-maxage=120, stale-while-revalidate=600");
    return res.status(200).json({ ids });
  } catch (e) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(500).json({ error: String(e.message || e) });
  }
};
