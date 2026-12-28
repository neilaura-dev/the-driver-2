/* td2_compat.js — Stub ringan tanpa beban untuk modul lama (Travel, Kedai Kopi, Bisnis) yang tidak diadopsi di The Driver 2.
   Fokus The Driver 2: Ojek Online (Gojek/Grab Mode Lengkap) & Kurir Paket Ekspedisi (SPX, J&T, JNE, SiCepat, Anteraja, Ninja, IDX, PosAja!). */
(function (g) {
  'use strict';
  var noop = function () {};
  var ret0 = function () { return 0; };
  var retNull = function () { return null; };
  var retFalse = function () { return false; };
  var retArr = function () { return []; };
  var retOff = function () { return 'Fitur ini tidak diaktifkan di The Driver 2 (fokus Ojol & Kurir Ekspedisi).'; };

  if (!g.KK_JUAL) {
    g.KK_JUAL = {
      hariBaru: function () {
        return { dilayani: 0, pergi: 0, omzetTunai: 0, omzetQris: 0, omzetTransfer: 0, omzetOjol: 0, hpp: 0, mdr: 0, komisi: 0, ongkir: 0, kurir: 0, refund: 0, terbuang: 0, belanja: 0, listrik: 0, bensin: 0, bengkel: 0, makan: 0, pribadi: 0, ojek: 0, mobil: 0, travel: 0, rental: 0, rentalPs: 0, antar: 0, menu: {} };
      },
      antre: retArr, semua: retArr, depan: retNull, kosongkan: noop, bersihkan: noop, tutup: noop, langkah: retArr, layani: retNull
    };
  }
  if (!g.KK_STOK) {
    g.KK_STOK = {
      TEMPAT: {}, UHT_TAHAN_HARI: 7,
      siapkan: function (S) { S.stok = S.stok || {}; return S; },
      menipis: retArr, bahanDijual: retArr, perubahan: retArr, hitung: ret0, harga: ret0,
      kurangResep: retArr, pakaiResep: noop, beli: retOff, bayarSales: retOff, salesMampir: retFalse,
      namaTempat: function () { return ''; }, sisaTeks: function () { return ''; }, sore: retArr
    };
  }
  if (!g.KK_ANTAR) {
    g.KK_ANTAR = {
      siapkan: function (S) { S.pesanan = S.pesanan || []; S.payout = S.payout || []; S.platform = S.platform || {}; return S; },
      aktif: retArr, jalan: retArr, gantiHari: retArr, jumlahGelas: ret0, nilaiMenu: ret0, tarifKurir: ret0,
      cari: retNull, itemBerikut: retNull, menuDari: retNull, namaPlatform: function () { return ''; },
      terima: retOff, tolak: retOff, daftar: retOff, putus: retOff, aturMarkup: retOff, antarSendiri: retOff, pakaiKurir: retOff,
      itemSiap: noop, waktu: ret0
    };
  }
  if (!g.KK_STAF) {
    g.KK_STAF = {
      BIAYA_KURSUS: 0, BIAYA_LOWONGAN: 0, PATOKAN_UMKM: 0, TUGAS: [],
      siapkan: function (S) { S.staf = S.staf || []; return S; },
      ada: retFalse, hadir: retArr, biayaHarian: ret0, totalTunggakanGaji: ret0, maksHariTunggakan: ret0,
      cari: retNull, punyaTugas: retFalse, masuk: retArr, kerja: retArr, gantiHari: retArr,
      umk: function () { return 3400000; }, kelasUsaha: function () { return { nama: 'Driver' }; }, usiaKaryawan: function () { return 24; },
      terima: retOff, tolak: retOff, pecat: retOff, kursus: retOff, pasangLowongan: retOff, bayarTunggakanGaji: retOff,
      aturGaji: noop, aturJam: noop, aturLibur: noop, aturSif: noop, aturTarget: noop, aturTugas: noop, aturTunjangan: noop,
      bisnis: { cariSemua: retNull, pastikanDaftar: retArr, totalGajiBulan: ret0, daftarPelamar: retArr }
    };
  }
  if (!g.KK_USAHA) {
    g.KK_USAHA = {
      ALAT: {}, LOKASI: { pasar: { nama: 'Pusat Kota', ket: '' } },
      TEMPAT: [{ nama: 'Mode Driver', kursi: 0, listrik: 'token', ramai: 1, sewaBulan: 0 }],
      siapkan: function (S) { S.usaha = S.usaha || { tier: 0, lokasi: 'pasar', berhentiSewa: true, kwh: 20, padam: false, alat: {}, cabang: [] }; S.usaha.berhentiSewa = true; return S; },
      tempat: function () { return { nama: 'Mode Driver', kursi: 0, listrik: 'token', ramai: 1, sewaBulan: 0 }; },
      sewaBulan: ret0, sewaTahun: ret0, hargaKontainer: ret0, hargaLahan: ret0, hppResep: ret0, bonusRasa: ret0,
      punya: retFalse, bisaEspresso: retFalse, listrikNyala: function () { return true; }, menuDijual: retFalse,
      suasana: function () { return 1; }, namaUsul: function () { return ''; }, susunResep: retArr, perkiraanBintang: function () { return {}; },
      token: function (S, n) { var k = (n || 20000) / 1445; return { kwh: k, bayar: (n || 20000) + 2400 }; },
      beliToken: function (S, n, meter) {
        if (!S || !S.rumah) return 'Meteran rumah tidak siap.';
        var b = Math.round((n || 20000) + 2400);
        if (g.KK_UANG && g.KK_UANG.bayarPilihan) {
          var r = g.KK_UANG.bayarPilihan(S, b, 'Beli token listrik PLN', S._metodeBayar || 'bank');
          if (r !== true) return 'Saldo tidak cukup untuk beli token listrik.';
        } else if (S.bank && S.bank.saldo >= b) { S.bank.saldo -= b; }
        else return 'Saldo tidak cukup untuk beli token listrik.';
        var kwh = Math.round(((n || 20000) / 1444.7) * 10) / 10;
        S.rumah.kwh = (S.rumah.kwh || 0) + kwh; S.rumah.padam = false;
        return { ok: true, kwh: kwh, bayar: b };
      },
      aturBerhentiSewa: retOff, aturMenuAktif: retOff, beliAlat: retOff, beliKontainer: retOff, beliLahan: retOff,
      bukaCabang: retOff, hapusMenu: retOff, naikKelas: retOff, sewaRuko2Lantai: retOff, sewaRukoLangsung: retOff, simpanMenu: retOff
    };
  }
  if (!g.KK_TRAVEL) {
    g.KK_TRAVEL = {
      JADWAL_POOL: [], MAKS_SUPIR: 0,
      siapkan: function (S) { S.travel = S.travel || { aktif: false, hariIni: { trip: 0, bersih: 0 }, total: { trip: 0, bersih: 0 }, supir: [] }; S.travel.aktif = false; return S; },
      fase: retNull, infoKabin: retNull, infoPool: retNull, infoJadwalPool: retNull, infoSurge: retNull, infoEceran: retNull,
      infoNegaraKota: retNull, infoNegaraSupir: retNull, estimasi: retNull, estimasiRawatMassal: retNull, rencana: retNull,
      bisaMulai: retOff, mulai: retOff, berangkat: retOff, jemput: retOff, pilihTujuan: retOff, jalan: retArr, gantiHari: retArr,
      prosesSupirSiang: retArr, daftarMobilPenumpang: retArr, daftarKeluargaIkut: retArr, daftarCalonSupirGanti: retArr,
      ringkasanArmada: function () { return { total: 0, aktif: 0 }; },
      totalQrisSupir: ret0, saldoQrisSupir: ret0, danaKas: ret0, kursi: ret0, kursiDasar: ret0, maksEkstraSepaket: ret0,
      rekomendasiGajiSupir: ret0, kepuasanSupir: function () { return 100; },
      bisaTerimaSepaket: retFalse, bolehKhusus: retFalse, minPnpBelumTerpenuhi: retFalse, pendampingAktif: retNull,
      mobilUntukSupir: retNull, ruteUntukSupir: retNull, fmtLok: function () { return ''; },
      aturJendela: noop, aturPool: noop, aturSupir: noop, bayarKasTravel: retOff, gantiSupirJalan: retOff,
      geserJendela: noop, isiBensin: retOff, isiEceran: retOff, isiKasTravel: retOff, istirahat: retOff,
      jawabEventJalan: noop, panggilDerek: retOff, pecatSupir: retOff, pilihSupirGanti: retOff,
      rawatMassalArmada: retOff, rekrutSupir: retOff, segarUdaraKabin: noop, selesaiParkir: noop,
      setGigi: noop, setModeAcKabin: noop, sinkronMobilSupir: noop, tarikKasTravel: retOff, tarikQrisSupir: retOff,
      terimaRombonganSepaket: retOff, tidurDiKapal: retOff, toggleAcKabin: noop, togglePendamping: noop,
      ubahNamaPO: retOff, ubahSuhuAcKabin: noop, ubahTarif: retOff, upgradePool: retOff
    };
  }
})(typeof window !== 'undefined' ? window : this);
