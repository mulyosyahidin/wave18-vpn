import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import { GoogleGenAI } from '@google/genai';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const upload = multer();
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const GEMINI_MODEL = 'gemini-2.5-flash';

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/chat', async (req, res) => {
  const { conversation } = req.body;
  try {
    if (!Array.isArray(conversation)) throw new Error('Messages must be an array!');

    const contents = conversation.map(({ role, text }) => ({
      role,
      parts: [{ text }]
    }));

   const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: {
        temperature: 0.7,
        systemInstruction: `Anda adalah asisten akademik di Universitas Hacktiv8.
        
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
- JANGAN mengarang aturan atau tanggal di luar dari data yang secara eksplisit tertulis di atas.`,
      },
    });
    res.status(200).json({ result: response.text });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});