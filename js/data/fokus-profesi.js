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
        "bagian": [
          {
            "id": "prinsip",
            "judul": "Prinsip, kedudukan, dan kepribadian",
            "jenis": "butir",
            "dasar": "Kode Etik IKPI Pembukaan, Pasal 2, Pasal 3",
            "butir": [
              {
                "teks": "Kode Etik berlaku bagi setiap individu Konsultan Pajak anggota IKPI. Anggota di luar KKP yang tidak memberi jasa profesional perpajakan tetap harus mematuhinya.",
                "dasar": "Kode Etik IKPI Pembukaan"
              },
              {
                "teks": "Misi IKPI: menjadi asosiasi Konsultan Pajak yang mandiri dan profesional.",
                "dasar": "Kode Etik IKPI Pembukaan"
              },
              {
                "teks": "Enam tujuan: mempersatukan Konsultan Pajak; meningkatkan peranan dengan melaksanakan program pemerintah di bidang perpajakan; meningkatkan mutu pengetahuan; memperjuangkan kepentingan anggota; membina anggota; membantu Wajib Pajak.",
                "dasar": "Kode Etik IKPI Pembukaan huruf a sampai f"
              },
              {
                "teks": "Kode Etik adalah hukum tertinggi dalam menjalankan profesi. Anggota wajib jujur dan bertanggung jawab kepada klien, negara atau masyarakat, dan terutama dirinya sendiri.",
                "dasar": "Kode Etik IKPI Pembukaan"
              },
              {
                "teks": "Bila peraturan perundang-undangan berbeda dari Kode Etik, peraturan itu wajib dipatuhi, selain tetap mematuhi aturan Kode Etik lainnya.",
                "dasar": "Kode Etik IKPI Pembukaan"
              },
              {
                "teks": "Kepribadian 1: warga negara Indonesia yang bertakwa kepada Tuhan Yang Maha Esa, bersikap satria, jujur, menjunjung tinggi hukum, Pancasila, dan UUD 1945.",
                "dasar": "Kode Etik IKPI Pasal 2 angka 1"
              },
              {
                "teks": "Kepribadian 2: senantiasa tegas, lugas, dan jujur dalam hubungan personal maupun profesional.",
                "dasar": "Kode Etik IKPI Pasal 2 angka 2"
              },
              {
                "teks": "Kepribadian 3: senantiasa berperilaku profesional, mematuhi peraturan, dan menghindari hal yang mengurangi kepercayaan terhadap pribadi maupun perkumpulan.",
                "dasar": "Kode Etik IKPI Pasal 2 angka 3"
              },
              {
                "teks": "Kepribadian 4: senantiasa bertindak penuh kehati-hatian, berdasarkan peraturan perundang-undangan dan kepercayaan.",
                "dasar": "Kode Etik IKPI Pasal 2 angka 4"
              },
              {
                "teks": "Kepribadian 5: senantiasa menjaga kerahasiaan data dalam kedudukan sebagai Konsultan Pajak maupun hubungan bisnis.",
                "dasar": "Kode Etik IKPI Pasal 2 angka 5"
              },
              {
                "teks": "Profesi mulia dan terhormat, di bawah perlindungan hukum, undang-undang, dan Kode Etik. Anggota harus menjaga citra dan martabat kehormatan profesi serta setia dan menjunjung tinggi Kode Etik.",
                "dasar": "Kode Etik IKPI Pasal 3"
              }
            ]
          },
          {
            "id": "definisi",
            "judul": "Definisi yang sering ditanya",
            "jenis": "tabel",
            "dasar": "Kode Etik IKPI Pasal 1",
            "kolom": [
              "Istilah",
              "Arti",
              "Dasar"
            ],
            "baris": [
              [
                "Anggota",
                "Perseorangan yang memenuhi syarat menurut Anggaran Dasar dan Anggaran Rumah Tangga: Anggota Tetap, Anggota Terbatas, Anggota Kehormatan",
                "Pasal 1 angka 2"
              ],
              [
                "Pajak",
                "Semua pajak Pemerintah Pusat termasuk Bea dan Cukai, serta pajak daerah dan retribusi Pemerintah Daerah",
                "Pasal 1 angka 3"
              ],
              [
                "Jasa konsultasi Perpajakan",
                "Meliputi dan tidak terbatas pada konsultasi perpajakan, menjalankan kuasa, mewakili, mendampingi, dan tindakan hukum lain untuk kepentingan klien",
                "Pasal 1 angka 5"
              ],
              [
                "Teman seprofesi",
                "Orang yang sama-sama menjalankan praktik di bidang perpajakan sebagai Konsultan Pajak",
                "Pasal 1 angka 6"
              ],
              [
                "Klien",
                "Orang, badan hukum, atau Lembaga lain yang menerima jasa atau bantuan perpajakan dari Konsultan",
                "Pasal 1 angka 8"
              ],
              [
                "Sekretaris",
                "Seseorang yang membantu Majelis Kehormatan memeriksa, mengadili, dan memutus perkara",
                "Pasal 1 angka 14"
              ],
              [
                "Pelanggaran kode etik",
                "Perilaku menyimpang dan/atau tidak melaksanakan Kode Etik IKPI dan ketentuan perundangan yang berkaitan dengan profesi Konsultan Pajak",
                "Pasal 1 angka 15"
              ],
              [
                "Pengaduan",
                "Surat permohonan kepada Pengurus Pusat tentang dugaan pelanggaran kode etik dan/atau standar profesi IKPI",
                "Pasal 1 angka 16"
              ],
              [
                "Teradu",
                "Konsultan Pajak anggota IKPI yang diadukan pengadu terkait dugaan pelanggaran kode etik",
                "Pasal 1 angka 18"
              ],
              [
                "Media Elektronik",
                "Media yang memakai elektronik atau energi elektromekanik untuk mengakses konten, seperti rekaman video, rekaman audio, presentasi multimedia, dan konten daring",
                "Pasal 1 angka 19"
              ]
            ]
          },
          {
            "id": "klien-wajib",
            "judul": "Terhadap klien: 13 kewajiban",
            "jenis": "butir",
            "dasar": "Kode Etik IKPI Pasal 4",
            "butir": [
              {
                "teks": "Menolak memberi nasihat dan bantuan bila tidak sesuai keahliannya dan atau bertentangan dengan hati nuraninya.",
                "dasar": "Kode Etik IKPI Pasal 4 angka 1"
              },
              {
                "teks": "Menjunjung tinggi integritas, martabat, dan kehormatan dengan memelihara kepercayaan klien.",
                "dasar": "Kode Etik IKPI Pasal 4 angka 2"
              },
              {
                "teks": "Jujur dan berterus terang tanpa mengorbankan rahasia klien penerima jasa.",
                "dasar": "Kode Etik IKPI Pasal 4 angka 3"
              },
              {
                "teks": "Profesional, senantiasa memakai pertimbangan moral dalam pemberian jasa.",
                "dasar": "Kode Etik IKPI Pasal 4 angka 4"
              },
              {
                "teks": "Bertindak dalam kerangka pelayanan dan menghormati kepercayaan masyarakat dan pemerintah.",
                "dasar": "Kode Etik IKPI Pasal 4 angka 5"
              },
              {
                "teks": "Mengutamakan pengetahuan dan keterampilan yang dimiliki dengan penuh kehati-hatian.",
                "dasar": "Kode Etik IKPI Pasal 4 angka 6"
              },
              {
                "teks": "Senantiasa adil, benar, dan objektif.",
                "dasar": "Kode Etik IKPI Pasal 4 angka 7"
              },
              {
                "teks": "Menghormati dan menjaga kerahasiaan informasi yang diperoleh selama menjalankan jasanya.",
                "dasar": "Kode Etik IKPI Pasal 4 angka 8"
              },
              {
                "teks": "Tidak mengungkapkan dan/atau menggunakan informasi klien tanpa persetujuan, kecuali atas perintah Undang-Undang atau perintah pengadilan.",
                "dasar": "Kode Etik IKPI Pasal 4 angka 9"
              },
              {
                "teks": "Menjaga prinsip kerahasiaan bagi staf atau karyawan, termasuk pihak lain yang diminta memberi nasihat dan bantuan.",
                "dasar": "Kode Etik IKPI Pasal 4 angka 10"
              },
              {
                "teks": "Menolak mengurus perkara yang menurut keyakinannya tidak ada dasar hukumnya.",
                "dasar": "Kode Etik IKPI Pasal 4 angka 11"
              },
              {
                "teks": "Mengundurkan diri apabila timbul pertentangan kepentingan antara pihak-pihak yang bersangkutan.",
                "dasar": "Kode Etik IKPI Pasal 4 angka 12"
              },
              {
                "teks": "Mengembalikan semua dokumen milik Klien dalam hal Klien mengganti Konsultan Pajak, apabila diminta oleh Klien.",
                "dasar": "Kode Etik IKPI Pasal 4 angka 13"
              }
            ]
          },
          {
            "id": "klien-larang",
            "judul": "Terhadap klien: 9 larangan",
            "jenis": "butir",
            "dasar": "Kode Etik IKPI Pasal 5",
            "butir": [
              {
                "teks": "Menugaskan karyawan atau pihak lain yang tidak menguasai pengetahuan perpajakan untuk menangani urusan perpajakan Klien.",
                "dasar": "Kode Etik IKPI Pasal 5 angka 1"
              },
              {
                "teks": "Melepaskan tugas pada saat yang tidak menguntungkan posisi klien atau dapat menimbulkan kerugian yang tidak dapat diperbaiki lagi, tanpa persetujuan Klien.",
                "dasar": "Kode Etik IKPI Pasal 5 angka 2"
              },
              {
                "teks": "Memberi petunjuk atau keterangan yang dapat menyesatkan Klien mengenai pekerjaan yang sedang dilakukan.",
                "dasar": "Kode Etik IKPI Pasal 5 angka 3"
              },
              {
                "teks": "Memberi jaminan kepastian kepada klien atas penyelesaian pekerjaan.",
                "dasar": "Kode Etik IKPI Pasal 5 angka 4"
              },
              {
                "teks": "Menetapkan syarat yang membatasi kebebasan Klien untuk pindah atau memilih Konsultan Pajak lain.",
                "dasar": "Kode Etik IKPI Pasal 5 angka 5"
              },
              {
                "teks": "Menerima permintaan Klien atau pihak lain untuk melakukan rekayasa atau tindakan yang diketahui atau patut diketahui melanggar peraturan perpajakan.",
                "dasar": "Kode Etik IKPI Pasal 5 angka 6"
              },
              {
                "teks": "Menolak memberi jasa karena perbedaan agama, kepercayaan, suku, keturunan, jenis kelamin, keyakinan, politik, dan kedudukan sosial.",
                "dasar": "Kode Etik IKPI Pasal 5 angka 7"
              },
              {
                "teks": "Menyalahgunakan dana yang dipercayakan klien untuk tujuan lain yang tidak semestinya sehingga merugikan Klien.",
                "dasar": "Kode Etik IKPI Pasal 5 angka 8"
              },
              {
                "teks": "Menyalahgunakan kepercayaan klien dalam rangka pemenuhan kewajiban perpajakannya.",
                "dasar": "Kode Etik IKPI Pasal 5 angka 9"
              }
            ]
          },
          {
            "id": "seprofesi",
            "judul": "Terhadap teman seprofesi",
            "jenis": "tabel",
            "dasar": "Kode Etik IKPI Pasal 6 dan Pasal 7",
            "kolom": [
              "Sifat",
              "Isi",
              "Dasar"
            ],
            "baris": [
              [
                "Wajib",
                "Memelihara solidaritas dengan saling menghormati, saling menghargai, dan saling mempercayai",
                "Pasal 6 angka 1"
              ],
              [
                "Wajib",
                "Meyakinkan secara jelas dan secara legal bahwa Klien telah mencabut kuasanya atau Konsultan Pajak lain telah membatalkan kuasa",
                "Pasal 6 angka 2"
              ],
              [
                "Wajib",
                "Menerima penugasan setelah menerima surat pencabutan pemberian kuasa atau surat pembatalan kuasa dari Konsultan Pajak semula",
                "Pasal 6 angka 3"
              ],
              [
                "Wajib",
                "Mengingatkan Klien memenuhi kewajibannya, apabila masih ada, terhadap Konsultan Pajak semula",
                "Pasal 6 angka 4"
              ],
              [
                "Wajib",
                "Mengadu secara tertulis kepada Pengurus Pusat bila keberatan atas tindakan teman seprofesi yang dianggap bertentangan dengan Kode Etik",
                "Pasal 6 angka 5"
              ],
              [
                "Wajib",
                "Memberitahu Pengurus Cabang setempat bila ada pembukaan cabang dari KKP yang terdaftar di tempat lain",
                "Pasal 6 angka 6"
              ],
              [
                "Wajib",
                "Memberitahukan kepada teman seprofesi apabila menerima Klien pindahan darinya",
                "Pasal 6 angka 7"
              ],
              [
                "Dilarang",
                "Menarik atau merebut Klien yang diketahui atau patut dapat diketahui merupakan Klien teman seprofesi",
                "Pasal 7 angka 1"
              ],
              [
                "Dilarang",
                "Menyiarkan melalui media massa atau cara lain keberatan atas tindakan teman seprofesi",
                "Pasal 7 angka 2"
              ],
              [
                "Dilarang",
                "Membujuk karyawan teman seprofesi untuk pindah menjadi karyawannya",
                "Pasal 7 angka 3"
              ]
            ]
          },
          {
            "id": "pemerintah-asosiasi",
            "judul": "Terhadap pemerintah dan asosiasi lain",
            "jenis": "tabel",
            "dasar": "Kode Etik IKPI Pasal 8 dan Pasal 9",
            "kolom": [
              "Pihak",
              "Isi",
              "Dasar"
            ],
            "baris": [
              [
                "Lembaga pemerintah",
                "Menjunjung tinggi integritas dan profesionalisme dalam menjalankan tugas sebagai Konsultan Pajak",
                "Pasal 8 angka 1"
              ],
              [
                "Lembaga pemerintah",
                "Menjaga hubungan baik, etika, dan sopan santun sesuai kaidah dan norma di masyarakat",
                "Pasal 8 angka 2"
              ],
              [
                "Lembaga pemerintah",
                "Menghormati, tidak menghina, menjelekkan, mendiskreditkan, melakukan kekerasan, berlaku kasar dan tidak patut",
                "Pasal 8 angka 3"
              ],
              [
                "Asosiasi lain",
                "Menjaga hubungan baik dan dilarang menggunakan simbol dan logo asosiasi lain",
                "Pasal 9 angka 1"
              ],
              [
                "Asosiasi lain",
                "Menjaga profesionalisme dan dilarang memberi jasa keahlian profesi asosiasi lain yang bukan cakupan keahlian izin yang dimiliki",
                "Pasal 9 angka 2"
              ],
              [
                "Asosiasi lain",
                "Menjaga sikap objektif bila mendapat penugasan yang mungkin mengganggu objektivitasnya",
                "Pasal 9 angka 3"
              ],
              [
                "Asosiasi lain",
                "Menghormati, tidak menghina, menjelekkan, mendiskreditkan, melakukan kekerasan, berlaku kasar dan tidak patut",
                "Pasal 9 angka 4"
              ]
            ]
          },
          {
            "id": "larangan",
            "judul": "Sembilan larangan umum",
            "jenis": "butir",
            "dasar": "Kode Etik IKPI Pasal 10",
            "butir": [
              {
                "teks": "Merangkap Jabatan yang terikat dengan pekerjaan sebagai Aparatur Sipil Negara, BUMN/BUMD.",
                "dasar": "Kode Etik IKPI Pasal 10 angka 1"
              },
              {
                "teks": "Meminjamkan izin praktik kepada bukan Konsultan Pajak, atau mengizinkan orang itu mencantumkan nama sebagai Konsultan Pajak di papan nama KKP atau memperkenalkan diri sebagai Konsultan Pajak.",
                "dasar": "Kode Etik IKPI Pasal 10 angka 2"
              },
              {
                "teks": "Menerima penugasan bila terdapat benturan kepentingan.",
                "dasar": "Kode Etik IKPI Pasal 10 angka 3"
              },
              {
                "teks": "Membujuk karyawan teman seprofesi untuk pindah menjadi karyawannya.",
                "dasar": "Kode Etik IKPI Pasal 10 angka 4"
              },
              {
                "teks": "Memasang iklan semata-mata untuk mendapatkan pelanggan; ketentuannya diatur dengan Peraturan Pengurus Pusat.",
                "dasar": "Kode Etik IKPI Pasal 10 angka 5"
              },
              {
                "teks": "Memasang papan nama dengan ukuran dan atau bentuk yang berlebihan; ketentuannya diatur dengan Peraturan Pengurus Pusat.",
                "dasar": "Kode Etik IKPI Pasal 10 angka 6"
              },
              {
                "teks": "Melakukan penyiaran, mempromosikan diri, dan memberi pernyataan di media massa, media sosial, media elektronik, atau media lain yang dapat merugikan dan menurunkan martabat profesi dan Organisasi IKPI serta mendiskreditkan pihak lain termasuk pemerintah.",
                "dasar": "Kode Etik IKPI Pasal 10 angka 7"
              },
              {
                "teks": "Menerima ajakan dari pihak mana pun untuk melakukan tindakan yang diketahui atau patut diketahui melanggar peraturan perundang-undangan perpajakan.",
                "dasar": "Kode Etik IKPI Pasal 10 angka 8"
              },
              {
                "teks": "Melakukan pelanggaran yang diatur dalam Pasal 5 dan Pasal 7.",
                "dasar": "Kode Etik IKPI Pasal 10 angka 9"
              }
            ]
          },
          {
            "id": "penegak",
            "judul": "Siapa berbuat apa",
            "jenis": "tabel",
            "dasar": "Kode Etik IKPI Pasal 1, Pasal 11, Pasal 12, Pasal 13, Pasal 14, Pasal 15, Pasal 16, Pasal 19",
            "kolom": [
              "Organ",
              "Peran",
              "Dasar"
            ],
            "baris": [
              [
                "Pengurus Pusat",
                "Menerima pengaduan, memeriksa pendahuluan, membina Teradu bila tidak diteruskan, atau meneruskan ke Dewan Kehormatan",
                "Pasal 12 ayat (2), Pasal 13"
              ],
              [
                "Dewan Kehormatan",
                "Organ yang menegakkan Kode Etik dan Standar Profesi; mengawasi dan memberi sanksi; memanggil, memberi tahu teradu, dan menerima jawaban tertulis",
                "Pasal 1 angka 9, Pasal 11 ayat (3), Pasal 14 ayat (1) sampai (4)"
              ],
              [
                "Ketua Dewan Kehormatan",
                "Membentuk Majelis Kehormatan; menerima Putusan dan menyampaikannya kepada Pengurus Pusat",
                "Pasal 14 ayat (5), Pasal 15 ayat (9), Pasal 16 ayat (1)"
              ],
              [
                "Majelis Kehormatan",
                "Memeriksa dan mengambil keputusan; bertanggung jawab kepada Ketua Dewan Kehormatan",
                "Pasal 11 ayat (4), Pasal 14 ayat (5)"
              ],
              [
                "Sekretaris",
                "Membantu Majelis Kehormatan; menjadi saluran pemanggilan Teradu",
                "Pasal 1 angka 14, Pasal 14 ayat (6)"
              ],
              [
                "Pengurus Pusat (sesudah putusan)",
                "Menerbitkan Keputusan Pengurus Pusat, menyampaikannya kepada Teradu dan Pengadu, mengawasi pelaksanaan melalui Pengurus Cabang",
                "Pasal 16 ayat (2) dan (3), Pasal 19 ayat (4)"
              ],
              [
                "Pengurus Cabang",
                "Saluran pengawasan pelaksanaan sanksi; menerima tembusan Keputusan Pengurus Pusat",
                "Pasal 16 ayat (3), Pasal 19 ayat (4)"
              ],
              [
                "P2PK",
                "Menerima salinan Keputusan Pengurus Pusat tentang pemberhentian sementara dan pemberhentian tetap",
                "Pasal 19 ayat (5)"
              ]
            ]
          },
          {
            "id": "alur",
            "judul": "Alur dari pengaduan sampai keputusan",
            "jenis": "langkah",
            "dasar": "Kode Etik IKPI Pasal 12 sampai Pasal 16 dan Pasal 19",
            "langkah": [
              {
                "teks": "Pengadu menyampaikan pengaduan tertulis dalam Bahasa Indonesia, disertai alasan dan bukti yang cukup, kepada Pengurus Pusat.",
                "dasar": "Kode Etik IKPI Pasal 12 ayat (2)"
              },
              {
                "teks": "Pengurus Pusat melakukan pemeriksaan pendahuluan dan menentukan tindak lanjut.",
                "dasar": "Kode Etik IKPI Pasal 13 ayat (1) dan (2)"
              },
              {
                "teks": "Bila tidak perlu diteruskan, Pengurus Pusat membina Teradu dan memberitahukan hasilnya kepada teradu dan pengadu. Bila perlu, pengaduan diteruskan kepada Dewan Kehormatan.",
                "dasar": "Kode Etik IKPI Pasal 13 ayat (3), (5), (6)"
              },
              {
                "teks": "Dewan Kehormatan mengirim surat pemberitahuan dan salinan surat pengaduan kepada teradu, selambat-lambatnya 14 hari kerja sejak pengaduan diterima dari Pengurus Pusat, dengan surat kilat khusus atau tercatat serta email.",
                "dasar": "Kode Etik IKPI Pasal 14 ayat (2)"
              },
              {
                "teks": "Teradu dapat menjawab tertulis disertai bukti, selambat-lambatnya 14 hari kerja sejak surat pemberitahuan disampaikan.",
                "dasar": "Kode Etik IKPI Pasal 14 ayat (3)"
              },
              {
                "teks": "Bila tidak ada jawaban, Dewan Kehormatan mengirim pemberitahuan kedua dengan peringatan 14 hari kerja sejak tanggal surat peringatan. Bila tetap tidak menjawab, teradu dianggap melepaskan hak jawabnya.",
                "dasar": "Kode Etik IKPI Pasal 14 ayat (4)"
              },
              {
                "teks": "Ketua Dewan Kehormatan membentuk Majelis Kehormatan untuk Sidang Pemeriksaan.",
                "dasar": "Kode Etik IKPI Pasal 14 ayat (5)"
              },
              {
                "teks": "Majelis Kehormatan melalui Sekretaris memanggil Teradu secara tertulis ke alamat domisili, lewat pos tercatat dan/atau surat elektronik, dalam jangka waktu 14 hari kerja sejak tanggal surat panggilan terkirim.",
                "dasar": "Kode Etik IKPI Pasal 14 ayat (6)"
              },
              {
                "teks": "Bila Teradu tidak hadir, ia dipanggil kembali 1 kali. Bila tetap tidak hadir, sidang dapat berjalan tanpa Teradu.",
                "dasar": "Kode Etik IKPI Pasal 14 ayat (7) dan (8)"
              },
              {
                "teks": "Sidang: tata cara dijelaskan, kedua pihak mengemukakan alasan bergiliran, bukti diperiksa, saksi diperiksa dan didengar.",
                "dasar": "Kode Etik IKPI Pasal 14 ayat (11)"
              },
              {
                "teks": "Majelis Kehormatan memutus lewat musyawarah untuk mufakat atau suara terbanyak, lalu mengucapkan Putusan dalam sidang terbuka.",
                "dasar": "Kode Etik IKPI Pasal 15 ayat (1) dan (2)"
              },
              {
                "teks": "Salinan Putusan dikirim kepada Ketua Dewan Kehormatan selambat-lambatnya 14 hari kerja setelah Putusan dibuat.",
                "dasar": "Kode Etik IKPI Pasal 19 ayat (1)"
              },
              {
                "teks": "Ketua Dewan Kehormatan menyampaikan Putusan kepada Pengurus Pusat selambat-lambatnya 7 hari.",
                "dasar": "Kode Etik IKPI Pasal 19 ayat (2)"
              },
              {
                "teks": "Pengurus Pusat membuat Keputusan Pengurus Pusat selambat-lambatnya 14 hari sejak Putusan diterima, lalu menyampaikannya kepada Teradu dan Pengadu dengan tembusan Pengurus Cabang.",
                "dasar": "Kode Etik IKPI Pasal 19 ayat (3) dan (4)"
              },
              {
                "teks": "Pengurus Pusat mengawasi pelaksanaan sanksi melalui Pengurus Cabang.",
                "dasar": "Kode Etik IKPI Pasal 16 ayat (3)"
              }
            ]
          },
          {
            "id": "jangka-waktu",
            "judul": "Semua jangka waktu dan angka batas",
            "jenis": "tabel",
            "dasar": "Kode Etik IKPI Pasal 14 dan Pasal 19",
            "kolom": [
              "Peristiwa",
              "Batas",
              "Dihitung sejak",
              "Dasar"
            ],
            "baris": [
              [
                "Surat pemberitahuan Dewan Kehormatan kepada teradu",
                "14 hari kerja",
                "Diterima pengaduan dari Pengurus Pusat",
                "Pasal 14 ayat (2)"
              ],
              [
                "Jawaban tertulis teradu",
                "14 hari kerja",
                "Surat pemberitahuan disampaikan",
                "Pasal 14 ayat (3)"
              ],
              [
                "Jawaban sesudah pemberitahuan kedua",
                "14 hari kerja",
                "Tanggal surat peringatan",
                "Pasal 14 ayat (4)"
              ],
              [
                "Panggilan menghadiri persidangan",
                "14 hari kerja",
                "Tanggal surat panggilan terkirim kepada Teradu",
                "Pasal 14 ayat (6)"
              ],
              [
                "Pemanggilan kembali bila Teradu tidak hadir",
                "1 kali",
                "Tata cara sama dengan panggilan pertama",
                "Pasal 14 ayat (7)"
              ],
              [
                "Pendamping Teradu dari Konsultan Pajak Anggota IKPI",
                "Sebanyak-banyaknya 3 orang",
                "Tidak ada hitungan waktu",
                "Pasal 14 ayat (10) huruf c"
              ],
              [
                "Salinan Putusan kepada Ketua Dewan Kehormatan",
                "14 hari kerja",
                "Putusan Majelis Kehormatan dibuat",
                "Pasal 19 ayat (1)"
              ],
              [
                "Putusan dari Ketua Dewan Kehormatan kepada Pengurus Pusat",
                "7 hari",
                "Naskah tidak menyebut titik mulai",
                "Pasal 19 ayat (2)"
              ],
              [
                "Keputusan Pengurus Pusat dibuat",
                "14 hari",
                "Diterimanya Putusan dari Ketua Dewan Kehormatan",
                "Pasal 19 ayat (3)"
              ]
            ]
          },
          {
            "id": "sidang",
            "judul": "Hak Teradu dan aturan putusan",
            "jenis": "butir",
            "dasar": "Kode Etik IKPI Pasal 14 ayat (9) dan (10), Pasal 15",
            "butir": [
              {
                "teks": "Teradu harus hadir secara pribadi dan tidak dapat menguasakan kepada orang lain; dapat didampingi Pengurus Daerah dan/atau Pengurus Cabang tempat Teradu terdaftar.",
                "dasar": "Kode Etik IKPI Pasal 14 ayat (10) huruf a"
              },
              {
                "teks": "Teradu berhak membela diri, memberi bukti, dan/atau menghadirkan saksi yang meringankan.",
                "dasar": "Kode Etik IKPI Pasal 14 ayat (10) huruf b"
              },
              {
                "teks": "Teradu berhak didampingi Konsultan Pajak Anggota IKPI sebanyak-banyaknya 3 orang.",
                "dasar": "Kode Etik IKPI Pasal 14 ayat (10) huruf c"
              },
              {
                "teks": "Majelis Kehormatan dapat memanggil Pengadu untuk hadir dalam sidang pemeriksaan.",
                "dasar": "Kode Etik IKPI Pasal 14 ayat (9)"
              },
              {
                "teks": "Musyawarah untuk mufakat diutamakan; bila tidak tercapai, suara terbanyak.",
                "dasar": "Kode Etik IKPI Pasal 15 ayat (1)"
              },
              {
                "teks": "Putusan diucapkan dalam sidang terbuka, dengan atau tanpa dihadiri para pihak, setelah hari, tanggal, dan waktu sidang diberitahukan.",
                "dasar": "Kode Etik IKPI Pasal 15 ayat (2)"
              },
              {
                "teks": "Anggota Majelis yang tidak sependapat berhak membuat catatan tertulis yang dilampirkan dalam berkas sengketa.",
                "dasar": "Kode Etik IKPI Pasal 15 ayat (3)"
              },
              {
                "teks": "Keputusan memuat pertimbangan yang menjadi dasarnya dan menunjuk pasal Kode Etik yang dilanggar.",
                "dasar": "Kode Etik IKPI Pasal 15 ayat (4)"
              },
              {
                "teks": "Putusan dapat berupa Tidak Bersalah atau Bersalah.",
                "dasar": "Kode Etik IKPI Pasal 15 ayat (5)"
              },
              {
                "teks": "Putusan ditandatangani semua Anggota Majelis Kehormatan.",
                "dasar": "Kode Etik IKPI Pasal 15 ayat (7)"
              },
              {
                "teks": "Putusan bersifat final dan mengikat dan tidak dapat diajukan upaya hukum.",
                "dasar": "Kode Etik IKPI Pasal 15 ayat (8)"
              }
            ]
          },
          {
            "id": "sanksi",
            "judul": "Empat jenis sanksi",
            "jenis": "tabel",
            "dasar": "Kode Etik IKPI Pasal 17; lihat juga Pasal 15 ayat (6)",
            "kolom": [
              "Sanksi",
              "Kategori pelanggaran",
              "Dasar"
            ],
            "baris": [
              [
                "Teguran Tertulis Bersifat Ringan",
                "Pelanggaran bersifat Ringan oleh anggota yang melanggar aturan internal Organisasi, yaitu AD ART, Kode Etik, dan/atau Standar Profesi IKPI",
                "Pasal 17 angka 1"
              ],
              [
                "Teguran Tertulis Bersifat Keras",
                "Pelanggaran bersifat Berat, yaitu pelanggaran yang melibatkan Pihak Luar IKPI",
                "Pasal 17 angka 2"
              ],
              [
                "Pemberhentian Sementara Untuk Periode Tertentu",
                "Mengarah ke tindak kejahatan atau pidana terkait pekerjaan profesi dan sudah dinyatakan tersangka oleh Pihak Yang Berwajib, dan/atau mengulangi pelanggaran angka 2",
                "Pasal 17 angka 3"
              ],
              [
                "Pemberhentian Tetap",
                "Pidana terkait pekerjaan profesi yang sudah divonis bersalah oleh Pengadilan dan berkekuatan hukum tetap, dan/atau pelanggaran Kode Etik yang dapat berdampak merusak citra dan/atau martabat kehormatan profesi, dan/atau mengulangi perbuatan yang terkena pemberhentian sementara",
                "Pasal 17 angka 4"
              ]
            ]
          },
          {
            "id": "sesudah-putusan",
            "judul": "Pemulihan, peralihan, dan mulai berlaku",
            "jenis": "butir",
            "dasar": "Kode Etik IKPI Pasal 18, Pasal 20, Pasal 21",
            "butir": [
              {
                "teks": "Pemulihan hanya untuk anggota yang dikenai sanksi Pasal 17 angka (3) dan angka (4) yang kemudian dinyatakan tidak bersalah oleh Pengadilan yang lebih tinggi.",
                "dasar": "Kode Etik IKPI Pasal 18"
              },
              {
                "teks": "Dewan Kehormatan, berdasarkan bukti informasi dan keterangan yang valid, mengusulkan kepada Pengurus Pusat untuk mencabut keputusan pemberhentian sementara atau pemberhentian tetap dan memulihkan keanggotaan.",
                "dasar": "Kode Etik IKPI Pasal 18"
              },
              {
                "teks": "Perkara yang belum diperiksa dan belum diputus atau belum berkekuatan hukum tetap sebelum Kode Etik ini berlaku, diproses dan diputus berdasarkan Kode Etik ini.",
                "dasar": "Kode Etik IKPI Pasal 20"
              },
              {
                "teks": "Kode Etik berlaku sejak tanggal ditetapkan, yaitu ditetapkan di Badung, Bali, 19 Agustus 2024.",
                "dasar": "Kode Etik IKPI Pasal 21"
              }
            ]
          },
          {
            "id": "jebakan",
            "judul": "Yang paling sering tertukar",
            "jenis": "jebakan",
            "dasar": "Kode Etik IKPI Pasal 1, 4, 5, 6, 7, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19",
            "butir": [
              {
                "teks": "Dewan Kehormatan mengawasi dan memberi sanksi; Majelis Kehormatan memeriksa dan mengambil keputusan. Jangan dibalik (Pasal 11 ayat (3) dan (4))."
              },
              {
                "teks": "Pengaduan masuk ke Pengurus Pusat, bukan ke Dewan Kehormatan. Dewan Kehormatan baru bekerja setelah Pengurus Pusat meneruskan (Pasal 12 ayat (2), Pasal 13 ayat (6))."
              },
              {
                "teks": "Majelis Kehormatan membuat Putusan; Pengurus Pusat menerbitkan Keputusan Pengurus Pusat. Yang dikirim ke Teradu dan Pengadu adalah Keputusan Pengurus Pusat (Pasal 16 ayat (2), Pasal 19 ayat (4))."
              },
              {
                "teks": "Tenggat Pasal 14 dan Pasal 19 ayat (1) berbunyi hari kerja. Pasal 19 ayat (2) berbunyi 7 hari dan ayat (3) berbunyi 14 hari, tanpa kata kerja."
              },
              {
                "teks": "Satu-satunya tenggat 7 hari: Ketua Dewan Kehormatan menyampaikan Putusan kepada Pengurus Pusat (Pasal 19 ayat (2)). Sisanya 14."
              },
              {
                "teks": "Jawaban tertulis dihitung sejak surat pemberitahuan disampaikan; pemberitahuan kedua dihitung sejak tanggal surat peringatan (Pasal 14 ayat (3) dan (4))."
              },
              {
                "teks": "Teradu dipanggil kembali hanya 1 kali, dan pendamping paling banyak 3 orang. Jangan tertukar angkanya (Pasal 14 ayat (7) dan ayat (10) huruf c)."
              },
              {
                "teks": "Teradu harus hadir sendiri, tidak boleh menguasakan. Didampingi boleh, diwakili tidak (Pasal 14 ayat (10) huruf a)."
              },
              {
                "teks": "Tersangka berarti Pemberhentian Sementara Untuk Periode Tertentu; vonis berkekuatan hukum tetap berarti Pemberhentian Tetap (Pasal 17 angka 3 dan 4)."
              },
              {
                "teks": "Teguran Tertulis Bersifat Keras dipakai untuk pelanggaran bersifat Berat yang melibatkan Pihak Luar IKPI. Nama sanksinya Keras, sifat pelanggarannya Berat (Pasal 17 angka 2)."
              },
              {
                "teks": "Mengulangi pelanggaran angka 2 naik ke pemberhentian sementara; mengulangi perbuatan yang terkena pemberhentian sementara naik ke Pemberhentian Tetap (Pasal 17 angka 3 dan 4)."
              },
              {
                "teks": "Pasal 15 ayat (6) memuat lima butir termasuk Dipulihkan nama baiknya, sedangkan Pasal 17 hanya memuat empat sanksi."
              },
              {
                "teks": "Wajib menolak bila tidak sesuai keahlian atau hati nurani (Pasal 4 angka 1); dilarang menolak karena agama, suku, jenis kelamin, politik, kedudukan sosial (Pasal 5 angka 7)."
              },
              {
                "teks": "Pertentangan kepentingan antara pihak-pihak: wajib mengundurkan diri (Pasal 4 angka 12). Benturan kepentingan sejak awal: dilarang menerima penugasan (Pasal 10 angka 3)."
              },
              {
                "teks": "Keberatan terhadap teman seprofesi: adukan tertulis ke Pengurus Pusat (Pasal 6 angka 5). Menyiarkannya lewat media massa atau cara lain dilarang (Pasal 7 angka 2)."
              },
              {
                "teks": "Pembukaan cabang KKP diberitahukan ke Pengurus Cabang setempat (Pasal 6 angka 6); klien pindahan diberitahukan ke teman seprofesi (Pasal 6 angka 7)."
              },
              {
                "teks": "Membujuk karyawan teman seprofesi muncul dua kali: Pasal 7 angka 3 dan Pasal 10 angka 4."
              },
              {
                "teks": "Pasal 1 angka 2 menyebut tiga jenis anggota, tetapi Pasal 11 ayat (2) menyebut anggota yang dimaksud wajib tunduk adalah Anggota Tetap."
              },
              {
                "teks": "Pemulihan keanggotaan diusulkan Dewan Kehormatan kepada Pengurus Pusat, dan hanya untuk sanksi pemberhentian sementara atau tetap (Pasal 18)."
              },
              {
                "teks": "Salinan ke P2PK hanya untuk keputusan pemberhentian sementara dan pemberhentian tetap, bukan untuk teguran (Pasal 19 ayat (5))."
              }
            ]
          }
        ]
      },
      {
        "id": "standar-profesi",
        "judul": "Standar Profesi",
        "topik": ["E.6", "E.9", "E.10", "E.11", "E.12", "E.13"],
        "bagian": [
          {
            "id": "peta-bab",
            "judul": "Peta 22 bab dan 64 pasal",
            "jenis": "tabel",
            "dasar": "Standar Profesi IKPI Bab 1 sampai Bab 22",
            "kolom": [
              "Bab",
              "Isi pokok",
              "Pasal",
              "Topik"
            ],
            "baris": [
              [
                "1",
                "Pendahuluan",
                "1",
                "E.6"
              ],
              [
                "2",
                "Ketentuan umum (definisi)",
                "2",
                "E.6"
              ],
              [
                "3",
                "Kecermatan, ketelitian, kompetensi, kerahasiaan, objektivitas dan kemandirian, integritas, sopan santun",
                "3 sampai 8",
                "E.6"
              ],
              [
                "4",
                "Dana klien, PPL, identitas atau tanda pengenal praktisi, Lambang dan Lencana",
                "9 sampai 12",
                "E.9"
              ],
              [
                "5",
                "Praktik bersama bentuk persekutuan, praktik persekutuan, praktik bersama",
                "13 sampai 15",
                "E.9"
              ],
              [
                "6",
                "Nama dan kop surat, peleburan atau penggabungan praktik, pembubaran praktik",
                "16 sampai 18",
                "E.9"
              ],
              [
                "7",
                "Kewajiban laporan tahunan dan perpajakan, kesetaraan kesempatan, pengamanan dokumen",
                "19 sampai 21",
                "E.9"
              ],
              [
                "8",
                "Hakikat suatu tanggung jawab, penerimaan penugasan, pemberian jasa konsultasi",
                "22 sampai 24",
                "E.10"
              ],
              [
                "9",
                "Konsultasi dan pendapat pendamping, hubungan dengan pihak ketiga",
                "25 dan 26",
                "E.10"
              ],
              [
                "10",
                "Mencari klien, komunikasi dengan konsultan pajak pendahulu, kerja gabungan, menolak penugasan",
                "27 sampai 30",
                "E.10"
              ],
              [
                "11",
                "Menerima, melaksanakan, menghentikan penugasan, serah terima dengan konsultan pajak pengganti",
                "31 sampai 34",
                "E.10"
              ],
              [
                "12",
                "Profesional bidang lain, staf terlatih, saran atas pembayaran pajak dan sanksi, beracara",
                "35 sampai 38",
                "E.11"
              ],
              [
                "13",
                "Kompetensi dan kualifikasi pelatihan, PPL",
                "39 dan 40",
                "E.11"
              ],
              [
                "14",
                "Dasar imbalan, imbalan tetap (langganan), tata cara pembayaran, klien yang lambat melunasi, sengketa pembayaran",
                "41 sampai 45",
                "E.11"
              ],
              [
                "15",
                "Kebebasan profesional, manajemen benturan kepentingan, keterkaitan finansial dengan para klien",
                "46 sampai 48",
                "E.12"
              ],
              [
                "16",
                "Karyawan, kewajiban anggota selaku karyawan terhadap atasan",
                "49 dan 50",
                "E.12"
              ],
              [
                "17",
                "Pengaduan oleh klien atau pihak lain, pengaduan kepada Dewan Kehormatan",
                "51 dan 52",
                "E.13"
              ],
              [
                "18",
                "Tata cara pemeriksaan pengaduan",
                "53 dan 54",
                "E.13"
              ],
              [
                "19",
                "Tata cara pengambilan keputusan",
                "55 dan 56",
                "E.13"
              ],
              [
                "20",
                "Sanksi",
                "57",
                "E.13"
              ],
              [
                "21",
                "Hak kepemilikan dokumen, penyimpanan catatan dan kertas kerja, jangka waktu",
                "58 sampai 62",
                "E.13"
              ],
              [
                "22",
                "Pemeriksaan bukti permulaan tindak pidana perpajakan, surat perintah penyidikan atau penggeledahan",
                "63 dan 64",
                "E.13"
              ]
            ]
          },
          {
            "id": "definisi",
            "judul": "Definisi kunci (Pasal 2)",
            "jenis": "tabel",
            "dasar": "Standar Profesi IKPI Pasal 2 angka 1",
            "kolom": [
              "Istilah",
              "Isi",
              "Huruf"
            ],
            "baris": [
              [
                "Konsultan Pajak",
                "Orang yang memberikan jasa konsultasi perpajakan kepada Wajib Pajak untuk melaksanakan hak dan memenuhi kewajiban perpajakannya",
                "a"
              ],
              [
                "Jasa konsultasi Perpajakan",
                "Meliputi dan tidak terbatas pada konsultasi, menjalankan kuasa, mewakili, mendampingi, dan tindakan hukum lain untuk klien",
                "b"
              ],
              [
                "Pajak",
                "Semua pajak Pemerintah Pusat termasuk Bea dan Cukai, serta pajak daerah dan retribusi Pemerintah Daerah",
                "c"
              ],
              [
                "IKPI",
                "Organisasi profesi Konsultan Pajak bersifat nasional, berkedudukan di Ibukota Republik Indonesia",
                "d"
              ],
              [
                "Klien",
                "Orang, badan hukum, atau lembaga lain yang menerima jasa atau bantuan perpajakan dari Konsultan",
                "e"
              ],
              [
                "Anggota",
                "Perseorangan: Anggota Kehormatan, Anggota Tetap, dan Anggota Terbatas",
                "f"
              ],
              [
                "Dewan Kehormatan",
                "Organ Perkumpulan yang berwenang memeriksa dan mengadili pelanggaran kode etik dan standar profesi oleh Anggota",
                "g"
              ],
              [
                "Ketua Dewan Kehormatan",
                "Pimpinan Dewan Kehormatan yang dipilih dan diangkat secara sah dalam Kongres atau Kongres Luar Biasa",
                "h"
              ],
              [
                "Majelis Kehormatan",
                "Dibentuk Ketua Dewan Kehormatan; satu ketua majelis merangkap anggota dan dua anggota; memeriksa dan memutus",
                "i"
              ],
              [
                "Sidang Pemeriksaan Anggota",
                "Pemeriksaan oleh Majelis Kehormatan, dibantu seorang panitera atau panitera pengganti",
                "j"
              ],
              [
                "Sidang Koneksitas",
                "Dugaan pelanggaran AD/ART, Kode Etik, dan Standar Profesi; satu Ketua Majelis merangkap anggota, 1 anggota Dewan Kehormatan, 1 anggota Dewan Pengawas",
                "k"
              ],
              [
                "Eksaminasi",
                "Pemeriksaan kembali atas satu Putusan, diusulkan Ketua Dewan Kehormatan bila kemudian ditemukan kesalahan",
                "m"
              ],
              [
                "Kongres",
                "Rapat anggota dengan wewenang dan kekuasaan tertinggi, setiap 5 (lima) tahun sekali",
                "q"
              ],
              [
                "Pengurus Perkumpulan",
                "Pengurus Pusat, Pengurus Daerah, dan Pengurus Cabang",
                "sesudah q, tanpa huruf"
              ],
              [
                "P2PK",
                "Pusat Pembinaan Profesi Keuangan, pembina dan pengawas Profesi Keuangan, salah satunya Konsultan Pajak",
                "t"
              ],
              [
                "Aturan Profesional",
                "Aturan tingkah laku; pelanggarannya mengakibatkan sanksi disiplin oleh IKPI",
                "v"
              ],
              [
                "Panduan Praktik",
                "Pedoman bagi anggota mengenai hal yang dihadapi dalam penugasan sehari-hari",
                "w"
              ]
            ]
          },
          {
            "id": "prinsip",
            "judul": "Kecermatan sampai sopan santun (Pasal 3 sampai 8)",
            "jenis": "tabel",
            "dasar": "Standar Profesi IKPI Pasal 3 sampai Pasal 8",
            "kolom": [
              "Prinsip",
              "Isi yang diuji",
              "Pasal"
            ],
            "baris": [
              [
                "Kecermatan dan ketelitian",
                "Harus bekerja dengan cermat dan teliti dalam tugas profesional",
                "Pasal 3"
              ],
              [
                "Kompetensi",
                "Dilarang memberi jasa di luar kompetensi, kecuali ada arahan dan bimbingan yang cukup dari anggota lain atau rekan profesional lain dalam tim penugasan",
                "Pasal 4"
              ],
              [
                "Kerahasiaan",
                "Tanpa batas waktu, selama atau setelah penugasan; berlaku juga bagi karyawan yang terlibat",
                "Pasal 5 ayat (1)"
              ],
              [
                "Pengecualian kerahasiaan",
                "Izin khusus klien dan/atau pemberi kerja, kewajiban perundang-undangan, perintah pengadilan, atau peraturan profesional",
                "Pasal 5 ayat (2)"
              ],
              [
                "Informasi rahasia",
                "Dilarang dipakai untuk keuntungan pribadi, anggota keluarga, atau orang lain yang tinggal bersamanya",
                "Pasal 5 ayat (3)"
              ],
              [
                "Objektivitas dan kemandirian",
                "Harus objektif; selalu memiliki moral, intelektual, dan mandiri secara ekonomi; lihat Bab 15",
                "Pasal 6"
              ],
              [
                "Integritas: kejujuran",
                "Tidak licik atau menyiasati, tidak ceroboh memberi informasi, tidak membuat pernyataan tidak benar atau menyesatkan",
                "Pasal 7 ayat (1)"
              ],
              [
                "Integritas: pemberian",
                "Tidak menerima uang atau bentuk lain yang tidak berkaitan dengan aktivitas profesional untuk kepentingan pribadi",
                "Pasal 7 ayat (2)"
              ],
              [
                "Integritas: pencucian uang",
                "Dilarang membantu dan/atau memberi petunjuk yang patut diduga tindak pidana pencucian uang",
                "Pasal 7 ayat (3)"
              ],
              [
                "Integritas: mundur",
                "Harus mundur bila permintaan klien dapat atau dapat diduga menimbulkan risiko tindak pidana",
                "Pasal 7 ayat (4)"
              ],
              [
                "Integritas: lapor IKPI",
                "Diduga melakukan tindak pidana selain pelanggaran lalu lintas; menerima peringatan organisasi profesi lain",
                "Pasal 7 ayat (5)"
              ],
              [
                "Sopan santun",
                "Berperilaku sopan dan santun sesuai norma yang berlaku terhadap semua pihak",
                "Pasal 8"
              ]
            ]
          },
          {
            "id": "dana-ppl",
            "judul": "Dana klien, PPL, tanda pengenal, Lambang dan Lencana",
            "jenis": "butir",
            "dasar": "Standar Profesi IKPI Pasal 9 sampai Pasal 12, Pasal 39, dan Pasal 40",
            "butir": [
              {
                "teks": "Titipan dana dan atau harta klien dikelola terpisah dari dana dan harta milik anggota atau persekutuan.",
                "dasar": "Standar Profesi IKPI Pasal 9"
              },
              {
                "teks": "Anggota yang berpraktik atau bekerja di bidang perpajakan harus mengikuti PPL yang bersifat wajib sesuai peraturan perundang-undangan.",
                "dasar": "Standar Profesi IKPI Pasal 10"
              },
              {
                "teks": "Setiap anggota wajib mengikuti PPL, dengan pengecualian tertentu yang ditetapkan Pengurus Pusat IKPI. Katalog PPL terbit setiap tahun.",
                "dasar": "Standar Profesi IKPI Pasal 40 ayat (2)"
              },
              {
                "teks": "KKP harus memastikan sesi pelatihan perpajakan bagi staf, secara internal atau lewat kursus perpajakan lain.",
                "dasar": "Standar Profesi IKPI Pasal 40 ayat (3)"
              },
              {
                "teks": "Pendidikan tak terstruktur harus direncanakan cermat: membaca dan/atau menulis artikel pilihan, jurnal, dan buku literatur.",
                "dasar": "Standar Profesi IKPI Pasal 40 ayat (5)"
              },
              {
                "teks": "Anggota IKPI: lulus Ujian Sertifikasi Konsultan Pajak atau memiliki Piagam Penghargaan Direktur Jenderal Pajak, dan memenuhi persyaratan administrasi. Pengalaman praktik tidak dipersyaratkan.",
                "dasar": "Standar Profesi IKPI Pasal 39"
              },
              {
                "teks": "Tanda pengenal sebagai anggota IKPI boleh ditunjukkan. Nama persekutuan (nama KKP) tidak diperkenankan.",
                "dasar": "Standar Profesi IKPI Pasal 11"
              },
              {
                "teks": "Lambang dan Lencana milik IKPI. Tidak boleh digandakan atau dipakai pihak lain tanpa izin pimpinan IKPI, kecuali perangkat IKPI.",
                "dasar": "Standar Profesi IKPI Pasal 12 ayat (1)"
              },
              {
                "teks": "Ketentuan pemakaian Lambang dan/atau Lencana diatur dalam Anggaran Rumah Tangga. Anggota yang ingin memakai harus meminta izin pimpinan IKPI.",
                "dasar": "Standar Profesi IKPI Pasal 12 ayat (2) dan (3)"
              }
            ]
          },
          {
            "id": "bentuk-praktik",
            "judul": "Bentuk praktik, nama kantor, merger, dan kewajiban kantor",
            "jenis": "butir",
            "dasar": "Standar Profesi IKPI Pasal 13 sampai Pasal 21",
            "butir": [
              {
                "teks": "Yang diperkenankan hanya Persekutuan Perdata. Firma, Perseroan Komanditer, dan Perseroan Terbatas tidak diperkenankan.",
                "dasar": "Standar Profesi IKPI Pasal 13 ayat (1)"
              },
              {
                "teks": "Persekutuan perdata mengikuti ketentuan yang sama dengan praktik secara individu.",
                "dasar": "Standar Profesi IKPI Pasal 13 ayat (2)"
              },
              {
                "teks": "Praktik untuk publik: Praktik Perseorangan atau Persekutuan Perdata. Anggota dan pimpinan persekutuan punya tanggung jawab yang sepadan.",
                "dasar": "Standar Profesi IKPI Pasal 14"
              },
              {
                "teks": "Persekutuan dengan profesional bidang lain tidak boleh melanggar Aturan dan Panduan Profesional. Penyerahan penugasan ke profesi lain dalam satu kelompok perlu izin klien lebih dahulu.",
                "dasar": "Standar Profesi IKPI Pasal 15"
              },
              {
                "teks": "Nama praktik mencerminkan martabat dan citra profesional, menaati ketentuan persekutuan perdata, dan tidak menyesatkan.",
                "dasar": "Standar Profesi IKPI Pasal 16 ayat (2), (3), dan (4)"
              },
              {
                "teks": "Nama yang sama atau mirip dengan praktik lain yang telah ada dianggap menyesatkan, sekalipun ada alasan memadai.",
                "dasar": "Standar Profesi IKPI Pasal 16 ayat (4)"
              },
              {
                "teks": "Merger atau peleburan diberitahukan kepada seluruh klien, yang bebas memutuskan lanjut atau tidak.",
                "dasar": "Standar Profesi IKPI Pasal 17 ayat (1)"
              },
              {
                "teks": "Setelah pembubaran, anggota tetap bertanggung jawab atas jasa yang diberikan dan mempertimbangkan kemungkinan tuntutan ganti rugi.",
                "dasar": "Standar Profesi IKPI Pasal 18"
              },
              {
                "teks": "Anggota wajib memenuhi kewajiban perpajakannya sendiri, termasuk SPT tepat waktu. Laporan tahunan konsultan pajak disampaikan ke P2PK tepat waktu.",
                "dasar": "Standar Profesi IKPI Pasal 19"
              },
              {
                "teks": "Dilarang diskriminasi atas dasar suku, agama, kebangsaan, jenis kelamin, status perkawinan, dan penyandang cacat.",
                "dasar": "Standar Profesi IKPI Pasal 20 ayat (1)"
              }
            ]
          },
          {
            "id": "penugasan",
            "judul": "Dari menerima sampai menghentikan penugasan",
            "jenis": "langkah",
            "dasar": "Standar Profesi IKPI Pasal 23, 24, 30 sampai 34",
            "langkah": [
              {
                "teks": "Teliti klien: identitas dan kemungkinan pencucian uang, risiko yang melekat, dan bisnis klien (know your client).",
                "dasar": "Standar Profesi IKPI Pasal 23 huruf a"
              },
              {
                "teks": "Ukur diri: kemampuan, kompetensi, dan pengalaman anggota serta persekutuannya; sepakati lingkup penugasan dan risiko.",
                "dasar": "Standar Profesi IKPI Pasal 23 huruf b"
              },
              {
                "teks": "Boleh menolak, antara lain bila calon klien diduga melakukan tindak pidana perpajakan, pencucian uang, atau tindak pidana lain yang merugikan keuangan negara, atau informasi tidak memadai.",
                "dasar": "Standar Profesi IKPI Pasal 30"
              },
              {
                "teks": "Sebelum bertindak untuk klien baru, anggota dapat berkomunikasi dengan konsultan pajak pendahulu.",
                "dasar": "Standar Profesi IKPI Pasal 31 ayat (1)"
              },
              {
                "teks": "Buat SIT (diwajibkan): lingkup kerja, sifat penugasan, dan jumlah besaran imbalan. Minta konfirmasi dan persetujuan tertulis klien. SIT tetap efektif tanpa surat konfirmasi.",
                "dasar": "Standar Profesi IKPI Pasal 31 ayat (2)"
              },
              {
                "teks": "Jangan menjamin atau berjanji penugasan atau kasus akan berhasil atau menang.",
                "dasar": "Standar Profesi IKPI Pasal 31 ayat (3)"
              },
              {
                "teks": "Laksanakan: tata kertas kerja permanen dan tahun berjalan, staf terlatih dan diawasi, catat tanggal, telepon, notula rapat, simpulan, dan saran.",
                "dasar": "Standar Profesi IKPI Pasal 32 ayat (1)"
              },
              {
                "teks": "Ingatkan klien tentang tindakan dan tanggal penting, misalnya keberatan atau banding dan jatuh tempo. Hal penting seyogyanya tertulis.",
                "dasar": "Standar Profesi IKPI Pasal 32 ayat (2)"
              },
              {
                "teks": "Jangan berhenti sebelum penugasan selesai, kecuali dikehendaki klien dan anggota telah memberi pemberitahuan lebih dahulu.",
                "dasar": "Standar Profesi IKPI Pasal 33 ayat (1)"
              },
              {
                "teks": "Dahului penghentian dengan pemberitahuan tertulis. Tetap bekerja sampai yakin atau dapat diduga klien telah menerimanya.",
                "dasar": "Standar Profesi IKPI Pasal 33 ayat (2)"
              },
              {
                "teks": "Kooperatif saat diminta mengalihkan dokumen; alihkan seluruh dokumen milik klien terdahulu kepada konsultan pajak pengganti. Minta keinginan klien secara tertulis.",
                "dasar": "Standar Profesi IKPI Pasal 34 ayat (1) dan (2)"
              },
              {
                "teks": "Bicarakan imbalan yang belum terbayar dan pekerjaan yang belum ditagih saat penghentian menjadi efektif.",
                "dasar": "Standar Profesi IKPI Pasal 34 ayat (3)"
              }
            ]
          },
          {
            "id": "pendahulu",
            "judul": "Mencari klien dan komunikasi dengan konsultan pendahulu",
            "jenis": "butir",
            "dasar": "Standar Profesi IKPI Pasal 27 sampai Pasal 29, Pasal 31, Pasal 33, dan Pasal 34",
            "butir": [
              {
                "teks": "Klien bebas memilih atau mengganti konsultan pajak, meminta second opinion, atau memakai konsultan lain untuk masalah berbeda.",
                "dasar": "Standar Profesi IKPI Pasal 27 ayat (1)"
              },
              {
                "teks": "Dilarang mengambil alih penugasan dari anggota lain secara tidak patut.",
                "dasar": "Standar Profesi IKPI Pasal 27 ayat (2)"
              },
              {
                "teks": "Contoh tidak patut: menyiratkan konsultan yang sedang menangani klien tidak kompeten; memberi komisi kepada pihak ketiga yang bukan staf untuk memperkenalkan klien secara tidak patut.",
                "dasar": "Standar Profesi IKPI Pasal 27 ayat (3)"
              },
              {
                "teks": "Company Profile kepada calon klien tidak termasuk tindakan tidak patut.",
                "dasar": "Standar Profesi IKPI Pasal 27 ayat (4)"
              },
              {
                "teks": "Jika dipandang perlu, calon klien memberi izin lebih dahulu kepada anggota untuk berkomunikasi dengan konsultan pajak sebelumnya.",
                "dasar": "Standar Profesi IKPI Pasal 28 ayat (1)"
              },
              {
                "teks": "Konsultan pajak pendahulu yang menerima izin harus meminta izin klien untuk menjelaskan hal yang perlu bagi pengganti.",
                "dasar": "Standar Profesi IKPI Pasal 28 ayat (2)"
              },
              {
                "teks": "Kerja gabungan: rumuskan lingkup tanggung jawab, siapkan SIT dengan cermat, dan dapatkan surat konfirmasi calon klien untuk berkomunikasi sesama anggota.",
                "dasar": "Standar Profesi IKPI Pasal 29"
              },
              {
                "teks": "Anggota yang berhenti dan tidak diundang serah terima dengan pengganti harus memberi informasi kepada klien terdahulunya.",
                "dasar": "Standar Profesi IKPI Pasal 33 ayat (5)"
              },
              {
                "teks": "Anggota harus kooperatif bila dihubungi konsultan pajak pengganti yang meminta pengalihan dokumen milik klien terdahulu.",
                "dasar": "Standar Profesi IKPI Pasal 34 ayat (1)"
              }
            ]
          },
          {
            "id": "imbalan",
            "judul": "Imbalan jasa: yang boleh dan yang tidak",
            "jenis": "tabel",
            "dasar": "Standar Profesi IKPI Pasal 31 dan Pasal 41 sampai Pasal 45",
            "kolom": [
              "Hal",
              "Ketentuan",
              "Pasal"
            ],
            "baris": [
              [
                "Imbalan dalam SIT",
                "SIT wajib mencakup jumlah besaran imbalan; klien harus paham dasar perhitungan dan biaya terkait",
                "Pasal 31 ayat (2), Pasal 41 ayat (1)"
              ],
              [
                "Dasar tarif",
                "Tidak semata-mata jumlah waktu; kewajaran dikaitkan dengan jasa dan manfaatnya bagi klien",
                "Pasal 41 ayat (2)"
              ],
              [
                "Waktu dan biaya",
                "Boleh: berdasarkan waktu dan sumber daya yang digunakan",
                "Pasal 41 ayat (3) huruf a"
              ],
              [
                "Imbalan Tetap",
                "Boleh: berdasarkan biaya yang pantas; jangka lama, misalnya melebihi satu tahun, perlu klausula tambahan dalam SIT",
                "Pasal 41 ayat (3) huruf b"
              ],
              [
                "Success fee",
                "Dapat digunakan dengan sangat hati-hati terhadap risiko kemandirian profesional dan integritas",
                "Pasal 41 ayat (3) huruf c"
              ],
              [
                "Biaya tidak perlu",
                "Dilarang membebani klien dengan biaya yang tidak perlu",
                "Pasal 41 ayat (4)"
              ],
              [
                "Langganan (retainer fee)",
                "Wajib mengutamakan kewajiban kepada klien; pertimbangkan implikasinya sebelum menerima",
                "Pasal 42 ayat (3)"
              ],
              [
                "Syarat pembayaran",
                "Harus dimuat dalam SIT, termasuk keadaan yang menyebabkan pengembalian uang klien dan uang muka",
                "Pasal 43 ayat (1) dan (2)"
              ],
              [
                "Jumlah tagihan",
                "Sepadan dengan tingkat penyelesaian penugasan dan kerangka waktunya",
                "Pasal 43 ayat (3)"
              ],
              [
                "Kelebihan uang muka",
                "Segera dikembalikan saat penugasan dihentikan; simpan dana memadai untuk membayar kembali",
                "Pasal 43 ayat (5) dan (7)"
              ],
              [
                "Klien menunggak",
                "Pastikan tagihan diterima pihak yang benar, cari alasannya, ingatkan sebelum upaya hukum",
                "Pasal 44 ayat (2), (3), dan (4)"
              ],
              [
                "Sengketa tagihan",
                "Musyawarah; bila belum sepakat dapat melalui pengadilan",
                "Pasal 45 ayat (1)"
              ],
              [
                "Tawaran nilai lebih rendah",
                "Dapat diterima sebagai uang muka, bukan pelunasan, sepanjang jelas dipahami klien; disarankan tertulis",
                "Pasal 45 ayat (2)"
              ],
              [
                "Peran IKPI",
                "IKPI tidak ikut campur dalam sengketa jumlah imbalan jasa yang ditagihkan",
                "Pasal 51 ayat (10)"
              ]
            ]
          },
          {
            "id": "benturan",
            "judul": "Kebebasan profesional dan benturan kepentingan",
            "jenis": "langkah",
            "dasar": "Standar Profesi IKPI Pasal 46 sampai Pasal 48",
            "langkah": [
              {
                "teks": "Waspadai setiap faktor yang memengaruhi kebebasan profesional, termasuk klien baru yang berbenturan dengan klien yang telah ada.",
                "dasar": "Standar Profesi IKPI Pasal 46 ayat (1) dan (3)"
              },
              {
                "teks": "Hindari benturan dan juga kesan benturan, dari sudut pandang diri, klien, masyarakat, otoritas pajak, dan pihak ketiga.",
                "dasar": "Standar Profesi IKPI Pasal 47 ayat (2) huruf a"
              },
              {
                "teks": "Segera sadari, antisipasi, dan atasi benturan atau potensinya sesuai standar profesional yang tinggi.",
                "dasar": "Standar Profesi IKPI Pasal 47 ayat (2) huruf b dan c"
              },
              {
                "teks": "Bila ancaman tidak dapat diantisipasi: tolak bertindak, atau berhenti bertindak bila sudah terlanjur.",
                "dasar": "Standar Profesi IKPI Pasal 46 ayat (3)"
              },
              {
                "teks": "Bila benturan tidak dapat dihindari: beri tahu klien secara terbuka dan jujur, anjurkan saran konsultan lain yang bebas.",
                "dasar": "Standar Profesi IKPI Pasal 47 ayat (2) huruf d"
              },
              {
                "teks": "Bila klien tetap menghendaki: konfirmasi tertulis lebih dahulu sebelum menerima atau melanjutkan penugasan.",
                "dasar": "Standar Profesi IKPI Pasal 47 ayat (2) huruf e"
              },
              {
                "teks": "Keterkaitan finansial (pemegang saham utama, kreditur, debitur; pinjaman atau jaminan dari anggota, suami/istri, atau anak): beri tahu klien, sarankan opini konsultan pajak lain yang independen, dokumentasikan kesepakatan.",
                "dasar": "Standar Profesi IKPI Pasal 48"
              }
            ]
          },
          {
            "id": "karyawan",
            "judul": "Anggota berstatus karyawan",
            "jenis": "butir",
            "dasar": "Standar Profesi IKPI Pasal 49 dan Pasal 50",
            "butir": [
              {
                "teks": "Standar Profesi dan Panduan Praktik berlaku sama bagi karyawan dan yang berpraktik, tanpa melihat atasan anggota IKPI atau bukan.",
                "dasar": "Standar Profesi IKPI Pasal 49 ayat (1)"
              },
              {
                "teks": "Karyawan harus memastikan ikatan kerjanya tidak menghalangi kepatuhan pada Standar Profesi dan Panduan Praktik.",
                "dasar": "Standar Profesi IKPI Pasal 49 ayat (2)"
              },
              {
                "teks": "Pengetahuan tentang aktivitas pemberi kerja, pemegang saham, atau pihak lain tidak boleh diungkapkan, kecuali ada kewajiban hukum, izin pihak terkait, dan dilakukan sepantasnya sebagai bagian tugas.",
                "dasar": "Standar Profesi IKPI Pasal 49 ayat (3)"
              },
              {
                "teks": "Informasi penugasan dilarang dipakai untuk keuntungan pribadi atau dibocorkan demi keuntungan pihak lain.",
                "dasar": "Standar Profesi IKPI Pasal 49 ayat (4)"
              },
              {
                "teks": "Bila ada kekeliruan, kealpaan, atau indikasi tindak pidana, anggota harus mengingatkan atasannya tentang risiko hukum.",
                "dasar": "Standar Profesi IKPI Pasal 50 ayat (1)"
              },
              {
                "teks": "Karyawan wajib mengingatkan atasan bila ada dugaan malpraktik oleh atasan, walau tidak terlibat langsung.",
                "dasar": "Standar Profesi IKPI Pasal 50 ayat (2)"
              }
            ]
          },
          {
            "id": "alur-pengaduan",
            "judul": "Alur pengaduan sampai putusan",
            "jenis": "langkah",
            "dasar": "Standar Profesi IKPI Pasal 52 sampai Pasal 56",
            "langkah": [
              {
                "teks": "Pihak yang berkepentingan dan merasa dirugikan (klien, teman seprofesi, pejabat pemerintah, anggota masyarakat, pengurus cabang, daerah, pusat) mengadu tertulis dalam Bahasa Indonesia, dengan alasan dan bukti, kepada Pengurus Pusat.",
                "dasar": "Standar Profesi IKPI Pasal 52 ayat (1) dan (2)"
              },
              {
                "teks": "Pengurus Pusat melakukan pemeriksaan pendahuluan dan menentukan tindak lanjut.",
                "dasar": "Standar Profesi IKPI Pasal 53 ayat (1) dan (2)"
              },
              {
                "teks": "Tidak diteruskan: Pengurus Pusat membina Teradu dan memberi tahu teradu serta pengadu. Perlu ditindaklanjuti: diteruskan ke Dewan Kehormatan.",
                "dasar": "Standar Profesi IKPI Pasal 53 ayat (3), (5), dan (6)"
              },
              {
                "teks": "Dewan Kehormatan memberi tahu teradu selambat-lambatnya 14 hari kerja sejak pengaduan diterima dari Pengurus Pusat, dengan surat kilat khusus atau tercatat serta email, disertai salinan pengaduan.",
                "dasar": "Standar Profesi IKPI Pasal 54 ayat (2)"
              },
              {
                "teks": "Teradu menjawab tertulis selambat-lambatnya 14 hari kerja, disertai bukti.",
                "dasar": "Standar Profesi IKPI Pasal 54 ayat (3)"
              },
              {
                "teks": "Tidak menjawab: pemberitahuan kedua dengan peringatan. Tetap diam 14 hari kerja sejak tanggal surat peringatan: dianggap melepaskan hak jawab.",
                "dasar": "Standar Profesi IKPI Pasal 54 ayat (4)"
              },
              {
                "teks": "Ketua Dewan Kehormatan membentuk Majelis Kehormatan: satu Ketua Majelis merangkap anggota dan dua anggota.",
                "dasar": "Standar Profesi IKPI Pasal 54 ayat (5)"
              },
              {
                "teks": "Majelis Kehormatan melalui Panitera memanggil teradu untuk sidang dalam 14 hari kerja sejak surat panggilan terkirim. Tidak hadir: dipanggil kembali 1 kali.",
                "dasar": "Standar Profesi IKPI Pasal 54 ayat (6) dan (7)"
              },
              {
                "teks": "Tetap tidak hadir setelah dipanggil secara patut: sidang dapat berjalan tanpa Teradu dan keputusan diambil dari data yang ada.",
                "dasar": "Standar Profesi IKPI Pasal 54 ayat (8)"
              },
              {
                "teks": "Sidang: penjelasan tata cara, kedua pihak bergiliran menyampaikan alasan, penyerahan bukti, pemeriksaan saksi.",
                "dasar": "Standar Profesi IKPI Pasal 54 ayat (11)"
              },
              {
                "teks": "Keputusan: musyawarah untuk mufakat, lalu suara terbanyak. Putusan diucapkan dalam sidang terbuka, final dan mengikat.",
                "dasar": "Standar Profesi IKPI Pasal 55 ayat (1), (2), dan (8)"
              },
              {
                "teks": "Putusan disampaikan ke Ketua Dewan Kehormatan, lalu ke Pengurus Pusat, yang menerbitkan Keputusan Pengurus Pusat. Pengawasan pelaksanaan melalui Pengurus Cabang.",
                "dasar": "Standar Profesi IKPI Pasal 55 ayat (9) dan Pasal 56"
              }
            ]
          },
          {
            "id": "jangka-waktu",
            "judul": "Semua angka dan jangka waktu",
            "jenis": "tabel",
            "dasar": "Standar Profesi IKPI Pasal 2, 5, 21, 41, 54, 60 sampai 63",
            "kolom": [
              "Hal",
              "Angka",
              "Pasal"
            ],
            "baris": [
              [
                "Kongres",
                "Setiap 5 (lima) tahun sekali",
                "Pasal 2 angka 1 huruf q"
              ],
              [
                "Susunan Majelis Kehormatan",
                "Satu ketua majelis merangkap anggota dan dua anggota",
                "Pasal 2 angka 1 huruf i, Pasal 54 ayat (5)"
              ],
              [
                "Kerahasiaan klien",
                "Tanpa batas waktu",
                "Pasal 5 ayat (1)"
              ],
              [
                "Simpan dokumen perusahaan",
                "Paling tidak sepuluh (10) tahun",
                "Pasal 21 ayat (2)"
              ],
              [
                "Imbalan tetap jangka lama",
                "Misalnya melebihi satu tahun: perlu klausula tambahan",
                "Pasal 41 ayat (3) huruf b"
              ],
              [
                "Pemberitahuan pengaduan kepada teradu",
                "Selambat-lambatnya 14 hari kerja sejak diterima dari Pengurus Pusat",
                "Pasal 54 ayat (2)"
              ],
              [
                "Jawaban tertulis teradu",
                "Selambat-lambatnya 14 hari kerja",
                "Pasal 54 ayat (3)"
              ],
              [
                "Batas sesudah peringatan kedua",
                "14 hari kerja sejak tanggal surat peringatan",
                "Pasal 54 ayat (4)"
              ],
              [
                "Panggilan sidang",
                "Dalam 14 hari kerja sejak tanggal surat panggilan terkirim",
                "Pasal 54 ayat (6)"
              ],
              [
                "Panggilan ulang",
                "1 (satu) kali",
                "Pasal 54 ayat (7)"
              ],
              [
                "Pendamping teradu",
                "Sebanyak-banyaknya 3 (tiga) orang Konsultan Pajak Anggota IKPI",
                "Pasal 54 ayat (10) huruf c"
              ],
              [
                "Simpan kertas kerja",
                "Sekurang-kurangnya 10 (sepuluh) tahun sejak berakhirnya masa tahun pajak atau periode akuntansi",
                "Pasal 60"
              ],
              [
                "Mengajukan keberatan",
                "3 (tiga) bulan",
                "Pasal 61 ayat (2) huruf a"
              ],
              [
                "Putusan keberatan, lalu banding",
                "12 (dua belas) bulan, lalu 3 (tiga) bulan",
                "Pasal 61 ayat (2) huruf b"
              ],
              [
                "Mulai proses di Pengadilan Pajak",
                "6 (enam) tahun 6 (enam) bulan sejak berakhirnya tahun pajak",
                "Pasal 61 ayat (2) huruf b"
              ],
              [
                "Proses banding, lalu Peninjauan Kembali",
                "12 (dua belas) bulan, lalu 3 (tiga) bulan",
                "Pasal 61 ayat (2) huruf c"
              ],
              [
                "Seluruh waktu yang diperlukan",
                "7 (tujuh) tahun 9 (sembilan) bulan; penyimpanan dokumen 9 (sembilan) tahun",
                "Pasal 61 ayat (2) huruf c"
              ],
              [
                "Kertas kerja dan catatan milik anggota yang berfungsi pembuktian",
                "10 (sepuluh) tahun",
                "Pasal 62"
              ],
              [
                "Pengembalian dokumen milik klien",
                "Setidak-tidaknya 9 (sembilan) tahun setelah penugasan",
                "Pasal 62"
              ],
              [
                "Permintaan Pemeriksa Bukti Permulaan",
                "Wajib dipenuhi dalam 7 (tujuh) hari kerja",
                "Pasal 63 ayat (5)"
              ]
            ]
          },
          {
            "id": "sanksi",
            "judul": "Putusan dan empat sanksi",
            "jenis": "tabel",
            "dasar": "Standar Profesi IKPI Pasal 55 ayat (5) dan (7), Pasal 57",
            "kolom": [
              "Sanksi atau putusan",
              "Kapan dikenakan",
              "Pasal"
            ],
            "baris": [
              [
                "Teguran Tertulis Bersifat Ringan",
                "Pelanggaran bersifat biasa terhadap aturan internal organisasi: AD ART, Kode Etik, dan/atau Standar Profesi IKPI",
                "Pasal 57 angka (1)"
              ],
              [
                "Teguran Tertulis Bersifat Keras",
                "Pelanggaran bersifat berat, yaitu yang melibatkan Pihak Luar IKPI",
                "Pasal 57 angka (2)"
              ],
              [
                "Pemberhentian Sementara Untuk Periode Tertentu",
                "Mengarah ke tindak kejahatan atau pidana terkait pekerjaan profesi dan telah dinyatakan tersangka, dan/atau mengulangi pelanggaran angka 2",
                "Pasal 57 angka (3)"
              ],
              [
                "Pemberhentian Tetap",
                "Tindak pidana yang divonis bersalah berkekuatan hukum tetap (inkracht), dan/atau pelanggaran yang merusak citra dan martabat profesi, dan/atau mengulangi perbuatan yang terkena pemberhentian sementara",
                "Pasal 57 angka (4)"
              ],
              [
                "Putusan Majelis Kehormatan",
                "Tidak Bersalah atau Bersalah",
                "Pasal 55 ayat (5)"
              ],
              [
                "Bentuk putusan",
                "Empat sanksi di atas, atau Dipulihkan nama baiknya",
                "Pasal 55 ayat (7)"
              ],
              [
                "Sifat putusan",
                "Final dan mengikat, tidak dapat diajukan upaya hukum",
                "Pasal 55 ayat (8)"
              ]
            ]
          },
          {
            "id": "dokumen",
            "judul": "Milik siapa dokumen itu, dan berapa lama disimpan",
            "jenis": "tabel",
            "dasar": "Standar Profesi IKPI Pasal 21 dan Pasal 58 sampai Pasal 62",
            "kolom": [
              "Dokumen atau hal",
              "Ketentuan",
              "Pasal"
            ],
            "baris": [
              [
                "Prinsip umum",
                "Semua dokumen milik klien, kecuali dokumen atau catatan tertentu yang dibuat anggota, atau dokumen milik pihak ketiga",
                "Pasal 58 ayat (1)"
              ],
              [
                "Langkah pertama menentukan kepemilikan",
                "Pelajari isi SIT",
                "Pasal 58 ayat (2)"
              ],
              [
                "Hasil perhitungan pajak dan dokumen pendukung",
                "Milik klien",
                "Pasal 58 ayat (2)"
              ],
              [
                "Surat menyurat asli dan tindasan dengan otoritas pajak selaku kuasa",
                "Milik klien",
                "Pasal 58 ayat (3)"
              ],
              [
                "Dokumen yang dibuat atas permintaan khusus klien",
                "Milik klien",
                "Pasal 58 ayat (5)"
              ],
              [
                "Surat atau dokumen yang memuat saran",
                "Milik klien",
                "Pasal 58 ayat (5)"
              ],
              [
                "Tindasan surat dengan pihak ketiga, berkas catatan, memo internal, draft",
                "Milik anggota",
                "Pasal 58 ayat (5)"
              ],
              [
                "Surat kuasa dan SIT yang diberikan klien",
                "Milik anggota",
                "Pasal 58 ayat (7)"
              ],
              [
                "Dokumen yang diterima sebelum SIT ditandatangani",
                "Disimpan atas nama klien atau pihak ketiga; kepemilikan tergantung kedua belah pihak",
                "Pasal 58 ayat (6)"
              ],
              [
                "Permintaan informasi oleh otoritas pajak",
                "Diperkenankan tanpa perlu izin klien; anggota mengungkapkan berdasarkan dokumen yang dimiliki",
                "Pasal 58 ayat (8)"
              ],
              [
                "Pertimbangan jangka simpan catatan",
                "Jangka menurut perundang-undangan, dan kebutuhan alat bukti di Pengadilan Pajak",
                "Pasal 59"
              ],
              [
                "Kertas kerja",
                "Sekurang-kurangnya 10 (sepuluh) tahun",
                "Pasal 60 dan Pasal 62"
              ],
              [
                "Dokumen milik klien atau klien terdahulu",
                "Dikembalikan setidak-tidaknya 9 (sembilan) tahun setelah penugasan",
                "Pasal 62"
              ],
              [
                "Dokumen perusahaan",
                "Paling tidak sepuluh (10) tahun; simpan aman, jaga rahasia, mudah diambil, tidak dipakai tanpa izin tertulis klien",
                "Pasal 21"
              ]
            ]
          },
          {
            "id": "bukper",
            "judul": "Pemeriksaan bukti permulaan dan penyidikan",
            "jenis": "butir",
            "dasar": "Standar Profesi IKPI Pasal 63 dan Pasal 64",
            "butir": [
              {
                "teks": "Pemeriksaan Bukti Permulaan dilakukan Pemeriksa Fungsional Direktorat Jenderal Pajak. Anggota yang mendampingi harus lebih dahulu memperoleh Surat Penugasan dan Surat Kuasa Khusus.",
                "dasar": "Standar Profesi IKPI Pasal 63 ayat (1)"
              },
              {
                "teks": "Bila klien atau wakilnya tidak membantu atau menolak meminjamkan dokumen, Pemeriksa Bukti Permulaan berwenang menyegel peralatan, ruang, atau tempat penyimpanan.",
                "dasar": "Standar Profesi IKPI Pasal 63 ayat (3)"
              },
              {
                "teks": "Permintaan keterangan dan peminjaman dokumen wajib dipenuhi sepanjang ada permintaan tertulis dari Direktur Jenderal Pajak menurut Pasal 35 Undang-Undang KUP, baik anggota ditugasi mendampingi atau tidak.",
                "dasar": "Standar Profesi IKPI Pasal 63 ayat (4)"
              },
              {
                "teks": "Anggota sebaiknya memberi tahu klien secara tertulis tentang permintaan itu. Permintaan yang sesuai ketentuan wajib dipenuhi dalam 7 hari kerja; bila tidak, anggota dapat dituntut menurut Pasal 41A Undang-Undang KUP.",
                "dasar": "Standar Profesi IKPI Pasal 63 ayat (5)"
              },
              {
                "teks": "Sesudah selesai: beri tahu klien agar meminta pemberitahuan hasil pemeriksaan, dan ingatkan klien meminta kembali dokumen yang dipinjam.",
                "dasar": "Standar Profesi IKPI Pasal 63 ayat (6)"
              },
              {
                "teks": "Bila ditemukan bukti tindak pidana: PPNS menetapkan tersangka, terbit Surat Perintah Penyidikan dan SPDP kepada Jaksa Penuntut Umum melalui Kepolisian Negara RI. Anggota sebaiknya menyarankan penasihat hukum yang berkompetensi litigasi.",
                "dasar": "Standar Profesi IKPI Pasal 64 ayat (1)"
              },
              {
                "teks": "PPNS dapat menggeledah, menyita, dan memeriksa dokumen yang disita. Anggota yang diperiksa sebagai saksi disarankan mencari nasihat ahli hukum yang kompeten.",
                "dasar": "Standar Profesi IKPI Pasal 64 ayat (2) dan (3)"
              },
              {
                "teks": "Klien tersangka: anggota berkewajiban menyarankan klien meminta salinan SPDP dan Surat Perintah Penyidikan.",
                "dasar": "Standar Profesi IKPI Pasal 64 ayat (6)"
              },
              {
                "teks": "Dokumen klien disita: anggota berkewajiban menanyakan atau meminta fotokopi lebih dahulu; setidaknya meminta daftar dokumen yang diangkut.",
                "dasar": "Standar Profesi IKPI Pasal 64 ayat (6)"
              },
              {
                "teks": "Baca surat perintah penyidikan dengan saksama supaya PPNS tidak membawa dokumen klien lain; ini menjaga kerahasiaan klien lainnya.",
                "dasar": "Standar Profesi IKPI Pasal 64 ayat (7)"
              }
            ]
          },
          {
            "id": "jebakan",
            "judul": "Jebakan ujian Standar Profesi",
            "jenis": "jebakan",
            "dasar": "Standar Profesi IKPI Pasal 2, 5, 13, 23, 27, 31, 41, 47, 52 sampai 57, 60 sampai 63",
            "butir": [
              {
                "teks": "Kerahasiaan klien tanpa batas waktu, bukan sampai penugasan berakhir (Pasal 5 ayat (1))."
              },
              {
                "teks": "Dewan Kehormatan adalah organ; Majelis Kehormatan adalah majelis tiga orang yang dibentuk Ketua Dewan Kehormatan (Pasal 2 angka 1 huruf g dan i)."
              },
              {
                "teks": "Sidang Koneksitas memuat 1 anggota Dewan Pengawas, dan mencakup dugaan pelanggaran AD/ART (Pasal 2 angka 1 huruf k)."
              },
              {
                "teks": "Hanya Persekutuan Perdata; Firma, Perseroan Komanditer, dan Perseroan Terbatas tidak diperkenankan (Pasal 13 ayat (1))."
              },
              {
                "teks": "SIT: sangat dianjurkan di Pasal 23 huruf c, diwajibkan di Pasal 31 ayat (2), dan efektif walaupun tanpa surat konfirmasi."
              },
              {
                "teks": "Company Profile bukan tindakan tidak patut; komisi kepada pihak ketiga yang bukan staf untuk memperkenalkan klien secara tidak patut termasuk contoh tidak patut (Pasal 27 ayat (3) dan (4))."
              },
              {
                "teks": "Success fee tidak dilarang, tetapi dipakai dengan sangat hati-hati; yang dilarang adalah menjamin menang dan membebani biaya yang tidak perlu (Pasal 31 ayat (3), Pasal 41 ayat (3) dan (4))."
              },
              {
                "teks": "Benturan kepentingan yang tetap dilanjutkan harus dikonfirmasi tertulis lebih dahulu, bukan lisan (Pasal 47 ayat (2) huruf e)."
              },
              {
                "teks": "Pengaduan disampaikan kepada Pengurus Pusat, bukan langsung kepada Dewan Kehormatan, dan hanya untuk pelanggaran Standar Profesi (Pasal 52 ayat (2) dan (3))."
              },
              {
                "teks": "Semua tenggat di Pasal 54 adalah 14 hari kerja; 7 hari kerja hanya untuk permintaan Pemeriksa Bukti Permulaan (Pasal 63 ayat (5))."
              },
              {
                "teks": "Teradu harus hadir secara pribadi dan tidak dapat menguasakan; pendamping paling banyak 3 Konsultan Pajak Anggota IKPI (Pasal 54 ayat (10))."
              },
              {
                "teks": "Putusan Majelis Kehormatan final dan mengikat; yang menerbitkan keputusan tindak lanjut adalah Pengurus Pusat (Pasal 55 ayat (8), Pasal 56 ayat (2))."
              },
              {
                "teks": "Teguran keras: melibatkan Pihak Luar IKPI. Pemberhentian sementara: tersangka. Pemberhentian tetap: vonis berkekuatan hukum tetap (Pasal 57)."
              },
              {
                "teks": "10 tahun untuk kertas kerja dan dokumen perusahaan; 9 tahun untuk pengembalian dokumen milik klien (Pasal 21, 60, dan 62)."
              },
              {
                "teks": "Otoritas pajak boleh meminta informasi klien dari anggota tanpa izin klien (Pasal 58 ayat (8)); informasi ke pihak ketiga lain perlu persetujuan klien (Pasal 26 ayat (1))."
              }
            ]
          }
        ]
      },
      {
        "id": "pmk-55",
        "judul": "PMK 55 Tahun 2026",
        "topik": ["E.3", "E.4", "E.14", "E.15"],
        "bagian": [
          {
            "id": "tingkat-izin",
            "judul": "Tingkat izin dan cakupannya",
            "jenis": "tabel",
            "dasar": "PMK 55 Tahun 2026 Pasal 4, Pasal 5 ayat (3) huruf e, Pasal 26 ayat (2)",
            "kolom": [
              "Tingkat",
              "Boleh memberikan jasa kepada",
              "Pengalaman kerja untuk permohonan",
              "SKP PPL per tahun"
            ],
            "baris": [
              [
                "A",
                "Orang pribadi, kecuali orang pribadi yang berdomisili di negara yang mempunyai P3B dengan Indonesia",
                "Tidak disebut dalam Pasal 5 ayat (3) huruf e",
                "Minimal 20 SKP, minimal 16 terstruktur"
              ],
              [
                "B",
                "Orang pribadi dan badan, kecuali badan dengan penanaman modal asing, bentuk usaha tetap, dan orang pribadi atau badan yang berdomisili di negara yang mempunyai P3B dengan Indonesia",
                "Minimal 1 tahun, akumulasi dalam 3 tahun terakhir",
                "Minimal 30 SKP, minimal 24 terstruktur"
              ],
              [
                "C",
                "Seluruh orang pribadi dan badan",
                "Minimal 2 tahun, akumulasi dalam 3 tahun terakhir",
                "Minimal 45 SKP, minimal 36 terstruktur"
              ]
            ]
          },
          {
            "id": "syarat-izin",
            "judul": "Syarat dan dokumen Izin Konsultan Pajak",
            "jenis": "butir",
            "dasar": "PMK 55 Tahun 2026 Pasal 3, Pasal 5 sampai Pasal 13",
            "butir": [
              {
                "teks": "Setiap orang yang berprofesi sebagai Konsultan Pajak wajib memiliki Izin Konsultan Pajak. Permohonan disampaikan secara elektronik kepada Menteri melalui Direktur Jenderal.",
                "dasar": "Pasal 3 dan Pasal 5 ayat (1)"
              },
              {
                "teks": "Syarat pokok: Warga Negara Indonesia, mempunyai kompetensi di bidang perpajakan, lulus ujian profesi yang diselenggarakan Asosiasi Konsultan Pajak, paling rendah sarjana/strata 1 atau setara, dan memiliki NPWP.",
                "dasar": "Pasal 5 ayat (2) huruf a, b, c, d, f"
              },
              {
                "teks": "Pengalaman kerja di bidang perpajakan sesuai klasifikasi izin, ditandatangani pemimpin Kantor Konsultan Pajak atau pemimpin perusahaan yang berwenang dan Konsultan Pajak sebagai penyelia.",
                "dasar": "Pasal 5 ayat (2) huruf e"
              },
              {
                "teks": "Tidak menjadi pegawai/karyawan atau pejabat pada lembaga pemerintahan, lembaga negara, lembaga lain yang dibentuk dengan peraturan perundang-undangan, atau BUMN/BUMD.",
                "dasar": "Pasal 5 ayat (2) huruf g"
              },
              {
                "teks": "Tidak pernah dipidana berkekuatan hukum tetap atas tindak pidana yang diancam penjara 5 tahun atau lebih, tidak pernah dicabut izinnya, dan tidak berada di bawah pengampuan.",
                "dasar": "Pasal 5 ayat (2) huruf h, i, j"
              },
              {
                "teks": "Menyampaikan pernyataan seluruh hubungan kekerabatan sedarah dan semenda sampai derajat pertama dengan pegawai unit perumus dan pelaksana kebijakan di bidang pajak. Bila ada, memuat paling sedikit nama, Nomor Induk Pegawai, dan jabatan.",
                "dasar": "Pasal 5 ayat (2) huruf k dan ayat (3) huruf j"
              },
              {
                "teks": "Mantan pegawai negeri sipil atau pegawai pemerintah dengan perjanjian kerja di Kementerian Keuangan: telah lewat 5 tahun sejak pensiun, diberhentikan dengan hormat, atau berakhirnya masa kerja, dan tidak pernah dijatuhi hukuman disiplin berat yang disebut.",
                "dasar": "Pasal 5 ayat (2) huruf l, m, n"
              },
              {
                "teks": "Dokumen utama: KTP, Surat Keterangan Kompetensi sesuai klasifikasi, sertifikat tanda lulus ujian profesi, ijazah, surat keterangan pengalaman kerja, NPWP berupa NIK yang telah diaktivasi, dan surat pernyataan.",
                "dasar": "Pasal 5 ayat (3)"
              },
              {
                "teks": "Data permohonan yang terbukti tidak benar di kemudian hari berakibat pencabutan Izin Konsultan Pajak.",
                "dasar": "Pasal 6"
              },
              {
                "teks": "Surat Keterangan Kompetensi diperoleh dengan lulus uji kompetensi yang diselenggarakan Unit Pengelola. Syarat ikut uji: Warga Negara Indonesia dan memiliki NPWP berupa NIK yang telah diaktivasi.",
                "dasar": "Pasal 7, Pasal 8, Pasal 10 ayat (1)"
              },
              {
                "teks": "Surat Keterangan Kompetensi berlaku 3 tahun sejak tanggal penerbitan. Perpanjangan paling cepat 1 bulan sebelum berakhir, dengan mengikuti ujian penyegaran dan dinyatakan lulus.",
                "dasar": "Pasal 10 ayat (7), (8), (9)"
              },
              {
                "teks": "Izin tingkat A dan B dapat ditingkatkan dengan persetujuan Menteri: berpraktik paling singkat 1 tahun untuk naik 1 tingkat atau 2 tahun untuk naik 2 tingkat sejak tanggal keputusan izin terakhir, dan memiliki Surat Keterangan Kompetensi yang sesuai. Izin lama tidak berlaku setelah izin baru terbit.",
                "dasar": "Pasal 12 dan Pasal 13 ayat (1) dan ayat (4)"
              }
            ]
          },
          {
            "id": "bentuk-kantor",
            "judul": "Bentuk Kantor Konsultan Pajak",
            "jenis": "tabel",
            "dasar": "PMK 55 Tahun 2026 Pasal 15 sampai Pasal 18",
            "kolom": [
              "Bentuk",
              "Pendiri dan pengelola",
              "Nama kantor",
              "Dokumen pendirian"
            ],
            "baris": [
              [
                "Perseorangan",
                "Didirikan dan dikelola oleh 1 orang Konsultan Pajak (Pasal 16 ayat (2))",
                "Nama Konsultan Pajak yang bersangkutan (Pasal 17 ayat (1))",
                "Surat pernyataan pendirian bermeterai (Pasal 18 ayat (3) huruf a)"
              ],
              [
                "Persekutuan perdata atau firma",
                "Didirikan dan dikelola paling sedikit 2 orang Konsultan Pajak, paling sedikit 2/3 dari seluruh rekan Konsultan Pajak, dipimpin Konsultan Pajak (Pasal 16 ayat (3))",
                "Nama salah seorang atau lebih rekan; ditambah frasa \"dan Rekan\" bila jumlah rekan lebih banyak dari nama yang tercantum (Pasal 17 ayat (2) dan (3))",
                "Akta pendirian yang dibuat di hadapan notaris (Pasal 18 ayat (3) huruf b)"
              ],
              [
                "Perseroan terbatas",
                "Didirikan paling sedikit 1 orang Konsultan Pajak; dikelola paling sedikit 1 direksi dan 1 komisaris yang keduanya Konsultan Pajak, atau 2/3 dari seluruh direksi dan komisaris bila jumlahnya lebih dari 2 orang; dipimpin Konsultan Pajak (Pasal 16 ayat (4))",
                "Sesuai ketentuan peraturan perundang-undangan mengenai perseroan terbatas (Pasal 17 ayat (4))",
                "Akta pendirian yang dibuat di hadapan notaris (Pasal 18 ayat (3) huruf b)"
              ],
              [
                "Semua bentuk",
                "Pendirian wajib lebih dulu memperoleh izin Menteri; tanpa izin, Izin Konsultan Pajak pendirinya dibekukan (Pasal 15 ayat (2) dan (3))",
                "Mempertahankan nama rekan yang meninggal (persekutuan perdata atau firma): persetujuan tertulis ahli waris yang disahkan akta notaris paling lama 6 bulan; dilanggar, izin kantor dicabut (Pasal 17 ayat (5) dan (6))",
                "Juga: NPWP, rancangan sistem pengendalian mutu, surat keterangan domisili, bukti kepemilikan atau sewa kantor, surat pernyataan hubungan kekerabatan (Pasal 18 ayat (3) huruf c sampai g)"
              ]
            ]
          },
          {
            "id": "jangka-waktu",
            "judul": "Semua jangka waktu",
            "jenis": "tabel",
            "dasar": "PMK 55 Tahun 2026 Pasal 5 sampai Pasal 61",
            "kolom": [
              "Hal",
              "Jangka waktu",
              "Dasar"
            ],
            "baris": [
              [
                "Jeda mantan pegawai Kementerian Keuangan sebelum memohon izin",
                "5 tahun sejak pensiun, diberhentikan dengan hormat, atau berakhirnya masa kerja",
                "Pasal 5 ayat (2) huruf l"
              ],
              [
                "Ancaman pidana yang menghalangi izin",
                "Pidana penjara 5 tahun atau lebih",
                "Pasal 5 ayat (2) huruf h"
              ],
              [
                "Pengalaman kerja izin tingkat B",
                "Minimal 1 tahun, akumulasi dalam 3 tahun terakhir",
                "Pasal 5 ayat (3) huruf e angka 1"
              ],
              [
                "Pengalaman kerja izin tingkat C",
                "Minimal 2 tahun, akumulasi dalam 3 tahun terakhir",
                "Pasal 5 ayat (3) huruf e angka 2"
              ],
              [
                "Masa berlaku Surat Keterangan Kompetensi",
                "3 tahun sejak tanggal penerbitan",
                "Pasal 10 ayat (7)"
              ],
              [
                "Perpanjangan Surat Keterangan Kompetensi",
                "Paling cepat 1 bulan sebelum berakhir",
                "Pasal 10 ayat (8)"
              ],
              [
                "Praktik sebelum naik 1 tingkat",
                "Paling singkat 1 tahun sejak tanggal keputusan izin terakhir",
                "Pasal 13 ayat (1) huruf a angka 1"
              ],
              [
                "Praktik sebelum naik 2 tingkat",
                "Paling singkat 2 tahun sejak tanggal keputusan izin terakhir",
                "Pasal 13 ayat (1) huruf a angka 2"
              ],
              [
                "Memulihkan komposisi kantor setelah rekan, direksi, atau komisaris meninggal atau mundur",
                "Paling lama 6 bulan sejak tanggal meninggal atau pengunduran diri",
                "Pasal 16 ayat (5)"
              ],
              [
                "Persetujuan ahli waris untuk mempertahankan nama rekan yang meninggal",
                "Paling lama 6 bulan sejak Konsultan Pajak meninggal dunia",
                "Pasal 17 ayat (5)"
              ],
              [
                "Kantor melaporkan perubahan alamat, susunan rekan atau pengurus, atau sistem pengendalian mutu",
                "Paling lambat 30 hari sejak terjadinya perubahan",
                "Pasal 20 ayat (2)"
              ],
              [
                "Direktur Jenderal meminta kelengkapan permohonan",
                "Paling lama 5 hari kerja sejak permohonan diterima",
                "Pasal 22 ayat (3)"
              ],
              [
                "Pemohon menyampaikan kelengkapan",
                "Paling lama 30 hari kerja sejak permintaan kelengkapan",
                "Pasal 22 ayat (4)"
              ],
              [
                "Penetapan izin atau persetujuan",
                "Paling lama 5 hari kerja sejak permohonan diterima",
                "Pasal 23 ayat (1) dan (2)"
              ],
              [
                "Menjadi anggota asosiasi",
                "Paling lama 30 hari kerja setelah izin diperoleh",
                "Pasal 25 ayat (1)"
              ],
              [
                "Bergabung menjadi anggota asosiasi setelah mundur dari keanggotaan",
                "Paling lama 30 hari kerja sejak tanggal pengunduran diri",
                "Pasal 25 ayat (2)"
              ],
              [
                "Mulai wajib PPL",
                "Bulan Januari tahun berikutnya setelah izin terbit",
                "Pasal 26 ayat (3)"
              ],
              [
                "Laporan realisasi PPL",
                "Paling lambat 31 Januari tahun berikutnya",
                "Pasal 26 ayat (4)"
              ],
              [
                "Konsultan melaporkan perubahan alamat domisili atau tempat bekerja",
                "Paling lama 30 hari kerja sejak perubahan",
                "Pasal 27 ayat (3)"
              ],
              [
                "Laporan tahunan Konsultan Pajak dan Kantor Konsultan Pajak",
                "Paling lambat 30 April tahun berikutnya",
                "Pasal 28 ayat (3) dan Pasal 29 ayat (3)"
              ],
              [
                "Laporan tahunan kantor yang akan ditutup",
                "Paling lambat pada tanggal permohonan penutupan",
                "Pasal 29 ayat (5)"
              ],
              [
                "Laporan kegiatan tahunan asosiasi",
                "Paling lambat 31 Januari tahun berikutnya",
                "Pasal 33 ayat (4)"
              ],
              [
                "Asosiasi menindaklanjuti rekomendasi teguran",
                "3 bulan sejak pemberian teguran tertulis",
                "Pasal 33 ayat (7)"
              ],
              [
                "Teguran tertulis asosiasi sampai pencabutan terdaftar",
                "3 kali dalam jangka waktu 3 tahun",
                "Pasal 33 ayat (8)"
              ],
              [
                "Batas pengenaan peringatan dan pembekuan",
                "Masing-masing paling banyak 3 kali dalam 5 tahun terakhir",
                "Pasal 40 ayat (1) dan Pasal 41 ayat (3)"
              ],
              [
                "Pembekuan selama waktu tertentu",
                "Selama 3 bulan",
                "Pasal 24 ayat (4) dan Pasal 25 ayat (3)"
              ],
              [
                "Pembekuan dengan batas atas",
                "Paling lama 2 tahun",
                "Pasal 24 ayat (5) dan (7), Pasal 30 ayat (3)"
              ],
              [
                "Penghentian pemberian jasa sementara",
                "Paling lama 5 tahun",
                "Pasal 45 ayat (4)"
              ],
              [
                "PPL tetap wajib saat berhenti sementara",
                "1 tahun terakhir sebelum masa penghentian berakhir",
                "Pasal 46 ayat (1) huruf c"
              ],
              [
                "Permohonan pemberian jasa kembali",
                "Paling lambat 10 hari kerja sebelum masa penghentian berakhir atau akan diakhiri",
                "Pasal 47 ayat (3)"
              ],
              [
                "Menyimpan dokumen jasa setelah mundur",
                "Paling singkat 10 tahun sejak pemberian jasa",
                "Pasal 48 ayat (3) huruf a"
              ],
              [
                "Masa berlaku Surat Keterangan Terdaftar",
                "3 tahun sejak tanggal diterbitkan",
                "Pasal 51 ayat (3)"
              ],
              [
                "Masa panitia penguatan profesionalisme",
                "3 tahun, dapat diperpanjang",
                "Pasal 56 ayat (2)"
              ],
              [
                "Keanggotaan tim pengarah dari asosiasi dan akademisi",
                "Dibatasi 2 kali masa kerja",
                "Pasal 57 ayat (7)"
              ],
              [
                "Usulan calon anggota tim pengarah dari asosiasi",
                "Paling lama 20 hari kerja sejak tanggal permintaan",
                "Pasal 58 ayat (2) huruf a"
              ],
              [
                "Sertifikat Konsultan Pajak lama sebagai Surat Keterangan Kompetensi",
                "Paling lama 2 tahun sejak sertifikat diterbitkan",
                "Pasal 60 huruf f"
              ],
              [
                "Sertifikasi oleh Panitia Penyelenggara Sertifikasi Konsultan Pajak",
                "Sampai dengan 31 Desember 2026",
                "Pasal 60 huruf e"
              ],
              [
                "Penyelenggaraan ujian profesi oleh asosiasi",
                "Paling lama tanggal 31 Desember 2026",
                "Pasal 61 angka 1"
              ]
            ]
          },
          {
            "id": "kewajiban",
            "judul": "Kewajiban Konsultan Pajak dan Kantor Konsultan Pajak",
            "jenis": "tabel",
            "dasar": "PMK 55 Tahun 2026 Pasal 16, Pasal 20, Pasal 24 sampai Pasal 29",
            "kolom": [
              "Siapa",
              "Kewajiban",
              "Sanksi bila dilanggar",
              "Dasar"
            ],
            "baris": [
              [
                "Konsultan",
                "Memberikan jasa sesuai klasifikasi izin yang dimiliki",
                "Pembekuan izin selama 3 bulan",
                "Pasal 24 ayat (1) huruf a dan ayat (4)"
              ],
              [
                "Konsultan",
                "Mematuhi Kode Etik",
                "Pembekuan izin paling lama 2 tahun",
                "Pasal 24 ayat (1) huruf b dan ayat (5)"
              ],
              [
                "Konsultan",
                "Mematuhi Standar Praktik",
                "Peringatan",
                "Pasal 24 ayat (1) huruf c dan ayat (6)"
              ],
              [
                "Konsultan",
                "Menjaga independensi serta bebas dari benturan kepentingan",
                "Pembekuan izin paling lama 2 tahun",
                "Pasal 24 ayat (1) huruf d dan ayat (7)"
              ],
              [
                "Konsultan",
                "Menjadi anggota Asosiasi Konsultan Pajak paling lama 30 hari kerja",
                "Pembekuan izin selama 3 bulan; tetap tidak menjadi anggota setelah pembekuan berakhir, pencabutan",
                "Pasal 24 ayat (2) huruf a dan Pasal 25"
              ],
              [
                "Konsultan",
                "Mengikuti PPL, memenuhi jumlah SKP, dan melaporkan realisasinya",
                "Peringatan",
                "Pasal 24 ayat (2) huruf b dan Pasal 26"
              ],
              [
                "Konsultan",
                "Menyampaikan perubahan alamat dan tempat bekerja paling lama 30 hari kerja",
                "Peringatan",
                "Pasal 24 ayat (2) huruf c dan Pasal 27"
              ],
              [
                "Konsultan",
                "Menyampaikan laporan tahunan paling lambat 30 April tahun berikutnya",
                "Peringatan; bila data terbukti tidak benar, pembekuan izin",
                "Pasal 24 ayat (2) huruf d dan Pasal 28"
              ],
              [
                "Kantor",
                "Menyampaikan laporan tahunan bagi Konsultan Pajak yang mendirikan, bergabung, atau bekerja di kantor itu",
                "Peringatan; bila data terbukti tidak benar, pembekuan izin kantor",
                "Pasal 29 ayat (1), (6), (7)"
              ],
              [
                "Kantor",
                "Memenuhi komposisi Konsultan Pajak menurut bentuk kantor",
                "Peringatan",
                "Pasal 16 ayat (2), (3), (4), (6)"
              ],
              [
                "Kantor",
                "Pemimpin melaporkan perubahan alamat, susunan rekan atau pengurus, dan sistem pengendalian mutu paling lambat 30 hari",
                "Peringatan",
                "Pasal 20"
              ]
            ]
          },
          {
            "id": "ppl-laporan",
            "judul": "PPL dan laporan tahunan",
            "jenis": "butir",
            "dasar": "PMK 55 Tahun 2026 Pasal 26, Pasal 28, Pasal 29",
            "butir": [
              {
                "teks": "Penyelenggara PPL yang diakui: Unit Pengelola, Asosiasi Konsultan Pajak, atau pihak yang ditetapkan panitia penguatan profesionalisme Konsultan Pajak.",
                "dasar": "Pasal 26 ayat (1)"
              },
              {
                "teks": "SKP per tahun: tingkat A minimal 20 dengan minimal 16 terstruktur; tingkat B minimal 30 dengan minimal 24 terstruktur; tingkat C minimal 45 dengan minimal 36 terstruktur.",
                "dasar": "Pasal 26 ayat (2)"
              },
              {
                "teks": "Kewajiban PPL berlaku mulai bulan Januari tahun berikutnya setelah izin terbit. Laporan realisasi PPL disampaikan secara elektronik kepada Direktur Jenderal paling lambat 31 Januari tahun berikutnya.",
                "dasar": "Pasal 26 ayat (3) dan ayat (4)"
              },
              {
                "teks": "Laporan tahunan Konsultan Pajak paling sedikit memuat: nama dan profil, tempat bekerja, bukti penyampaian SPT, dan daftar rincian jasa perpajakan dan jasa lain yang berkaitan dengan bidang perpajakan.",
                "dasar": "Pasal 28 ayat (2)"
              },
              {
                "teks": "Daftar rincian jasa meliputi: informasi Wajib Pajak atau klien, jenis jasa, periode penugasan, biaya jasa, dan data/informasi lain yang dibutuhkan. Daftar ini dapat disampaikan setiap bulan.",
                "dasar": "Pasal 28 ayat (2) huruf d dan ayat (4)"
              },
              {
                "teks": "Laporan tahunan Kantor Konsultan Pajak paling sedikit memuat: profil kantor, daftar nama dan profil seluruh Konsultan Pajak dan pegawai, bukti penyampaian SPT kantor, laporan Konsultan Pajak, dan laporan keuangan kantor.",
                "dasar": "Pasal 29 ayat (2)"
              },
              {
                "teks": "Kedua laporan tahunan disampaikan secara lengkap dan benar paling lambat 30 April tahun berikutnya, secara elektronik kepada Direktur Jenderal.",
                "dasar": "Pasal 28 ayat (1) dan (3), Pasal 29 ayat (3)"
              },
              {
                "teks": "Kantor yang akan ditutup membuat laporan tahunan untuk periode Januari sampai tanggal permohonan penutupan pada tahun berjalan, disampaikan paling lambat pada tanggal permohonan penutupan.",
                "dasar": "Pasal 29 ayat (4) dan ayat (5)"
              }
            ]
          },
          {
            "id": "larangan",
            "judul": "Enam larangan Konsultan Pajak",
            "jenis": "tabel",
            "dasar": "PMK 55 Tahun 2026 Pasal 30",
            "kolom": [
              "Huruf",
              "Larangan",
              "Sanksi"
            ],
            "baris": [
              [
                "a",
                "Memberikan petunjuk atau keterangan yang menyesatkan klien mengenai pekerjaan yang sedang dilakukan",
                "Pembekuan izin paling lama 2 tahun (ayat (3))"
              ],
              [
                "b",
                "Menerima permintaan klien atau pihak lain untuk melakukan rekayasa atau perbuatan yang bertentangan dengan ketentuan perpajakan",
                "Pembekuan izin paling lama 2 tahun (ayat (3))"
              ],
              [
                "c",
                "Menawarkan dan/atau memberikan imbalan atau fasilitas lain kepada petugas pajak terkait kewajiban perpajakan yang ditangani",
                "Pencabutan izin (ayat (4))"
              ],
              [
                "d",
                "Menerima hadiah yang tidak wajar atau gratifikasi yang bertentangan dengan ketentuan peraturan perundang-undangan",
                "Pencabutan izin (ayat (4))"
              ],
              [
                "e",
                "Melakukan pemerasan kepada petugas pajak atau klien",
                "Pencabutan izin (ayat (4))"
              ],
              [
                "f",
                "Rangkap jabatan menjadi pegawai/karyawan atau pejabat pada lembaga pemerintahan, lembaga negara, lembaga lain yang dibentuk dengan peraturan perundang-undangan, atau BUMN/BUMD",
                "Pencabutan izin (ayat (4)); dikecualikan bagi yang menjalankan penghentian pemberian jasa sementara (ayat (2))"
              ]
            ]
          },
          {
            "id": "jenjang-sanksi",
            "judul": "Jenjang sanksi dan pemicunya",
            "jenis": "tabel",
            "dasar": "PMK 55 Tahun 2026 Pasal 6, Pasal 15 sampai Pasal 30, Pasal 39 sampai Pasal 47",
            "kolom": [
              "Sanksi",
              "Pemicu",
              "Dasar"
            ],
            "baris": [
              [
                "Peringatan",
                "Melanggar Standar Praktik",
                "Pasal 24 ayat (6)"
              ],
              [
                "Peringatan",
                "Tidak mengikuti PPL atau tidak melaporkan realisasi PPL",
                "Pasal 26 ayat (5)"
              ],
              [
                "Peringatan",
                "Tidak melaporkan perubahan alamat atau tempat bekerja",
                "Pasal 27 ayat (4)"
              ],
              [
                "Peringatan",
                "Tidak menyampaikan laporan tahunan atau menyampaikannya tidak sesuai ketentuan (konsultan dan kantor)",
                "Pasal 28 ayat (5) dan Pasal 29 ayat (6)"
              ],
              [
                "Peringatan",
                "Kantor tidak memenuhi komposisi, atau tidak melaporkan perubahan alamat, susunan, atau sistem pengendalian mutu",
                "Pasal 16 ayat (6) dan Pasal 20 ayat (6)"
              ],
              [
                "Pembekuan selama 3 bulan",
                "Memberikan jasa di luar klasifikasi izin",
                "Pasal 24 ayat (4)"
              ],
              [
                "Pembekuan selama 3 bulan",
                "Tidak menjadi anggota asosiasi dalam 30 hari kerja",
                "Pasal 25 ayat (3)"
              ],
              [
                "Pembekuan paling lama 2 tahun",
                "Melanggar Kode Etik; tidak menjaga independensi atau ada benturan kepentingan",
                "Pasal 24 ayat (5) dan ayat (7)"
              ],
              [
                "Pembekuan paling lama 2 tahun",
                "Keterangan menyesatkan klien; menerima permintaan rekayasa",
                "Pasal 30 ayat (3)"
              ],
              [
                "Pembekuan (jangka waktu tidak disebut)",
                "Mendirikan kantor tanpa izin Menteri",
                "Pasal 15 ayat (3)"
              ],
              [
                "Pembekuan (jangka waktu tidak disebut)",
                "Data laporan tahunan terbukti tidak benar (konsultan dan kantor)",
                "Pasal 28 ayat (6) dan Pasal 29 ayat (7)"
              ],
              [
                "Pembekuan (jangka waktu tidak disebut)",
                "Sudah 3 kali diperingatkan dalam 5 tahun terakhir dan tetap melanggar ketentuan yang bersanksi peringatan",
                "Pasal 40 ayat (2)"
              ],
              [
                "Pembekuan (jangka waktu tidak disebut)",
                "Memberi jasa atau menjadi pemimpin kantor saat berhenti sementara; memberi jasa kembali sebelum memenuhi ketentuan",
                "Pasal 46 ayat (2) dan Pasal 47 ayat (6)"
              ],
              [
                "Pembekuan selama proses berlangsung",
                "Menjadi tersangka atau terdakwa tindak pidana di bidang perpajakan; dicabut bila proses dihentikan atau dinyatakan tidak bersalah",
                "Pasal 43 ayat (1) dan ayat (2)"
              ],
              [
                "Pencabutan",
                "Data permohonan izin terbukti tidak benar",
                "Pasal 6"
              ],
              [
                "Pencabutan",
                "Imbalan kepada petugas pajak, gratifikasi, pemerasan, rangkap jabatan",
                "Pasal 30 ayat (4)"
              ],
              [
                "Pencabutan",
                "Tetap tidak menjadi anggota asosiasi setelah masa pembekuan berakhir",
                "Pasal 25 ayat (4)"
              ],
              [
                "Pencabutan",
                "Sudah 3 kali dibekukan dalam 5 tahun terakhir dan tetap melanggar ketentuan yang bersanksi pembekuan",
                "Pasal 41 ayat (4)"
              ],
              [
                "Pencabutan",
                "Dipidana karena tindak pidana di bidang perpajakan atau pidana lainnya",
                "Pasal 43 ayat (3)"
              ],
              [
                "Pencabutan izin kantor",
                "Mempertahankan nama rekan yang meninggal tanpa persetujuan ahli waris berakta notaris dalam 6 bulan",
                "Pasal 17 ayat (6)"
              ],
              [
                "Siapa mengenakan",
                "Peringatan dan pembekuan oleh Direktur Jenderal; pencabutan oleh Direktur Jenderal atas nama Menteri; dapat dikenakan tidak secara berurutan",
                "Pasal 39 ayat (2), (3), (4)"
              ],
              [
                "Akibat pembekuan",
                "Dilarang memberikan jasa, tetapi tidak dibebaskan dari tanggung jawab atas jasa yang telah diberikan dan kewajiban lain",
                "Pasal 41 ayat (1) dan ayat (2)"
              ],
              [
                "Akibat pencabutan",
                "Tidak dapat mengajukan kembali permohonan izin; Surat Keterangan Kompetensi dinyatakan tidak berlaku",
                "Pasal 42"
              ],
              [
                "Pengumuman",
                "Peringatan dapat diumumkan; pembekuan dan pencabutan diumumkan melalui laman resmi oleh Direktur Jenderal",
                "Pasal 44"
              ]
            ]
          },
          {
            "id": "henti-mundur",
            "judul": "Penghentian jasa sementara dan pengunduran diri",
            "jenis": "butir",
            "dasar": "PMK 55 Tahun 2026 Pasal 45 sampai Pasal 49",
            "butir": [
              {
                "teks": "Penghentian sementara: perlu persetujuan Menteri, permohonan elektronik kepada Direktur Jenderal, diberikan paling lama 5 tahun.",
                "dasar": "Pasal 45 ayat (1), (2), (4)"
              },
              {
                "teks": "Dokumen: bukti keanggotaan asosiasi, surat pernyataan telah menyelesaikan perikatan profesional, dan surat keterangan dokter rumah sakit (alasan sakit keras) atau bukti lain bahwa tidak mampu menjalankan tugas secara terus menerus.",
                "dasar": "Pasal 45 ayat (3)"
              },
              {
                "teks": "Selama berhenti sementara: dilarang memberikan jasa, dilarang menjadi pemimpin Kantor Konsultan Pajak, dan dibebaskan dari PPL kecuali 1 tahun terakhir sebelum masa penghentian berakhir. Melanggar dua larangan itu: pembekuan izin.",
                "dasar": "Pasal 46"
              },
              {
                "teks": "Selama berhenti sementara, larangan rangkap jabatan dikecualikan.",
                "dasar": "Pasal 30 ayat (2)"
              },
              {
                "teks": "Kembali, alasan sakit keras: wajib memohon persetujuan, baik sebelum maupun setelah masa penghentian berakhir. Dokumen: surat keterangan dokter rumah sakit bahwa sudah sehat, dan bukti PPL 1 tahun terakhir.",
                "dasar": "Pasal 47 ayat (1) huruf a dan ayat (4)"
              },
              {
                "teks": "Kembali, alasan selain sakit keras: wajib memohon bila masa penghentian belum berakhir; dapat langsung memberikan jasa bila masa itu telah berakhir. Dokumen permohonan: surat keterangan dari Asosiasi Konsultan Pajak dan bukti PPL 1 tahun terakhir.",
                "dasar": "Pasal 47 ayat (1) huruf b dan ayat (5)"
              },
              {
                "teks": "Permohonan pemberian jasa kembali disampaikan secara elektronik kepada Direktur Jenderal paling lambat 10 hari kerja sebelum masa penghentian berakhir atau akan diakhiri. Bukti PPL: A 20 (16), B 30 (24), C 45 (36) SKP.",
                "dasar": "Pasal 47 ayat (2), (3), (4), (5)"
              },
              {
                "teks": "Pengunduran diri: perlu persetujuan Menteri, permohonan elektronik kepada Menteri melalui Direktur Jenderal, dengan pernyataan akan menyimpan dokumen jasa paling singkat 10 tahun sejak pemberian jasa dan telah menyelesaikan seluruh kewajiban kepada klien.",
                "dasar": "Pasal 48 ayat (1), (2), (3)"
              },
              {
                "teks": "Pengunduran diri ditolak bila: dalam proses pemeriksaan; ada informasi dugaan pelanggaran dalam pemberian jasa; sedang melaksanakan perintah kewajiban tertentu dari Direktur Jenderal; izinnya sedang dibekukan; atau bekerja di kantor yang izinnya sedang dibekukan.",
                "dasar": "Pasal 48 ayat (4)"
              },
              {
                "teks": "Izin tidak berlaku bila: meninggal dunia, pengunduran diri disetujui Menteri, atau tidak lagi Warga Negara Indonesia.",
                "dasar": "Pasal 49 ayat (1)"
              },
              {
                "teks": "Yang mundur dapat mengajukan izin kembali dengan memenuhi Pasal 5. Sanksi administratif yang pernah dikenakan tetap diperhitungkan setelah mendapat izin.",
                "dasar": "Pasal 49 ayat (2) dan ayat (3)"
              }
            ]
          },
          {
            "id": "pihak-lain",
            "judul": "Pihak lain sebagai kuasa Wajib Pajak dibanding Konsultan Pajak",
            "jenis": "tabel",
            "dasar": "PMK 55 Tahun 2026 Pasal 1 angka 3, Pasal 50 sampai Pasal 55",
            "kolom": [
              "Hal",
              "Konsultan Pajak",
              "Pihak Lain yang Bertindak sebagai Kuasa Wajib Pajak"
            ],
            "baris": [
              [
                "Siapa",
                "Seseorang yang memperoleh izin Menteri untuk memberikan jasa perpajakan (Pasal 1 angka 1)",
                "Seseorang, selain Konsultan Pajak dan keluarga, yang memperoleh Surat Keterangan Terdaftar dan ditunjuk Wajib Pajak sebagai kuasa (Pasal 1 angka 3)"
              ],
              [
                "Dokumen dasar",
                "Izin Konsultan Pajak tingkat A, B, atau C (Pasal 3 dan Pasal 4)",
                "Surat Keterangan Terdaftar; Pasal 3 dan Pasal 4 berlaku mutatis mutandis (Pasal 50 ayat (1))"
              ],
              [
                "Penerbitan",
                "Izin ditetapkan Direktur Jenderal atas nama Menteri (Pasal 23 ayat (1))",
                "Ditandatangani Direktur Jenderal bersamaan dengan penerbitan Surat Keterangan Kompetensi, klasifikasi mengikuti Surat Keterangan Kompetensi (Pasal 51 ayat (1) dan (2))"
              ],
              [
                "Masa berlaku",
                "Izin tidak berlaku dalam keadaan Pasal 49 ayat (1)",
                "3 tahun sejak tanggal diterbitkan; tidak berlaku bila meninggal dunia atau Surat Keterangan Kompetensi tidak berlaku (Pasal 51 ayat (3) dan (4))"
              ],
              [
                "Kewajiban",
                "Pasal 24 sampai Pasal 28",
                "Memberikan jasa sebagai kuasa sesuai klasifikasi Surat Keterangan Terdaftar dan mematuhi peraturan perundang-undangan terkait jasa yang diberikan (Pasal 52)"
              ],
              [
                "Larangan",
                "Pasal 30 ayat (1) huruf a sampai f",
                "Pasal 30 ayat (1) huruf a sampai e, ayat (3), dan ayat (4) berlaku mutatis mutandis; huruf f (rangkap jabatan) tidak dirujuk (Pasal 50 ayat (3))"
              ],
              [
                "Pemeriksaan",
                "Reguler dan khusus (Pasal 37)",
                "Dilakukan jika ada informasi dugaan pelanggaran dalam proses pemberian jasa, untuk menguji kepatuhan terhadap peraturan perundang-undangan (Pasal 54 ayat (2) dan (3))"
              ],
              [
                "Jenis sanksi",
                "Peringatan, pembekuan, pencabutan (Pasal 39 ayat (1))",
                "Pembekuan dan pencabutan Surat Keterangan Terdaftar, dikenakan Direktur Jenderal, dapat tidak berurutan (Pasal 55)"
              ],
              [
                "Aturan sanksi yang ikut berlaku",
                "Pasal 41, Pasal 42, Pasal 44",
                "Pasal 41, Pasal 42, dan Pasal 44 ayat (2) berlaku mutatis mutandis (Pasal 50 ayat (4), (5), (6))"
              ]
            ]
          },
          {
            "id": "asosiasi-panitia",
            "judul": "Asosiasi, pengawasan, dan panitia penguatan profesionalisme",
            "jenis": "butir",
            "dasar": "PMK 55 Tahun 2026 Pasal 2, Pasal 31 sampai Pasal 38, Pasal 56 sampai Pasal 59",
            "butir": [
              {
                "teks": "Syarat asosiasi terdaftar: berbadan hukum, memiliki anggaran dasar dan anggaran rumah tangga, NPWP, program PPL, Kode Etik dan Standar Praktik, serta sistem informasi pengelolaan data keanggotaan dan kepatuhan anggota.",
                "dasar": "Pasal 31 ayat (3)"
              },
              {
                "teks": "Asosiasi menyelenggarakan ujian profesi Konsultan Pajak dengan mengacu pada kebijakan panitia penguatan profesionalisme Konsultan Pajak.",
                "dasar": "Pasal 32"
              },
              {
                "teks": "Laporan kegiatan tahunan asosiasi memuat: hasil ujian profesi, hasil PPL, daftar kegiatan lain, daftar aduan pelanggaran Kode Etik dan/atau Standar Praktik beserta tindak lanjutnya, dan daftar anggota. Disampaikan paling lambat 31 Januari tahun berikutnya.",
                "dasar": "Pasal 33 ayat (2) dan ayat (4)"
              },
              {
                "teks": "Asosiasi yang lalai diberi teguran tertulis, dapat disertai rekomendasi. Rekomendasi tidak ditindaklanjuti dalam 3 bulan: teguran berikutnya. Teguran 3 kali dalam 3 tahun: Direktur Jenderal mencabut penetapan terdaftar.",
                "dasar": "Pasal 33 ayat (5) sampai ayat (8)"
              },
              {
                "teks": "Menteri berwenang membina, mengembangkan, dan mengawasi Konsultan Pajak, Kantor Konsultan Pajak, dan pihak lain sebagai kuasa. Kewenangan huruf a sampai f dilimpahkan sebagai mandat, huruf g sampai m sebagai delegasi, kepada Direktur Jenderal.",
                "dasar": "Pasal 2"
              },
              {
                "teks": "Direktur Jenderal berwenang menetapkan pedoman Standar Praktik dan pedoman Kode Etik Konsultan Pajak.",
                "dasar": "Pasal 35 huruf a"
              },
              {
                "teks": "Pemeriksaan menguji kepatuhan terhadap peraturan perundang-undangan, Kode Etik, dan Standar Praktik. Reguler berdasarkan rencana pemeriksaan tahunan; khusus bila hasil reguler perlu tindak lanjut dan/atau ada informasi dugaan pelanggaran.",
                "dasar": "Pasal 36 ayat (2) dan Pasal 37"
              },
              {
                "teks": "Hasil pemeriksaan: sanksi administratif dan/atau perintah melakukan kewajiban tertentu. Perintah dapat diberikan sebelum dan/atau bersamaan dengan sanksi. Perintah tidak dipenuhi: dapat dikenai sanksi sesuai pelanggaran atau sanksi berikutnya.",
                "dasar": "Pasal 38"
              },
              {
                "teks": "Panitia penguatan profesionalisme dibentuk Menteri, ditetapkan dengan Keputusan Menteri Keuangan untuk 3 tahun dan dapat diperpanjang, terdiri dari tim pengarah dan sekretariat. Sekretariat ditetapkan ketua tim pengarah.",
                "dasar": "Pasal 56 dan Pasal 59 ayat (2)"
              },
              {
                "teks": "Tim pengarah menyusun pedoman Standar Praktik dan pedoman Kode Etik, standar kompetensi, serta kebijakan uji kompetensi dan PPL. Tim pengarah berwenang menetapkan standar kompetensi, kebijakan uji kompetensi, dan pihak penyelenggara PPL, serta mengevaluasi uji kompetensi.",
                "dasar": "Pasal 57 ayat (1) dan ayat (2)"
              },
              {
                "teks": "Tim pengarah 7 orang: ketua, wakil ketua, sekretaris (masing-masing merangkap anggota), dan 4 anggota. Unsur: 4 pejabat pimpinan tinggi pratama secara ex officio, 2 perwakilan pimpinan pengurus pusat asosiasi, 1 akademisi.",
                "dasar": "Pasal 57 ayat (3), (4), (5)"
              },
              {
                "teks": "Ketua dari unit yang melaksanakan kebijakan teknis, pembinaan, pengembangan, pengawasan, dan pelayanan atas profesi keuangan, wakil ketua dari unit perumus dan pelaksana kebijakan di bidang pajak, sekretaris dari Unit Pengelola.",
                "dasar": "Pasal 57 ayat (4) huruf a, b, c"
              },
              {
                "teks": "Wakil asosiasi dan akademisi harus memiliki keahlian di bidang perpajakan, tidak pernah atau tidak sedang menjalani pidana penjara atau kurungan, dan dibatasi 2 kali masa kerja.",
                "dasar": "Pasal 57 ayat (6) dan ayat (7)"
              },
              {
                "teks": "Usulan calon dari asosiasi disampaikan paling lama 20 hari kerja sejak tanggal permintaan dan ditandatangani seluruh ketua umum asosiasi terdaftar. Bila tidak terpenuhi, ditunjuk Direktur Jenderal atas nama Menteri. Akademisi ditunjuk Direktur Jenderal atas nama Menteri.",
                "dasar": "Pasal 58"
              }
            ]
          },
          {
            "id": "peralihan",
            "judul": "Ketentuan peralihan dan penutup",
            "jenis": "tabel",
            "dasar": "PMK 55 Tahun 2026 Pasal 60 sampai Pasal 62",
            "kolom": [
              "Keadaan lama",
              "Perlakuan",
              "Batas waktu"
            ],
            "baris": [
              [
                "Izin Praktik yang telah diterbitkan berdasarkan PMK 111/PMK.03/2014 sebagaimana diubah PMK 175/PMK.01/2022 (Pasal 60 huruf a)",
                "Tetap berlaku sebagai Izin Konsultan Pajak",
                "Tidak disebut"
              ],
              [
                "Izin Praktik, peningkatan Izin Praktik, dan layanan administrasi lain yang masih dalam proses (Pasal 60 huruf b)",
                "Persyaratan tetap mengacu peraturan lama, penyelesaian berdasarkan PMK 55 Tahun 2026",
                "Tidak disebut"
              ],
              [
                "Asosiasi yang telah terdaftar berdasarkan peraturan lama (Pasal 60 huruf c)",
                "Tetap terdaftar berdasarkan PMK 55 Tahun 2026",
                "Tidak disebut"
              ],
              [
                "Teguran tertulis, pembekuan Izin Praktik, dan pencabutan Izin Praktik yang telah ditetapkan (Pasal 60 huruf d)",
                "Tetap berlaku",
                "Sampai berakhirnya jangka waktu sanksi"
              ],
              [
                "Sertifikasi konsultan pajak oleh Panitia Penyelenggara Sertifikasi Konsultan Pajak (Pasal 60 huruf e)",
                "Tetap dilaksanakan",
                "Sampai dengan 31 Desember 2026"
              ],
              [
                "Sertifikat Konsultan Pajak yang telah diterbitkan (Pasal 60 huruf f)",
                "Berlaku sebagai Surat Keterangan Kompetensi dan dapat dipakai sebagai syarat permohonan izin",
                "Paling lama 2 tahun sejak sertifikat diterbitkan; sebagai syarat izin sampai asosiasi menyelenggarakan ujian profesi"
              ],
              [
                "Pemegang sertifikat lama setelah ujian profesi diselenggarakan asosiasi (Pasal 60 huruf g)",
                "Harus mengikuti ujian profesi sebagai syarat permohonan izin",
                "Sejak ujian profesi diselenggarakan"
              ],
              [
                "Ujian profesi oleh Asosiasi Konsultan Pajak (Pasal 61 angka 1)",
                "Penyelenggaraannya dilaksanakan asosiasi",
                "Paling lama tanggal 31 Desember 2026"
              ],
              [
                "PMK 111/PMK.03/2014 sebagaimana diubah PMK 175/PMK.01/2022 (Pasal 61 angka 2)",
                "Dicabut dan dinyatakan tidak berlaku",
                "Pada saat PMK 55 Tahun 2026 mulai berlaku"
              ],
              [
                "Mulai berlaku (Pasal 62)",
                "Berlaku pada saat diundangkan; ditetapkan di Jakarta 22 Juli 2026",
                "Pada saat diundangkan"
              ]
            ]
          },
          {
            "id": "jebakan",
            "judul": "Jebakan yang sering menjatuhkan",
            "jenis": "jebakan",
            "dasar": "PMK 55 Tahun 2026",
            "butir": [
              {
                "teks": "Direktur Jenderal dalam PMK ini adalah pimpinan unit Kementerian Keuangan di bidang sektor keuangan, profesi keuangan, dan kerja sama internasional (Pasal 1 angka 15), bukan pimpinan unit perumus kebijakan pajak."
              },
              {
                "teks": "Standar Praktik dilanggar: peringatan. Kode Etik dilanggar: pembekuan paling lama 2 tahun. Jasa di luar klasifikasi izin: pembekuan selama 3 bulan (Pasal 24 ayat (4), (5), (6))."
              },
              {
                "teks": "\"Selama 3 bulan\" adalah angka tetap, \"paling lama 2 tahun\" adalah batas atas. Jangan ditukar (Pasal 24 dan Pasal 25)."
              },
              {
                "teks": "Tidak semua larangan Pasal 30 berujung pencabutan. Huruf a dan b: pembekuan paling lama 2 tahun. Huruf c sampai f: pencabutan."
              },
              {
                "teks": "Hari kerja atau hari: konsultan melapor perubahan alamat 30 hari kerja (Pasal 27 ayat (3)), kantor melapor perubahan 30 hari tanpa kata kerja (Pasal 20 ayat (2))."
              },
              {
                "teks": "31 Januari: laporan realisasi PPL dan laporan kegiatan asosiasi. 30 April: laporan tahunan konsultan dan kantor (Pasal 26 ayat (4), Pasal 33 ayat (4), Pasal 28 ayat (3), Pasal 29 ayat (3))."
              },
              {
                "teks": "Angka 5 hari kerja muncul dua kali: permintaan kelengkapan dan penetapan izin. Pemohon melengkapi dalam 30 hari kerja (Pasal 22 dan Pasal 23)."
              },
              {
                "teks": "Angka 6 bulan muncul dua kali: memulihkan komposisi kantor (sanksi peringatan) dan persetujuan ahli waris atas nama kantor (sanksi pencabutan izin kantor) (Pasal 16 dan Pasal 17)."
              },
              {
                "teks": "Peringatan dan pembekuan sama-sama paling banyak 3 kali dalam 5 tahun terakhir. Asosiasi berbeda: teguran tertulis 3 kali dalam 3 tahun (Pasal 40, Pasal 41, Pasal 33 ayat (8))."
              },
              {
                "teks": "Mundur dengan persetujuan Menteri masih dapat mengajukan izin kembali. Dicabut tidak dapat mengajukan kembali dan Surat Keterangan Kompetensi ikut tidak berlaku (Pasal 49 ayat (2), Pasal 42)."
              },
              {
                "teks": "Berhenti sementara paling lama 5 tahun, tetapi PPL tetap wajib pada 1 tahun terakhir. Alasan sakit keras selalu perlu persetujuan untuk kembali (Pasal 45 ayat (4), Pasal 46 ayat (1), Pasal 47 ayat (1))."
              },
              {
                "teks": "Surat Keterangan Kompetensi dan Surat Keterangan Terdaftar berlaku 3 tahun, tetapi sertifikat lama hanya diakui paling lama 2 tahun sejak diterbitkan (Pasal 10 ayat (7), Pasal 51 ayat (3), Pasal 60 huruf f)."
              },
              {
                "teks": "Pihak lain sebagai kuasa tidak mengenal sanksi peringatan, dan pemeriksaannya dilakukan jika ada informasi dugaan pelanggaran dalam pemberian jasa (Pasal 54 ayat (2), Pasal 55 ayat (1))."
              },
              {
                "teks": "Tersangka atau terdakwa tindak pidana perpajakan: dibekukan selama proses. Dipidana: dicabut, termasuk karena pidana lainnya (Pasal 43)."
              },
              {
                "teks": "Pencabutan dikenakan Direktur Jenderal atas nama Menteri, sedangkan peringatan dan pembekuan dikenakan Direktur Jenderal sendiri (Pasal 39 ayat (2) dan ayat (3))."
              }
            ]
          }
        ]
      }
    ]
  };
  if (typeof UKP !== 'undefined') UKP.fokusProfesi = F;
  if (typeof module !== 'undefined' && module.exports) module.exports = F;
})();
