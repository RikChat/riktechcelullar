# RikTech Social AI — Hybrid Command Center

PWA mobile-first untuk membantu pengelolaan penjualan dan persiapan promosi Facebook Groups. Dashboard menggabungkan percakapan perintah (AI Command Center) dengan tombol aksi cepat.

## Fitur
- Dashboard ringkasan jumlah produk, antrean, tugas, dan tugas selesai.
- Hybrid Command Center: perintah teks, contoh perintah, dan quick actions.
- AI content generation: judul, caption, hashtag, dan checklist melalui Gemini.
- AI Assistant untuk membantu menjawab perintah bebas dan memberi arahan penggunaan dashboard.
- Manajemen produk: tambah, edit, hapus, dan generate caption.
- Bulk Import Produk AI: tempel daftar unit HP dan harga, AI memisahkan setiap unit menjadi produk tersendiri, lalu pengguna meninjau dan menyimpan semuanya sekaligus. Produk duplikat berdasarkan nama dilewati.
- Manajemen grup Facebook.
- Import Grup Massal: tempel banyak URL Facebook Groups sekaligus, dengan format URL atau Nama Grup | URL; validasi link dan lewati duplikat.
- Smart Posting Assistant: menampilkan grup berikutnya, membuka grup, menyalin caption, melacak progres, dan lanjut setelah pengguna menandai selesai.
- Antrean promosi: buka grup, salin materi, tandai selesai, dan hapus.
- Task Manager untuk melihat status tugas.
- Campaign Manager untuk mengelompokkan promosi berdasarkan produk.
- Activity Log untuk riwayat tindakan.
- PWA installable dan tampilan responsif untuk Android.

## Bulk Import Produk AI
1. Buka tab **Produk** lalu pilih **Import banyak**.
2. Tempel daftar unit HP dan harga jual (disarankan satu unit per baris).
3. Tekan **Baca daftar dengan AI**.
4. Periksa dan koreksi nama, harga, serta kondisi pada pratinjau.
5. Tekan **Simpan ... produk ke inventaris**. Setiap baris disimpan sebagai produk terpisah. Nama yang sama dengan produk yang sudah ada akan dilewati.

Fitur ini membutuhkan `GEMINI_API_KEY` di Vercel. AI tidak mengarang harga/kondisi yang tidak tercantum; data yang tidak terdeteksi harus dilengkapi pada pratinjau.

## Import Grup Massal dan Smart Posting Assistant
1. Buka tab **Grup Facebook**.
2. Tempel satu URL per baris. Opsional, gunakan format `Nama Grup | https://www.facebook.com/groups/...` agar nama grup tersimpan sesuai nama yang kamu tentukan.
3. Tekan **Periksa daftar grup**, cek hasil validasi, lalu **Simpan semua grup**.
4. Buat antrean dari produk yang dipilih; tiap grup tersimpan menjadi target antrean.
5. Buka tab **Antrean publikasi**. Tombol **Buka & salin caption** membuka link grup dan menyalin materi; unggah foto dan tekan Post sendiri di Facebook.
6. Setelah posting benar-benar terbit, tekan **Tandai selesai**. Smart Posting Assistant menampilkan target berikutnya.

Catatan: browser dapat memblokir tab baru jika pengaturan pop-up membatasi situs. Clipboard juga memerlukan izin browser dan umumnya HTTPS.

## Batasan penting
Aplikasi ini **tidak melakukan auto-post ke Facebook Groups**. Meta tidak menyediakan API publik umum untuk aplikasi pihak ketiga memposting ke sembarang grup. Pengguna tetap membuka grup, menempelkan caption, mengunggah foto, dan menerbitkan posting secara manual. Tidak ada bot login, scraping, atau otomasi browser.

## Deploy ke Vercel
1. Unggah seluruh isi folder ke repository GitHub.
2. Import repository di https://vercel.com/new.
3. Tambahkan Environment Variable `GEMINI_API_KEY` dengan API key dari https://aistudio.google.com/app/apikey.
4. Deploy atau redeploy project.
5. Buka URL Vercel melalui Chrome Android lalu pilih menu `Install app` / `Add to Home screen`.

## Menjalankan lokal
```bash
npm install -g vercel
vercel dev
```
Buat file `.env` berisi:
```env
GEMINI_API_KEY=isi_api_key_anda
```

## Penyimpanan dan status implementasi
- Produk, grup, antrean, tugas, kampanye, dan aktivitas disimpan di `localStorage` browser perangkat.
- Data belum tersinkron antarperangkat dan dapat hilang jika data situs/browser dibersihkan. Ekspor/cadangan belum tersedia pada versi ini.
- Foto belum diunggah ke server atau dikaitkan ke data produk.
- Command Center menangani beberapa perintah umum secara lokal; permintaan bebas yang belum dikenali diteruskan ke Gemini Assistant untuk mendapatkan arahan. AI Assistant tidak boleh mengklaim menjalankan perubahan data yang belum dilakukan.
- API key Gemini disimpan di environment server Vercel, bukan di browser.
- Kuota dan harga layanan Gemini dapat berubah sesuai kebijakan Google.

Aplikasi ini independen dan bukan produk resmi Meta/Facebook atau Google.
