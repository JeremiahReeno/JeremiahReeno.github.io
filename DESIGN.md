# DESIGN.md: Portofolio Jeremiah Reeno

Arah desain untuk https://jeremiahreeno.github.io/. Status: **diterapkan sebagian**. Warna, tekstur (alpha 0.1), radius, link bergaris bawah, penghapusan konstelasi sudah masuk. Denyut titik "sekarang" (`tl-pulse`) dipertahankan atas permintaan pemilik. Bobot huruf, skala huruf, skala jarak, serta aturan bayangan dan blur belum.

## Design Read

Portofolio mahasiswa Sistem Informasi untuk perekrut magang, gaya "map arsip": tenang, rapi, mudah dipindai, dengan satu motif khas (amplop, stempel, segel).

Dial: **ENERGY 2 / RHYTHM 2 / MOTION 2**

Target pembaca punya waktu singkat. Dalam sekali gulir mereka harus menemukan nama, peran, bukti (proyek dan sertifikat), dan cara menghubungi.

## Audit desain saat ini

Yang sudah baik dan dipertahankan:

- Warna polos, tanpa gradasi sebagai warna utama.
- Satu font: Plus Jakarta Sans.
- Motif amplop untuk folder Proyek dan Sertifikat. Ini identitas terkuat situs.
- Dua tema, dua bahasa, dukungan `prefers-reduced-motion`.

Yang membuat situs terlihat generik:

| Temuan | Alasan | Tindakan |
|---|---|---|
| Latar navy dengan biru elektrik dan biru langit | Kombinasi bawaan situs "tech" | Ganti ke palet di bawah |
| Latar titik dan garis (konstelasi) di hero | Tekstur bawaan, tidak berhubungan dengan isi | Hapus `stars()` dan canvas `#stars` |
| Radius bermacam-macam: 6 sampai 28px dan 999px | Tidak ada hierarki bentuk | Pakai tiga nilai saja |

## Palet: Hitam & Tulang

Putih tulang seperti kertas, tinta hampir hitam, merah segel untuk momen penting. Sertifikat dan screenshot proyek menjadi satu-satunya sumber warna lain.

| Token | Terang | Gelap | Dipakai untuk |
|---|---|---|---|
| `--bg` | `#EEEAE0` | `#11100E` | Latar halaman |
| `--surface` | `#F8F6F0` | `#1B1916` | Kartu, dialog |
| `--text` | `#151412` | `#ECE7DB` | Judul dan isi |
| `--muted` | `#54514A` | `#ADA79A` | Keterangan |
| `--line` | `#D8D2C4` | `#2F2C26` | Pemisah dekoratif |
| `--line-control` | `#7E7A70` | `#6E6A61` | Garis tombol dan kontrol |
| `--accent` | `#151412` | `#ECE7DB` | Tombol utama, link, fokus |
| `--on-accent` | `#F8F6F0` | `#11100E` | Teks di atas aksen |
| `--seal` | `#93281D` | `#E58A7C` | Segel amplop, stempel, "Peserta Terbaik" |
| `--on-seal` | `#FFFFFF` | `#210A06` | Teks di atas segel |

Kontras terukur (rumus WCAG 2.x, nilai terendah dari latar `--bg` dan `--surface`, tanpa tekstur):

| Pasangan | Terang | Gelap | Minimum |
|---|---|---|---|
| `--text` dan `--accent` sebagai teks | 15.32 | 14.22 | 4.5 |
| `--muted` | 6.59 | 7.33 | 4.5 |
| `--on-accent` di `--accent` | 17.04 | 15.41 | 4.5 |
| `--seal` sebagai teks | 6.82 | 6.90 | 4.5 |
| `--on-seal` di `--seal` | 8.20 | 7.43 | 4.5 |
| `--line-control` | 3.56 | 3.26 | 3.0 |

Aturan pakai:

- Hitam dan tulang mengisi hampir seluruh halaman.
- Link sewarna teks, jadi link di dalam paragraf wajib bergaris bawah.
- Merah segel maksimal dua tempat per layar. Tidak dipakai untuk tombol atau link.
- Tidak ada gradasi, glow, atau warna tambahan.

## Tekstur kertas

Alasan: serat kertas menyambung dengan motif amplop dan sertifikat.

- Hanya pada `--bg` di tema terang.
- Tidak di kartu, foto, sertifikat, screenshot, atau tema gelap.
- Sangat tipis (alpha noise sekitar 0.16 atau kurang), gambar statis, tanpa animasi.
- Dibuat dengan SVG `feTurbulence` sebagai `background-image`, tanpa file tambahan.
- Cek ulang kontras `--muted` di layar asli setelah tekstur dipasang.

## Tipografi

- Keluarga: Plus Jakarta Sans. Dipertahankan karena dirancang untuk Jakarta dan mudah dibaca.
- Bobot: 400 isi, 600 label dan tombol, 800 judul. Hindari 500 dan 700.
- Skala: 14, 16, 20, 28, 40, 64px. Nama di hero boleh `clamp(3.4rem, 13vw, 9.5rem)`.
- Lebar paragraf maksimal 65 karakter.
- Label memakai huruf kapital biasa, tanpa huruf renggang.

## Bentuk dan kedalaman

- Radius: 6px untuk tag dan gambar kecil, 10px untuk tombol dan input, 16px untuk kartu dan dialog. Lingkaran hanya untuk segel, titik timeline, dan ikon sosial.
- Bayangan hanya untuk isi amplop yang keluar dan layar mockup. Kartu lain datar dengan garis.
- Blur hanya di navigasi setelah digulir.

## Layout

- Lebar konten 1160px, jarak tepi 16px di ponsel.
- Skala jarak: 8, 12, 16, 24, 40, 64, 104px.
- Tiap section punya komposisi sendiri: hero tipografi besar, tentang (foto dan teks), keahlian (daftar), riwayat (timeline dua kolom), portofolio (amplop), kontak (satu blok).
- Hero tanpa badge di atas nama dan tanpa ilustrasi.

## Motif

- Amplop, segel, dan stempel hanya muncul di folder Portofolio dan penanda prestasi.
- Gambar yang tampil adalah bukti asli: foto, layar proyek, sertifikat.
- Tidak ada ikon dekoratif dan emoji.

## Motion

- Reveal sekali per section, 600ms, tanpa pengulangan.
- Titik timeline "sekarang" berdenyut. Ini satu-satunya animasi berulang.
- Garis timeline mengikuti scroll.
- Amplop membuka saat hover dan fokus keyboard.
- Semua mati saat `prefers-reduced-motion`.

## Alternatif palet (tidak dipilih)

| Nama | Latar terang / gelap | Teks | Aksen terang / gelap | Aksen kedua | Catatan |
|---|---|---|---|---|---|
| Hijau Arsip | `#F2F4F0` / `#121614` | `#16201B` / `#E8ECE8` | `#1F5C46` / `#82C4A2` | `#AD3426` / `#EC8774` | Usulan pertama. |
| Zamrud & Kuningan | `#F5F5F2` / `#0D1512` | `#14201C` / `#EDEBE3` | `#0F4A3C` / `#CDB27A` | `#795A1E` / `#8CC3AD` | Elegan dan segar. Kuningan warna polos. |
| Tinta Pulpen | `#F4F5F7` / `#131419` | `#14171F` / `#E9EAF0` | `#26408F` / `#A9B8F0` | `#F2C230` | Paling dekat dengan situs sekarang. Kuning hanya sebagai latar di belakang teks gelap, kontrasnya 1.54 di latar terang. |
| Grafit Jingga | `#F4F4F2` / `#141413` | `#191917` / `#ECECE8` | `#191917` / `#ECECE8` | `#C2410C` / `#F08A4B` | Paling netral, karya jadi pusat perhatian. |

## Sebelum diterapkan

Cek ulang di kedua tema: ponsel 375px, navigasi keyboard, popup CV, dan tampilan sertifikat di atas latar baru. Sesuaikan juga `--env-*`, `theme-color`, `favicon.svg`, dan `og-image.jpg`.
