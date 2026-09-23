# Jelajah Kampung

Prototipe frontend interaktif untuk tinjauan klien. Bahasa Indonesia; konten menggunakan data dummy tanpa penanda demo di antarmuka sesuai arahan klien. Nama kampung, penduduk, pengelola, serta narasi adalah fiktif; koordinat adalah titik perkiraan regional, bukan hasil survei. Foto Unsplash hanya ilustrasi, bukan dokumentasi lokasi.

## Jalankan

```sh
npm install
npm run dev
```

Buka alamat localhost yang ditampilkan Vite. Build: `npm run build`. Pratinjau build: `npm run preview`.

## Cakupan

- Beranda, daftar dan profil kampung, biodiversitas, wisata, produk, cerita/kegiatan, tentang program.
- Filter kategori/wilayah, pencarian, peta Leaflet, detail terkait, galeri, dan dialog kontak.
- Navigasi hash mendukung refresh dan tombol kembali browser tanpa konfigurasi server tambahan.
- React, Vite, Motion, Lucide, dan Leaflet. Tidak ada backend, admin, transaksi, pengiriman pesan, atau pengaduan aktif.
- Foto Unsplash, Google Fonts, dan peta OpenStreetMap memerlukan internet. Daftar kampung tetap tersedia apabila tile peta gagal dimuat.

Terdapat 6 entri per kategori. Fokus wilayah: Kabupaten Sorong, Raja Ampat, Tambrauw, dan Sorong Selatan. Kontak memakai domain example.com dan nomor nonoperasional. Referensi administratif: https://papuabaratdayaprov.go.id/page/59/index.html.

Konten contoh terpusat di `src/data.js`. Warna, tata letak, dan breakpoint ada di `src/styles.css`. Sebelum publikasi, ganti materi contoh, verifikasi data, persetujuan kontak, dan hak penggunaan dokumentasi resmi. Halaman saat ini memakai `noindex`.

## Verifikasi

```sh
npm run build
npx playwright test
```

Pengujian browser membutuhkan Chromium Playwright (`npx playwright install chromium`).
