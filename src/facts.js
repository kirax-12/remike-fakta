// Dataset fakta — hanya fakta mapan dan tidak kontroversial.
// Kolom "sumber" hanya diisi bila faktanya memang terdokumentasi
// di otoritas tersebut; selain itu dibiarkan null.

export const CATEGORIES = [
  'Sains',
  'Alam',
  'Tubuh',
  'Antariksa',
  'Sejarah',
  'Teknologi',
]

export const FACTS = [
  // ---------- SAINS ----------
  {
    id: 'sains-madu',
    kategori: 'Sains',
    judul: 'Madu Tidak Pernah Basi',
    teks: 'Para arkeolog menemukan pot madu berusia sekitar 3.000 tahun di makam Mesir kuno, dan madu itu masih layak makan. Kadar airnya yang sangat rendah dan sifat asamnya membuat bakteri sulit hidup di dalamnya.',
    sumber: 'Smithsonian',
  },
  {
    id: 'sains-titik-tripel',
    kategori: 'Sains',
    judul: 'Air Bisa Mendidih Sambil Membeku',
    teks: 'Pada tekanan tertentu yang disebut titik tripel, air bisa berada dalam tiga wujud sekaligus: es yang mencair, air cair, dan uap — mendidih dan membeku pada saat yang bersamaan.',
    sumber: null,
  },
  {
    id: 'sains-petir',
    kategori: 'Sains',
    judul: 'Petir Lebih Panas dari Permukaan Matahari',
    teks: 'Sambaran petir bisa memanaskan udara di sekitarnya hingga sekitar 30.000 kelvin — kira-kira lima kali lebih panas dari permukaan Matahari yang sekitar 5.500 derajat Celsius.',
    sumber: 'NASA',
  },
  {
    id: 'sains-suara-air',
    kategori: 'Sains',
    judul: 'Suara Merambat Lebih Cepat di Air',
    teks: 'Di udara, suara merambat sekitar 343 meter per detik. Di dalam air, kecepatannya melonjak menjadi sekitar 1.480 meter per detik — lebih dari empat kali lebih cepat, karena molekul air tersusun jauh lebih rapat.',
    sumber: null,
  },
  {
    id: 'sains-pisang',
    kategori: 'Sains',
    judul: 'Pisang Sedikit Radioaktif',
    teks: 'Pisang mengandung kalium, dan sebagian kecil kalium alami adalah isotop radioaktif kalium-40. Radiasinya sangat kecil dan tidak berbahaya, tetapi cukup nyata sampai dipakai sebagai satuan perbandingan informal bernama "dosis setara pisang".',
    sumber: null,
  },

  // ---------- ALAM ----------
  {
    id: 'alam-gurita',
    kategori: 'Alam',
    judul: 'Gurita Punya Tiga Jantung',
    teks: 'Gurita memiliki tiga jantung: dua memompa darah ke insang dan satu memompa ke seluruh tubuh. Darahnya berwarna biru karena memakai tembaga, bukan besi, untuk mengangkut oksigen.',
    sumber: 'Smithsonian',
  },
  {
    id: 'alam-siput',
    kategori: 'Alam',
    judul: 'Siput Bisa Tidur Bertahun-tahun',
    teks: 'Dalam kondisi yang terlalu kering, beberapa jenis siput gurun bisa tidur panjang (estivasi) hingga tiga tahun, menunggu kelembapan kembali sebelum bangun.',
    sumber: null,
  },
  {
    id: 'alam-everest',
    kategori: 'Alam',
    judul: 'Everest Masih Terus Tumbuh',
    teks: 'Gunung Everest bertambah tinggi sekitar 4 milimeter setiap tahun. Pegunungan Himalaya masih terdesak ke atas karena lempeng tektonik India terus menabrak lempeng Eurasia.',
    sumber: 'USGS',
  },
  {
    id: 'alam-koala',
    kategori: 'Alam',
    judul: 'Koala Punya Sidik Jari Seperti Manusia',
    teks: 'Koala adalah salah satu dari sedikit hewan yang memiliki sidik jari berpola mirip manusia — bahkan di bawah mikroskop polanya sulit dibedakan dari sidik jari kita.',
    sumber: null,
  },
  {
    id: 'alam-karang',
    kategori: 'Alam',
    judul: 'Karang Penghalang Besar Terlihat dari Luar Angkasa',
    teks: 'Great Barrier Reef di Australia adalah struktur hidup terbesar di Bumi, membentang lebih dari 2.300 kilometer. Saking besarnya, gugusan karang ini bisa terlihat dari luar angkasa.',
    sumber: 'NASA',
  },

  // ---------- TUBUH ----------
  {
    id: 'tubuh-jantung',
    kategori: 'Tubuh',
    judul: 'Jantung Berdetak 100 Ribu Kali Sehari',
    teks: 'Dalam sehari, jantung orang dewasa rata-rata berdetak sekitar 100.000 kali dan memompa ribuan liter darah ke seluruh tubuh — tanpa berhenti sekali pun.',
    sumber: 'American Heart Association',
  },
  {
    id: 'tubuh-tulang',
    kategori: 'Tubuh',
    judul: 'Bayi Punya Tulang Lebih Banyak',
    teks: 'Bayi lahir dengan sekitar 300 tulang, sedangkan orang dewasa hanya punya 206. Selisihnya hilang karena banyak tulang kecil menyatu menjadi satu seiring pertumbuhan.',
    sumber: null,
  },
  {
    id: 'tubuh-hidung-telinga',
    kategori: 'Tubuh',
    judul: 'Hidung dan Telinga Tak Berhenti Tumbuh',
    teks: 'Hidung dan telinga manusia terus membesar sepanjang hidup. Penyebabnya bukan pertumbuhan tulang, melainkan tulang rawan yang terus berubah ditambah tarikan gravitasi selama puluhan tahun.',
    sumber: null,
  },
  {
    id: 'tubuh-berkedip',
    kategori: 'Tubuh',
    judul: 'Kita Berkedip Belasan Ribu Kali Sehari',
    teks: 'Rata-rata orang berkedip sekitar 15 sampai 20 kali per menit, yang berarti belasan ribu kedipan dalam sehari. Setiap kedipan melumasi dan membersihkan permukaan mata.',
    sumber: null,
  },

  // ---------- ANTARIKSA ----------
  {
    id: 'antariksa-bulan',
    kategori: 'Antariksa',
    judul: 'Bulan Menjauh Setiap Tahun',
    teks: 'Bulan menjauhi Bumi sekitar 3,8 sentimeter per tahun — kira-kira secepat kuku jari tumbuh. Pengukuran ini dilakukan dengan memantulkan laser ke cermin yang ditinggalkan astronaut Apollo di permukaan Bulan.',
    sumber: 'NASA',
  },
  {
    id: 'antariksa-venus',
    kategori: 'Antariksa',
    judul: 'Sehari di Venus Lebih Lama dari Setahun',
    teks: 'Venus berputar pada porosnya sangat lambat: satu hari di sana setara 243 hari Bumi. Sementara itu Venus hanya butuh 225 hari Bumi untuk mengelilingi Matahari — jadi harinya lebih panjang dari tahunnya.',
    sumber: 'NASA',
  },
  {
    id: 'antariksa-jejak-bulan',
    kategori: 'Antariksa',
    judul: 'Jejak Kaki di Bulan Awet Jutaan Tahun',
    teks: 'Bulan tidak punya angin dan air yang bisa mengikis permukaan. Karena itu jejak sepatu astronaut Apollo diperkirakan bisa bertahan jutaan tahun, hampir seperti baru dicetak.',
    sumber: 'NASA',
  },
  {
    id: 'antariksa-neutron',
    kategori: 'Antariksa',
    judul: 'Satu Sendok Bintang Neutron: Miliaran Ton',
    teks: 'Bintang neutron adalah sisa bintang yang sangat padat. Materi sebanyak satu sendok teh dari bintang ini beratnya bisa mencapai sekitar satu miliar ton.',
    sumber: 'NASA',
  },
  {
    id: 'antariksa-saturnus',
    kategori: 'Antariksa',
    judul: 'Saturnus Bisa Mengapung di Air',
    teks: 'Saturnus adalah planet raksasa gas yang kepadatan rata-ratanya lebih rendah dari air. Jika ada bak air sebesar planet itu, Saturnus akan mengapung seperti bola pantai raksasa.',
    sumber: null,
  },

  // ---------- SEJARAH ----------
  {
    id: 'sejarah-oxford',
    kategori: 'Sejarah',
    judul: 'Oxford Lebih Tua dari Kekaisaran Aztec',
    teks: 'Pengajaran di Universitas Oxford sudah dimulai pada tahun 1096. Kekaisaran Aztec baru berdiri lebih dari dua abad kemudian, ketika Tenochtitlan didirikan pada tahun 1325.',
    sumber: null,
  },
  {
    id: 'sejarah-mammoth',
    kategori: 'Sejarah',
    judul: 'Piramida Dibangun Saat Mammoth Masih Hidup',
    teks: 'Piramida Agung Giza dibangun sekitar tahun 2560 SM. Pada masa itu, mammoth berbulu masih hidup di muka Bumi — populasi terakhirnya di Pulau Wrangel baru punah sekitar tahun 1700 SM.',
    sumber: 'Smithsonian',
  },
  {
    id: 'sejarah-cleopatra',
    kategori: 'Sejarah',
    judul: 'Cleopatra Lebih Dekat ke Era iPhone',
    teks: 'Cleopatra wafat sekitar tahun 30 SM. Jarak waktunya ke peluncuran iPhone pertama (2007) lebih pendek daripada jarak waktunya ke pembangunan Piramida Agung yang sudah berdiri sekitar 2.500 tahun sebelum ia lahir.',
    sumber: null,
  },
  {
    id: 'sejarah-eiffel',
    kategori: 'Sejarah',
    judul: 'Menara Eiffel Memuai di Musim Panas',
    teks: 'Besi Menara Eiffel memuai saat cuaca panas. Pada puncak musim panas, menara ini bisa menjadi sekitar 15 sentimeter lebih tinggi dibanding saat musim dingin.',
    sumber: null,
  },

  // ---------- TEKNOLOGI ----------
  {
    id: 'teknologi-email',
    kategori: 'Teknologi',
    judul: 'Email Lebih Tua dari Web',
    teks: 'Surat elektronik pertama dikirim pada tahun 1971 oleh Ray Tomlinson, yang juga memilih simbol "@" untuk alamat email. World Wide Web baru diperkenalkan Tim Berners-Lee hampir dua dekade kemudian, pada 1989.',
    sumber: null,
  },
  {
    id: 'teknologi-foto',
    kategori: 'Teknologi',
    judul: 'Foto Pertama Butuh 8 Jam',
    teks: 'Foto tertua yang masih bertahan, karya Joseph Nicéphore Niépce dari tahun 1826 atau 1827, dibuat dengan membuka paparan kamera selama sekitar delapan jam. Bandingkan dengan jepretan ponsel hari ini yang selesai dalam sepersekian detik.',
    sumber: null,
  },
  {
    id: 'teknologi-bug',
    kategori: 'Teknologi',
    judul: 'Bug Komputer Pertama Benar-benar Serangga',
    teks: 'Pada 1947, tim di Universitas Harvard menemukan seekor ngengat terjepit di dalam komputer Mark II yang menyebabkan gangguan. Ngengat itu ditempel di buku catatan — dan istilah "bug" untuk gangguan komputer pun makin populer.',
    sumber: 'Smithsonian',
  },
  {
    id: 'teknologi-qr',
    kategori: 'Teknologi',
    judul: 'Kode QR Lahir dari Pabrik Mobil',
    teks: 'Kode QR ditemukan pada tahun 1994 oleh perusahaan Denso Wave di Jepang, awalnya untuk melacak komponen mobil di pabrik. Kini kode yang sama dipakai untuk membayar kopi dan membuka menu restoran.',
    sumber: null,
  },
]
