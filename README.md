# Jelajah Kampung — website publik

Website publik React/Vite terpisah dari Content Studio Next.js di ../ffi-kampungwebsite-cms.

## Menjalankan

npm install lalu npm run dev. Buka http://localhost:5173. Set VITE_CMS_URL=http://localhost:3000 di .env.local untuk membaca konten published dari CMS. Bila variabel tidak diatur, aplikasi memakai public/demo-content.json sebagai snapshot presentasi mandiri. API yang dikonfigurasi namun gagal akan menampilkan pesan gagal dan tombol coba lagi, bukan mengganti diam-diam dengan konten lama.

## Cakupan

English sebagai bahasa awal, Indonesia sebagai pilihan. Navigasi: Villages, Map, Stories, About. Kampung menjadi pusat narasi: kelompok, biodiversitas, produk opsional, wisata opsional, galeri, kontak, akses perjalanan, dan tautan eksternal. Bagian kosong disembunyikan. Konten CMS harus berupa teks, bukan HTML.

Pencarian teks tersedia pada daftar dan dalam kampung. Cerita memiliki pencarian, kampung, tanggal, bulan, dan tahun. Pengaturan ukuran teks, font, dan tema disimpan pada perangkat pengguna.

Peta Leaflet memakai OpenStreetMap. Tombol lokasi meminta izin browser; posisi hanya dipakai di browser untuk jarak garis lurus dan tidak disimpan ke CMS. Garis putus-putus bukan rute perjalanan. Akses lintas pulau perlu jadwal dan jalur terverifikasi dari pengelola. Rute jalan otomatis belum diintegrasikan.

Data presentasi enam kampung bersifat fiktif. Data 26 kampung FFI belum diimpor. Foto Unsplash ilustratif. Jangan gunakan koordinat presentasi untuk perjalanan nyata.

## Pemeriksaan

npm run build dan npx playwright test. Tes integrasi memerlukan CMS lokal berisi data presentasi. Tidak ada kredensial database pada frontend. Upload foto belum disediakan; editor CMS menggunakan URL media.
