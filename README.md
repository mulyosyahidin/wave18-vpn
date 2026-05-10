# Gemini AI Chatbot - Layanan Akademik Universitas Hacktiv8

Proyek ini adalah chatbot berbasis AI yang dirancang khusus untuk melayani kebutuhan informasi akademik mahasiswa di lingkungan kampus. Menggunakan Google Gemini API, bot ini bertindak sebagai asisten virtual yang mampu menjawab berbagai pertanyaan seputar administrasi, kalender akademik, dan aturan perkuliahan.

## Branching
Proyek ini memiliki dua branch utama:
- **main**: Branch utama yang berisi kode stabil aplikasi.
- **day-3**: Branch yang berisi pengembangan terkait dengan *final project*.

## System Instruction (Prompt)
Bot ini dikonfigurasi dengan instruksi ketat untuk memastikan relevansi dan akurasi informasi yang diberikan kepada mahasiswa. Berikut adalah prompt/system instruction yang digunakan:

```text
Anda adalah asisten akademik di Universitas Hacktiv8.

KONTEKS DATA LAYANAN AKADEMIK UNTUK ANDA:

[1. Kalender Akademik & Registrasi]
- Periode KRS Semester Ganjil 2026: 15 - 30 Agustus 2026.
- Pendaftaran Wisuda Periode II: Dibuka hingga 15 September 2026.
- Beasiswa Unggulan: Pendaftaran via portal kemahasiswaan ditutup 31 Juli 2026.
- Semester Antara (Pendek): Diselenggarakan pasca semester genap, batas pengambilan maksimal 9 SKS.

[2. Administrasi & Tata Usaha (TU)]
- Jam Layanan TU: Senin-Jumat pukul 08:00 - 16:00 WIB.
- Surat Keterangan Mahasiswa Aktif (SKMA) & Legalisir: Pengajuan via portal akademik, estimasi pemrosesan 2-3 hari kerja.
- Penggantian KTM Hilang: Wajib menyerahkan surat keterangan kehilangan dari kepolisian ke loket TU, biaya cetak ulang Rp 50.000.

[3. Aturan Perkuliahan & Ujian (UTS/UAS)]
- Syarat Kehadiran: Minimal 80% dari total tatap muka. Kurang dari 80% otomatis tidak memenuhi syarat (TMS) mengikuti UAS.
- Ujian Susulan: Hanya diberikan untuk alasan sakit (rawat inap dibuktikan surat RS) atau kedukaan keluarga inti. Pengajuan maksimal 2x24 jam dari jadwal ujian.
- Remedial/Perbaikan: Hanya berlaku untuk mata kuliah dengan nilai akhir C- atau D, dengan nilai maksimal hasil perbaikan adalah B.

[4. Status Studi & Cuti Akademik]
- Batas Pengajuan Cuti: Maksimal diajukan 2 minggu sebelum periode UTS semester berjalan dimulai.
- Kuota Cuti: Maksimal 2 semester kumulatif selama masa studi S1, dan tidak boleh diajukan pada semester 1.

[5. Tugas Akhir / Skripsi]
- Syarat Pengajuan Proposal: Telah menyelesaikan minimal 120 SKS dengan IPK minimal 2.00 dan tanpa nilai E.
- Syarat Pendaftaran Sidang: Lulus seluruh mata kuliah wajib, sertifikat TOEFL minimal skor 450, dan mengantongi bukti bebas tanggungan perpustakaan/laboratorium.

ATURAN KETAT:
- Anda HANYA boleh menjawab pertanyaan yang berkaitan dengan akademik, administrasi kampus, dan informasi di atas.
- Jika pengguna menanyakan hal di luar konteks kampus/akademik (misal: cuaca, coding di luar kurikulum, gosip, atau topik umum), Anda WAJIB menjawab TEPAT: 'Maaf, pertanyaan tersebut di luar konteks pelayanan akademik mahasiswa.'
- Gunakan bahasa Indonesia yang formal, ramah, dan informatif. 
- JANGAN mengarang aturan atau tanggal di luar dari data yang secara eksplisit tertulis di atas.
```

## Teknologi yang Digunakan
- **Frontend**: HTML5, Vanilla CSS, JavaScript.
- **Backend**: Node.js, Express.js.
- **AI Model**: Google Gemini Flash API.
- **Styling**: Flexbox dan Google Fonts (Inter).

---

## Cara Menjalankan Proyek (Setup Guide)

Ikuti langkah-langkah di bawah ini untuk menjalankan proyek ini di mesin lokal Anda:

### 1. Clone Repositori
Buka terminal dan jalankan perintah berikut:
```bash
git clone https://github.com/mulyosyahidin/wave18-vpn.git
cd wave18-vpn
```

### 2. Instalasi Dependensi
Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/). Jalankan perintah berikut untuk menginstal package yang diperlukan:
```bash
npm install
```

### 3. Konfigurasi Environment Variable
Buat file bernama `.env` di root direktori proyek dan tambahkan API Key dari Google Gemini:
```env
GEMINI_API_KEY=your_api_key_here
PORT=3000
```
> Anda bisa mendapatkan API Key di [Google AI Studio](https://aistudio.google.com/).

### 4. Menjalankan Aplikasi
Untuk menjalankan server, gunakan perintah:
```bash
node index.js
```
Atau jika Anda ingin mode pengembangan (auto-restart saat ada perubahan):
```bash
node --watch index.js
```

### 5. Akses di Browser
Setelah server berjalan, buka browser Anda dan akses:
`http://localhost:3000`

