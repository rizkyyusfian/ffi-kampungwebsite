# Jelajah Kampung — website publik

Website publik React/Vite terpisah dari Content Studio Next.js di ../ffi-kampungwebsite-cms.

## Menjalankan

npm install lalu npm run dev. Buka http://localhost:5173. Set VITE_CMS_URL=http://localhost:3000 di .env.local untuk membaca konten published dari CMS. Bila variabel tidak diatur, aplikasi memakai CMS lokal di port 3000. Di produksi, isi `VITE_CMS_URL` dengan URL HTTPS CMS sebelum build. Beranda tampil saat request berlangsung dan browser memakai salinan terakhir yang berumur maksimal lima menit selama CMS diperiksa ulang. Profil tanpa koordinat tetap masuk daftar, dan peta hanya menempatkan pin pada koordinat valid.

## Cakupan

English sebagai bahasa awal, Indonesia sebagai pilihan. Navigasi: Villages, Map, Stories, About. Kampung menjadi pusat narasi: kelompok, biodiversitas, produk opsional, wisata opsional, galeri, kontak, akses perjalanan, dan tautan eksternal. Bagian kosong disembunyikan. Konten CMS harus berupa teks, bukan HTML.

Pencarian teks tersedia pada daftar dan dalam kampung. Cerita memiliki pencarian, kampung, tanggal, bulan, dan tahun. Pengaturan ukuran teks, font, dan tema disimpan pada perangkat pengguna.

Peta Leaflet memakai OpenStreetMap. Tombol lokasi meminta izin browser untuk menghitung jarak garis lurus. Tombol Cari rute darat mengirim koordinat ke layanan OSRM FOSSGIS. Peta membaca titik dermaga, jadwal, operator, dan jejak laut terverifikasi dari segmen Akses perjalanan di CMS. Untuk satu transfer kapal, rute darat dapat dihitung sebelum dan sesudah penyeberangan. Jalur laut digambar jika jejak terverifikasi tersedia.

## Pemeriksaan

npm run build dan npx playwright test. Tes browser memakai fixture lokal di tests/fixtures. Database diakses melalui API CMS.
