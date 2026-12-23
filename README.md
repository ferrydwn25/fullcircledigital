# Landing Page FullCircle Digital

Landing page statis FullCircle Digital (PT Lingkaran Penuh Sejahtera, Cirebon).
HTML/CSS/JS murni, tanpa build step dan tanpa framework. Tinggal deploy.

## Struktur file

```
landing-page-fullcircle-v2/
├── index.html          Halaman utama (semua section)
├── styles.css          Seluruh styling (design token di :root paling atas)
├── main.js             Form konsultasi -> penyusun pesan WhatsApp + konfigurasi nomor WA
├── README.md           File ini
└── assets/
    ├── logos/          Logo brand portofolio (JNE, Amorenza, Mureeskin, Scentnice, Lutte, Glowthinc, Rusteline, Zealin)
    └── works/          Foto & gambar karya asli (dashboard, kampanye brand, foto produk, dll)
```

Section halaman: Hero, strip brand, Pain Points UMKM, Kenapa FullCircle,
Digital Marketing, Photo & Video Event, Untuk Siapa, Cara Kerja, Portofolio
(rekam jejak + galeri kategori karya dengan link Google Drive), Paket,
FAQ, Form Konsultasi, Footer.

## Deploy ke Vercel

Pilih salah satu:

1. **Drag & drop (paling cepat)**
   - Buka https://vercel.com/new , login.
   - Seret folder `landing-page-fullcircle-v2` ke halaman import, atau pakai
     Vercel Drop: https://vercel.com/drop
   - Framework preset: **Other**. Build command & output directory: kosongkan
     (situs statis, file disajikan apa adanya).

2. **CLI**
   ```bash
   cd landing-page-fullcircle-v2
   npx vercel        # preview
   npx vercel --prod # production
   ```

3. **Import repo GitHub** (lihat bagian GitHub di bawah), lalu di Vercel pilih
   repo tersebut. Setiap push ke branch `main` otomatis ter-deploy.

## Push ke GitHub

```bash
cd landing-page-fullcircle-v2
git init
git add .
git commit -m "Landing page FullCircle Digital v2"
git branch -M main
git remote add origin https://github.com/<username>/<nama-repo>.git
git push -u origin main
```

## Mengganti nomor WhatsApp resmi

1. Buka `main.js`, di bagian paling atas ada konfigurasi:
   ```js
   const WA_NUMBER = ""; // TODO: isi nomor WA resmi FullCircle
   ```
2. Isi dengan nomor format internasional tanpa tanda `+` dan tanpa spasi,
   contoh: `const WA_NUMBER = "6281234567890";`
3. Deploy ulang. Setelah terisi, form konsultasi akan menampilkan tombol
   **Kirim via WhatsApp** yang membuka chat dengan pesan yang sudah tersusun.
   Selama kosong, form hanya menampilkan pesan + tombol **Salin pesan**.

## Mengganti harga paket (nanti, setelah rate card final)

Harga paket Starter / Growth / Full Activation sengaja **belum dipasang**
karena rate card belum final. Untuk menambahkannya:

1. Buka `index.html`, cari section dengan `id="paket"`.
2. Di setiap `<article class="plan">`, tambahkan elemen harga setelah
   `<p class="plan-for">…</p>`, contoh:
   ```html
   <p class="plan-price">Mulai Rp X.XXX.XXX<span>/bulan</span></p>
   ```
3. Tambahkan styling `.plan-price` di `styles.css` bila perlu (gunakan token
   warna/font yang sudah ada di `:root`).

## Catatan

- Font memakai Google Fonts (Space Grotesk + Archivo), dimuat dari CDN.
  Semua gambar bersifat lokal di `assets/`, tidak ada hotlink.
- Halaman tetap terbaca penuh tanpa JavaScript; JS hanya untuk form
  konsultasi dan tahun otomatis di footer.
- Portofolio dibingkai sebagai "Rekam Jejak di Balik FullCircle Digital"
  (pengalaman tim sebelum/di luar agensi) dan tidak memakai foto pribadi.
