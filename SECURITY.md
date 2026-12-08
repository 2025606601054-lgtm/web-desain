# Kebijakan Keamanan (Security Policy)

Dokumen ini berisi panduan pelaporan celah keamanan dan *bug* pada website **Rumah Singgah** (Kelompok 5).

## Hal yang Perlu Diperhatikan

Karena website ini dibuat menggunakan HTML, CSS, dan JavaScript statis (*client-side*), fokus keamanan utama ada pada:
- **Validasi Form:** Input pada halaman `adopsi.html` dan `tambah.html` agar tidak menerima isian sembarangan atau skrip berbahaya (XSS).
- **Data & Skrip:** Pengelolaan data hewan di `js/data.js` dan fungsi interaktif di `js/main.js`.

## Cara Melaporkan Masalah Keamanan

Jika menemukan *bug* serius atau celah keamanan pada halaman web (`index.html`, `hewan.html`, `detail.html`, `adopsi.html`, `tambah.html`, atau `tentang.html`):

1. **Jangan** memposting detail celah keamanan tersebut secara terbuka di kolom komentar umum sebelum diperbaiki.
2. Laporkan langsung ke anggota **Kelompok 5** atau buat laporan di menu **Issues** pada repositori ini dengan menyertakan:
   - Nama file atau halaman yang bermasalah (misalnya `adopsi.html` atau `js/main.js`).
   - Penjelasan singkat cara memunculkan masalah tersebut.
   - Dampak yang terjadi pada tampilan atau fungsi website.

Laporan yang masuk akan segera dicek dan diperbaiki oleh tim pada pembaruan berikutnya.
