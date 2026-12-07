export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", process.env.ALLOWED_ORIGIN || "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY belum dipasang di Vercel." });

  const { product, price, condition, location, details, tone } = req.body || {};
  if (!product || !price || !condition) {
    return res.status(400).json({ error: "Nama produk, harga, dan kondisi wajib diisi." });
  }

  const prompt = `Buat materi jualan Facebook Group dalam Bahasa Indonesia yang jujur, menarik, dan tidak berlebihan.
Produk: ${product}
Harga: ${price}
Kondisi: ${condition}
Lokasi: ${location || "Tidak disebutkan"}
Detail: ${details || "Tidak ada"}
Gaya bahasa: ${tone || "Ramah dan meyakinkan"}

Keluarkan HANYA JSON valid dengan bentuk:
{
 "title":"judul singkat",
 "caption":"deskripsi jualan lengkap, cantumkan harga, kondisi, detail dan ajakan chat",
 "hashtags":["#JualBeli","#Dijual"],
 "short_caption":"versi singkat",
 "checklist":["hal yang perlu dicek sebelum posting"]
}
Jangan mengarang spesifikasi, garansi, kelengkapan, atau kondisi yang tidak diberikan. Hindari klaim palsu, spam, huruf kapital berlebihan, dan hashtag berlebihan.`;

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(key),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.7, responseMimeType: "application/json" }
        })
      }
    );
    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data?.error?.message || "Gemini API gagal memproses permintaan." });
    }
    const raw = data?.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "";
    const result = JSON.parse(raw.replace(/^```json\s*/i, "").replace(/```$/, "").trim());
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ error: "Gagal membuat konten. Periksa koneksi atau respons AI.", detail: err.message });
  }
}