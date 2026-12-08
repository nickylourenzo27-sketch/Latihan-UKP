/* MABAR UKP, v10.3.0: Fokus UKP C. Dua halaman:
   #fokus             dua kartu jalur (BUT, Pajak Internasional): jumlah soal, yang sudah dikerjakan, persentase benar, topik terlemah,
                      pilihan jumlah 10/20/40, Latih intens, Mode mabar, Buka cheat sheet. Tampil untuk semua tingkat.
   #contekan/<jalur>  cheat sheet jalur: daftar isi, bagian digambar menurut jenisnya (tabel, butir, rumus, langkah, jebakan), Cetak.
   Data jalur dari js/data/fokus-c.js (UKP.fokusC); angka dari UKP.belajar.fokus (js/learn.js). Ajakan di Beranda dan halaman Latih
   (UKP.c.ajakFokus) hanya untuk profil tingkat C.
   v10.4.0: halaman #fokus kini berisi dua bagian. Paling atas "Ujian Profesi (UPKP)": kartu Simulasi UPKP (komposisi, ukuran penuh
   atau setengah) dan tiga kartu jalur (Kode Etik, Standar Profesi, PMK 55 Tahun 2026) dari js/data/fokus-profesi.js. Di bawahnya
   "Fokus UKP C" seperti semula. Setelan "Fokus belajar saya" (UKP.fokusUtama) bisa diubah di sini; bila "Ujian profesi", ajakan di
   Beranda dan halaman Latih menjadi ajakan Fokus Ujian Profesi untuk semua tingkat. Tombol cheat sheet hanya tampil bila isinya ada. */
(function (root) {
  const UKP = root.UKP; const h = UKP.h; const L = UKP.belajar;
  const ikon = (n, c, d) => UKP.icon(n, c, d);
  const angka = n => UKP.fmt && UKP.fmt.angka ? UKP.fmt.angka(n) : String(n);
  const FK = () => (L && L.fokus) || null;
  const JUDUL_AJAK = 'Fokus UKP C: BUT dan Pajak Internasional';
  const JUDUL_AJAK_PROFESI = 'Fokus Ujian Profesi';
  const KET_AJAK_PROFESI = 'Simulasi UPKP dan latihan per bagian.';
  const JUDUL_HALAMAN = 'Fokus ujian';
  const daftarJalur = k => { const F = FK(); return F ? (typeof F.daftar === 'function' ? F.daftar(k) : k === 'c' ? F.semua() : []) : []; };
  const adaContekan = id => { const F = FK(); return !F || typeof F.adaContekan !== 'function' || F.adaContekan(id); };
  const fokusUtama = () => (UKP.fokusUtama && typeof UKP.fokusUtama.baca === 'function' ? UKP.fokusUtama.baca() : 'ukp');
  const profesiUtama = () => fokusUtama() === 'profesi' && daftarJalur('profesi').length > 0;
  // parameter rute Simulasi untuk Ujian Profesi: ukuran penuh tanpa parameter ukuran; tim = buka dengan sakelar Ujian tim menyala
  const paramsSimulasi = (setengah, tim) => { const p = { format: 'UPKP' }; if (setengah) p.ukuran = 'setengah'; if (tim) p.tim = 1; return p; };
  const rinciBagian = (arr, kunci) => arr.map(b => b.judul + ' ' + b[kunci]).join(', ');
  const N_PILIH = [10, 20, 40];
  const gulirHalus = () => (typeof UKP.gulirHalus === 'function' ? UKP.gulirHalus() : 'auto');

  // parameter rute Latih untuk satu jalur (dipakai tombol di kedua halaman dan diuji di test/v1030-fokus.test.js)
  const paramsIntens = (id, n) => ({ fokus: id, n: N_PILIH.includes(Number(n)) ? Number(n) : 20, mulai: true });
  const paramsMabar = (id, n) => ({ atur: 1, bersama: 1, fokus: id, n: N_PILIH.includes(Number(n)) ? Number(n) : 20 });
  // kalimat angka kartu jalur dari L.fokus.ringkas
  function kalimatKemajuan(r) {
    if (!r.nDikerjakan) return 'Belum ada soal yang dikerjakan.';
    return 'Sudah dikerjakan ' + angka(r.nDikerjakan) + ' dari ' + angka(r.nSoal) + ' soal, ' + r.persen + '% benar.';
  }
  function kalimatTerlemah(r) {
    if (!r.terlemah) return 'Topik terlemah belum bisa dinilai. Kerjakan paling sedikit 3 soal dalam satu topik.';
    const t = r.terlemah.topik;
    return 'Topik terlemah: ' + t.id + (t.judul ? ' ' + t.judul : '') + ' (' + r.terlemah.persen + '% benar dari ' + r.terlemah.n + ' soal).';
  }

  function kartuJalur(j, r, utama) {
    let n = 20;
    const jid = 'fokus-j-' + j.id;
    const tIntens = h('button', { type: 'button', class: 'btn' + (utama ? ' btn-primary' : '') + ' fokus-intens', 'data-jalur': j.id, onclick: () => UKP.go('latih', paramsIntens(j.id, n)) }, ikon('play', null, true), h('span', null, 'Latih intens, 20 soal'));
    const seg = h('div', { class: 'seg fokus-jumlah', role: 'group', 'aria-label': 'Jumlah soal ' + j.judul },
      N_PILIH.map(x => h('button', { type: 'button', 'aria-pressed': String(x === n), 'data-n': String(x), onclick: e => {
        n = x; seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
        tIntens.lastChild.textContent = 'Latih intens, ' + Math.min(n, r.nSoal) + ' soal';
      } }, String(x))));
    if (r.nSoal < 20) tIntens.lastChild.textContent = 'Latih intens, ' + r.nSoal + ' soal';
    return h('article', { class: 'card fokus-kartu', 'aria-labelledby': jid, 'data-jalur': j.id },
      h('div', { class: 'fokus-kepala' }, h('h3', { class: 'fokus-judul', id: jid }, j.judul), h('p', { class: 'fokus-n' }, h('strong', null, angka(r.nSoal)), ' soal')),
      h('p', { class: 'fokus-kemajuan' }, kalimatKemajuan(r)),
      h('p', { class: 'fokus-terlemah small' }, kalimatTerlemah(r)),
      h('div', { class: 'fokus-pilih' }, h('span', { class: 'label', 'aria-hidden': 'true' }, 'Jumlah soal'), seg),
      r.nSoal ? tIntens : h('p', { class: 'small muted' }, 'Soal jalur ini belum dimuat.'),
      r.nSoal || adaContekan(j.id) ? h('div', { class: 'fokus-aksi' },
        r.nSoal ? h('button', { type: 'button', class: 'btn fokus-mabar', onclick: () => UKP.go('latih', paramsMabar(j.id, n)) }, ikon('tim', null, true), 'Mode mabar') : null,
        adaContekan(j.id) ? UKP.link([ikon('lembar', null, true), 'Buka cheat sheet'], 'contekan', { jalur: j.id }, 'btn fokus-contek') : null) : null);
  }
  // kisi kartu jalur satu kelompok; utama = boleh memberi satu tombol terisi (jalur yang bagiannya paling sedikit dikerjakan; seri: yang pertama)
  function kisiJalur(jalur, utama) {
    const F = FK(); const data = jalur.map(j => ({ j, r: F.ringkas(j.id) }));
    let iUtama = 0; data.forEach((d, i) => { const a = d.r.nSoal ? d.r.nDikerjakan / d.r.nSoal : 1; const b = data[iUtama].r.nSoal ? data[iUtama].r.nDikerjakan / data[iUtama].r.nSoal : 1; if (a < b) iUtama = i; });
    return h('div', { class: 'fokus-kisi' + (data.length === 3 ? ' tiga' : '') }, data.map((d, i) => kartuJalur(d.j, d.r, utama && i === iUtama)));
  }
  // kartu Simulasi UPKP: komposisi, ukuran penuh atau setengah, jumlah soal sebenarnya bila bank kurang, Mulai simulasi, Ujian tim
  // (tombol kedua membuka Simulasi dengan sakelar Ujian tim menyala, jadi labelnya sama dengan nama kartu di halaman itu)
  function kartuSimulasi() {
    const F = FK(); const uj = F && typeof F.ujian === 'function' ? F.ujian() : null; if (!uj) return null;
    let setengah = false; const rencana = () => F.rencanaUjian(setengah ? uj.n / 2 : null);
    const penuh = F.rencanaUjian(); const paruh = F.rencanaUjian(uj.n / 2);
    const komposisi = h('dl', { class: 'upkp-skor upkp-komposisi' }); const waktu = h('p', { class: 'fokus-kemajuan' }); const kurang = h('p', { class: 'small fokus-terlemah upkp-kurang' });
    function isi() {
      const rc = rencana();
      komposisi.replaceChildren(...rc.bagian.map(b => h('div', { 'data-jalur': b.jalur }, h('dt', null, b.judul), h('dd', null, h('strong', null, String(b.butuh)), ' soal'))));
      waktu.textContent = rc.butuhTotal + ' soal, perkiraan ' + rc.menitPenuh + ' menit. Lama ujian resmi belum diketahui.';
      kurang.hidden = !rc.kurang;
      kurang.textContent = rc.kurang ? 'Bank soal belum cukup. Saat ini simulasi berisi ' + rc.total + ' soal: ' + rinciBagian(rc.bagian, 'n') + '.' : '';
    }
    const seg = h('div', { class: 'seg fokus-jumlah upkp-ukuran', role: 'group', 'aria-label': 'Ukuran simulasi' },
      [[false, 'Penuh, ' + penuh.butuhTotal + ' soal'], [true, 'Setengah, ' + paruh.butuhTotal + ' soal']].map(([v, teks]) => h('button', { type: 'button', 'aria-pressed': String(v === setengah), 'data-ukuran': v ? 'setengah' : 'penuh', onclick: e => {
        setengah = v; seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); isi();
      } }, teks)));
    isi();
    const ada = penuh.total > 0;
    return h('article', { class: 'card fokus-kartu upkp-sim', 'aria-labelledby': 'fokus-sim-j' },
      h('div', { class: 'fokus-kepala' }, h('h3', { class: 'fokus-judul', id: 'fokus-sim-j' }, 'Simulasi UPKP'), h('p', { class: 'fokus-n' }, uj.nama)),
      komposisi, waktu, kurang,
      h('div', { class: 'fokus-pilih' }, h('span', { class: 'label', 'aria-hidden': 'true' }, 'Ukuran'), seg),
      ada ? h('div', { class: 'fokus-aksi' },
        h('button', { type: 'button', class: 'btn fokus-sim-mulai', onclick: () => UKP.go('simulasi', paramsSimulasi(setengah)) }, ikon('play', null, true), 'Mulai simulasi'),
        h('button', { type: 'button', class: 'btn fokus-mabar fokus-sim-mabar', onclick: () => UKP.go('simulasi', paramsSimulasi(setengah, true)) }, ikon('tim', null, true), 'Ujian tim'))
        : h('p', { class: 'small muted' }, 'Soal Ujian Profesi belum dimuat.'));
  }
  // setelan "Fokus belajar saya": dua tombol, langsung tersimpan; halaman digambar ulang supaya tombol terisi ikut pindah
  function setelanUtama() {
    const FU = UKP.fokusUtama; if (!FU || typeof FU.atur !== 'function') return null;
    const kini = fokusUtama();
    return h('div', { class: 'fokus-pilih fokus-utama' }, h('span', { class: 'label', id: 'fokus-utama-lbl' }, 'Fokus belajar saya'),
      h('div', { class: 'seg fokus-jumlah', role: 'group', 'aria-labelledby': 'fokus-utama-lbl' }, (FU.DAFTAR || [['ukp', 'UKP'], ['profesi', 'Ujian profesi']]).map(([v, teks]) => h('button', { type: 'button', 'aria-pressed': String(v === kini), 'data-utama': v, onclick: () => {
        if (v === fokusUtama()) return; FU.atur(v);
        if (typeof UKP.toast === 'function') UKP.toast(v === 'profesi' ? 'Fokus belajar: Ujian profesi.' : 'Fokus belajar: UKP.', { nada: 'ok', ms: 2500 });
        if (typeof UKP.render === 'function') UKP.render();
      } }, teks))),
      h('p', { class: 'small muted fokus-utama-ket' }, kini === 'profesi' ? 'Beranda dan halaman Latih menampilkan ajakan Fokus Ujian Profesi.' : 'Pilih Ujian profesi bila Anda sedang menyiapkan UPKP.'));
  }

  UKP.views.fokus = function () {
    const page = h('div', { class: 'page lebar halaman-fokus' });   // v10.4.0: lebar, supaya tiga kartu jalur profesi muat sebaris di laptop
    page.appendChild(UKP.c.kop({ pita: true, judul: JUDUL_HALAMAN, lead: 'Simulasi, latihan intens, dan cheat sheet untuk Ujian Profesi dan UKP C.' }));
    const F = FK(); const jalurP = daftarJalur('profesi'); const jalurC = daftarJalur('c');
    if (!jalurP.length && !jalurC.length) { page.appendChild(UKP.c.kosong('Fokus ujian belum dimuat', 'Muat ulang halaman ini. Bila tetap kosong, buka Latih dan pilih kelompok C9 atau C10.', UKP.link('Buka Latih', 'latih', { atur: 1 }, 'btn btn-sm'))); return page; }
    // satu tombol terisi per layar: di bagian yang sesuai setelan Fokus belajar saya (bila bagian itu ada)
    const utamaP = jalurP.length > 0 && (profesiUtama() || !jalurC.length);
    const bagian = o => (typeof UKP.c.sect === 'function' ? UKP.c.sect(o) : h('section', { class: 'sect', 'aria-labelledby': o.id }, h('h2', { id: o.id }, o.judul), o.isi));
    const setelan = jalurP.length ? setelanUtama() : null; if (setelan) page.appendChild(setelan);
    if (jalurP.length) page.appendChild(bagian({ id: 'fokus-profesi-j', judul: 'Ujian Profesi (UPKP)', meta: jalurP.map(j => j.judul).join(', '), isi: h('div', { class: 'fokus-tumpuk', 'data-kelompok': 'profesi' }, kartuSimulasi(), kisiJalur(jalurP, utamaP)) }));
    if (jalurC.length) page.appendChild(bagian({ id: 'fokus-c-j', judul: 'Fokus UKP C', meta: jalurC.map(j => j.judul).join(', '), isi: h('div', { class: 'fokus-tumpuk', 'data-kelompok': 'c' }, kisiJalur(jalurC, !utamaP)) }));
    page.appendChild(h('p', { class: 'small muted fokus-catatan' }, 'Urutan latihan intens: soal sulit yang belum pernah dikerjakan lebih dulu, lalu soal yang pernah salah, lalu sisanya. Topik diselang dan tidak ada soal yang diulang dalam satu sesi.'));
    return page;
  };

  // ---------- cheat sheet ----------
  const dasarKecil = d => d ? h('span', { class: 'ct-dasar-butir' }, d) : null;
  // tabel cheat sheet di ponsel menulis nama kolom di depan tiap sel. Label dilewati bila kolom tanpa nama, atau isi sel sudah diawali
  // nama kolom itu ("Pasal 3" di kolom Pasal), supaya tidak terbaca dobel
  const tanpaLabel = (sel, kolom) => { const k = String(kolom || '').trim().toLowerCase(); return !k || String(sel == null ? '' : sel).trim().toLowerCase().indexOf(k) === 0; };
  const GAMBAR = {
    tabel(b) {
      const kolom = Array.isArray(b.kolom) ? b.kolom : [];
      return h('div', { class: 'ct-tabel-wrap' }, h('table', { class: 'ct-tabel', 'data-kolom': String(kolom.length) },
        h('thead', null, h('tr', null, kolom.map(k => h('th', { scope: 'col' }, k)))),
        h('tbody', null, (b.baris || []).map(baris => h('tr', null, baris.map((sel, i) => h(i ? 'td' : 'th', { scope: i ? null : 'row', 'data-kolom': kolom[i] || '', 'data-tanpa-label': tanpaLabel(sel, kolom[i]) ? '' : null }, sel)))))));
    },
    butir(b) { return h('ul', { class: 'ct-butir' }, (b.butir || []).map(x => h('li', null, h('span', null, x.teks), dasarKecil(x.dasar)))); },
    rumus(b) {
      return h('div', { class: 'ct-rumus-daftar' }, (b.rumus || []).map(x => h('div', { class: 'ct-rumus' },
        h('p', { class: 'ct-rumus-nama' }, x.nama), h('p', { class: 'ct-rumus-isi' }, x.isi),
        x.contoh ? h('p', { class: 'ct-rumus-contoh' }, h('span', { class: 'ct-tanda' }, 'Contoh'), ' ', x.contoh) : null, dasarKecil(x.dasar))));
    },
    langkah(b) { return h('ol', { class: 'ct-langkah' }, (b.langkah || []).map(x => h('li', null, h('span', null, x.teks), dasarKecil(x.dasar)))); },
    jebakan(b) { return h('ul', { class: 'ct-jebakan' }, (b.butir || []).map(x => h('li', null, ikon('peringatan', 'ct-jebak-ikon', true), h('span', null, h('span', { class: 'visually-hidden' }, 'Jebakan: '), x.teks)))); },
  };
  const NAMA_JENIS = { tabel: 'Tabel', butir: 'Butir', rumus: 'Rumus', langkah: 'Langkah', jebakan: 'Jebakan' };

  UKP.views.contekan = function (params) {
    params = params || {}; const F = FK(); const j = F ? F.jalur(params.jalur) : null;
    const page = h('div', { class: 'page halaman-contekan' });
    if (!j) {
      page.appendChild(UKP.c.kop({ pita: true, judul: 'Cheat sheet', lead: 'Pilih jalur di halaman ' + JUDUL_HALAMAN + '.' }));
      page.appendChild(UKP.c.kosong('Cheat sheet tidak ditemukan', 'Jalur yang diminta tidak ada.', UKP.link('Buka ' + JUDUL_HALAMAN, 'fokus', null, 'btn btn-sm')));
      return page;
    }
    const bagian = (Array.isArray(j.bagian) ? j.bagian : []).filter(b => b && GAMBAR[b.jenis]);
    const latih = () => UKP.go('latih', paramsIntens(j.id, 20));
    const cetak = () => { try { root.print(); } catch (e) {} };
    const tombolCetak = () => h('button', { type: 'button', class: 'btn ct-cetak', onclick: cetak }, ikon('print', null, true), 'Cetak');
    page.dataset.jalur = j.id;
    page.appendChild(UKP.c.kop({ pita: true, crumbs: [{ teks: JUDUL_HALAMAN, view: 'fokus' }, { teks: 'Cheat sheet ' + j.judul }], judul: 'Cheat sheet ' + j.judul,
      lead: bagian.length + ' bagian. Baca sampai habis, lalu uji dengan latihan intens.' }));
    page.appendChild(h('div', { class: 'btn-row ct-aksi' },
      h('button', { type: 'button', class: 'btn btn-primary ct-latih', onclick: latih }, ikon('play', null, true), 'Latih jalur ini'), tombolCetak()));
    if (!bagian.length) { page.appendChild(UKP.c.kosong('Isi cheat sheet belum tersedia', 'Sementara itu, latih soal jalur ini.')); return page; }
    const idB = b => 'ct-' + j.id + '-' + b.id;
    const lompat = (e, b) => {
      e.preventDefault(); const el = document.getElementById(idB(b)); if (!el) return;
      try { el.scrollIntoView({ behavior: gulirHalus(), block: 'start' }); } catch (x) { el.scrollIntoView(); }
      const jd = el.querySelector('h2'); if (jd) { try { jd.focus({ preventScroll: true }); } catch (x) { jd.focus(); } }
    };
    // tautan kecil di tiap kepala bagian: kembali ke daftar isi (halaman ini panjang di ponsel); tidak ikut dicetak
    const keIsi = e => {
      e.preventDefault(); const el = document.getElementById('ct-isi-j'); if (!el) return;
      try { el.scrollIntoView({ behavior: gulirHalus(), block: 'start' }); } catch (x) { el.scrollIntoView(); }
      try { el.focus({ preventScroll: true }); } catch (x) { el.focus(); }
    };
    page.appendChild(h('nav', { class: 'ct-isi', 'aria-labelledby': 'ct-isi-j' }, h('h2', { class: 'ct-isi-judul', id: 'ct-isi-j', tabindex: '-1' }, 'Daftar isi'),
      h('ol', { class: 'ct-isi-daftar' }, bagian.map(b => h('li', null, h('a', { href: UKP.href('contekan', { jalur: j.id }), 'data-lompat': idB(b), onclick: e => lompat(e, b) }, b.judul))))));
    page.appendChild(h('div', { class: 'ct-badan' }, bagian.map((b, i) => h('section', { class: 'ct-bagian', id: idB(b), 'data-jenis': b.jenis, 'aria-labelledby': idB(b) + '-j' },
      h('div', { class: 'ct-bagian-kepala' }, h('h2', { id: idB(b) + '-j', tabindex: '-1' }, h('span', { class: 'ct-no', 'aria-hidden': 'true' }, String(i + 1)), b.judul),
        h('span', { class: 'ct-kepala-kanan' }, h('span', { class: 'ct-jenis' }, NAMA_JENIS[b.jenis] || ''), h('a', { class: 'ct-naik', href: UKP.href('contekan', { jalur: j.id }), 'aria-label': 'Kembali ke daftar isi', onclick: keIsi }, 'Daftar isi'))),
      GAMBAR[b.jenis](b),
      b.dasar ? h('p', { class: 'ct-dasar' }, h('span', { class: 'ct-tanda' }, 'Dasar'), ' ', b.dasar) : null))));
    // v10.4.0: tautan ke cheat sheet lain hanya dalam kelompok yang sama (UKP C atau Ujian Profesi) dan hanya yang sudah punya isi
    const kel = typeof F.kelompok === 'function' ? F.kelompok(j.id) : null;
    const lain = (kel ? daftarJalur(kel) : F.semua()).filter(x => x.id !== j.id && adaContekan(x.id));
    page.appendChild(h('div', { class: 'btn-row ct-aksi ct-aksi-bawah' },
      h('button', { type: 'button', class: 'btn ct-latih', onclick: latih }, ikon('play', null, true), 'Latih jalur ini'), tombolCetak(),
      lain.map(x => UKP.link('Cheat sheet ' + x.judul, 'contekan', { jalur: x.id }, 'btn btn-ghost btn-text'))));
    return page;
  };
  UKP.views.contekan.tanpaData = true;   // v10.3.0: cheat sheet tidak memakai bank soal, jadi tidak menunggu soal termuat

  // ajakan untuk halaman Latih (profil tingkat C saja); null untuk tingkat lain atau bila data jalur tidak ada
  // v10.4.0: bila setelan Fokus belajar saya = Ujian profesi, ajakannya Fokus Ujian Profesi untuk semua tingkat (menggantikan Fokus UKP C)
  const ajak = (judul, ket) => UKP.link([h('span', { class: 'fokus-ajak-isi' }, h('span', { class: 'fokus-ajak-judul' }, judul), h('span', { class: 'fokus-ajak-ket' }, ket)), ikon('chevron-kanan', 'fokus-ajak-chev', true)], 'fokus', null, 'card fokus-ajak');
  // ajakan Fokus Ujian Profesi tanpa melihat setelan (dipakai halaman Etika & Profesi); null bila data jalur profesi tidak ada
  UKP.c.ajakProfesi = function () { return daftarJalur('profesi').length ? ajak(JUDUL_AJAK_PROFESI, KET_AJAK_PROFESI) : null; };
  UKP.c.ajakFokus = function (tingkat) {
    if (profesiUtama()) return UKP.c.ajakProfesi();
    const F = FK(); if (tingkat !== 'C' || !F || !F.semua().length) return null;
    return UKP.link([h('span', { class: 'fokus-ajak-isi' }, h('span', { class: 'fokus-ajak-judul' }, JUDUL_AJAK), h('span', { class: 'fokus-ajak-ket' }, 'Latihan intens dan cheat sheet.')), ikon('chevron-kanan', 'fokus-ajak-chev', true)], 'fokus', null, 'card fokus-ajak');
  };
  UKP.fokusHalaman = { tanpaLabel, JUDUL_AJAK, JUDUL_AJAK_PROFESI, KET_AJAK_PROFESI, JUDUL_HALAMAN, N_PILIH, paramsIntens, paramsMabar, paramsSimulasi, profesiUtama, kalimatKemajuan, kalimatTerlemah };
})(typeof window !== 'undefined' ? window : globalThis);
