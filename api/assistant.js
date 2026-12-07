export default async function handler(req,res){
  res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS')return res.status(204).end();
  if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
  const key=process.env.GEMINI_API_KEY;
  if(!key)return res.status(500).json({error:'GEMINI_API_KEY belum dipasang di Vercel.'});
  const {message,context={}}=req.body||{};
  if(!message||typeof message!=='string')return res.status(400).json({error:'Pesan perintah wajib diisi.'});
  const prompt=`Kamu adalah RikTech Assistant, asisten untuk dashboard penjual barang bekas. Jawab Bahasa Indonesia, ringkas, ramah, praktis. Kamu TIDAK boleh mengklaim telah mengubah, menghapus, memposting, atau menjalankan sesuatu. Jika pengguna meminta perubahan data, arahkan ke tombol/halaman yang tepat atau minta data yang kurang. Facebook Groups hanya dapat disiapkan untuk publikasi manual; jangan menjanjikan auto-post. Konteks dashboard: ${JSON.stringify(context)}. Pesan pengguna: ${message}`;
  try{
    const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key='+encodeURIComponent(key),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{role:'user',parts:[{text:prompt}]}],generationConfig:{temperature:.5,maxOutputTokens:500}})});
    const d=await r.json();if(!r.ok)return res.status(r.status).json({error:d?.error?.message||'Gemini API gagal.'});
    const answer=d?.candidates?.[0]?.content?.parts?.map(x=>x.text||'').join('').trim();
    return res.status(200).json({answer:answer||'Maaf, saya belum bisa menyusun jawaban. Coba gunakan tombol aksi cepat.'});
  }catch(e){return res.status(500).json({error:'Gagal menghubungi AI assistant.'});}
}
