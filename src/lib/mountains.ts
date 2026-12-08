export type Difficulty = "Mudah" | "Menengah" | "Sulit";

export interface Jalur {
  nama: string;
  deskripsi: string;
  estimasi: string;
}

export interface Mountain {
  slug: string;
  nama: string;
  provinsi: string;
  pulau: string;
  elevasi: number;
  difficulty: Difficulty;
  basecamp: string;
  durasi: string;
  koordinat: string;
  deskripsi: string;
  highlights: string[];
  jalur: Jalur[];
  fasilitas: string[];
  tiket: { wni: number; wna: number };
  gradient: string;
}

export const mountains: Mountain[] = [
  {
    slug: "gunung-rinjani",
    nama: "Gunung Rinjani",
    provinsi: "Nusa Tenggara Barat",
    pulau: "Lombok",
    elevasi: 3726,
    difficulty: "Sulit",
    basecamp: "Sembalun",
    durasi: "3 hari 2 malam",
    koordinat: "-8.4133, 116.4577",
    deskripsi:
      "Gunung Rinjani adalah gunung berapi aktif tertinggi kedua di Indonesia. Pendakiannya terkenal karena Danau Segara Anak yang berwarna biru kehijauan di kawah, sumber air panas alami, dan pemandangan lautan awan yang memukau dari puncak. Meski menantang, jalur Sembalun memberikan panorama savana yang luas sepanjang perjalanan.",
    highlights: [
      "Puncak setinggi 3.726 mdpl",
      "Danau Segara Anak di kawah",
      "Air panas alami Aik Kalak",
      "Savana Sembalun yang luas",
      "Lautan awan saat matahari terbit",
    ],
    jalur: [
      {
        nama: "Jalur Sembalun",
        deskripsi:
          "jalur paling populer dengan medan savana terbuka dan kemiringan panjang menuju Plawangan Sembalun.",
        estimasi: "8–10 jam ke Plawangan",
      },
      {
        nama: "Jalur Senaru",
        deskripsi:
          "melewati hutan tropis lebat, cocok untuk pendaki yang menyukai suasana rimba dan udara sejuk.",
        estimasi: "7–9 jam ke Plawangan",
      },
      {
        nama: "Jalur Torean",
        deskripsi:
          "alternatif turun dengan pemandangan lembah tebing dan sumber air panas, medan cukup terjal.",
        estimasi: "9–11 jam",
      },
    ],
    fasilitas: [
      "Pemandu bersertifikat",
      "Porter",
      "Tenda & sleeping bag",
      "Makan 3x sehari",
      "Tiket Taman Nasional",
      "Asuransi pendakian",
    ],
    tiket: { wni: 150000, wna: 350000 },
    gradient: "from-emerald-500 via-teal-700 to-slate-950",
  },
  {
    slug: "gunung-semeru",
    nama: "Gunung Semeru",
    provinsi: "Jawa Timur",
    pulau: "Jawa",
    elevasi: 3676,
    difficulty: "Sulit",
    basecamp: "Ranu Pani",
    durasi: "3 hari 2 malam",
    koordinat: "-8.1077, 112.9224",
    deskripsi:
      "Gunung Semeru adalah puncak tertinggi di Pulau Jawa dengan Mahameru sebagai titik tertinggi. Pendakian melewati Danau Ranu Kumbolo yang ikonik, padang Oro-Oro Ombo, dan tanjakan pasir terakhir menuju puncak. Gunung ini masih aktif sehingga pendakian dibuka berdasarkan status aktivitas vulkanik.",
    highlights: [
      "Puncak Mahameru 3.676 mdpl",
      "Danau Ranu Kumbolo",
      "Padang rumput Oro-Oro Ombo",
      "Sunrise dari Kalimati",
      "Gunung Bromo dari kejauhan",
    ],
    jalur: [
      {
        nama: "Jalur Ranu Pani",
        deskripsi:
          "jalur utama melewati Ranu Regulo, Ranu Kumbolo, Oro-Oro Ombo, lalu Kalimati.",
        estimasi: "2 hari menuju Kalimati",
      },
      {
        nama: "Jalur Ayek-ayek",
        deskripsi:
          "jalur alternatif dari sisi barat dengan medan hutan dan tanjakan panjang.",
        estimasi: "10–12 jam",
      },
    ],
    fasilitas: [
      "Pemandu & porter",
      "Tenda",
      "Logistik makan",
      "Simaksi TNBTS",
      "Porter air Ranu Kumbolo",
    ],
    tiket: { wni: 100000, wna: 250000 },
    gradient: "from-orange-500 via-amber-700 to-slate-950",
  },
  {
    slug: "gunung-merbabu",
    nama: "Gunung Merbabu",
    provinsi: "Jawa Tengah",
    pulau: "Jawa",
    elevasi: 3145,
    difficulty: "Menengah",
    basecamp: "Selo",
    durasi: "2 hari 1 malam",
    koordinat: "-7.4549, 110.4406",
    deskripsi:
      "Merbabu menawarkan salah satu pemandangan terbaik di Jawa Tengah: hamparan sabana yang bergelombang dengan latar Gunung Merapi di kejauhan. Jalur Selo menjadi favorit karena relatif landai di awal dan menyuguhkan spot foto yang luas di kawasan sabana.",
    highlights: [
      "Sabana luas di ketinggian",
      "Pemandangan Gunung Merapi",
      "Sunrise dari Puncak Syarif",
      "Padang edelweis yang terlindungi",
      "Kemah di area sabana",
    ],
    jalur: [
      {
        nama: "Jalur Selo",
        deskripsi:
          "jalur paling ramah dengan tanjakan bertahap melewati kebun penduduk dan hutan pinus.",
        estimasi: "6–7 jam",
      },
      {
        nama: "Jalur Suwanting",
        deskripsi:
          "lebih singkat namun lebih curam, cocok untuk pendaki berpengalaman.",
        estimasi: "5–6 jam",
      },
      {
        nama: "Jalur Wekas",
        deskripsi:
          "melewati jalur air dan hutan lebat, sering dipakai untuk turun.",
        estimasi: "5–7 jam",
      },
    ],
    fasilitas: [
      "Pemandu",
      "Tenda",
      "Makan & minum",
      "Tiket TNGM",
      "Ojek motor ke basecamp",
    ],
    tiket: { wni: 50000, wna: 150000 },
    gradient: "from-lime-500 via-green-700 to-emerald-950",
  },
  {
    slug: "gunung-gede",
    nama: "Gunung Gede",
    provinsi: "Jawa Barat",
    pulau: "Jawa",
    elevasi: 2958,
    difficulty: "Menengah",
    basecamp: "Cibodas",
    durasi: "2 hari 1 malam",
    koordinat: "-6.78, 106.98",
    deskripsi:
      "Gunung Gede di dalam Taman Nasional Gede Pangrango adalah destinasi favorit pendaki pemula hingga menengah. Jalurnya melewati hutan hujan tropis, Air Terjun Cibeureum, dan alunalun edelweis yang luas sebelum mencapai puncak. Satwa seperti lutung dan burung endemik mudah dijumpai.",
    highlights: [
      "Air Terjun Cibeureum",
      "Alun-alun Surya Kencana",
      "Kawah Gede",
      "Hutan hujan tropis yang asri",
      "Keanekaragaman satwa endemik",
    ],
    jalur: [
      {
        nama: "Jalur Cibodas",
        deskripsi:
          "jalur utama dengan tangga beton dan bebatuan, melewati Cibeureum lalu Surya Kencana.",
        estimasi: "5–7 jam",
      },
      {
        nama: "Jalur Gunung Putri",
        deskripsi:
          "lebih sepi dan lebih singkat, cocok untuk pendaki yang ingin suasana tenang.",
        estimasi: "4–6 jam",
      },
    ],
    fasilitas: [
      "Pemandu",
      "Tenda",
      "Logistik makan",
      "Tiket TNGP",
      "Kartu anggota pendaki",
    ],
    tiket: { wni: 35000, wna: 200000 },
    gradient: "from-teal-500 via-cyan-700 to-slate-950",
  },
  {
    slug: "gunung-prau",
    nama: "Gunung Prau",
    provinsi: "Jawa Tengah",
    pulau: "Jawa",
    elevasi: 2565,
    difficulty: "Mudah",
    basecamp: "Patak Banteng",
    durasi: "1 hari 1 malam",
    koordinat: "-7.1889, 109.9947",
    deskripsi:
      "Gunung Prau sering disebut surga bagi pendaki pemula. Waktu tempuhnya singkat dan jalurnya jelas, sementara puncaknya menyuguhkan pemandangan lima gunung sekaligus: Sindoro, Sumbing, Merbabu, Merapi, dan Slamet. Golden sunrise di Bukit Teletubbies menjadi buruan utama.",
    highlights: [
      "Golden sunrise Bukit Teletubbies",
      "Panorama lima gunung",
      "Jalur ramah pemula",
      "Camping ground luas",
      "Lautan awan di pagi hari",
    ],
    jalur: [
      {
        nama: "Jalur Patak Banteng",
        deskripsi:
          "jalur terpendek dan paling populer, berupa jalan setapak dan tanjakan tanah.",
        estimasi: "3–4 jam",
      },
      {
        nama: "Jalur Dieng",
        deskripsi:
          "melewati perbukitan Dieng dengan pemandangan kawah dan kebun kentang.",
        estimasi: "4–5 jam",
      },
      {
        nama: "Jalur Kalilembu",
        deskripsi:
          "jalur alternatif yang lebih sepi dengan medan hutan pinus.",
        estimasi: "4–5 jam",
      },
    ],
    fasilitas: [
      "Pemandu lokal",
      "Penyewaan tenda",
      "Ojek ke basecamp",
      "Warung di jalur",
      "Tiket kawasan",
    ],
    tiket: { wni: 30000, wna: 100000 },
    gradient: "from-sky-500 via-indigo-700 to-slate-950",
  },
  {
    slug: "gunung-bromo",
    nama: "Gunung Bromo",
    provinsi: "Jawa Timur",
    pulau: "Jawa",
    elevasi: 2329,
    difficulty: "Mudah",
    basecamp: "Cemoro Lawang",
    durasi: "1 hari",
    koordinat: "-7.9425, 112.9530",
    deskripsi:
      "Bromo adalah ikon wisata Jawa Timur. Kawahnya dapat dicapai dengan tangga dari kaki gunung setelah menyeberangi lautan pasir, sedangkan Penanjakan menjadi titik terbaik untuk menyaksikan matahari terbit dengan latar kawah yang mengeluarkan asap putih.",
    highlights: [
      "Sunrise Penanjakan",
      "Kawah Bromo",
      "Lautan pasir dan Pura Luhur Poten",
      "Bukit Teletubbies",
      "Kawah Whispering Sands",
    ],
    jalur: [
      {
        nama: "Jalur Cemoro Lawang",
        deskripsi:
          "menyeberangi lautan pasir dengan jeep lalu naik 250 tangga menuju bibir kawah.",
        estimasi: "1–2 jam",
      },
      {
        nama: "Titik Penanjakan",
        deskripsi:
          "spot sunrise utama, biasanya ditempuh dengan jeep sebelum subuh.",
        estimasi: "30–45 menit",
      },
    ],
    fasilitas: [
      "Jeep 4x4",
      "Pemandu",
      "Masker & kacamata",
      "Tiket TNBTS",
      "Homestay Cemoro Lawang",
    ],
    tiket: { wni: 50000, wna: 250000 },
    gradient: "from-rose-500 via-red-700 to-slate-950",
  },
];

export function getMountain(slug: string): Mountain | undefined {
  return mountains.find((mountain) => mountain.slug === slug);
}

export const difficultyVariant = {
  Mudah: "success",
  Menengah: "warning",
  Sulit: "danger",
} as const;

export function rataRataElevasi() {
  return Math.round(
    mountains.reduce((total, mountain) => total + mountain.elevasi, 0) /
      mountains.length,
  );
}
