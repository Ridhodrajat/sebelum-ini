const months = new Set(['januari', 'februari', 'maret', 'april', 'mei', 'juni', 'juli', 'agustus', 'september', 'oktober', 'november', 'desember']);
const traits = {
  penasaran: 'Rasa ingin tahumu selalu membawamu ke pintu yang belum pernah dibuka orang lain.',
  penyayang: 'Kamu punya cara tenang untuk membuat orang lain merasa pulang.',
  pemberani: 'Kamu berani melangkah saat orang lain masih menunggu tanda.',
  pemimpi: 'Imajinasimu melihat kemungkinan di tempat orang lain hanya melihat batas.'
};

const lives = [
  {
    era: 'abad ke-17', place: 'pesisir Malaka', role: 'peracik peta angin',
    opening: 'Kamu pernah membaca arah dari hal-hal yang tak terlihat.',
    story: 'Di sebuah rumah kayu dekat pelabuhan, kamu mencatat perubahan angin untuk para pelaut. Peta buatanmu tidak hanya menunjukkan jalan pulang, tetapi juga teluk kecil tempat kapal bisa berlindung saat badai datang.',
    message: 'Kadang, arah terbaik muncul ketika kamu berhenti memaksa semuanya menjadi pasti.'
  },
  {
    era: 'abad ke-12', place: 'lembah Kyoto', role: 'penjaga taman malam',
    opening: 'Kamu pernah merawat sesuatu yang tumbuh tanpa suara.',
    story: 'Saat kota terlelap, kamu menata batu, air, dan pohon plum di sebuah taman. Orang-orang datang pagi hari untuk mencari ketenangan, tanpa tahu tangan siapa yang merapikan jalan setapak itu.',
    message: 'Hal yang kamu rawat diam-diam tetap bisa mengubah hari seseorang.'
  },
  {
    era: 'abad ke-19', place: 'kota pelabuhan Lisboa', role: 'penjilid buku',
    opening: 'Kamu pernah menyatukan kisah yang hampir tercerai.',
    story: 'Di bengkel kecil yang berbau kertas dan lem, kamu memperbaiki buku-buku tua. Pada halaman yang robek, kamu menemukan surat, sketsa, dan catatan perjalanan yang kemudian kamu simpan agar tak hilang.',
    message: 'Tidak semua yang berharga harus baru; beberapa hal hanya perlu diberi tempat lagi.'
  },
  {
    era: 'abad ke-15', place: 'dataran tinggi Andes', role: 'pembaca bintang',
    opening: 'Kamu pernah menunggu langit menjawab pertanyaan bumi.',
    story: 'Setiap malam jernih, kamu mendaki ke batu pengamatan dan mencatat letak bintang. Catatan itu membantu desa mengenali musim tanam dan merayakan datangnya hujan pertama.',
    message: 'Rasa ingin tahu bisa menjadi cara sederhana untuk menjaga orang-orang di sekitarmu.'
  },
  {
    era: 'abad ke-18', place: 'tepian Sungai Nil', role: 'pembuat warna',
    opening: 'Kamu pernah menemukan cerita di dalam setiap warna.',
    story: 'Kamu menggiling batu dan bunga menjadi pigmen untuk kain dan dinding. Orang-orang mengenal hasil karyamu dari biru yang lembut, seperti langit beberapa menit sebelum fajar.',
    message: 'Kepekaanmu terhadap hal kecil adalah kekuatan, bukan gangguan.'
  },
  {
    era: 'abad ke-16', place: 'pulau rempah di timur Nusantara', role: 'perawat kebun pala',
    opening: 'Kamu pernah mengenal musim dari wangi tanah.',
    story: 'Pagi-pagimu dimulai di antara pohon pala dan percakapan dengan tetangga. Kamu mengajari anak-anak memilih bibit terbaik, lalu menyisihkan hasil panen untuk mereka yang membutuhkannya.',
    message: 'Apa yang kamu bagikan hari ini bisa tumbuh lebih jauh daripada yang kamu kira.'
  },
  {
    era: 'abad ke-14', place: 'kota Fez', role: 'pembuat lentera',
    opening: 'Kamu pernah memberi bentuk pada cahaya.',
    story: 'Di lorong pasar yang sempit, kamu menempa lentera dari lembaran logam tipis. Lubang-lubang kecil yang kamu buat memantulkan pola bintang ke dinding rumah saat malam tiba.',
    message: 'Kamu tidak perlu menerangi seluruh jalan untuk membantu seseorang melangkah.'
  },
  {
    era: 'abad ke-20', place: 'desa pegunungan Alpen', role: 'pengantar surat',
    opening: 'Kamu pernah membawa kabar melewati jalan yang sepi.',
    story: 'Dengan sepeda dan tas kulit, kamu mengantar surat melintasi lembah. Kamu hafal rumah yang menunggu kabar gembira dan rumah yang hanya ingin tahu bahwa seseorang masih mengingat mereka.',
    message: 'Kehadiran kecil yang konsisten sering berarti lebih besar daripada gestur yang megah.'
  }
];

function hash(value) {
  let result = 2166136261;
  for (const char of value) {
    result ^= char.codePointAt(0);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

export function generateStory({ name, month, trait } = {}) {
  const cleanName = typeof name === 'string' ? name.trim().replace(/\s+/g, ' ') : '';
  if (!cleanName) throw new Error('Isi nama panggilan terlebih dahulu.');
  if (cleanName.length > 40) throw new Error('Nama panggilan maksimal 40 karakter.');
  if (!months.has(month)) throw new Error('Pilih bulan lahir yang tersedia.');
  if (!Object.hasOwn(traits, trait)) throw new Error('Pilih satu sifat yang paling cocok.');

  const index = hash(`${cleanName.toLocaleLowerCase('id-ID')}|${month}|${trait}`) % lives.length;
  return { name: cleanName, ...lives[index], echo: traits[trait] };
}
