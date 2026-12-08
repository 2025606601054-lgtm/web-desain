const DATA_AWAL = [
  {
    id: 1,
    nama: "Milo",
    jenis: "Kucing",
    usia: "Muda",
    umur: "8 bulan",
    emoji: "🐱",
    foto: "assets/img/kucing-milo.jpg",
    bg: "#FFE9A8",
    status: "Tersedia",
    tags: ["Vaksin", "Jinak", "Suka Bermain"],
    sifat: "Aktif, penasaran, dan sangat manja saat dielus kepalanya.",
    cerita: "Milo ditemukan sendirian di dekat taman kota dalam kondisi kurus. Setelah dirawat dan divaksin lengkap di Rumah Singgah, kini ia tumbuh sehat dan siap menjadi sahabat bermain di rumah barunya."
  },
  {
    id: 2,
    nama: "Luna",
    jenis: "Kucing",
    usia: "Dewasa",
    umur: "2 tahun",
    emoji: "🐈",
    foto: "assets/img/kucing-luna.jpg",
    bg: "#F3E5F5",
    status: "Tersedia",
    tags: ["Steril", "Vaksin", "Tenang"],
    sifat: "Kalem, penyayang, dan lebih suka bersantai di sudut ruangan yang hangat.",
    cerita: "Pemilik sebelumnya pindah ke luar negeri sehingga menitipkan Luna ke Rumah Singgah. Luna sudah terbiasa menggunakan kotak pasir dan sangat cocok untuk lingkungan rumah yang tenang."
  },
  {
    id: 3,
    nama: "Mochi",
    jenis: "Kucing",
    usia: "Muda",
    umur: "5 bulan",
    emoji: "🐾",
    foto: "assets/img/kucing-mochi.jpg",
    bg: "#E0F2F1",
    status: "Dalam proses",
    tags: ["Vaksin", "Lincah"],
    sifat: "Ceria, senang mengejar mainan bola, dan cepat akrab dengan orang baru.",
    cerita: "Mochi diselamatkan bersama induknya dari area pasar. Ia tumbuh menjadi anak kucing yang sangat ekspresif dan gemar menyambut siapa pun yang datang ke ruang perawatan."
  },
  {
    id: 4,
    nama: "Bruno",
    jenis: "Anjing",
    usia: "Dewasa",
    umur: "3 tahun",
    emoji: "🐕",
    foto: "assets/img/anjing-bruno.jpg",
    bg: "#FFF1D6",
    status: "Tersedia",
    tags: ["Vaksin", "Setia", "Terlatih"],
    sifat: "Patuh, cerdas, dan memiliki naluri menjaga keluarga dengan sangat baik.",
    cerita: "Bruno adalah anjing ras campuran yang sangat setia dan sudah menguasai perintah dasar seperti duduk dan menunggu. Ia membutuhkan halaman yang cukup luas untuk berjalan pagi."
  },
  {
    id: 5,
    nama: "Bella",
    jenis: "Anjing",
    usia: "Muda",
    umur: "1 tahun",
    emoji: "🐶",
    foto: "assets/img/anjing-bella.jpg",
    bg: "#FCE4EC",
    status: "Tersedia",
    tags: ["Steril", "Vaksin", "Ramah Anak"],
    sifat: "Lembut, sabar, dan sangat ramah terhadap anak-anak maupun hewan lain.",
    cerita: "Bella ditemukan tersesat di pinggir jalan saat hujan deras. Setelah menjalani pemulihan kesehatan di Rumah Singgah, ia selalu menyapa relawan dengan kibasan ekor yang penuh semangat."
  },
  {
    id: 6,
    nama: "Max",
    jenis: "Anjing",
    usia: "Muda",
    umur: "6 bulan",
    emoji: "🦮",
    foto: "assets/img/anjing-max.jpg",
    bg: "#DDEBF7",
    status: "Tersedia",
    tags: ["Vaksin", "Energik"],
    sifat: "Penuh energi, suka berlari di luar ruangan, dan cepat belajar trik baru.",
    cerita: "Max diserahkan oleh warga yang menemukannya di area perumahan. Ia sangat menyukai aktivitas luar ruangan dan cocok untuk keluarga aktif yang sering mengajak jalan sore."
  },
  {
    id: 7,
    nama: "Snowy",
    jenis: "Kelinci",
    usia: "Anak",
    umur: "4 bulan",
    emoji: "🐰",
    foto: "assets/img/kelinci-snowy.jpg",
    bg: "#E8F5E9",
    status: "Tersedia",
    tags: ["Jinak", "Bersih", "Suka Sayur"],
    sifat: "Lembut, tenang, dan sangat suka melompat-lompat kecil saat diberi wortel segar.",
    cerita: "Snowy dititipkan oleh mahasiswa yang harus kembali ke kampung halaman. Ia sudah terbiasa makan rumput hay dan pelet khusus kelinci dengan jadwal yang teratur."
  },
{
    id: 8,
    nama: "Boba",
    jenis: "Kelinci",
    usia: "Dewasa",
    umur: "1 tahun 6 bulan",
    emoji: "🐇",
    foto: "assets/img/kelinci-boba.jpg",
    bg: "#FFF3E0",
    status: "Tersedia",
    tags: ["Sehat", "Ramah", "Tenang"],
    sifat: "Sangat penurut, tidak takut saat digendong, dan senang berbaring santai di tempat teduh.",
    cerita: "Boba diselamatkan dari area kebun warga dalam kondisi kelelahan. Kini bulunya sudah tumbuh lebat dan bersih, siap menemani keluarga penyayang hewan di rumah baru."
  },
  {
    id: 9,
    nama: "Kiwi",
    jenis: "Burung",
    usia: "Anak",
    umur: "5 bulan",
    emoji: "🦜",
    foto: "assets/img/burung-kiwi.jpg",
    bg: "#E1F5FE",
    status: "Tersedia",
    tags: ["Jinak", "Ceria", "Aktif"],
    sifat: "Lincah, suka berkicau riang di pagi hari, dan cepat mengenali suara orang yang merawatnya.",
    cerita: "Kiwi ditemukan terjatuh dari sarang di dekat taman saat cuaca berangin. Setelah dirawat hingga mampu terbang lincah dan makan mandiri, Kiwi siap diadopsi ke rumah yang hangat."
  },
];

let tambahan = [];
try {
  tambahan = JSON.parse(localStorage.getItem("hewanBaru")) || [];
} catch {}
const ANIMALS = DATA_AWAL.concat(tambahan);

let ov = {};
try {
  ov = JSON.parse(localStorage.getItem("fotoHewan")) || {};
} catch {}
ANIMALS.forEach((a) => {
  a.fotos = ov[a.id] || a.fotos || (a.foto ? [a.foto] : []);
});

let st = {};
try {
  st = JSON.parse(localStorage.getItem("statusHewan")) || {};
} catch {}
ANIMALS.forEach((a) => {
  if (st[a.id]) a.status = st[a.id];
});
