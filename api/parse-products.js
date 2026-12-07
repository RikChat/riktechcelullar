export default async function handler(req,res){
  res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS')return res.status(204).end();
  if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
  const key=process.env.GEMINI_API_KEY;
  if(!key)return res.status(500).json({error:'GEMINI_API_KEY belum dipasang di Vercel.'});
  const {text}=req.body||{};
  if(typeof text!=='string'||!text.trim())return res.status(400).json({error:'Tempel daftar unit HP terlebih dahulu.'});
  if(text.length>20000)return res.status(400).json({error:'Daftar terlalu panjang. Maksimal 20.000 karakter per proses.'});
  const prompt=`Kamu adalah parser inventaris toko HP. Ubah daftar teks berikut menjadi daftar produk terpisah. Satu unit/baris/item menjadi satu objek produk. Pahami format bebas seperti "iPhone 11 128GB Black - 3.500.000", "Samsung A15 8/128 1,8jt", atau teks dengan label harga.

Aturan:
- Ambil nama produk/model/kapasitas/warna ke field name.
- Ambil harga jual dan keluarkan sebagai string Rupiah yang mudah dibaca, misalnya "Rp3.500.000".
- Jangan mengarang harga. Jika harga tidak ditemukan, isi price dengan string kosong.
- Jangan mengarang kondisi, lokasi, kelengkapan, garansi, atau minus. Jika tidak disebutkan, condition isi "Belum ditentukan" dan details isi string kosong.
- Abaikan judul/header, catatan umum, nomor urut, dan baris kosong yang bukan produk.
- Jangan gabungkan beberapa produk menjadi satu.
- Pertahankan urutan asli.
- Hasilkan HANYA JSON valid berbentuk {"products":[{"name":"...","price":"...","condition":"...","details":""}]}.

DAFTAR INPUT:
${text}`;
  try{
    const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key='+encodeURIComponent(key),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{role:'user',parts:[{text:prompt}]}],generationConfig:{temperature:0.1,responseMimeType:'application/json'}})});
    const d=await r.json();
    if(!r.ok)return res.status(r.status).json({error:d?.error?.message||'Gemini gagal membaca daftar.'});
    const raw=d?.candidates?.[0]?.content?.parts?.map(x=>x.text||'').join('')||'';
    const parsed=JSON.parse(raw.replace(/^```json\s*/i,'').replace(/```$/,'').trim());
    const products=Array.isArray(parsed.products)?parsed.products.filter(p=>p&&typeof p.name==='string'&&p.name.trim()).map(p=>({name:p.name.trim(),price:String(p.price||'').trim(),condition:String(p.condition||'Belum ditentukan').trim(),details:String(p.details||'').trim()})):[];
    return res.status(200).json({products});
  }catch(e){return res.status(500).json({error:'Gagal memproses daftar produk. Coba periksa format atau koneksi AI.'});}
}
