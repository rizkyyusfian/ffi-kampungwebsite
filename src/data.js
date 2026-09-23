// Fictional demo records and approximate regional points; not surveyed village locations.
// Reserved example.com contacts are intentionally non-operational.
export const photos = {
  "coast": "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1800&q=85",
  "sea": "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1100&q=80",
  "forest": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=80",
  "hills": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1100&q=80",
  "bird": "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1000&q=80",
  "coffee": "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=80"
};

export const regions = [
  "Kabupaten Sorong",
  "Raja Ampat",
  "Tambrauw",
  "Sorong Selatan"
];

export const regionBounds = {
  "Kabupaten Sorong": [
    [
      -1.55,
      131.05
    ],
    [
      -0.7,
      131.95
    ]
  ],
  "Raja Ampat": [
    [
      -1.05,
      130.15
    ],
    [
      0.1,
      131.3
    ]
  ],
  "Tambrauw": [
    [
      -0.9,
      132.05
    ],
    [
      -0.15,
      133
    ]
  ],
  "Sorong Selatan": [
    [
      -2.2,
      131.8
    ],
    [
      -1.2,
      132.55
    ]
  ]
};

export const mapBounds = [
  [
    -2.35,
    129.85
  ],
  [
    0.2,
    133.15
  ]
];

export const generalContact = {
  "name": "Sekretariat Jelajah Kampung",
  "role": "Pusat informasi & kemitraan",
  "email": "halo@example.com",
  "phone": "+62 000 0000 0000",
  "hours": "Senin–Jumat, 08.00–16.00 WIT"
};

export const villages = [
  {
    "id": "pesisir",
    "name": "Kampung Pesisir",
    "region": "Raja Ampat",
    "kind": "Pesisir & laut",
    "image": "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1800&q=85",
    "coordinates": [
      -0.45,
      130.72
    ],
    "intro": "Di antara laut yang luas dan kehidupan yang dekat.",
    "description": "Rumah-rumah kayu menghadap perairan tenang, tempat perahu kembali membawa hasil tangkapan pagi. Masyarakat mengelola perjalanan pesisir, menjaga pantai, dan memperkenalkan kehidupan bahari kepada pengunjung.",
    "tags": [
      "Wisata bahari",
      "Ekosistem pesisir",
      "Usaha masyarakat"
    ],
    "population": 428,
    "access": "Perahu dari Waisai menuju dermaga kampung.",
    "manager": "Maya Lestari",
    "contact": {
      "name": "Maya Lestari",
      "role": "Koordinator pengelola kampung",
      "email": "pesisir@example.com",
      "phone": "+62 000 0000 0000",
      "hours": "Senin–Sabtu, 08.00–17.00 WIT"
    }
  },
  {
    "id": "rimba",
    "name": "Kampung Rimba",
    "region": "Kabupaten Sorong",
    "kind": "Hutan & kehidupan",
    "image": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=80",
    "coordinates": [
      -0.96,
      131.52
    ],
    "intro": "Mengenal hutan dari mereka yang menjaganya.",
    "description": "Jalur setapak menghubungkan kebun keluarga dengan hutan di sekitar kampung. Pemandu lokal mengajak pengunjung mengenal tumbuhan, mendengarkan burung, dan belajar merawat sumber air.",
    "tags": [
      "Jelajah hutan",
      "Flora & fauna",
      "Pembibitan"
    ],
    "population": 356,
    "access": "Jalur darat dari Aimas, dilanjutkan jalan kaki bersama pemandu.",
    "manager": "Daniel Pratama",
    "contact": {
      "name": "Daniel Pratama",
      "role": "Koordinator pengelola kampung",
      "email": "rimba@example.com",
      "phone": "+62 000 0000 0000",
      "hours": "Senin–Sabtu, 08.00–17.00 WIT"
    }
  },
  {
    "id": "bukit",
    "name": "Kampung Bukit",
    "region": "Tambrauw",
    "kind": "Bentang alam & kebun",
    "image": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1100&q=80",
    "coordinates": [
      -0.61,
      132.49
    ],
    "intro": "Cerita tumbuh di setiap sudut kebun.",
    "description": "Kebun campuran tumbuh di lereng yang sejuk. Kelompok tani merawat tanaman pangan dan pohon peneduh, sambil berbagi cerita tentang musim panen dan cara mengolah hasil kebun.",
    "tags": [
      "Agroforestri",
      "Produk lokal",
      "Bentang alam"
    ],
    "population": 284,
    "access": "Jalur darat dari Fef menuju kawasan perbukitan.",
    "manager": "Yohana Permata",
    "contact": {
      "name": "Yohana Permata",
      "role": "Koordinator pengelola kampung",
      "email": "bukit@example.com",
      "phone": "+62 000 0000 0000",
      "hours": "Senin–Sabtu, 08.00–17.00 WIT"
    }
  },
  {
    "id": "mangrove",
    "name": "Kampung Mangrove",
    "region": "Sorong Selatan",
    "kind": "Pesisir & laut",
    "image": "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1100&q=80",
    "coordinates": [
      -1.68,
      132.03
    ],
    "intro": "Akar yang menjaga tepian, masyarakat yang menjaga kehidupan.",
    "tags": [
      "Mangrove",
      "Pangan lokal",
      "Wisata sungai"
    ],
    "description": "Perjalanan sungai membuka pemandangan hutan mangrove dan rumah di tepian air. Warga mengembangkan pembibitan, olahan sagu, dan tur perahu yang memperkenalkan ekosistem muara.",
    "population": 512,
    "access": "Dari Teminabuan menuju dermaga kampung dengan perahu sungai.",
    "manager": "Samuel Wijaya",
    "contact": {
      "name": "Samuel Wijaya",
      "role": "Koordinator pengelola kampung",
      "email": "mangrove@example.com",
      "phone": "+62 000 0000 0000",
      "hours": "Senin–Sabtu, 08.00–17.00 WIT"
    }
  },
  {
    "id": "teluk",
    "name": "Kampung Teluk",
    "region": "Raja Ampat",
    "kind": "Pesisir & laut",
    "image": "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1800&q=85",
    "coordinates": [
      -0.26,
      130.95
    ],
    "intro": "Perairan teduh, sambutan yang hangat.",
    "tags": [
      "Tur perahu",
      "Kerajinan",
      "Kuliner pesisir"
    ],
    "description": "Teluk menjadi tempat bertemu nelayan, perajin, dan pengunjung. Aktivitas kampung mengikuti irama pasang surut, dari menyiapkan perahu hingga berbagi hidangan hasil laut.",
    "population": 319,
    "access": "Perahu dari Waisai melalui jalur teluk.",
    "manager": "Lina Maharani",
    "contact": {
      "name": "Lina Maharani",
      "role": "Koordinator pengelola kampung",
      "email": "teluk@example.com",
      "phone": "+62 000 0000 0000",
      "hours": "Senin–Sabtu, 08.00–17.00 WIT"
    }
  },
  {
    "id": "lembah",
    "name": "Kampung Lembah",
    "region": "Kabupaten Sorong",
    "kind": "Bentang alam & kebun",
    "image": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1100&q=80",
    "coordinates": [
      -1.15,
      131.72
    ],
    "intro": "Dari kebun keluarga, tumbuh kebersamaan.",
    "tags": [
      "Kebun keluarga",
      "Pangan lokal",
      "Pelatihan usaha"
    ],
    "description": "Hamparan kebun dan aliran air membentuk keseharian kampung. Masyarakat mengolah pangan lokal, membudidayakan bibit, dan membuka ruang belajar pertanian bagi generasi muda.",
    "population": 467,
    "access": "Jalur darat dari Aimas menuju kawasan kebun.",
    "manager": "Markus Santosa",
    "contact": {
      "name": "Markus Santosa",
      "role": "Koordinator pengelola kampung",
      "email": "lembah@example.com",
      "phone": "+62 000 0000 0000",
      "hours": "Senin–Sabtu, 08.00–17.00 WIT"
    }
  }
];

export const collections = {
  "biodiversitas": {
    "title": "Kehidupan yang patut dikenal.",
    "description": "Jelajahi flora dan fauna, serta hubungan eratnya dengan kehidupan kampung.",
    "label": "Biodiversitas",
    "filters": [
      "Semua",
      "Fauna",
      "Flora"
    ],
    "items": [
      {
        "id": "burung",
        "title": "Burung penghuni hutan",
        "category": "Fauna",
        "village": "rimba",
        "image": "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1000&q=80",
        "description": "Suara burung menyambut pagi di tepian hutan. Pengamatan dilakukan dari jalur yang tenang, dengan menjaga jarak dan tidak mengganggu sarang.",
        "habitat": "Tajuk hutan dan tepian kebun",
        "observation": "Pagi hari bersama pemandu"
      },
      {
        "id": "pohon",
        "title": "Pepohonan hutan kampung",
        "category": "Flora",
        "village": "rimba",
        "image": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=80",
        "description": "Pohon besar menaungi jalur kampung dan menjadi tempat berlindung satwa. Warga mengenalkan ragam daun, biji, dan manfaat pohon bagi kehidupan.",
        "habitat": "Hutan dataran rendah",
        "observation": "Jalur interpretasi hutan"
      },
      {
        "id": "pesisir",
        "title": "Kehidupan di pesisir",
        "category": "Fauna",
        "village": "pesisir",
        "image": "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1100&q=80",
        "description": "Tepian laut mempertemukan banyak bentuk kehidupan. Kenali hubungan pantai, perairan dangkal, dan aktivitas masyarakat tanpa mengambil atau mengganggu satwa.",
        "habitat": "Pantai dan perairan dangkal",
        "observation": "Saat air surut"
      },
      {
        "id": "mangrove",
        "title": "Hutan mangrove",
        "category": "Flora",
        "village": "mangrove",
        "image": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=80",
        "description": "Jalinan akar mangrove membentuk ruang hidup di antara darat dan air. Warga mengajak pengunjung mengenal vegetasi muara dan kegiatan pembibitan.",
        "habitat": "Muara sungai",
        "observation": "Tur perahu di muara"
      },
      {
        "id": "kupu-kupu",
        "title": "Kupu-kupu kebun",
        "category": "Fauna",
        "village": "lembah",
        "image": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1100&q=80",
        "description": "Bunga di tepian kebun mengundang kupu-kupu. Kebun keluarga menjadi ruang belajar untuk mengenal hubungan tanaman dan serangga.",
        "habitat": "Kebun berbunga",
        "observation": "Pagi cerah di kebun"
      },
      {
        "id": "sagu",
        "title": "Rumpun sagu",
        "category": "Flora",
        "village": "mangrove",
        "image": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=80",
        "description": "Sagu tumbuh bersama cerita pangan masyarakat. Pengetahuan pengolahan diwariskan melalui kegiatan keluarga dan pertemuan kelompok warga.",
        "habitat": "Lahan basah",
        "observation": "Kunjungan kebun bersama warga"
      }
    ]
  },
  "wisata": {
    "title": "Datang lebih dekat.",
    "description": "Temukan bentang alam dan pengalaman yang tumbuh bersama masyarakat.",
    "label": "Wisata",
    "filters": [
      "Semua",
      "Bahari",
      "Alam",
      "Budaya"
    ],
    "items": [
      {
        "id": "pantai",
        "title": "Sehari di tepi laut",
        "category": "Bahari",
        "village": "pesisir",
        "image": "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1800&q=85",
        "description": "Nikmati pagi di pantai dan berbincang dengan warga tentang keseharian nelayan. Perjalanan ditutup dengan hidangan kampung bersama pengelola lokal."
      },
      {
        "id": "hutan",
        "title": "Menyusuri jejak hutan",
        "category": "Alam",
        "village": "rimba",
        "image": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=80",
        "description": "Ikuti jalur hutan bersama pemandu kampung. Kenali pohon, dengarkan suara burung, dan singgah di sumber air yang dirawat bersama."
      },
      {
        "id": "bukit",
        "title": "Pagi di perbukitan",
        "category": "Alam",
        "village": "bukit",
        "image": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1100&q=80",
        "description": "Berangkat pagi untuk menikmati udara sejuk dan bentang kebun. Pemandu membawa pengunjung melewati jalur jalan kaki dan ruang istirahat warga."
      },
      {
        "id": "muara",
        "title": "Susur sungai mangrove",
        "category": "Bahari",
        "village": "mangrove",
        "image": "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1100&q=80",
        "description": "Perahu kecil membawa pengunjung menyusuri muara. Warga memperkenalkan vegetasi pesisir, kegiatan nelayan, dan kebun bibit mangrove."
      },
      {
        "id": "teluk",
        "title": "Jelajah teluk dengan perahu",
        "category": "Bahari",
        "village": "teluk",
        "image": "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1800&q=85",
        "description": "Jelajahi tepian teluk bersama awak perahu kampung. Singgah di pantai yang tenang dan kenali kebiasaan masyarakat menjaga perairan."
      },
      {
        "id": "dapur",
        "title": "Sehari di dapur kampung",
        "category": "Budaya",
        "village": "lembah",
        "image": "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=80",
        "description": "Belajar mengolah pangan lokal bersama keluarga kampung. Dari memilih bahan hingga menyajikan hidangan, setiap tahap menjadi kesempatan bertukar cerita."
      }
    ]
  },
  "produk": {
    "title": "Dari kampung, dengan cerita.",
    "description": "Kenali hasil kebun dan usaha masyarakat. Setiap produk punya asal dan orang di baliknya.",
    "label": "Produk Kampung",
    "filters": [
      "Semua",
      "Hasil kebun",
      "Pembibitan",
      "Olahan pangan",
      "Kerajinan"
    ],
    "items": [
      {
        "id": "kopi",
        "title": "Kopi agroforestri",
        "category": "Hasil kebun",
        "village": "bukit",
        "image": "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=80",
        "description": "Kopi dari kebun campuran, dipilah dan diolah kelompok tani. Tersedia dalam kemasan biji sangrai 200 gram untuk dinikmati di rumah atau sebagai buah tangan."
      },
      {
        "id": "bibit",
        "title": "Bibit pohon lokal",
        "category": "Pembibitan",
        "village": "rimba",
        "image": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=80",
        "description": "Bibit dirawat di persemaian masyarakat untuk kebutuhan kebun dan penghijauan. Pengelola membantu memilih tanaman sesuai kondisi lahan dan memberi petunjuk perawatan."
      },
      {
        "id": "sagu",
        "title": "Sagu kampung",
        "category": "Olahan pangan",
        "village": "mangrove",
        "image": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=80",
        "description": "Sagu diolah bersama kelompok warga dan dikemas untuk kebutuhan dapur. Cocok sebagai bahan papeda, kue, dan hidangan pangan lokal."
      },
      {
        "id": "anyaman",
        "title": "Anyaman serat alam",
        "category": "Kerajinan",
        "village": "teluk",
        "image": "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1800&q=85",
        "description": "Tas dan wadah anyaman dibuat secara manual oleh perajin kampung. Pilihan serat menghadirkan barang keseharian yang dekat dengan alam."
      },
      {
        "id": "kelapa",
        "title": "Minyak kelapa rumahan",
        "category": "Olahan pangan",
        "village": "pesisir",
        "image": "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1100&q=80",
        "description": "Kelapa pilihan diolah dalam kelompok usaha keluarga. Dikemas dalam botol 250 ml dengan aroma kelapa yang khas untuk kebutuhan memasak."
      },
      {
        "id": "kebun",
        "title": "Paket hasil kebun",
        "category": "Hasil kebun",
        "village": "lembah",
        "image": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1100&q=80",
        "description": "Paket sayur dan umbi mengikuti panen kebun keluarga. Pengelola menghubungkan pembeli dengan petani agar hasil kebun dinikmati dalam kondisi segar."
      }
    ]
  },
  "berita": {
    "title": "Cerita yang terus tumbuh.",
    "description": "Kabar dari kampung, catatan kegiatan, dan perjalanan kecil yang berarti.",
    "label": "Cerita & Kegiatan",
    "filters": [
      "Semua",
      "Kegiatan",
      "Cerita kampung"
    ],
    "items": [
      {
        "id": "hutan",
        "title": "Merawat hutan, merawat kehidupan bersama",
        "category": "Kegiatan",
        "village": "rimba",
        "image": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=80",
        "description": "Warga berkumpul membersihkan jalur hutan dan merawat persemaian. Kegiatan dilanjutkan dengan berbagi pengetahuan tentang tanaman di sekitar kampung."
      },
      {
        "id": "laut",
        "title": "Belajar dari kehidupan di pesisir",
        "category": "Cerita kampung",
        "village": "pesisir",
        "image": "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1100&q=80",
        "description": "Pagi dimulai dari dermaga. Di antara persiapan melaut, warga bercerita tentang musim, kerja bersama, dan hubungan mereka dengan pantai."
      },
      {
        "id": "kebun",
        "title": "Dari kebun kecil, tumbuh harapan baru",
        "category": "Kegiatan",
        "village": "bukit",
        "image": "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=80",
        "description": "Kelompok tani berbagi cara merawat kebun campuran dan memilah hasil panen. Pertemuan menjadi ruang belajar dan menyusun jadwal pengolahan kopi bersama."
      },
      {
        "id": "akar",
        "title": "Menanam akar untuk masa depan pesisir",
        "category": "Kegiatan",
        "village": "mangrove",
        "image": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=80",
        "description": "Kelompok pemuda menata bibit mangrove dan mencatat pertumbuhannya. Anak-anak turut belajar merawat bibit sebelum penanaman di lokasi pilihan warga."
      },
      {
        "id": "perajin",
        "title": "Cerita dari tangan para perajin teluk",
        "category": "Cerita kampung",
        "village": "teluk",
        "image": "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1800&q=85",
        "description": "Di teras rumah, serat alam dianyam menjadi wadah dan tas. Para perajin berbagi pola dan mengajarkan keterampilan kepada generasi berikutnya."
      },
      {
        "id": "panen",
        "title": "Panen bersama di Kampung Lembah",
        "category": "Kegiatan",
        "village": "lembah",
        "image": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1100&q=80",
        "description": "Panen menjadi waktu bertemu keluarga dan tetangga. Hasil kebun dikumpulkan dan disiapkan untuk pasar, sementara sebagian menjadi hidangan bersama."
      }
    ]
  }
};
