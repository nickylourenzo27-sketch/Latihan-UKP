/* Fokus Ujian Profesi (v10.4.0): tiga jalur latihan untuk Ujian Profesi Konsultan Pajak (UPKP) dan komposisi simulasinya.
   ujian.komposisi = jumlah soal per jalur dalam satu ujian penuh (100 soal: Kode Etik 40, Standar Profesi 40, PMK 55 Tahun 2026 20).
   ujian.menit = perkiraan waktu simulasi, bukan angka resmi (lama ujian resmi belum diketahui).
   jalur[].topik = ID topik di js/data/mu-E.js yang menjadi saringan latihan dan sumber soal simulasi jalur itu. Topik yang belum ada
   di modul E atau belum punya soal dilewati begitu saja. Topik E.5 (kuasa Wajib Pajak, PMK 44/2026) sengaja di luar komposisi.
   jalur[].bagian = isi lembar contekan, skemanya sama persis dengan js/data/fokus-c.js:
     { id (slug pendek), judul, jenis, dasar, ...isi sesuai jenis }
     tabel   : kolom: [2 sampai 4 judul kolom], baris: [[sel, ...]] (jumlah sel = jumlah kolom)
     butir   : butir: [{ teks, dasar? }]
     rumus   : rumus: [{ nama, isi, contoh, dasar? }]
     langkah : langkah: [{ teks, dasar? }] (berurutan)
     jebakan : butir: [{ teks }]
   Selama bagian kosong, tombol cheat sheet jalur itu disembunyikan.
   Skrip klasik: menyetel UKP.fokusProfesi di peramban dan module.exports di Node. */
(function () {
  'use strict';
  var F = {
    "versi": 1,
    "ujian": {
      "id": "UPKP",
      "nama": "Ujian Profesi Konsultan Pajak",
      "n": 100,
      "menit": 120,
      "komposisi": [
        { "jalur": "kode-etik", "n": 40 },
        { "jalur": "standar-profesi", "n": 40 },
        { "jalur": "pmk-55", "n": 20 }
      ]
    },
    "jalur": [
      {
        "id": "kode-etik",
        "judul": "Kode Etik",
        "topik": ["E.1", "E.2", "E.7", "E.8"],
        "bagian": []
      },
      {
        "id": "standar-profesi",
        "judul": "Standar Profesi",
        "topik": ["E.6", "E.9", "E.10", "E.11", "E.12", "E.13"],
        "bagian": []
      },
      {
        "id": "pmk-55",
        "judul": "PMK 55 Tahun 2026",
        "topik": ["E.3", "E.4", "E.14", "E.15"],
        "bagian": []
      }
    ]
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = F;
  var akar = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : null);
  if (akar && akar.UKP) akar.UKP.fokusProfesi = F;
})();
