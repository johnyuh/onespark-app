// OneSpark 留言表單已暫停；不讀取、儲存或轉送提交的資料。
export default function handler(_req, res) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(410).json({ error: "Comments are disabled" });
}
