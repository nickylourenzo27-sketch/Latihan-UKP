/* v10.4.0 Fokus Ujian Profesi: data jalur dan komposisi (js/data/fokus-profesi.js), jalur profesi di UKP.belajar.fokus, pengambilan
   soal simulasi format 'UPKP' (modul E tiruan), skor per bagian, setelan pengaturan.fokusUtama, rute, aset, dan gaya.
   Jalankan: node --test test/v1040-profesi.test.js */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const baca = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const F = require(path.join(ROOT, 'js', 'data', 'fokus-profesi.js'));
const FC = require(path.join(ROOT, 'js', 'data', 'fokus-c.js'));
const TERLARANG = /[\u2014\u2013\u2190-\u21ff]/;   // tanda pisah panjang, tanda pisah pendek, dan tanda panah
const KEY = 'ukp.v1';
const polos = x => JSON.parse(JSON.stringify(x));

// pemuat seperti test/_muat-inti.js, dengan localStorage tiruan yang bisa diisi lebih dulu
function muat(opsi) {
  opsi = opsi || {};
  const simpanan = new Map(Object.entries(opsi.simpanan || {}));
  const noop = () => {};
  const el = () => ({ appendChild: noop, setAttribute: noop, removeAttribute: noop, addEventListener: noop, style: { setProperty: noop }, dataset: {}, classList: { add: noop, remove: noop } });
  const ctx = {
    Element: function () {}, DocumentFragment: function () {}, console, Intl, Date, Math, JSON,
    document: { addEventListener: noop, removeEventListener: noop, body: null, head: null, getElementById: () => null, createElement: el, documentElement: el(), querySelector: () => null, querySelectorAll: () => [] },
    addEventListener: noop, removeEventListener: noop, matchMedia: () => ({ matches: false, addEventListener: noop }),
    localStorage: { getItem: k => (simpanan.has(k) ? simpanan.get(k) : null), setItem: (k, v) => { simpanan.set(k, String(v)); }, removeItem: k => { simpanan.delete(k); } },
    location: { hash: '' }, history: { replaceState: noop, pushState: noop },
    navigator: { platform: 'Linux', userAgent: '' }, requestAnimationFrame: noop, cancelAnimationFrame: noop,
    setTimeout: (f, ms) => { const t = setTimeout(f, ms); if (t && t.unref) t.unref(); return t; }, clearTimeout,
  };
  ctx.window = ctx; vm.createContext(ctx);
  const jalankan = rel => vm.runInContext(baca(rel), ctx, { filename: rel });
  jalankan('js/core.js');
  if (opsi.modul) opsi.modul(ctx.UKP);
  for (const b of opsi.data || ['fokus-c.js', 'fokus-profesi.js']) jalankan('js/data/' + b);
  jalankan('js/learn.js');
  for (const b of opsi.setelah || []) jalankan('js/' + b);
  return { UKP: ctx.UKP, simpanan };
}

// modul E tiruan: jumlah soal per topik bisa diatur. Topik yang tidak disebut tidak didaftarkan (seperti E.9 yang belum ditulis)
const soalT = (id, topik, extra) => Object.assign({ id, topik, tingkat: ['A', 'B', 'C'], kesulitan: 3, kunci: 'A', opsi: { A: 'a', B: 'b', C: 'c', D: 'd' }, jebakanOpsi: { B: 'salah-baca', C: 'salah-baca', D: 'salah-baca' }, stem: 'Soal tiruan ' + id }, extra || {});
function modulE(jumlah, tambahan) {
  return UKP => {
    const soal = []; let no = 0; const topik = [];
    for (const [t, n] of Object.entries(jumlah)) { topik.push({ id: t, judul: 'Topik ' + t }); for (let i = 0; i < n; i++) soal.push(soalT('E-' + String(++no).padStart(3, '0'), t)); }
    (tambahan || []).forEach(x => soal.push(x));
    UKP.register({ meta: { kode: 'E', nama: 'Etika dan Profesi' }, topik, soal });
  };
}
// bank cukup untuk Kode Etik dan PMK 55, kurang untuk Standar Profesi; E.7 terdaftar tanpa soal; E.5 di luar komposisi
const BANK = { 'E.1': 30, 'E.2': 20, 'E.3': 15, 'E.4': 15, 'E.5': 20, 'E.6': 12, 'E.7': 0 };
const profil = { tingkat: 'C', status: 'baru', onboardingSelesai: true, nama: 'Nicky' };

describe('v10.4.0 data js/data/fokus-profesi.js', () => {
  it('bentuk: versi 1, ujian UPKP 100 soal 120 menit, komposisi 40, 40, 20', () => {
    assert.equal(F.versi, 1);
    assert.deepEqual(F.ujian, { id: 'UPKP', nama: 'Ujian Profesi Konsultan Pajak', n: 100, menit: 120, komposisi: [{ jalur: 'kode-etik', n: 40 }, { jalur: 'standar-profesi', n: 40 }, { jalur: 'pmk-55', n: 20 }] });
    assert.equal(F.ujian.komposisi.reduce((a, k) => a + k.n, 0), F.ujian.n);
  });
  it('tiga jalur dengan judul dan topik yang ditetapkan; E.5 di luar komposisi', () => {
    assert.deepEqual(F.jalur.map(j => [j.id, j.judul]), [['kode-etik', 'Kode Etik'], ['standar-profesi', 'Standar Profesi'], ['pmk-55', 'PMK 55 Tahun 2026']]);
    assert.deepEqual(F.jalur[0].topik, ['E.1', 'E.2', 'E.7', 'E.8']);
    assert.deepEqual(F.jalur[1].topik, ['E.6', 'E.9', 'E.10', 'E.11', 'E.12', 'E.13']);
    assert.deepEqual(F.jalur[2].topik, ['E.3', 'E.4', 'E.14', 'E.15']);
    const semua = F.jalur.flatMap(j => j.topik);
    assert.equal(new Set(semua).size, semua.length, 'topik ganda antarjalur');
    assert.ok(!semua.includes('E.5'));
    assert.deepEqual(F.ujian.komposisi.map(k => k.jalur), F.jalur.map(j => j.id));
  });
  it('bagian berupa larik (boleh kosong); bila terisi memakai jenis yang dikenal dan id slug', () => {
    for (const j of F.jalur) {
      assert.ok(Array.isArray(j.bagian), j.id);
      const ids = new Set();
      for (const b of j.bagian) {
        assert.match(String(b.id), /^[a-z0-9]+(?:-[a-z0-9]+)*$/); assert.ok(!ids.has(b.id), 'id ganda ' + b.id); ids.add(b.id);
        assert.ok(['tabel', 'butir', 'rumus', 'langkah', 'jebakan'].includes(b.jenis), 'jenis ' + b.jenis);
        assert.ok(typeof b.judul === 'string' && b.judul.trim()); assert.ok(typeof b.dasar === 'string' && b.dasar.trim());
      }
    }
  });
  it('id jalur tidak bertabrakan dengan jalur Fokus UKP C; tanpa tanda pisah panjang dan tanda panah', () => {
    const c = new Set(FC.jalur.map(j => j.id));
    for (const j of F.jalur) assert.ok(!c.has(j.id), j.id);
    assert.doesNotMatch(baca('js/data/fokus-profesi.js'), TERLARANG);
  });
  it('dimuat sebagai UKP.fokusProfesi di peramban (skrip klasik) dan module.exports di Node', () => {
    const { UKP } = muat();
    assert.deepEqual(polos(UKP.fokusProfesi), polos(F));
  });
});

describe('v10.4.0 jalur profesi di UKP.belajar.fokus', () => {
  const { UKP } = muat({ modul: modulE(BANK), simpanan: { [KEY]: JSON.stringify({ profil }) } });
  const FK = UKP.belajar.fokus, K = UKP.konten;
  it('daftar per kelompok, gabungan, kelompok, dan label', () => {
    assert.deepEqual(polos(FK.daftar('profesi').map(j => j.id)), ['kode-etik', 'standar-profesi', 'pmk-55']);
    assert.deepEqual(polos(FK.daftar('c').map(j => j.id)), ['but', 'intl']);
    assert.deepEqual(polos(FK.daftar('lain')), []);
    assert.deepEqual(polos(FK.semua().map(j => j.id)), ['but', 'intl', 'kode-etik', 'standar-profesi', 'pmk-55']);
    assert.equal(FK.kelompok('pmk-55'), 'profesi'); assert.equal(FK.kelompok('but'), 'c'); assert.equal(FK.kelompok('x'), null); assert.equal(FK.kelompok(null), null);
    assert.equal(FK.label('kode-etik'), 'Fokus: Kode Etik'); assert.equal(FK.label('pmk-55'), 'Fokus: PMK 55 Tahun 2026');
  });
  it('soal jalur: hanya topik jalur, modul E ikut terambil tanpa saringan tingkat, topik yang belum ada dilewati', () => {
    assert.equal(FK.soal('kode-etik').length, 50); assert.equal(FK.soal('standar-profesi').length, 12); assert.equal(FK.soal('pmk-55').length, 30);
    assert.ok(FK.soal('kode-etik').every(x => x.topik === 'E.1' || x.topik === 'E.2'));
    assert.ok(!FK.semua().some(j => FK.soal(j.id).some(x => x.topik === 'E.5')), 'E.5 tidak masuk jalur mana pun');
    assert.equal(K.semuaSoal('C').filter(x => x.kode === 'E').length, 0, 'modul E memang di luar kelompok tingkat');
  });
  it('soal bertingkat C saja tetap terambil untuk profil tingkat lain', () => {
    const m = muat({ modul: modulE({ 'E.1': 2 }, [soalT('E-900', 'E.1', { tingkat: ['C'] })]), simpanan: { [KEY]: JSON.stringify({ profil: Object.assign({}, profil, { tingkat: 'A' }) }) } });
    assert.ok(m.UKP.belajar.fokus.soal('kode-etik').some(x => x.id === 'E-900'));
  });
  it('ringkas dan urutan latihan intens: soal sulit yang belum pernah dulu, lalu yang pernah salah, lalu sisanya', () => {
    const semua = FK.soal('kode-etik'); const jw = [];
    semua.slice(0, 40).forEach((x, i) => jw.push({ soal: x.id, topik: x.topik, benar: i >= 6, opsi: i >= 6 ? 'A' : 'B', konteks: 'latih' }));
    const r = FK.ringkas('kode-etik', jw);
    assert.equal(r.nSoal, 50); assert.equal(r.nDikerjakan, 40); assert.equal(r.nBenar, 34); assert.equal(r.persen, 85);
    assert.equal(r.terlemah.topik.id, 'E.1');
    const hasil = FK.urut(semua, 20, { jawaban: jw }); const riw = FK.riwayat(jw);
    assert.equal(hasil.length, 20); assert.equal(new Set(hasil.map(x => x.id)).size, 20);
    const kelas = hasil.map(x => (riw.get(x.id) ? (riw.get(x.id).salah ? 1 : 2) : 0));
    assert.deepEqual(kelas, kelas.slice().sort(), 'urutan kelas: ' + kelas.join(''));
    assert.equal(kelas.filter(k => k === 0).length, 10); assert.equal(kelas.filter(k => k === 1).length, 6);
    assert.deepEqual(polos(FK.ringkas('standar-profesi', [])), { nSoal: 12, nDikerjakan: 0, nBenar: 0, persen: null, terlemah: null });
  });
  it('adaContekan: salah selama bagian kosong, benar untuk jalur UKP C', () => {
    for (const j of F.jalur) assert.equal(FK.adaContekan(j.id), j.bagian.length > 0, j.id);
    assert.equal(FK.adaContekan('but'), true); assert.equal(FK.adaContekan('x'), false);
  });
  it('ujian dan rencana: penuh 40, 40, 20; setengah 20, 20, 10; bank kurang memakai semua yang ada', () => {
    const u = FK.ujian();
    assert.deepEqual(polos(u), { id: 'UPKP', nama: 'Ujian Profesi Konsultan Pajak', n: 100, menit: 120, komposisi: [{ jalur: 'kode-etik', judul: 'Kode Etik', n: 40 }, { jalur: 'standar-profesi', judul: 'Standar Profesi', n: 40 }, { jalur: 'pmk-55', judul: 'PMK 55 Tahun 2026', n: 20 }] });
    const p = FK.rencanaUjian();
    assert.deepEqual(polos(p.bagian.map(b => [b.jalur, b.butuh, b.ada, b.n])), [['kode-etik', 40, 50, 40], ['standar-profesi', 40, 12, 12], ['pmk-55', 20, 30, 20]]);
    assert.equal(p.total, 72); assert.equal(p.butuhTotal, 100); assert.equal(p.kurang, true); assert.equal(p.penuh, true);
    assert.equal(p.menitPenuh, 120); assert.equal(p.menit, 86, '72 soal kali 1,2 menit');
    const h = FK.rencanaUjian(50);
    assert.deepEqual(polos(h.bagian.map(b => [b.butuh, b.n])), [[20, 20], [20, 12], [10, 10]]);
    assert.equal(h.ukuran, 50); assert.equal(h.total, 42); assert.equal(h.menitPenuh, 60); assert.equal(h.penuh, false);
  });
  it('bank cukup: 100 soal 120 menit dan 50 soal 60 menit', () => {
    const m = muat({ modul: modulE({ 'E.1': 25, 'E.8': 25, 'E.6': 20, 'E.10': 30, 'E.3': 12, 'E.15': 12 }), simpanan: { [KEY]: JSON.stringify({ profil }) } });
    const p = m.UKP.belajar.fokus.rencanaUjian(); const h = m.UKP.belajar.fokus.rencanaUjian(50);
    assert.equal(p.total, 100); assert.equal(p.menit, 120); assert.equal(p.kurang, false);
    assert.equal(h.total, 50); assert.equal(h.menit, 60); assert.equal(h.kurang, false);
  });
  it('tanpa modul E atau tanpa data profesi: tidak galat', () => {
    const a = muat({ simpanan: { [KEY]: JSON.stringify({ profil }) } }).UKP.belajar.fokus;
    assert.equal(a.soal('kode-etik').length, 0); assert.equal(a.rencanaUjian().total, 0); assert.equal(a.ringkas('pmk-55', []).nSoal, 0);
    const b = muat({ data: ['fokus-c.js'] }).UKP.belajar.fokus;
    assert.equal(b.ujian(), null); assert.equal(b.rencanaUjian(), null); assert.deepEqual(polos(b.daftar('profesi')), []); assert.equal(b.jalur('kode-etik'), null);
    assert.deepEqual(polos(b.semua().map(j => j.id)), ['but', 'intl']);
  });
});

describe('v10.4.0 Simulasi format UPKP', () => {
  const buat = (bank, tambahan) => muat({ modul: modulE(bank, tambahan), setelah: ['views-simulasi.js'], simpanan: { [KEY]: JSON.stringify({ profil }) } }).UKP;
  const JALUR = { 'E.1': 'kode-etik', 'E.2': 'kode-etik', 'E.7': 'kode-etik', 'E.8': 'kode-etik', 'E.6': 'standar-profesi', 'E.10': 'standar-profesi', 'E.3': 'pmk-55', 'E.4': 'pmk-55', 'E.15': 'pmk-55' };
  it('penuh: soal per bagian sesuai komposisi, tanpa soal ganda, berurutan per bagian, tanpa E.5', () => {
    const UKP = buat(BANK); const M = UKP.simulasiTim._murni; const K = UKP.konten;
    for (let ulang = 0; ulang < 5; ulang++) {
      const a = M.susunAttempt({ format: 'UPKP' });
      assert.equal(a.format, 'UPKP'); assert.equal(a.kode, null); assert.equal(a.soalIds.length, 72);
      assert.equal(new Set(a.soalIds).size, 72, 'soal ganda');
      const urut = a.soalIds.map(id => JALUR[K.soal(id).topik]);
      assert.deepEqual(polos(urut), [].concat(Array(40).fill('kode-etik'), Array(12).fill('standar-profesi'), Array(20).fill('pmk-55')));
      assert.deepEqual(polos(a.upkp), { ukuran: 100, bagian: [{ jalur: 'kode-etik', judul: 'Kode Etik', n: 40, butuh: 40 }, { jalur: 'standar-profesi', judul: 'Standar Profesi', n: 12, butuh: 40 }, { jalur: 'pmk-55', judul: 'PMK 55 Tahun 2026', n: 20, butuh: 20 }] });
      assert.equal(a.menit, 86); assert.deepEqual(polos(a.perKel), { E: 72 });
      assert.equal(M.labelSim(a), 'UPKP penuh');
    }
  });
  it('setengah: 20, 20, 10 dan 60 menit bila bank cukup; menit pilihan sendiri dan tanpa waktu dihormati', () => {
    const UKP = buat({ 'E.1': 25, 'E.8': 25, 'E.6': 20, 'E.10': 30, 'E.3': 12, 'E.15': 12 }); const M = UKP.simulasiTim._murni;
    const h = M.susunAttempt({ format: 'UPKP', ukuran: 50 });
    assert.deepEqual(polos(h.upkp.bagian.map(b => b.n)), [20, 20, 10]); assert.equal(h.soalIds.length, 50); assert.equal(h.menit, 60); assert.equal(M.labelSim(h), 'UPKP setengah');
    const p = M.susunAttempt({ format: 'UPKP', ukuran: 100 });
    assert.deepEqual(polos(p.upkp.bagian.map(b => b.n)), [40, 40, 20]); assert.equal(p.menit, 120); assert.equal(p.tanpaWaktu, false);
    const w = M.susunAttempt({ format: 'UPKP', menit: 90, tanpaWaktu: true });
    assert.equal(w.menit, 90); assert.equal(w.tanpaWaktu, true);
  });
  it('satu keluarga soal (asli dan penggantinya) hanya satu kali', () => {
    const UKP = buat({ 'E.1': 3, 'E.6': 2, 'E.3': 2 }, [soalT('E-801', 'E.1', { kembaranDari: 'E-001' }), soalT('E-802', 'E.1', { kembaranDari: 'E-001' })]);
    const M = UKP.simulasiTim._murni; const K = UKP.konten;
    assert.equal(UKP.belajar.fokus.rencanaUjian().bagian[0].ada, 3);
    const a = M.susunAttempt({ format: 'UPKP' });
    assert.equal(a.soalIds.length, 7);
    assert.equal(new Set(a.soalIds.map(id => K.akar(K.soal(id)) || id)).size, 7);
  });
  it('bank kosong: tidak ada soal, tidak galat', () => {
    const UKP = buat({ 'E.5': 5 }); const a = UKP.simulasiTim._murni.susunAttempt({ format: 'UPKP' });
    assert.equal(a.soalIds.length, 0); assert.deepEqual(polos(a.upkp.bagian), []);
  });
  it('penilaian: skor total dan skor per bagian tersimpan di rekaman', () => {
    const UKP = buat(BANK); const M = UKP.simulasiTim._murni; const s = UKP.store.get();
    const a = M.susunAttempt({ format: 'UPKP' }); s.simulasiAktif = a;
    // bagian 1: 30 benar dari 40; bagian 2: 6 benar, 2 salah, 4 kosong; bagian 3: 20 benar
    a.soalIds.forEach((id, i) => { if (i < 40) a.jawaban[id] = i < 30 ? 'A' : 'B'; else if (i < 52) { if (i < 46) a.jawaban[id] = 'A'; else if (i < 48) a.jawaban[id] = 'C'; } else a.jawaban[id] = 'A'; a.detik[id] = 10; });
    const r = M.nilaiDanRekam(a, false);
    assert.equal(r.format, 'UPKP'); assert.equal(r.benar, 56); assert.equal(r.total, 72); assert.equal(r.skor, 77.8);
    assert.deepEqual(polos(r.perBagian), [{ jalur: 'kode-etik', judul: 'Kode Etik', benar: 30, total: 40, dijawab: 40, detik: 400 }, { jalur: 'standar-profesi', judul: 'Standar Profesi', benar: 6, total: 12, dijawab: 8, detik: 120 }, { jalur: 'pmk-55', judul: 'PMK 55 Tahun 2026', benar: 20, total: 20, dijawab: 20, detik: 200 }]);
    assert.deepEqual(polos(r.upkp), polos(a.upkp));
    assert.equal(s.simulasi[s.simulasi.length - 1].id, r.id); assert.equal(s.simulasiAktif, null);
    assert.equal(M.labelSim(r), 'UPKP penuh');
    assert.deepEqual(polos(M.skorBagian(r)), polos(r.perBagian), 'bisa dihitung ulang dari susunan bagian');
    // jawaban simulasi masuk riwayat, jadi kartu jalur ikut bergerak
    assert.equal(UKP.belajar.fokus.ringkas('pmk-55').nDikerjakan, 20);
  });
  it('rekaman lama tetap terbaca: label format lama tidak berubah dan skorBagian mengembalikan null', () => {
    const M = buat(BANK).simulasiTim._murni;
    assert.equal(M.labelSim({ format: 'UKP', tingkat: 'C' }), 'UKP Tingkat C');
    assert.equal(M.labelSim({ format: 'UKP', tingkat: 'B', terbagi: 2 }), 'UKP Tingkat B (bagian 2)');
    assert.equal(M.labelSim({ format: 'USKP', kode: 'A1' }), 'Kelompok A1 \u00b7 40 soal');
    assert.equal(M.labelSim({ format: 'kustom', kode: 'E', tingkat: 'C' }), 'Kustom E');
    assert.equal(M.labelSim({ format: 'UPKP' }), 'UPKP penuh', 'rekaman UPKP tanpa rincian tetap berlabel');
    assert.equal(M.skorBagian({ format: 'UKP', soalIds: ['A1-001'], jawaban: {} }), null);
    assert.equal(M.skorBagian(null), null);
    const lama = M.susunAttempt({ format: 'kustom', kode: 'E', jumlah: 5 });
    assert.equal(lama.soalIds.length, 5); assert.equal(lama.upkp, undefined);
  });
  it('layar mulai dan layar hasil memuat teks yang dijanjikan', () => {
    const sim = baca('js/views-simulasi.js');
    for (const t of ["label: 'Ujian profesi'", "'Lama ujian resmi belum diketahui. Waktu bawaan '", "'Bank soal belum cukup. Simulasi ini berisi '", "kartu.querySelector('#sim-m-upkp')", "judul: 'Per bagian'", "class: 'upkp-skor'", "'Batas lulus resmi Ujian Profesi belum diketahui. Angka 60 di sini hanya patokan.'", "params: { fokus: lemahB.jalur, n: 10, mulai: true }", "sectBagian || sectKel", "setengah: params.ukuran === 'setengah'", ": utamaProfesi ? 'UPKP' : 'UKP'"]) assert.ok(sim.includes(t), t);
  });
});

describe('v10.4.0 setelan Fokus belajar saya (pengaturan.fokusUtama)', () => {
  it('bawaan ukp; nilai tak dikenal dinormalkan; profesi dipertahankan', () => {
    assert.equal(muat().UKP.store.get().pengaturan.fokusUtama, 'ukp');
    assert.equal(muat({ simpanan: { [KEY]: JSON.stringify({ profil, pengaturan: { fokusUtama: 'lain' } }) } }).UKP.store.get().pengaturan.fokusUtama, 'ukp');
    assert.equal(muat({ simpanan: { [KEY]: JSON.stringify({ profil, pengaturan: { fokusUtama: 7 } }) } }).UKP.store.get().pengaturan.fokusUtama, 'ukp');
    const m = muat({ simpanan: { [KEY]: JSON.stringify({ profil, pengaturan: { fokusUtama: 'profesi', ukuranSoal: 'besar' } }) } });
    assert.equal(m.UKP.store.get().pengaturan.fokusUtama, 'profesi'); assert.equal(m.UKP.fokusUtama.baca(), 'profesi');
    assert.equal(m.UKP.store.get().pengaturan.ukuranSoal, 'besar');
  });
  it('atur menyimpan dan hanya menerima dua nilai', () => {
    const { UKP, simpanan } = muat({ simpanan: { [KEY]: JSON.stringify({ profil }) } });
    assert.equal(UKP.fokusUtama.baca(), 'ukp');
    assert.equal(UKP.fokusUtama.atur('profesi'), 'profesi'); assert.equal(UKP.fokusUtama.baca(), 'profesi');
    UKP.store.flush(); assert.equal(JSON.parse(simpanan.get(KEY)).pengaturan.fokusUtama, 'profesi');
    assert.equal(UKP.fokusUtama.atur('apa saja'), 'ukp'); assert.equal(UKP.fokusUtama.baca(), 'ukp');
    assert.deepEqual(polos(UKP.fokusUtama.DAFTAR), [['ukp', 'UKP'], ['profesi', 'Ujian profesi']]);
  });
  it('ajakan: profesi menggantikan Fokus UKP C untuk semua tingkat; ukp berperilaku seperti dulu', () => {
    const { UKP } = muat({ modul: modulE(BANK), simpanan: { [KEY]: JSON.stringify({ profil }) } });
    const tautan = []; UKP.link = (isi, view, params, kelas) => { const t = { view, kelas, teks: JSON.stringify(isi) }; tautan.push(t); return t; };
    UKP.h = (tag, attr, ...anak) => anak.flat().filter(x => x != null).map(x => (typeof x === 'string' ? x : JSON.stringify(x))).join(' ');
    UKP.icon = () => null; UKP.views = {};
    const ctx = { UKP }; new Function('window', 'globalThis', baca('js/views-fokus.js').replace("(typeof window !== 'undefined' ? window : globalThis)", '(window)'))(ctx, ctx);
    const H = UKP.fokusHalaman;
    assert.equal(H.JUDUL_AJAK_PROFESI, 'Fokus Ujian Profesi'); assert.equal(H.JUDUL_HALAMAN, 'Fokus ujian');
    assert.equal(H.profesiUtama(), false);
    assert.equal(UKP.c.ajakFokus('A'), null, 'ukp, tingkat A: tanpa ajakan');
    assert.match(UKP.c.ajakFokus('C').teks, /Fokus UKP C: BUT dan Pajak Internasional/);
    UKP.fokusUtama.atur('profesi'); assert.equal(H.profesiUtama(), true);
    for (const t of ['A', 'B', 'C']) { const a = UKP.c.ajakFokus(t); assert.equal(a.view, 'fokus'); assert.match(a.teks, /Fokus Ujian Profesi/); assert.doesNotMatch(a.teks, /UKP C/); }
    assert.match(UKP.c.ajakProfesi().teks, /Simulasi UPKP dan latihan per bagian/);
    assert.deepEqual(polos(H.paramsSimulasi(false)), { format: 'UPKP' });
    assert.deepEqual(polos(H.paramsSimulasi(true)), { format: 'UPKP', ukuran: 'setengah' });
    assert.deepEqual(polos(H.paramsSimulasi(true, true)), { format: 'UPKP', ukuran: 'setengah', tim: 1 });
    assert.deepEqual(polos(H.paramsIntens('kode-etik', 40)), { fokus: 'kode-etik', n: 40, mulai: true });
    assert.deepEqual(polos(H.paramsMabar('pmk-55', 10)), { atur: 1, bersama: 1, fokus: 'pmk-55', n: 10 });
  });
  it('Pengaturan, Beranda, dan halaman Etika memakai setelan dan tautan itu', () => {
    const va = baca('js/views-alat.js'), vh = baca('js/views-home.js'), core = baca('js/core.js');
    assert.ok(va.includes("seg('pg-target', 'p-fokus-utama', 'Fokus belajar saya', [['ukp', 'UKP'], ['profesi', 'Ujian profesi']]"));
    assert.ok(va.includes("typeof UKP.c.ajakProfesi === 'function' ? UKP.c.ajakProfesi() : null"));
    assert.ok(vh.includes("FH.profesiUtama() ? barisDaftar(FH.JUDUL_AJAK_PROFESI,")); assert.ok(vh.includes(': barisFokus;'));
    assert.ok(core.includes("fokusUtama: 'ukp'")); assert.ok(core.includes("if (!['ukp', 'profesi'].includes(g.fokusUtama)) g.fokusUtama = 'ukp';"));
  });
});

describe('v10.4.0 rute, halaman, aset, dan gaya', () => {
  const vf = baca('js/views-fokus.js'), idx = baca('index.html'), sw = baca('sw.js'), css = baca('css/app.css'), app = baca('js/app.js');
  it('rute #fokus dan #contekan/<jalur> berlaku untuk jalur profesi', () => {
    const { UKP } = muat();
    UKP.views = UKP.views || {}; UKP.views.fokus = () => null; UKP.views.contekan = () => null;
    assert.equal(UKP.href('fokus'), '#fokus');
    for (const j of F.jalur) {
      assert.equal(UKP.href('contekan', { jalur: j.id }), '#contekan/' + j.id);
      assert.deepEqual(polos(UKP.ruteDariHash('#contekan/' + j.id)), { view: 'contekan', params: { jalur: j.id } });
    }
  });
  it('halaman Fokus: judul baru, bagian Ujian Profesi di atas bagian UKP C, kartu simulasi, tombol cheat sheet bersyarat', () => {
    for (const t of ["const JUDUL_HALAMAN = 'Fokus ujian';", "judul: 'Ujian Profesi (UPKP)'", "judul: 'Fokus UKP C'", "'Simulasi UPKP'", "'Mulai simulasi'", "'Fokus belajar saya'", "adaContekan(j.id) ? UKP.link(", "Lama ujian resmi belum diketahui.'"]) assert.ok(vf.includes(t), t);
    assert.ok(vf.indexOf("judul: 'Ujian Profesi (UPKP)'") < vf.indexOf("judul: 'Fokus UKP C'"), 'urutan bagian');
    assert.ok(app.includes("['fokus', 'Fokus ujian', 'flag', ['contekan']]"));
  });
  it('index.html memuat fokus-profesi.js tepat sesudah fokus-c.js dan sebelum learn.js; sw.js menyimpannya', () => {
    const iC = idx.indexOf('js/data/fokus-c.js'), iP = idx.indexOf('js/data/fokus-profesi.js'), iL = idx.indexOf('src="js/learn.js'), iT = idx.indexOf('<template id="ukp-data">');
    assert.ok(iC > 0 && iP > iC && iP < iL && iP < iT);
    assert.equal(idx.slice(iC, iP).split('<script').length - 1, 1, 'tidak ada skrip lain di antaranya');
    const n = (idx.match(/<script\b[^>]*\bsrc\s*=\s*["'](?!https?:)[^"']+["']/gi) || []).length;
    assert.match(idx, new RegExp('TOTAL = ' + n + ','));
    assert.match(sw, /"js\/data\/fokus-profesi\.js"/);
  });
  it('gaya baru ada di dalam bagian v10 sebelum penanda v10 lain: selesai, tanpa :has dan tanpa warna literal', () => {
    const a = css.indexOf('/* v10.4.0 Fokus Ujian Profesi'), b = css.indexOf('/* v10 lain: selesai */'), m = css.indexOf('/* v10 lain: mulai */');
    assert.ok(a > m && a < b);
    const blok = css.slice(a, b).replace(/\/\*[\s\S]*?\*\//g, '');
    assert.doesNotMatch(blok, /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i, 'warna literal');
    assert.doesNotMatch(blok, /:has\(|box-shadow|gradient\(|color-mix\(/i);
    for (const k of ['.fokus-kisi.tiga', '.upkp-skor', '.fokus-tumpuk']) assert.ok(blok.includes(k), k);
  });
  it('berkas baru tanpa tanda pisah panjang dan tanda panah', () => {
    assert.doesNotMatch(vf, TERLARANG);
    assert.doesNotMatch(baca('test/v1040-profesi.test.js'), /[\u2014\u2013]|[\u2190-\u21ff]/);
  });
});

// ---------- perbaikan sesudah tinjauan (kata patokan, lencana, tim, mulai langsung, bagian di layar ujian, cheat sheet) ----------
describe('v10.4.0 perbaikan tinjauan', () => {
  const buat = (bank, setelah) => muat({ modul: modulE(bank || BANK), setelah: setelah || ['views-simulasi.js'], simpanan: { [KEY]: JSON.stringify({ profil }) } }).UKP;
  const sim = baca('js/views-simulasi.js'), vf = baca('js/views-fokus.js'), vb = baca('js/views-belajar.js'), vt = baca('js/views-tim.js'), css = baca('css/app.css');
  // selesaikan satu simulasi UPKP dengan n jawaban benar pertama
  const selesai = (UKP, nBenar, cfg) => { const M = UKP.simulasiTim._murni; const a = M.susunAttempt(Object.assign({ format: 'UPKP' }, cfg)); a.soalIds.forEach((id, i) => { a.jawaban[id] = i < nBenar ? 'A' : 'B'; }); return M.nilaiDanRekam(a, false); };

  it('layar hasil: kata patokan dipakai di tren, label aksesibel, dan batang per topik; tren UPKP tidak dipecah menurut tingkat', () => {
    for (const t of ["const kataBatas = profesi ? 'patokan' : 'batas';", "valuetext: fmtSkor(r.skor) + ' dari 100; ' + kataBatas + ' 60'", "x.pct + ' dari 100, ' + kataBatas + ' 60' : 'tidak dijawab', label: x.t", "judul: 'Tren terhadap ' + kataBatas + ' 60'", "acuanLabel: profesi ? 'patokan' : 'batas lulus'", "(r.format === 'UPKP' || x.tingkat === r.tingkat)"]) assert.ok(sim.includes(t), t);
    assert.ok(!sim.includes("'Tren terhadap batas 60'")); assert.ok(!sim.includes("dari 100; batas 60'"));
  });
  it('catatan waktu: tanda kurung hanya pada ukuran yang bukan ujian penuh; teks bantu ujian tim memakai patokan', () => {
    const UKP = buat({ 'E.1': 60, 'E.6': 60, 'E.3': 40 }); const M = UKP.simulasiTim._murni; const FK = UKP.belajar.fokus; const uj = FK.ujian();
    const penuh = M.teksCatatanWaktuUPKP(FK.rencanaUjian(), uj), paruh = M.teksCatatanWaktuUPKP(FK.rencanaUjian(50), uj);
    assert.equal(penuh, 'Lama ujian resmi belum diketahui. Waktu bawaan 120 menit untuk 100 soal adalah perkiraan. Ubah menit bila perlu. Batas lulus resmi juga belum diketahui, jadi angka 60 hanya patokan.');
    assert.match(paruh, /Waktu bawaan 60 menit untuk 50 soal adalah perkiraan \(120 menit untuk 100 soal\)\./);
    assert.equal((penuh.match(/120 menit/g) || []).length, 1, 'angka tidak diulang');
    assert.equal(M.teksBantuTim(true, 60), 'Semua mengerjakan soal yang sama dengan waktu ujian; nilai per orang, patokan 60 (batas lulus resmi belum diketahui).');
    assert.equal(M.teksBantuTim(false, 60), 'Semua mengerjakan soal yang sama dengan waktu ujian; nilai per orang, batas lulus 60.');
    assert.ok(sim.includes("teksBantuTim(cfg.format === 'UPKP', (fmt.UKP || {}).lulus || 60)"));
  });
  it('lencana lulus tidak diberikan dari simulasi UPKP (penuh atau setengah), tetap diberikan dari simulasi lain', () => {
    const UKP = buat({ 'E.1': 60, 'E.6': 60, 'E.3': 40 }); const L = UKP.belajar; const s = UKP.store.get();
    selesai(UKP, 50); selesai(UKP, 75); selesai(UKP, 33, { ukuran: 50 });
    assert.deepEqual(polos(s.simulasi.map(x => [x.format, x.skor >= 60])), [['UPKP', false], ['UPKP', true], ['UPKP', true]]);
    assert.equal(L.simulasiLulus(s).length, 0); L.cekLencana();
    assert.ok(!s.lencana.lulus1 && !s.lencana.lulus2, 'tanpa lencana lulus');
    s.simulasi.push({ id: 'sim-ukp', format: 'UKP', tingkat: 'C', selesai: Date.now(), skor: 70, soalIds: [] });
    assert.equal(L.simulasiLulus(s).length, 1); L.cekLencana(); assert.ok(s.lencana.lulus1 && !s.lencana.lulus2);
    const va = baca('js/views-alat.js'); assert.ok(!/\['lulus[12]'[^\n]*s\.simulasi\.filter/.test(va), 'halaman lencana memakai hitungan yang sama'); assert.equal(va.split('UKP.belajar.simulasiLulus(s).length').length - 1, 2);
  });
  it('dasbor tim: format UPKP lolos daftar putih (aplikasi dan server) dan ditulis sebagai Ujian profesi dengan kata patokan', () => {
    const UKP = buat(null, ['views-simulasi.js', 'tim.js']); const r = selesai(UKP, 36);
    const ringkas = UKP.tim._ringkasan(UKP.store.get(), { kini: Date.now() });
    assert.equal(ringkas.simulasi[0].format, 'UPKP');
    assert.equal(UKP.tim._normalAnggota(polos(ringkas), 'u_x', 'db').simulasi[0].format, 'UPKP');
    // ujian tim yang semua soalnya Ujian Profesi juga dikirim sebagai UPKP; ujian tim lain tetap 'tim'
    const st = polos(UKP.store.get()); st.simulasi = [Object.assign(polos(r), { id: 'tim-1', format: 'tim', upkp: undefined }), { id: 'tim-2', format: 'tim', tingkat: 'C', selesai: Date.now(), skor: 50, benar: 1, total: 2, soalIds: ['X-1', 'X-2'], jawaban: {} }];
    assert.deepEqual(polos(UKP.tim._ringkasan(st, { kini: Date.now() }).simulasi.map(x => x.format)), ['UPKP', 'tim']);
    const H = require(path.join(ROOT, 'deploy', 'lib-hasil.js'));
    assert.ok(baca('deploy/lib-hasil.js').includes("['UKP', 'USKP', 'kustom', 'tryout', 'tim', 'UPKP'].includes(x.format)")); assert.equal(typeof H.normalkan, 'function');
    for (const t of ["const simProfesi = x => !!x && x.format === 'UPKP';", "'Memenuhi patokan 60' : 'Di bawah patokan 60'", "simProfesi(x) ? 'Ujian profesi'", "const sims = simUKP([].concat(...daftar.map(a => a.simulasi)));", "simUKP(n.simulasi).filter(lulusSim).length"]) assert.ok(vt.includes(t), t);
  });
  it('ujian tim berisi soal Ujian Profesi: bagian diturunkan dari topik, skor per bagian per orang, rekap memakai patokan', () => {
    const UKP = buat(); const L = UKP.belajar; const FK = L.fokus; const M = UKP.simulasiTim._murni;
    const a = M.susunAttempt({ format: 'UPKP', ukuran: 50 });
    assert.equal(FK.semuaProfesi(a.soalIds), true); assert.equal(FK.semuaProfesi([]), false); assert.equal(FK.semuaProfesi(a.soalIds.concat('E-999')), false);
    assert.equal(FK.jalurTopik('E.6').id, 'standar-profesi'); assert.equal(FK.jalurTopik('E.5'), null); assert.equal(FK.jalurTopik('C9.1'), null);
    const tim = { format: 'tim', soalIds: a.soalIds, jawaban: {} };
    assert.equal(M.adalahProfesi(tim), true); assert.equal(M.adalahProfesi({ format: 'tim', soalIds: ['A1-001'] }), false); assert.equal(M.adalahProfesi({ format: 'kustom', soalIds: a.soalIds }), false);
    // tanpa susunan tersimpan, bagian ujian tim sama dengan susunan percobaan asalnya
    assert.deepEqual(polos(M.bagianSoal(tim).map(b => [b.jalur, b.idx.length])), polos(a.upkp.bagian.map(b => [b.jalur, b.n])));
    assert.deepEqual(polos(M.bagianSoal(a)), polos(M.bagianSoal(tim)));
    assert.equal(M.bagianSoal({ format: 'tim', soalIds: ['A1-001'] }), null);
    const K = UKP.konten; const n1 = a.upkp.bagian[0].n;
    const sesi = { id: 'sb-1', mode: 'ujian', mulai: 1, selesai: 2, peserta: ['Ani', 'Budi'], soal: a.soalIds.map((id, i) => ({ id, kode: 'E', topik: K.soal(id).topik, kunci: 'A', jawaban: { Ani: { o: 'A' }, Budi: { o: i < n1 ? 'A' : 'B' } } })) };
    assert.equal(L.sesiProfesi(sesi), true); assert.equal(L.sesiProfesi(Object.assign({}, sesi, { mode: 'latihan' })), false);
    const ev = L.evaluasiSesi(sesi); assert.equal(ev.profesi, true);
    const budi = ev.skor.find(x => x.nama === 'Budi');
    assert.deepEqual(polos(budi.perBagian.map(b => [b.jalur, b.benar, b.n])), polos(a.upkp.bagian.map((b, i) => [b.jalur, i ? 0 : b.n, b.n])));
    const rekap = L.rekapSesi(sesi); assert.match(rekap, /memenuhi patokan 60/); assert.doesNotMatch(rekap, /lulus/);
    // ujian tim biasa tidak berubah
    const biasa = { id: 'sb-2', mode: 'ujian', mulai: 1, selesai: 2, peserta: ['Ani'], soal: [{ id: 'A1-001', kode: 'A1', topik: 'A1.1', kunci: 'A', jawaban: { Ani: { o: 'A' } } }] };
    assert.equal(L.evaluasiSesi(biasa).profesi, false); assert.equal(L.skorUjian(biasa)[0].perBagian, null); assert.match(L.rekapSesi(biasa), /1 dari 1 lulus \(batas 60\)/);
    for (const t of ["if (ev.profesi) return bagianPerBagian(ev);", "judul: 'Per bagian', meta: 'persen benar · di bawah patokan '", "ev.profesi ? 'memenuhi patokan' : 'Lulus'"]) assert.ok(vt.includes(t), t);
  });
  it('mulai langsung tanpa bendera bersama selalu latihan sendiri; Latih intens sesudah Mode mabar tetap sendiri', () => {
    const UKP = buat(null, ['views-belajar.js']); const LB = UKP.latihBank;
    UKP.h = () => ({}); UKP.icon = () => null; UKP.views = {}; UKP.link = () => ({});
    const ctx = { UKP }; new Function('window', 'globalThis', vf.replace("(typeof window !== 'undefined' ? window : globalThis)", '(window)'))(ctx, ctx);
    const FH = UKP.fokusHalaman; const intens = FH.paramsIntens('kode-etik', 10), mabar = FH.paramsMabar('kode-etik', 10);
    const sendiri = p => LB.mulaiSendiriLangsung({ params: p, bisaLanjut: false, pulih: false });
    assert.equal(sendiri(mabar), false, 'Mode mabar tidak memulai apa pun'); assert.equal(sendiri(intens), true, 'Latih intens sesudahnya: sendiri');
    assert.equal(sendiri({ fokus: 'pmk-55', n: 10, mulai: true }), true, 'tautan Latih di halaman hasil');
    assert.equal(sendiri({ kode: 'E', n: 10, mulai: true }), true);
    // yang memang latihan bersama tidak tersentuh: bendera bersama, room, ulang soal sesi tim, lanjut, sesi yang belum selesai, muat ulang
    for (const p of [{ mulai: true, bersama: 1 }, { mulai: true, room: 1 }, { ids: 'E-001', mulai: true }, { mulai: true, lanjut: 1 }, { atur: 1 }, {}]) assert.equal(sendiri(p), false, JSON.stringify(p));
    assert.equal(LB.mulaiSendiriLangsung({ params: intens, bisaLanjut: true, pulih: false }), false);
    assert.equal(LB.mulaiSendiriLangsung({ params: intens, bisaLanjut: false, pulih: true }), false);
    assert.equal(LB.mulaiSendiriLangsung(null), false);
    assert.ok(vb.includes("if (mulaiSendiriLangsung({ params, bisaLanjut: !!bisaLanjut, pulih: pulihRute })) { const bS = L.siapBersama(UKP.store.get()).bersama; if (bS.aktif) { bS.aktif = false; UKP.store.save(); } }"));
    assert.ok(vb.indexOf('if (mulaiSendiriLangsung({ params') < vb.indexOf('langsungMulai = bolehLangsungMulai('), 'diputuskan sebelum latihan dimulai');
    // pemanggil yang memang meminta latihan bersama membawa benderanya
    assert.ok(baca('js/views-ruang.js').includes('p.bersama = 1;')); assert.ok(vt.includes("UKP.go('latih', { ids: ada.join(','), mulai: true, bersama: 1 });"));
    assert.ok(vb.includes('if (!sudah) { aktifOtomatis = true;'), 'penyalaan oleh pembukaan halaman bersifat sementara');
  });
  it('layar ujian: daftar nomor per bagian, bilah atas dan kepala soal menyebut judul bagian', () => {
    const UKP = buat(); const M = UKP.simulasiTim._murni; const a = M.susunAttempt({ format: 'UPKP' });
    const bg = M.bagianSoal(a);
    assert.deepEqual(polos(bg.map(b => [b.jalur, b.judul, b.idx.length, b.idx[0]])), [['kode-etik', 'Kode Etik', 40, 0], ['standar-profesi', 'Standar Profesi', 12, 40], ['pmk-55', 'PMK 55 Tahun 2026', 20, 52]]);
    assert.equal(new Set(bg.flatMap(b => b.idx)).size, a.soalIds.length, 'tiap soal tepat satu bagian');
    assert.equal(M.bagianSoal(M.susunAttempt({ format: 'kustom', kode: 'E', jumlah: 5 })), null, 'format lain tetap per kelompok');
    for (const t of ["const bagianA = bagianSoal(a);", "const k = bg ? 'bagian:' + bg.jalur : id.split('-')[0];", "(bgKini ? ' · ' + bgKini.judul : so ? ' · ' + so.kode : '')", "bgS.judul + ' · bagian ' + (bagianA.indexOf(bgS) + 1) + ' dari ' + bagianA.length"]) assert.ok(sim.includes(t), t);
  });
  it('kartu Simulasi UPKP: tombol kedua berlabel Ujian tim; Ringkasan tetap punya tombol utama saat sakelar tim menyala', () => {
    assert.match(vf, /class: 'btn fokus-mabar fokus-sim-mabar'[^\n]*'Ujian tim'\)\)/);
    assert.ok(sim.includes("class: 'btn btn-primary btn-lg tim-mulai-ringkas' + (blok ? ' btn-block' : ''), onclick: mulaiTim"));
    assert.ok(sim.includes("cfg.tim && UT ? tombolTim(true) : tombolMulai(true), aturan());")); assert.ok(sim.includes("stickyMulai.replaceChildren(cfg.tim && UT ? tombolTim(false) : tombolMulai(false));"));
  });
  it('cheat sheet di ponsel: label kolom pertama, tanpa label dobel, tautan Daftar isi yang tidak dicetak', () => {
    const UKP = buat(); UKP.h = () => ({}); UKP.icon = () => null; UKP.views = {}; UKP.link = () => ({});
    const ctx = { UKP }; new Function('window', 'globalThis', vf.replace("(typeof window !== 'undefined' ? window : globalThis)", '(window)'))(ctx, ctx);
    const tl = UKP.fokusHalaman.tanpaLabel;
    assert.equal(tl('Pasal 3', 'Pasal'), true); assert.equal(tl('pasal 14 ayat (2)', 'Pasal'), true); assert.equal(tl('1', 'Bab'), false); assert.equal(tl('Wajib', 'Sifat'), false); assert.equal(tl('apa saja', ''), true);
    for (const t of ["'data-tanpa-label': tanpaLabel(sel, kolom[i]) ? '' : null", "class: 'ct-naik'", "onclick: keIsi }, 'Daftar isi')"]) assert.ok(vf.includes(t), t);
    for (const t of ['.ct-tabel tbody th[data-kolom]::before { content: attr(data-kolom) " ";', '.ct-tabel td[data-tanpa-label]::before { content: none; }', '@media print { .ct-naik { display: none !important; } }']) assert.ok(css.includes(t), t);
    // data cheat sheet tidak diubah: label dobel dicegah saat menggambar
    assert.ok(F.jalur.some(j => j.bagian.some(b => b.jenis === 'tabel' && b.baris.some(r => r.some((sel, i) => tl(sel, b.kolom[i]) && String(b.kolom[i] || '').trim())))), 'ada sel yang diawali nama kolomnya');
  });
  it('saringan Latih berfokus jalur: chip Fokus di lebar sempit dan pilihan Kelompok menyebut jalur', () => {
    for (const t of ["class: 'chip-row latih-chip latih-fokus-hp'", "onclick: () => hapusSaring({ fokus: '' }) }, L.fokus.label(f.fokus)", "'Semua soal ' + jalurF(f.fokus).judul"]) assert.ok(vb.includes(t), t);
    assert.ok(css.includes('@media (min-width: 1280px) { .page > .latih-fokus-hp { display: none; } }'));
  });
  it('waktu: Beranda dan pilihan Seperti ujian memakai menit Ujian Profesi', () => {
    const UKP = buat(); const FK = UKP.belajar.fokus;
    assert.equal(FK.detikPerSoal(), 72, '120 menit untuk 100 soal');
    const vh = baca('js/views-home.js');
    assert.ok(vh.includes('const menitSim = ujProfesi ? ujProfesi.menit : fmt.menit;')); assert.ok(vh.includes("(menitSim ? menitSim + ' menit. ' : '') + laptop"));
    for (const t of ["'Seperti ujian = perkiraan waktu Ujian Profesi: ' + ujP.menit + ' menit untuk ' + ujP.n + ' soal.'", 'detikUjian: tempoFokus,', "if (!tl && peserta && tb.mode === 'ujian' && tempoFokus()) tb.detik = tempoFokus();"]) assert.ok(vb.includes(t), t);
  });
  it('gaya: judul topik di hasil boleh tiga baris di ponsel; tombol kartu jalur dan pilihan ukuran tidak patah', () => {
    assert.match(css, /@media screen and \(max-width: 599px\) \{\s*\/\*[^*]*\*\/\s*\.halaman-hasil \.daftar-skor \.baris-skor \.judul \{[^}]*-webkit-line-clamp: 3; white-space: normal;/);
    assert.ok(css.includes('.upkp-ukuran button { white-space: nowrap; }'));
    assert.ok(css.includes('.fokus-kartu .fokus-aksi .btn { padding-inline: var(--v10-j-2);'));
  });
  it('berkas yang diubah tanpa tanda pisah panjang dan tanda panah pada baris baru bertanda v10.4.0', () => {
    for (const b of ['js/views-simulasi.js', 'js/views-belajar.js', 'js/views-tim.js', 'js/learn.js', 'js/tim.js', 'js/views-home.js', 'js/views-ruang.js', 'css/app.css'])
      for (const baris of baca(b).split('\n')) if (baris.includes('v10.4.0') && /^\s*(\/\/|\/\*)/.test(baris)) assert.doesNotMatch(baris, TERLARANG, b + ': ' + baris.slice(0, 80));
  });
});
