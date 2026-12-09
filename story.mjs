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
    portrait: './images/wind-chart-maker.jpg', portraitAlt: 'Ilustrasi peracik peta angin di bengkel pelabuhan Malaka',
    career: 'Pekerjaanmu dimulai dari mengamati layar kapal dan membaca awan. Lama-kelamaan, para nakhoda datang meminta petamu sebelum berlayar jauh.',
    love: 'Di pelabuhan, kamu dekat dengan seseorang yang selalu membawa cerita dari seberang laut. Kalian jarang bertemu, tetapi saling meninggalkan catatan kecil di tepi peta.',
    turningPoint: 'Suatu musim badai, petamu menuntun beberapa kapal ke teluk yang selama ini kamu tandai hanya dengan titik kecil.',
    legacy: 'Catatan anginmu disalin oleh pelaut muda. Namamu mungkin terlupa, tetapi jalan pulang yang kamu gambar terus dipakai.',
    message: 'Kadang, arah terbaik muncul ketika kamu berhenti memaksa semuanya menjadi pasti.'
  },
  {
    era: 'abad ke-12', place: 'lembah Kyoto', role: 'penjaga taman malam',
    opening: 'Kamu pernah merawat sesuatu yang tumbuh tanpa suara.',
    story: 'Saat kota terlelap, kamu menata batu, air, dan pohon plum di sebuah taman. Orang-orang datang pagi hari untuk mencari ketenangan, tanpa tahu tangan siapa yang merapikan jalan setapak itu.',
    portrait: './images/garden-keeper.jpg', portraitAlt: 'Ilustrasi penjaga taman malam di lembah Kyoto',
    career: 'Kamu merawat taman milik sebuah rumah belajar. Keahlianmu bukan membuatnya tampak sempurna, melainkan memberi ruang agar setiap pohon tumbuh dengan caranya sendiri.',
    love: 'Seseorang sering datang menjelang fajar untuk menyapu daun bersamamu. Kedekatan kalian tumbuh dari pekerjaan sederhana dan percakapan yang tak pernah perlu diburu.',
    turningPoint: 'Ketika musim dingin merusak taman, kamu memilih menyelamatkan satu pohon plum tua alih-alih membangun semuanya dari awal.',
    legacy: 'Bertahun-tahun kemudian, orang masih duduk di bawah pohon itu. Mereka tidak tahu kisahmu, tetapi merasakan ketenangan yang kamu tinggalkan.',
    message: 'Hal yang kamu rawat diam-diam tetap bisa mengubah hari seseorang.'
  },
  {
    era: 'abad ke-19', place: 'kota pelabuhan Lisboa', role: 'penjilid buku',
    opening: 'Kamu pernah menyatukan kisah yang hampir tercerai.',
    story: 'Di bengkel kecil yang berbau kertas dan lem, kamu memperbaiki buku-buku tua. Pada halaman yang robek, kamu menemukan surat, sketsa, dan catatan perjalanan yang kemudian kamu simpan agar tak hilang.',
    portrait: './images/bookbinder.jpg', portraitAlt: 'Ilustrasi penjilid buku di bengkel kota pelabuhan Lisboa',
    career: 'Tanganmu dikenal teliti. Para pelaut, guru, dan keluarga datang membawa buku yang ingin mereka wariskan ke generasi berikutnya.',
    love: 'Kamu bertemu seseorang yang selalu datang dengan buku rusak dan alasan baru untuk tinggal lebih lama. Hubungan kalian dibangun dari halaman yang dibaca bergantian.',
    turningPoint: 'Sebuah buku yang hampir dibuang ternyata menyimpan catatan perjalanan penting. Kamu menjilidnya kembali dan menyerahkannya kepada pemiliknya.',
    legacy: 'Di rak beberapa rumah, buku-buku yang kamu selamatkan tetap dibuka. Jahitanmu membuat cerita orang lain bertahan lebih lama.',
    message: 'Tidak semua yang berharga harus baru; beberapa hal hanya perlu diberi tempat lagi.'
  },
  {
    era: 'abad ke-15', place: 'dataran tinggi Andes', role: 'pembaca bintang',
    opening: 'Kamu pernah menunggu langit menjawab pertanyaan bumi.',
    story: 'Setiap malam jernih, kamu mendaki ke batu pengamatan dan mencatat letak bintang. Catatan itu membantu desa mengenali musim tanam dan merayakan datangnya hujan pertama.',
    portrait: './images/star-reader.jpg', portraitAlt: 'Ilustrasi pembaca bintang di dataran tinggi Andes',
    career: 'Kamu menggabungkan pengamatan langit dengan pengetahuan petani setempat. Catatanmu membantu warga menyiapkan ladang dengan lebih tenang.',
    love: 'Seseorang sering menemanimu mendaki sambil membawa air hangat. Kalian tidak selalu sepakat tentang arti bintang, tetapi sama-sama suka mencari jawabannya.',
    turningPoint: 'Pada tahun ketika hujan terlambat, kamu mengajak desa menyimpan benih dan mengatur air lebih hati-hati.',
    legacy: 'Anak-anak belajar mengenali gugus bintang dari cerita yang kamu ajarkan, lalu menambahkan pengamatan mereka sendiri.',
    message: 'Rasa ingin tahu bisa menjadi cara sederhana untuk menjaga orang-orang di sekitarmu.'
  },
  {
    era: 'abad ke-18', place: 'tepian Sungai Nil', role: 'pembuat warna',
    opening: 'Kamu pernah menemukan cerita di dalam setiap warna.',
    story: 'Kamu menggiling batu dan bunga menjadi pigmen untuk kain dan dinding. Orang-orang mengenal hasil karyamu dari biru yang lembut, seperti langit beberapa menit sebelum fajar.',
    portrait: './images/color-maker.jpg', portraitAlt: 'Ilustrasi pembuat warna di tepian Sungai Nil',
    career: 'Kamu bereksperimen dengan bahan yang tumbuh di sekitar sungai. Penenun dan pelukis datang untuk mencari warna yang tidak mudah pudar.',
    love: 'Kamu dekat dengan seseorang yang suka membawa bunga liar sebagai bahan percobaan. Kalian mengenal satu sama lain lewat warna yang diberi nama bersama.',
    turningPoint: 'Saat persediaan pigmen langka habis, kamu menemukan campuran baru dari bahan setempat dan mengajarkannya kepada para perajin.',
    legacy: 'Resep warnamu berpindah dari tangan ke tangan. Biru lembut itu muncul lagi di kain yang dibuat jauh setelah masa hidupmu.',
    message: 'Kepekaanmu terhadap hal kecil adalah kekuatan, bukan gangguan.'
  },
  {
    era: 'abad ke-16', place: 'pulau rempah di timur Nusantara', role: 'perawat kebun pala',
    opening: 'Kamu pernah mengenal musim dari wangi tanah.',
    story: 'Pagi-pagimu dimulai di antara pohon pala dan percakapan dengan tetangga. Kamu mengajari anak-anak memilih bibit terbaik, lalu menyisihkan hasil panen untuk mereka yang membutuhkannya.',
    portrait: './images/nutmeg-keeper.jpg', portraitAlt: 'Ilustrasi perawat kebun pala di pulau rempah Nusantara',
    career: 'Kamu menjaga kebun keluarga dan membagikan pengetahuan tentang bibit, tanah, serta musim kepada tetangga yang baru mulai menanam.',
    love: 'Kamu dan seseorang yang dekat denganmu sering menghitung hasil panen bersama. Hubungan kalian terasa paling kuat saat membagi pekerjaan dan makanan di meja yang sama.',
    turningPoint: 'Sesudah angin kencang merusak banyak pohon, kamu mengumpulkan bibit yang selamat dan mengajak warga menanam kembali.',
    legacy: 'Sebagian pohon yang tumbuh dari bibit itu menjadi tempat anak-anak berteduh. Kebunmu dikenang sebagai tempat orang saling membantu.',
    message: 'Apa yang kamu bagikan hari ini bisa tumbuh lebih jauh daripada yang kamu kira.'
  },
  {
    era: 'abad ke-14', place: 'kota Fez', role: 'pembuat lentera',
    opening: 'Kamu pernah memberi bentuk pada cahaya.',
    story: 'Di lorong pasar yang sempit, kamu menempa lentera dari lembaran logam tipis. Lubang-lubang kecil yang kamu buat memantulkan pola bintang ke dinding rumah saat malam tiba.',
    portrait: './images/lantern-maker.jpg', portraitAlt: 'Ilustrasi pembuat lentera di bengkel kota Fez',
    career: 'Keahlianmu terletak pada pola cahaya. Kamu membuat lentera untuk rumah, pasar, dan ruang belajar, masing-masing dengan rancangan yang berbeda.',
    love: 'Seseorang sering menunggumu menutup bengkel, lalu berjalan pulang bersamamu melewati lorong yang diterangi lentera buatanmu.',
    turningPoint: 'Ketika seorang murid ingin membuat pola baru, kamu memberinya alat terbaikmu dan membiarkannya mencoba tanpa meniru pekerjaanmu.',
    legacy: 'Murid itu membuka bengkel sendiri. Di banyak rumah, cahaya dari rancangan kalian masih membentuk bintang di dinding.',
    message: 'Kamu tidak perlu menerangi seluruh jalan untuk membantu seseorang melangkah.'
  },
  {
    era: 'abad ke-20', place: 'desa pegunungan Alpen', role: 'pengantar surat',
    opening: 'Kamu pernah membawa kabar melewati jalan yang sepi.',
    story: 'Dengan sepeda dan tas kulit, kamu mengantar surat melintasi lembah. Kamu hafal rumah yang menunggu kabar gembira dan rumah yang hanya ingin tahu bahwa seseorang masih mengingat mereka.',
    portrait: './images/letter-carrier.jpg', portraitAlt: 'Ilustrasi pengantar surat di desa pegunungan Alpen',
    career: 'Setiap rute kamu jalani dalam cuaca yang berubah-ubah. Kamu bukan hanya mengantar amplop, tetapi juga menjaga hubungan antarwarga yang dipisahkan jarak.',
    love: 'Di salah satu rumah, ada seseorang yang selalu menyiapkan secangkir teh saat kamu lewat. Percakapan singkat itu perlahan menjadi bagian yang paling kamu tunggu dari perjalanan.',
    turningPoint: 'Pada hari bersalju lebat, kamu memilih menempuh rute sulit agar sebuah surat penting sampai sebelum malam.',
    legacy: 'Orang-orang mengingat caramu menyapa mereka di depan pintu. Beberapa surat disimpan bertahun-tahun, lengkap dengan kisah tentang siapa yang mengantarnya.',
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
