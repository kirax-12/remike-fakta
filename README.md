# Fakta Hari Ini (remike-fakta)

Aplikasi web fakta harian berbahasa Indonesia: satu fakta terkurasi tampil sebagai
"Fakta Hari Ini" setiap tanggal berganti, ditambah arsip fakta yang bisa dijelajahi
per kategori, disimpan, dan disalin. Konsep pendamping kanal YouTube fakta **Hamud** —
mekanik simpannya memang disengaja jadi pusat pengalaman, meniru kebiasaan penonton
menyimpan konten fakta untuk dibaca lagi.

## Fitur

- **Fakta Hari Ini** — dipilih secara deterministik dari tanggal (hash tanggal lokal),
  jadi semua pengunjung melihat fakta yang sama pada hari yang sama, dan berganti
  otomatis keesokan harinya.
- **Jelajah per kategori** — Sains, Alam, Tubuh, Antariksa, Sejarah, Teknologi.
- **Fakta acak** — tombol untuk memunculkan fakta di luar jadwal harian.
- **Simpan / Tersimpan** — tombol ☆ Simpan di setiap kartu menyimpan fakta ke
  `localStorage`; tampilan "Tersimpan" mengumpulkan semuanya, lengkap dengan
  penghitung jumlah simpanan.
- **Salin fakta** — menyalin judul + isi fakta ke clipboard, dengan umpan balik visual.
- **27 fakta terkurasi** — hanya fakta mapan dan tidak kontroversial. Kolom sumber
  (NASA, Smithsonian, USGS, dll.) hanya ditulis bila faktanya memang terdokumentasi
  di otoritas tersebut; tidak ada sitasi karangan dan tidak ada klaim medis.

## Teknologi

- Vanilla JavaScript (ES modules, tanpa framework)
- Vite 7 sebagai dev server dan bundler
- CSS murni — gaya editorial majalah: kertas hangat, tipografi serif untuk judul,
  satu warna aksen
- `localStorage` untuk simpanan, Clipboard API untuk menyalin

## Cara menjalankan

```bash
npm install
npm run dev      # server pengembangan
npm run build    # build produksi ke dist/
npm run check    # validasi dataset (jumlah per kategori, field kosong, duplikat)
```

## Struktur

```
src/
  facts.js   — dataset fakta + daftar kategori
  main.js    — logika aplikasi (render, filter, simpan, salin, acak)
  style.css  — seluruh gaya
scripts/
  check-facts.mjs — skrip validasi dataset
```

## Catatan kurasi

Fakta-fakta di `src/facts.js` dipilih dari pengetahuan mapan yang terdokumentasi luas
(buku teks dan lembaga seperti NASA, Smithsonian, USGS, American Heart Association).
Angka yang meragukan atau sering dibesar-besarkan sengaja tidak dimasukkan. Jika ragu
pada sebuah fakta, lebih baik fakta itu tidak tayang daripada tayang dengan sitasi palsu.

---

Dibuat oleh **Remike Dev (Wiranata Sutoyo)**.
