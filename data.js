/* =====================================================================
   DATA KATEGORI TEMPAT SAMPAH
   Menyimpan nama kategori, warna tempat sampah, dan penjelasan singkat.
   ===================================================================== */
const KATEGORI_SAMPAH = {
  organik: {
    id: "organik",
    nama: "Organik",
    ikon: "🥬",
    warna: "Hijau",
    deskripsi: "Sampah alami yang mudah membusuk dan terurai di tanah.",
    contoh: "Sisa makanan, kulit buah, daun kering, ampas kopi."
  },
  guna_ulang: {
    id: "guna_ulang",
    nama: "Guna ulang",
    ikon: "👕",
    warna: "Kuning",
    deskripsi: "Barang yang masih bersih dan utuh sehingga bisa dipakai kembali atau disumbangkan.",
    contoh: "Kresek bersih, toples bekas, baju layak pakai, tas belanja."
  },
  daur_ulang: {
    id: "daur_ulang",
    nama: "Daur ulang",
    ikon: "♻️",
    warna: "Biru",
    deskripsi: "Sampah bersih yang bisa diolah kembali menjadi bahan baku atau produk baru.",
    contoh: "Botol plastik minuman, kardus, kertas HVS, kaleng, botol kaca utuh."
  },
  b3: {
    id: "b3",
    nama: "B3 (Bahan Berbahaya dan Beracun)",
    ikon: "⚠️",
    warna: "Merah",
    deskripsi: "Sampah yang mengandung zat berbahaya, beracun, atau mudah meledak sehingga perlu penanganan khusus.",
    contoh: "Baterai bekas, lampu neon, obat kedaluwarsa, kaleng aerosol."
  },
  residu: {
    id: "residu",
    nama: "Residu",
    ikon: "🗑️",
    warna: "Abu-abu",
    deskripsi: "Sampah yang sulit didaur ulang atau sudah terkontaminasi kotoran, sehingga harus berakhir di TPA.",
    contoh: "Popok, plastik berminyak, styrofoam, tisu bekas, pecahan kaca."
  }
};

/* =====================================================================
   DATA SAMPAH RUMAH TANGGA (64 JENIS)
   Untuk menambah data baru, cukup salin salah satu objek di bawah ini
   ke dalam array DATA_SAMPAH, lalu ubah isinya sesuai kebutuhan.

   Properti setiap data:
   - nama        : Nama utama sampah yang tampil di kartu hasil.
   - kataKunci   : Array kata lain/sinonim (huruf kecil) agar mudah dicari.
   - kategori    : Salah satu dari: "organik", "guna_ulang", "daur_ulang", "b3", "residu".
   - langkah     : Array langkah-langkah singkat cara memilah.
   - larangan    : Array hal yang harus dihindari.
   - pemanfaatan : Contoh pemanfaatan atau pengolahan lanjut.
   - perbedaan   : (Opsional) Penjelasan jika bahan serupa punya perlakuan berbeda.
   ===================================================================== */
const DATA_SAMPAH = [
  /* -------------------- ORGANIK (HIJAU) -------------------- */
  {
    nama: "Sisa Makanan",
    kataKunci: ["nasi", "nasi basi", "sayur", "lauk", "sisa makan", "makanan basi", "buah busuk", "roti basi"],
    kategori: "organik",
    langkah: [
      "Tiriskan kuah atau minyak berlebih agar tidak terlalu becek.",
      "Pisahkan dari bungkus plastik, tusuk gigi, atau karet gelang.",
      "Masukkan ke tempat sampah organik berwarna hijau atau wadah kompos."
    ],
    larangan: [
      "Jangan dicampur dengan kemasan plastik atau kertas nasi.",
      "Jangan dibuang langsung ke saluran air atau selokan."
    ],
    pemanfaatan: "Dapat diolah menjadi kompos, pupuk organik cair (POC), atau pakan maggot BSF.",
    perbedaan: "Sisa nasi dan sayur mudah dikomposkan, sedangkan tulang besar dan minyak goreng berlebih sebaiknya tidak dimasukkan terlalu banyak ke kompos rumahan."
  },
  {
    nama: "Kulit Buah & Potongan Sayur",
    kataKunci: ["kulit pisang", "kulit jeruk", "kulit apel", "kulit bawang", "sayuran layu", "batang sayur", "sisa dapur", "sisa makanan"],
    kategori: "organik",
    langkah: [
      "Kumpulkan kulit buah dan potongan sayur bersih dari tanah berlebih.",
      "Potong kecil-kecil agar lebih cepat terurai saat dikomposkan.",
      "Simpan di wadah tertutup atau tempat sampah hijau."
    ],
    larangan: [
      "Jangan mencampurnya dengan stiker kecil yang menempel pada buah.",
      "Jangan dibungkus rapat dalam plastik sekali pakai lalu ditimbun."
    ],
    pemanfaatan: "Cocok dijadikan bahan eco-enzyme (dari kulit buah segar), kompos, atau pakan ternak."
  },
  {
    nama: "Ampas Kopi & Teh",
    kataKunci: ["kopi", "teh", "kantong teh", "teh celup", "bubuk kopi", "ampas"],
    kategori: "organik",
    langkah: [
      "Peras sisa air dari ampas kopi atau teh.",
      "Lepaskan tali, label kertas, dan staples dari kantong teh celup.",
      "Masukkan ampas ke tempat sampah hijau atau langsung ke pot tanaman."
    ],
    larangan: [
      "Jangan memasukkan kantong teh berbahan nilon/plastik halus ke kompos.",
      "Jangan mencampurnya dengan sedotan atau sendok plastik."
    ],
    pemanfaatan: "Dapat menjadi pupuk tanaman, pengusir bau di kulkas, atau scrub alami setelah dikeringkan."
  },
  {
    nama: "Cangkang Telur",
    kataKunci: ["kulit telur", "telur", "cangkang"],
    kategori: "organik",
    langkah: [
      "Bilas sebentar sisa putih telur agar tidak menimbulkan bau.",
      "Keringkan lalu remukkan hingga menjadi pecahan kecil.",
      "Campurkan ke kompos atau tempat sampah hijau."
    ],
    larangan: [
      "Jangan membuang cangkang telur utuh langsung ke tumpukan kompos karena lama terurai.",
      "Jangan dicampur dengan wadah mika atau karton telur yang kotor."
    ],
    pemanfaatan: "Sumber kalsium yang baik untuk tanaman dan campuran media tanam."
  },
  {
    nama: "Daun Kering & Ranting Kecil",
    kataKunci: ["daun", "ranting", "rumput", "bunga layu", "sampah kebun", "sampah taman", "dedaunan"],
    kategori: "organik",
    langkah: [
      "Sapu dan kumpulkan daun atau rumput dari halaman.",
      "Pisahkan dari sampah plastik, batu, atau puntung rokok.",
      "Potong ranting panjang menjadi beberapa bagian agar muat di wadah hijau."
    ],
    larangan: [
      "Jangan membakar daun kering karena asapnya mencemari udara.",
      "Jangan dibuang ke selokan karena bisa menyumbat aliran air."
    ],
    pemanfaatan: "Sangat baik sebagai mulsa penutup tanah atau bahan cokelat (karbon) untuk kompos."
  },
  {
    nama: "Tulang Ayam & Duri Ikan",
    kataKunci: ["tulang", "duri", "tulang ikan", "kepala udang", "sisa daging", "sisa makanan"],
    kategori: "organik",
    langkah: [
      "Tiriskan sisa kuah dan bumbu berminyak.",
      "Masukkan ke wadah organik tertutup agar tidak mengundang lalat dan tikus.",
      "Jika tidak memiliki fasilitas kompos khusus, serahkan bersama sampah organik harian."
    ],
    larangan: [
      "Jangan dimasukkan terlalu banyak ke kompos pot terbuka karena bisa berbau menyengat.",
      "Jangan dicampur dengan tusuk sate atau bungkus plastik."
    ],
    pemanfaatan: "Dapat diolah dengan sistem maggot BSF atau dikomposkan secara terkontrol.",
    perbedaan: "Tulang dan duri tetap organik, tetapi lebih lama terurai dibanding sayur atau buah."
  },
  {
    nama: "Ampas Kelapa",
    kataKunci: ["ampas kelapa", "kelapa parut", "ampas santan", "sisa kelapa"],
    kategori: "organik",
    langkah: [
      "Tiriskan ampas kelapa agar tidak terlalu basah.",
      "Campurkan sedikit demi sedikit ke kompos bersama bahan kering seperti daun.",
      "Jika tidak membuat kompos, masukkan ke pengumpulan sampah organik setempat."
    ],
    larangan: [
      "Jangan mencampur ampas dengan bungkus plastik atau santan kemasan.",
      "Jangan menumpuk ampas basah terlalu lama karena cepat berbau."
    ],
    pemanfaatan: "Bisa diolah menjadi kompos jika dicampur dengan bahan kering."
  },
  {
    nama: "Cangkang Kerang & Kulit Udang",
    kataKunci: ["cangkang kerang", "kulit udang", "kulit kepiting", "cangkang seafood"],
    kategori: "organik",
    langkah: [
      "Tiriskan dan pisahkan dari tusuk sate atau bungkus.",
      "Kumpulkan tertutup agar tidak mengundang lalat dan menimbulkan bau.",
      "Setorkan ke pengolah organik yang menerima cangkang; jika tidak ada, ikuti aturan sampah setempat."
    ],
    larangan: [
      "Jangan masukkan cangkang dalam jumlah banyak ke kompos rumahan biasa.",
      "Jangan membuangnya ke saluran air."
    ],
    pemanfaatan: "Sebagian pengolah dapat memanfaatkan cangkang setelah diproses khusus."
  },
  {
    nama: "Bonggol & Kulit Jagung",
    kataKunci: ["bonggol jagung", "kulit jagung", "tongkol jagung", "sisa jagung"],
    kategori: "organik",
    langkah: [
      "Pisahkan kulit jagung dari tali, karet, dan bungkus.",
      "Potong bonggol menjadi bagian kecil agar lebih cepat terurai.",
      "Masukkan ke kompos atau pengumpulan sampah organik."
    ],
    larangan: [
      "Jangan membakar kulit atau bonggol jagung.",
      "Jangan mencampurnya dengan plastik dan tusuk sate."
    ],
    pemanfaatan: "Kulit dan bonggol dapat dikomposkan jika dicacah kecil."
  },
  {
    nama: "Bunga Potong & Tanaman Layu",
    kataKunci: ["bunga layu", "bunga potong", "tanaman mati", "tanaman hias layu"],
    kategori: "organik",
    langkah: [
      "Lepaskan plastik, kawat, pita, dan pot dari tanaman.",
      "Cacah batang yang tebal menjadi bagian kecil.",
      "Masukkan ke kompos atau wadah sampah organik."
    ],
    larangan: [
      "Jangan membuang pot plastik atau kawat bersama tanaman.",
      "Jangan membakar tanaman kering."
    ],
    pemanfaatan: "Daun dan batang lunak dapat dicampur ke kompos."
  },
  {
    nama: "Serbuk Gergaji Kayu Bersih",
    kataKunci: ["serbuk gergaji", "serbuk kayu", "serutan kayu", "sisa potongan kayu"],
    kategori: "organik",
    langkah: [
      "Pastikan serbuk berasal dari kayu tanpa cat, pelitur, lem, atau bahan pengawet.",
      "Campurkan sedikit demi sedikit dengan bahan basah di kompos.",
      "Kayu olahan atau serbuk yang tidak diketahui asalnya, pisahkan dan tanyakan ke pengelola setempat."
    ],
    larangan: [
      "Jangan membakar serbuk kayu.",
      "Jangan masukkan serbuk dari MDF, kayu lapis berlem, atau kayu bercat ke kompos."
    ],
    pemanfaatan: "Serbuk kayu alami dapat menjadi bahan kering dalam kompos."
  },

  /* -------------------- DAUR ULANG (BIRU) -------------------- */
  {
    nama: "Botol Plastik Minuman",
    kataKunci: ["plastik", "botol plastik", "botol air mineral", "aqua", "le minerale", "pet", "botol soda", "botol teh", "botol minum"],
    kategori: "daur_ulang",
    langkah: [
      "Kosongkan botol lalu bilas bagian dalamnya.",
      "Lepas tutup dan label; pisahkan tutupnya.",
      "Remas botol agar hemat ruang, lalu pilah sebagai daur ulang."
    ],
    larangan: [
      "Jangan membuang botol dalam keadaan masih penuh air.",
      "Jangan membakar botol plastik karena menghasilkan gas beracun."
    ],
    pemanfaatan: "Disetor ke bank sampah untuk didaur ulang menjadi serat kain, botol baru, atau bijih plastik.",
    perbedaan: "Botol plastik bersih masuk Daur Ulang (Biru), sedangkan plastik kemasan berminyak atau sachet masuk Residu (Abu-abu). Kresek yang masih bersih masuk Guna Ulang (Kuning)."
  },
  {
    nama: "Tutup Botol Plastik",
    kataKunci: ["plastik", "tutup botol", "tutup galon", "hdpe", "penutup botol"],
    kategori: "daur_ulang",
    langkah: [
      "Pisahkan tutup botol dari badan botol karena jenis plastiknya berbeda.",
      "Bilas jika lengket atau manis, lalu keringkan.",
      "Kumpulkan dalam satu wadah agar tidak tercecer, lalu masukkan ke tempat sampah biru."
    ],
    larangan: [
      "Jangan dibuang terpisah secara acak karena mudah tercecer dan termakan hewan.",
      "Jangan dicampur dengan tutup logam atau segel aluminium."
    ],
    pemanfaatan: "Banyak diterima bank sampah dan komunitas daur ulang untuk dibuat papan plastik atau kerajinan."
  },
  {
    nama: "Kardus & Karton",
    kataKunci: ["kertas", "kardus", "dus", "dus paket", "karton", "kotak sepatu", "kardus mie instan", "box paket"],
    kategori: "daur_ulang",
    langkah: [
      "Keluarkan semua isi serta pisahkan lakban dan bubble wrap.",
      "Lipat atau pipihkan kardus agar tidak memakan tempat.",
      "Pastikan tetap kering dan masukkan ke tempat sampah biru."
    ],
    larangan: [
      "Jangan membuang kardus yang sudah basah kuyup atau terkena minyak makanan.",
      "Jangan dibakar di halaman rumah."
    ],
    pemanfaatan: "Dapat dijual atau disetor ke bank sampah, maupun dipakai ulang untuk penyimpanan barang.",
    perbedaan: "Kardus kering dan bersih masuk Daur Ulang (Biru), sedangkan kotak makanan yang berminyak (misalnya dus pizza penuh minyak) masuk Residu (Abu-abu)."
  },
  {
    nama: "Kertas HVS, Koran & Buku Bekas",
    kataKunci: ["kertas", "hvs", "koran", "majalah", "kertas bekas", "kertas tulis", "fotokopi", "buku rusak", "kertas ujian"],
    kategori: "daur_ulang",
    langkah: [
      "Pastikan kertas dalam keadaan kering dan bebas minyak.",
      "Lepaskan klip, staples besar, atau sampul plastik jika ada.",
      "Tumpuk rapi dan masukkan ke tempat sampah biru."
    ],
    larangan: [
      "Jangan mencampurnya dengan tisu bekas, kertas nasi, atau struk belanja.",
      "Jangan diremas bersama sampah basah."
    ],
    pemanfaatan: "Daur ulang menjadi kertas daur ulang, kardus, atau kertas pembungkus.",
    perbedaan: "Kertas HVS dan koran bersih masuk Daur Ulang (Biru). Buku yang masih layak baca bisa masuk Guna Ulang (Kuning), sedangkan kertas berminyak dan struk belanja masuk Residu (Abu-abu)."
  },
  {
    nama: "Kaleng Minuman & Makanan",
    kataKunci: ["kaleng", "kaleng soda", "kaleng susu", "kaleng sarden", "aluminium", "kaleng biskuit", "logam"],
    kategori: "daur_ulang",
    langkah: [
      "Kosongkan isi dan bilas sisa saus, minyak, atau minuman di dalamnya.",
      "Keringkan sebentar agar tidak berkarat atau berbau.",
      "Hati-hati dengan tepi yang tajam, lalu masukkan ke tempat sampah biru."
    ],
    larangan: [
      "Jangan mencampur kaleng makanan dengan kaleng aerosol bertekanan (itu termasuk B3).",
      "Jangan membuang kaleng masih berisi sisa makanan."
    ],
    pemanfaatan: "Logam aluminium dan kaleng dapat dilebur dan didaur ulang berkali-kali."
  },
  {
    nama: "Botol Kaca Utuh",
    kataKunci: ["kaca", "botol kaca", "botol kecap", "botol sirup", "botol saus", "beling utuh", "gelas kaca"],
    kategori: "daur_ulang",
    langkah: [
      "Kosongkan dan bilas bagian dalam botol hingga bersih.",
      "Lepaskan tutup logam atau plastik dan pilah secara terpisah.",
      "Letakkan hati-hati di tempat sampah biru atau serahkan ke pengepul/bank sampah."
    ],
    larangan: [
      "Jangan sengaja memecahkan botol kaca sebelum dibuang.",
      "Jangan dicampur dengan pecahan kaca atau lampu neon."
    ],
    pemanfaatan: "Dapat dibersihkan dan dipakai ulang atau dilebur kembali menjadi produk kaca baru.",
    perbedaan: "Botol kaca utuh masuk Daur Ulang (Biru), sedangkan pecahan kaca/beling masuk Residu (Abu-abu), dan lampu neon/bohlam masuk B3 (Merah)."
  },
  {
    nama: "Gelas Plastik Minuman",
    kataKunci: ["gelas plastik", "cup plastik", "gelas air mineral", "cup minuman", "gelas pet"],
    kategori: "daur_ulang",
    langkah: [
      "Kosongkan dan bilas gelas supaya tidak ada sisa minuman.",
      "Pisahkan sedotan dan tutupnya jika bahannya berbeda.",
      "Keringkan dan setorkan hanya jika pengepul atau bank sampah menerima jenis gelas tersebut."
    ],
    larangan: [
      "Jangan masukkan gelas kotor atau berminyak bersama plastik bersih.",
      "Jangan menganggap semua jenis gelas plastik diterima setiap tempat."
    ],
    pemanfaatan: "Gelas plastik bersih dapat diproses oleh fasilitas yang menerima jenis plastiknya."
  },
  {
    nama: "Botol Sabun, Sampo & Deterjen",
    kataKunci: ["botol sabun", "botol sampo", "botol shampoo", "botol deterjen", "botol pembersih"],
    kategori: "daur_ulang",
    langkah: [
      "Kosongkan isi botol dan gunakan sampai habis.",
      "Bilas jika petunjuk produk dan aturan setempat mengizinkan; jangan campur sisa bahan kimia.",
      "Keringkan, lalu tanyakan jenis plastik yang diterima di tempat pengumpulan."
    ],
    larangan: [
      "Jangan mencampur sisa cairan pembersih atau pemutih.",
      "Jangan buang botol berisi bahan kimia ke saluran air."
    ],
    pemanfaatan: "Botol kosong dapat didaur ulang jika jenis plastiknya diterima fasilitas setempat."
  },
  {
    nama: "Karton Minuman",
    kataKunci: ["karton minuman", "kemasan susu", "kotak susu", "tetra pak", "karton jus", "kotak jus"],
    kategori: "daur_ulang",
    langkah: [
      "Kosongkan kemasan dan bilas ringan bila diperlukan.",
      "Buka lipatan dan pipihkan agar mudah dikumpulkan.",
      "Setorkan ke tempat yang secara khusus menerima karton minuman."
    ],
    larangan: [
      "Jangan masukkan ke kertas biasa jika masih berlapis dan fasilitas tidak menerimanya.",
      "Jangan setor dalam keadaan berisi atau berbau."
    ],
    pemanfaatan: "Karton berlapis hanya dapat didaur ulang di fasilitas yang mengolah kemasan jenis ini."
  },
  {
    nama: "Amplop & Map Kertas Bersih",
    kataKunci: ["amplop", "map kertas", "kertas surat", "amplop bekas", "map karton"],
    kategori: "daur_ulang",
    langkah: [
      "Pastikan kertas kering dan tidak terkena minyak.",
      "Lepaskan plastik jendela, klip, atau bagian perekat yang mudah dilepas.",
      "Tumpuk dan setor bersama kertas daur ulang."
    ],
    larangan: [
      "Jangan campur dengan tisu, struk termal, atau kertas berminyak.",
      "Jangan basahi kertas sebelum disetor."
    ],
    pemanfaatan: "Kertas bersih dapat diproses kembali menjadi kertas atau karton."
  },
  {
    nama: "Logam Bekas Rumah Tangga",
    kataKunci: ["besi bekas", "logam bekas", "aluminium bekas", "paku", "kawat", "potongan besi"],
    kategori: "daur_ulang",
    langkah: [
      "Pisahkan logam dari plastik, kain, dan komponen elektronik.",
      "Bungkus bagian tajam agar tidak melukai petugas.",
      "Hubungi pengepul atau bank sampah untuk memastikan jenis dan ukuran yang diterima."
    ],
    larangan: [
      "Jangan masukkan kaleng bertekanan atau tabung gas ke tumpukan logam biasa.",
      "Jangan tinggalkan paku dan kawat tajam tanpa pembungkus."
    ],
    pemanfaatan: "Logam dapat dilebur kembali oleh pengolah yang menerima jenisnya."
  },
  {
    nama: "Wadah Mika Makanan",
    kataKunci: ["mika", "wadah mika", "kotak mika", "clamshell plastik", "kemasan kue mika"],
    kategori: "daur_ulang",
    langkah: [
      "Buang sisa makanan, lalu bersihkan dan keringkan wadah.",
      "Periksa kode bahan jika tersedia.",
      "Tanyakan ke tempat pengumpulan apakah wadah mika diterima."
    ],
    larangan: [
      "Jangan campur wadah berminyak dengan plastik bersih.",
      "Jangan menganggap semua mika bisa didaur ulang di setiap daerah."
    ],
    pemanfaatan: "Wadah mika bersih bisa diproses jika ada fasilitas yang menerima jenis plastiknya."
  },

  /* -------------------- GUNA ULANG (KUNING) -------------------- */
  {
    nama: "Kantong Kresek Bersih",
    kataKunci: ["plastik", "kresek", "kantong plastik", "plastik belanja", "tas kresek", "kantong belanja"],
    kategori: "guna_ulang",
    langkah: [
      "Pastikan kresek tidak sobek parah, tidak basah, dan bebas minyak.",
      "Kibaskan remah atau kotoran ringan dari bagian dalam.",
      "Lipat rapi untuk dipakai kembali atau masukkan ke tempat sampah kuning."
    ],
    larangan: [
      "Jangan menggunakan kresek kotor atau berminyak sebagai sampah guna ulang.",
      "Jangan membakar kantong kresek."
    ],
    pemanfaatan: "Dapat digunakan kembali untuk berbelanja atau melapisi tempat sampah di rumah.",
    perbedaan: "Kresek bersih masuk Guna Ulang (Kuning), sedangkan kresek kotor/berminyak masuk Residu (Abu-abu)."
  },
  {
    nama: "Toples & Wadah Plastik Bersih",
    kataKunci: ["plastik", "toples", "wadah plastik", "bekas es krim", "wadah makanan", "thinwall", "jar plastik"],
    kategori: "guna_ulang",
    langkah: [
      "Cuci bersih dengan sabun hingga tidak ada sisa makanan atau bau.",
      "Keringkan bersama tutupnya agar tetap lengkap.",
      "Simpan untuk dipakai ulang atau masukkan ke tempat sampah kuning."
    ],
    larangan: [
      "Jangan membuang wadah yang masih utuh jika masih bisa dimanfaatkan.",
      "Jangan menyimpan bahan kimia berbahaya di bekas wadah makanan."
    ],
    pemanfaatan: "Bisa dijadikan tempat penyimpanan bumbu, alat jahit, baut, atau pot semai tanaman."
  },
  {
    nama: "Pakaian & Kain Layak Pakai",
    kataKunci: ["baju bekas", "pakaian", "celana", "kain", "sprei", "handuk", "jaket", "tekstil"],
    kategori: "guna_ulang",
    langkah: [
      "Cuci bersih dan pastikan pakaian dalam keadaan kering.",
      "Pisahkan yang masih layak pakai dari yang sudah robek parah.",
      "Lipat rapi lalu masukkan ke wadah kuning atau salurkan ke pos donasi."
    ],
    larangan: [
      "Jangan menyumbangkan pakaian yang masih basah, berjamur, atau sobek berat.",
      "Jangan mencampurnya dengan sampah rumah tangga harian."
    ],
    pemanfaatan: "Didonasikan ke panti asuhan, kerabat, atau bank pakaian; kain robek bisa dijadikan lap rumah tangga."
  },
  {
    nama: "Tas Belanja & Goodie Bag Bekas",
    kataKunci: ["goodie bag", "totebag", "tas kain", "tas spunbond", "tas belanja", "kantong kanvas"],
    kategori: "guna_ulang",
    langkah: [
      "Bersihkan debu atau kotoran yang menempel di bagian dalam tas.",
      "Lipat rapi sesuai ukuran agar mudah diambil kembali.",
      "Simpan di dekat pintu/kendaraan atau taruh di wadah kuning."
    ],
    larangan: [
      "Jangan membuang tas belanja yang masih kuat hanya karena bosan motifnya.",
      "Jangan dicampur dengan sampah basah."
    ],
    pemanfaatan: "Dipakai berulang kali saat ke pasar, minimarket, atau membawa bekal."
  },
  {
    nama: "Buku & Majalah Layak Baca",
    kataKunci: ["kertas", "buku", "buku tulis", "buku pelajaran", "novel", "komik", "majalah layak baca"],
    kategori: "guna_ulang",
    langkah: [
      "Periksa apakah halaman masih lengkap dan bisa dibaca dengan baik.",
      "Bersihkan dari debu dan simpan di tempat yang kering.",
      "Pisahkan untuk disumbangkan melalui kategori guna ulang (kuning)."
    ],
    larangan: [
      "Jangan membuang buku layak baca bersama sampah dapur.",
      "Jangan membiarkannya terkena air atau lembap."
    ],
    pemanfaatan: "Dapat disumbangkan ke taman baca masyarakat, sekolah, atau perpustakaan desa.",
    perbedaan: "Buku yang masih utuh masuk Guna Ulang (Kuning), sedangkan buku yang sudah robek/rusak parah masuk Daur Ulang (Biru)."
  },
  {
    nama: "Galon Air Isi Ulang",
    kataKunci: ["galon", "galon bekas", "galon air", "wadah galon"],
    kategori: "guna_ulang",
    langkah: [
      "Kosongkan galon dan kembalikan ke depot atau penjual jika galon tersebut bisa ditukar.",
      "Jangan gunakan lagi galon yang retak, berubah bentuk, atau berbau.",
      "Tanyakan ke depot jika ragu apakah galon masih layak dipakai."
    ],
    larangan: [
      "Jangan mengisi ulang galon sekali pakai yang bukan untuk pemakaian berulang.",
      "Jangan membuang galon utuh ke tempat sampah biasa."
    ],
    pemanfaatan: "Galon isi ulang yang layak dipakai kembali melalui sistem tukar di depot."
  },
  {
    nama: "Sepatu & Sandal Layak Pakai",
    kataKunci: ["sepatu bekas", "sandal bekas", "alas kaki", "sepatu layak pakai"],
    kategori: "guna_ulang",
    langkah: [
      "Bersihkan sepatu atau sandal dan pastikan masih layak dipakai.",
      "Pasangkan dan ikat supaya tidak tercecer.",
      "Salurkan ke orang yang membutuhkan atau tempat donasi."
    ],
    larangan: [
      "Jangan donasikan alas kaki yang basah, berjamur, atau berbahaya dipakai.",
      "Jangan campur alas kaki layak pakai dengan sampah basah."
    ],
    pemanfaatan: "Dapat dipakai kembali atau disumbangkan."
  },
  {
    nama: "Mainan Anak Non-elektronik",
    kataKunci: ["mainan", "boneka", "mobil-mobilan", "balok mainan", "mainan anak"],
    kategori: "guna_ulang",
    langkah: [
      "Periksa apakah mainan masih aman dan bagian kecilnya lengkap.",
      "Cuci atau lap bersih, lalu keringkan.",
      "Salurkan untuk dipakai kembali atau donasikan."
    ],
    larangan: [
      "Jangan berikan mainan yang retak tajam atau berjamur.",
      "Pisahkan mainan elektronik dan baterainya."
    ],
    pemanfaatan: "Dapat dipakai kembali oleh anak lain."
  },
  {
    nama: "Perabot Rumah Tangga Layak Pakai",
    kataKunci: ["kursi", "meja", "lemari", "rak buku", "perabot", "furnitur", "furniture"],
    kategori: "guna_ulang",
    langkah: [
      "Pastikan perabot masih kokoh dan aman digunakan.",
      "Bersihkan dan foto kondisinya jika akan diberikan atau dijual.",
      "Hubungi penerima atau layanan pengangkutan barang besar sebelum memindahkan."
    ],
    larangan: [
      "Jangan tinggalkan perabot di trotoar atau pinggir jalan.",
      "Jangan berikan perabot yang rapuh atau berjamur tanpa memberi tahu kondisinya."
    ],
    pemanfaatan: "Dapat digunakan kembali, diperbaiki, atau disalurkan ke orang lain."
  },
  {
    nama: "Peralatan Dapur yang Masih Layak",
    kataKunci: ["panci", "wajan", "spatula", "sendok sayur", "peralatan dapur", "alat masak"],
    kategori: "guna_ulang",
    langkah: [
      "Cuci bersih dan periksa apakah gagang serta permukaannya aman.",
      "Gunakan kembali atau berikan kepada orang yang membutuhkan.",
      "Jika rusak, pisahkan bahan logam dan tanyakan ke pengepul."
    ],
    larangan: [
      "Jangan berikan alat masak dengan lapisan yang mengelupas atau bagian tajam.",
      "Jangan campur peralatan rusak dengan sampah organik."
    ],
    pemanfaatan: "Peralatan yang masih aman dapat digunakan kembali."
  },
  {
    nama: "Bubble Wrap & Plastik Pelindung Bersih",
    kataKunci: ["bubble wrap", "gelembung plastik", "plastik pelindung paket", "plastik pembungkus paket"],
    kategori: "guna_ulang",
    langkah: [
      "Pastikan plastik pelindung bersih dan tidak basah.",
      "Gulung atau lipat rapi agar tidak tercecer.",
      "Simpan untuk dipakai ulang atau tanyakan apakah pengepul menerimanya."
    ],
    larangan: [
      "Jangan bakar plastik pelindung.",
      "Jangan setor dalam keadaan kotor atau menempel banyak lakban."
    ],
    pemanfaatan: "Dapat digunakan kembali untuk membungkus barang."
  },
  {
    nama: "Stoples Kaca Kosong",
    kataKunci: ["stoples kaca", "toples kaca", "jar kaca", "wadah kaca"],
    kategori: "guna_ulang",
    langkah: [
      "Kosongkan, cuci, dan keringkan stoples.",
      "Simpan untuk wadah bumbu atau berikan jika masih utuh.",
      "Jika akan didaur ulang, lepas tutupnya dan tanyakan jenis kaca yang diterima."
    ],
    larangan: [
      "Jangan gunakan stoples retak untuk menyimpan makanan.",
      "Bungkus pecahan kaca dengan aman dan jangan masukkan ke wadah kaca utuh."
    ],
    pemanfaatan: "Dapat dipakai ulang sebagai wadah penyimpanan."
  },
  {
    nama: "Minyak Jelantah",
    kataKunci: ["minyak", "jelantah", "minyak goreng bekas", "minyak bekas"],
    kategori: "daur_ulang",
    langkah: [
      "Tunggu sampai minyak dingin, lalu saring sisa makanan.",
      "Tuang ke botol atau wadah tertutup yang tidak bocor.",
      "Setorkan hanya ke pengepul atau titik kumpul yang menerima minyak jelantah."
    ],
    larangan: [
      "Jangan menuangkan minyak ke wastafel, selokan, tanah, atau kompos.",
      "Jangan mencampur minyak dengan bahan kimia atau cairan lain."
    ],
    pemanfaatan: "Dapat diolah menjadi produk lain oleh pengumpul atau pengolah khusus."
  },

  /* -------------------- B3 (MERAH) -------------------- */
  {
    nama: "Baterai Bekas",
    kataKunci: ["baterai", "batre", "baterai aa", "baterai aaa", "baterai jam", "baterai remote", "baterai kancing"],
    kategori: "b3",
    langkah: [
      "Pastikan baterai tidak dicampur dengan sampah rumah tangga biasa.",
      "Tutup kedua ujung kutub baterai dengan selotip jika memungkinkan agar tidak terjadi korsleting.",
      "Simpan di wadah kering tertutup lalu serahkan ke tempat sampah merah atau drop box B3."
    ],
    larangan: [
      "Jangan membakar, membuka paksa, atau membuang baterai ke tanah/selokan.",
      "Jangan menyimpan baterai bocor di tempat yang mudah dijangkau anak-anak."
    ],
    pemanfaatan: "Harus ditangani fasilitas pengolahan limbah B3 agar logam beratnya tidak mencemari tanah dan air."
  },
  {
    nama: "Lampu Neon & Bohlam Rusak",
    kataKunci: ["kaca", "lampu", "lampu neon", "bohlam", "lampu tl", "lampu cfl", "lampu led", "lampu hemat energi"],
    kategori: "b3",
    langkah: [
      "Matikan listrik dan tunggu hingga lampu benar-benar dingin sebelum dipegang.",
      "Bungkus lampu dengan kardus atau koran bekas agar tidak mudah pecah.",
      "Masukkan ke tempat sampah merah (B3) atau titik pengumpulan limbah elektronik."
    ],
    larangan: [
      "Jangan sengaja memecahkan lampu neon karena dapat mengandung uap merkuri berbahaya.",
      "Jangan dicampur dengan botol kaca daur ulang."
    ],
    pemanfaatan: "Bagian kaca dan komponennya diproses khusus oleh pengelola limbah B3 resmi.",
    perbedaan: "Walaupun berbahan kaca, lampu neon/bohlam masuk B3 (Merah), bukan Daur Ulang (Biru) seperti botol kaca."
  },
  {
    nama: "Obat Kedaluwarsa & Botol Obat",
    kataKunci: ["obat", "obat expired", "pil", "tablet", "sirup obat", "vitamin rusak", "strip obat", "kapsul"],
    kategori: "b3",
    langkah: [
      "Keluarkan obat dari kemasan asli lalu hilangkan label nama pribadi jika ada.",
      "Masukkan ke kantong terpisah dan campur dengan bahan tidak menarik (seperti ampas kopi) agar tidak disalahgunakan.",
      "Serahkan ke fasilitas kesehatan, apotek yang menerima limbah obat, atau tempat sampah B3 merah."
    ],
    larangan: [
      "Jangan membuang obat ke toilet atau wastafel karena mencemari air.",
      "Jangan membuangnya di tempat sampah terbuka tanpa pengaman."
    ],
    pemanfaatan: "Dimusnahkan secara aman oleh instalasi pengelolaan limbah medis/B3."
  },
  {
    nama: "Kaleng Aerosol & Semprotan",
    kataKunci: ["aerosol", "obat nyamuk semprot", "baygon", "hairspray", "cat semprot", "pilox", "pengharum ruangan semprot"],
    kategori: "b3",
    langkah: [
      "Pastikan isi semprotan sudah benar-benar habis digunakan.",
      "Jauhkan dari sumber panas, kompor, atau sinar matahari langsung.",
      "Buang terpisah ke tempat sampah merah (B3)."
    ],
    larangan: [
      "Jangan melubangi atau membakar kaleng aerosol karena berisiko meledak.",
      "Jangan disatukan dengan kaleng minuman atau makanan."
    ],
    pemanfaatan: "Ditangani khusus sebagai limbah B3 agar tekanan dan sisa kimianya aman."
  },
  {
    nama: "Limbah Elektronik Kecil (E-Waste)",
    kataKunci: ["elektronik", "charger", "kabel", "hp rusak", "powerbank", "earphone", "mouse rusak", "e-waste"],
    kategori: "b3",
    langkah: [
      "Lepaskan baterai yang bisa dicopot dan pisahkan.",
      "Hapus data pribadi jika perangkat berupa ponsel atau kartu memori.",
      "Kumpulkan di wadah khusus B3 (merah) atau serahkan ke drop box e-waste resmi."
    ],
    larangan: [
      "Jangan membongkar sendiri komponen bertegangan atau baterai yang menggembung.",
      "Jangan dibuang ke tempat sampah organik atau residu."
    ],
    pemanfaatan: "Logam berharga di dalamnya dapat dipulihkan oleh fasilitas daur ulang e-waste resmi."
  },
  {
    nama: "Powerbank & Baterai Lithium",
    kataKunci: ["powerbank rusak", "baterai lithium", "baterai isi ulang", "baterai tanam", "baterai menggembung"],
    kategori: "b3",
    langkah: [
      "Pisahkan dari sampah rumah tangga dan simpan di tempat kering.",
      "Jangan menekan, menusuk, atau membuka baterai.",
      "Serahkan ke titik pengumpulan baterai atau limbah elektronik yang menerima baterai lithium."
    ],
    larangan: [
      "Jangan buang powerbank ke tempat sampah biasa.",
      "Jangan gunakan atau cas baterai yang menggembung, panas, atau bocor."
    ],
    pemanfaatan: "Baterai diproses khusus agar bahan di dalamnya tidak mencemari lingkungan atau memicu kebakaran."
  },
  {
    nama: "Termometer Raksa",
    kataKunci: ["termometer raksa", "termometer merkuri", "air raksa", "merkuri"],
    kategori: "b3",
    langkah: [
      "Jangan pecahkan termometer.",
      "Simpan dalam wadah kaku tertutup dan jauhkan dari anak-anak.",
      "Hubungi fasilitas kesehatan atau pengelola limbah B3 untuk petunjuk penyerahan."
    ],
    larangan: [
      "Jangan menyapu atau menyedot raksa jika termometer pecah.",
      "Jangan membuang raksa ke saluran air atau tempat sampah biasa."
    ],
    pemanfaatan: "Termometer raksa harus ditangani pengelola limbah B3."
  },
  {
    nama: "Sisa Pestisida & Kemasan Pestisida",
    kataKunci: ["pestisida", "racun serangga", "obat hama", "kemasan pestisida", "botol pestisida"],
    kategori: "b3",
    langkah: [
      "Simpan dalam kemasan asli yang tertutup dan tetap berlabel.",
      "Jauhkan dari makanan, anak-anak, dan hewan.",
      "Tanyakan cara penyerahan ke pengelola limbah B3 atau layanan pertanian setempat."
    ],
    larangan: [
      "Jangan gunakan ulang kemasan untuk air atau makanan.",
      "Jangan tuangkan sisa pestisida ke tanah, selokan, atau toilet."
    ],
    pemanfaatan: "Sisa dan kemasannya perlu penanganan khusus; ikuti petunjuk label dan layanan setempat."
  },
  {
    nama: "Tabung LPG Kosong atau Rusak",
    kataKunci: ["tabung gas", "tabung lpg", "gas elpiji", "tabung gas bocor", "elpiji"],
    kategori: "b3",
    langkah: [
      "Jangan mencoba memperbaiki tabung yang bocor atau rusak.",
      "Jauhkan dari api dan sumber panas; jika tercium gas, ikuti prosedur keselamatan dan hubungi petugas.",
      "Kembalikan atau laporkan ke agen/pangkalan resmi untuk penanganan."
    ],
    larangan: [
      "Jangan masukkan tabung ke tempat sampah atau tumpukan besi.",
      "Jangan melubangi, membakar, atau membongkar tabung."
    ],
    pemanfaatan: "Tabung harus dikembalikan ke jalur distribusi resmi, bukan dibuang bersama sampah."
  },
  {
    nama: "Cat, Thinner & Pembersih Kimia",
    kataKunci: ["cat", "thinner", "pemutih", "cairan pembersih", "pestisida", "lem kuat", "oli bekas", "bahan kimia"],
    kategori: "b3",
    langkah: [
      "Tutup rapat wadah asli agar cairan tidak tumpah atau menguap.",
      "Beri label sederhana jika wadah asli sudah pudar.",
      "Serahkan ke tempat sampah merah (B3) atau pengelola limbah B3 setempat."
    ],
    larangan: [
      "Jangan menuangkan sisa cat, oli, atau thinner ke got, toilet, atau tanah.",
      "Jangan mencampurkan dua jenis cairan kimia pembersih sekaligus."
    ],
    pemanfaatan: "Diolah di fasilitas limbah B3 untuk mencegah pencemaran lingkungan."
  },

  /* -------------------- RESIDU (ABU-ABU) -------------------- */
  {
    nama: "Popok Sekali Pakai & Pembalut",
    kataKunci: ["popok", "pampers", "diapers", "popok bayi", "popok dewasa", "pembalut", "softex"],
    kategori: "residu",
    langkah: [
      "Buang kotoran padat ke dalam kloset terlebih dahulu.",
      "Gulung popok atau pembalut dengan rapi dan rekatkan perekatnya.",
      "Masukkan ke tempat sampah residu berwarna abu-abu."
    ],
    larangan: [
      "Jangan membuang popok langsung ke sungai atau saluran air.",
      "Jangan dicampur dengan sampah organik atau daur ulang."
    ],
    pemanfaatan: "Tidak cocok didaur ulang di rumah tangga; ditangani sebagai sampah residu menuju TPA."
  },
  {
    nama: "Plastik Kemasan Berminyak & Sachet",
    kataKunci: ["plastik", "sachet", "bungkus mie instan", "bungkus snack", "plastik gorengan", "sachet kopi", "bungkus keripik", "kresek kotor"],
    kategori: "residu",
    langkah: [
      "Pastikan tidak ada lagi sisa makanan padat di dalamnya.",
      "Remas atau kumpulkan rapi agar tidak tercecer tertiup angin.",
      "Masukkan ke tempat sampah residu berwarna abu-abu."
    ],
    larangan: [
      "Jangan dicampur ke tempat sampah daur ulang biru bersama botol plastik bersih.",
      "Jangan dibakar karena menghasilkan asap beracun."
    ],
    pemanfaatan: "Sebagian komunitas dapat memanfaatkannya untuk ecobrick bila dicuci bersih dan kering; bila berminyak, masuk residu.",
    perbedaan: "Berbeda dengan botol plastik bersih (Daur Ulang/Biru) dan kresek bersih (Guna Ulang/Kuning), plastik sachet atau berminyak sulit didaur ulang sehingga masuk Residu (Abu-abu)."
  },
  {
    nama: "Styrofoam (Gabus Makanan)",
    kataKunci: ["styrofoam", "gabus", "kotak nasi gabus", "foam makanan", "cup mie styrofoam", "sterofoam"],
    kategori: "residu",
    langkah: [
      "Bersihkan sisa makanan yang menempel di dalamnya.",
      "Patahkan seperlunya jika terlalu besar agar muat di wadah.",
      "Masukkan ke tempat sampah residu berwarna abu-abu."
    ],
    larangan: [
      "Jangan membakar styrofoam karena mengeluarkan asap hitam berbahaya.",
      "Jangan dibuang sembarangan karena sangat ringan dan mudah mengotori sungai."
    ],
    pemanfaatan: "Sulit didaur ulang secara umum; cara terbaik adalah mengurangi penggunaannya dengan membawa wadah makan sendiri."
  },
  {
    nama: "Kertas Berminyak, Struk Belanja & Tisu Bekas",
    kataKunci: ["kertas", "kertas nasi", "struk", "struk belanja", "tisu", "tisu bekas", "kotak pizza berminyak", "kertas gorengan", "thermal"],
    kategori: "residu",
    langkah: [
      "Pisahkan dari kertas bersih seperti koran atau HVS.",
      "Pastikan tisu bekas terlipat rapi agar lebih higienis.",
      "Masukkan ke tempat sampah residu berwarna abu-abu."
    ],
    larangan: [
      "Jangan dimasukkan ke tempat sampah biru karena minyak dan lapisan kertas thermal merusak proses daur ulang kertas.",
      "Jangan dibuang sembarangan."
    ],
    pemanfaatan: "Berakhir sebagai residu; sebagai gantinya, kurangi penggunaan tisu dan gunakan lap kain.",
    perbedaan: "Kertas bersih seperti HVS dan koran masuk Daur Ulang (Biru), sedangkan kertas berminyak, struk kasir, dan tisu bekas masuk Residu (Abu-abu)."
  },
  {
    nama: "Pecahan Kaca & Keramik",
    kataKunci: ["kaca", "beling", "pecahan kaca", "gelas pecah", "piring pecah", "keramik", "kaca pecah"],
    kategori: "residu",
    langkah: [
      "Sapulah pecahan kecil dengan hati-hati tanpa menyentuh langsung dengan tangan kosong.",
      "Bungkus tebal dengan koran bekas atau masukkan ke dalam kotak karton tertutup.",
      "Tulis tanda 'HATI-HATI PECAHAN KACA' lalu taruh di tempat sampah residu abu-abu."
    ],
    larangan: [
      "Jangan dimasukkan ke kantong plastik tipis tanpa pelindung agar tidak melukai petugas kebersihan.",
      "Jangan dicampur dengan botol kaca utuh."
    ],
    pemanfaatan: "Masuk residu demi keselamatan; cegah risiko cedera dengan pelabelan jelas.",
    perbedaan: "Botol kaca utuh masuk Daur Ulang (Biru), sedangkan pecahan kaca dan keramik masuk Residu (Abu-abu) karena berisiko melukai petugas pemilah."
  },
  {
    nama: "Masker Medis & Sarung Tangan Bekas",
    kataKunci: ["masker", "masker medis", "masker bedah", "kn95", "sarung tangan medis", "kassa"],
    kategori: "residu",
    langkah: [
      "Lipat bagian dalam masker menghadap ke dalam.",
      "Ikat atau gunting talinya agar tidak digunakan ulang atau menjerat hewan.",
      "Masukkan ke tempat sampah residu abu-abu yang tertutup."
    ],
    larangan: [
      "Jangan membuang masker di jalan atau semak-semak.",
      "Jangan mencampurnya dengan sampah daur ulang."
    ],
    pemanfaatan: "Tidak dapat didaur ulang di rumah tangga; untuk alternatif lebih ramah lingkungan, gunakan masker kain saat tidak sakit."
  },
  {
    nama: "Puntung Rokok",
    kataKunci: ["rokok", "puntung rokok", "filter rokok", "abu rokok"],
    kategori: "residu",
    langkah: [
      "Pastikan bara api sudah benar-benar padam (bisa dibasahi sedikit air).",
      "Kumpulkan di asbak atau wadah tertutup.",
      "Masukkan ke tempat sampah residu berwarna abu-abu."
    ],
    larangan: [
      "Jangan membuang puntung yang masih menyala ke tempat sampah karena berisiko kebakaran.",
      "Jangan membuangnya ke selokan, pot tanaman, atau tanah."
    ],
    pemanfaatan: "Tidak bisa dijadikan kompos karena filter rokok mengandung serat plastik dan zat kimia berbahaya."
  },
  {
    nama: "Sedotan & Sendok Plastik Sekali Pakai",
    kataKunci: ["sedotan", "sedotan plastik", "sendok plastik", "garpu plastik", "alat makan sekali pakai"],
    kategori: "residu",
    langkah: [
      "Kosongkan sisa minuman atau makanan.",
      "Bungkus agar tidak tercecer dan melukai petugas.",
      "Masukkan ke residu, kecuali ada program setempat yang menerima plastik kecil."
    ],
    larangan: [
      "Jangan campur sedotan kotor dengan botol plastik daur ulang.",
      "Jangan buang ke selokan atau sungai."
    ],
    pemanfaatan: "Kurangi pemakaian dan bawa alat makan yang dapat digunakan berulang kali."
  },
  {
    nama: "Tisu Basah & Kapas Bekas",
    kataKunci: ["tisu basah", "wet wipes", "kapas bekas", "cotton pad", "kapas wajah"],
    kategori: "residu",
    langkah: [
      "Lipat atau bungkus setelah digunakan.",
      "Masukkan ke tempat sampah residu yang tertutup.",
      "Kurangi pemakaian sekali pakai jika tersedia lap yang bisa dicuci."
    ],
    larangan: [
      "Jangan buang tisu basah ke toilet karena dapat menyumbat saluran.",
      "Jangan campur dengan kertas daur ulang atau kompos."
    ],
    pemanfaatan: "Tidak cocok didaur ulang; buang sebagai residu."
  },
  {
    nama: "Sikat Gigi & Tube Pasta Gigi",
    kataKunci: ["sikat gigi bekas", "sikat gigi", "tube pasta gigi", "kemasan pasta gigi", "odol"],
    kategori: "residu",
    langkah: [
      "Kosongkan tube pasta gigi sebisa mungkin.",
      "Pisahkan bagian yang mudah dilepas jika aturan pengumpulan setempat memintanya.",
      "Masukkan ke residu jika tidak ada program khusus yang menerimanya."
    ],
    larangan: [
      "Jangan masukkan sikat atau tube ke daur ulang plastik umum tanpa memastikan jenis bahannya.",
      "Jangan bakar plastik."
    ],
    pemanfaatan: "Cari program pengumpulan khusus; jika tidak ada, buang sebagai residu."
  },
  {
    nama: "Pasir Kucing & Kotoran Hewan",
    kataKunci: ["pasir kucing", "kotoran kucing", "kotoran anjing", "kotoran hewan", "pasir hewan"],
    kategori: "residu",
    langkah: [
      "Masukkan kotoran ke kantong yang tidak bocor dan ikat rapat.",
      "Buang ke residu sesuai jadwal pengangkutan setempat.",
      "Cuci tangan setelah membersihkan kotoran hewan."
    ],
    larangan: [
      "Jangan masukkan pasir bekas atau kotoran hewan ke kompos rumah.",
      "Jangan buang pasir ke toilet atau selokan."
    ],
    pemanfaatan: "Tidak untuk kompos rumah; buang dengan aman sebagai residu."
  },
  {
    nama: "Rambut & Potongan Kuku",
    kataKunci: ["rambut rontok", "potongan rambut", "potongan kuku", "kuku bekas"],
    kategori: "residu",
    langkah: [
      "Kumpulkan rambut dan kuku agar tidak beterbangan.",
      "Bungkus atau masukkan ke tempat sampah residu.",
      "Bersihkan sisa potongan dari lantai atau saluran kamar mandi."
    ],
    larangan: [
      "Jangan buang gumpalan rambut ke saluran air karena bisa menyumbat.",
      "Jangan campur dengan sisa makanan."
    ],
    pemanfaatan: "Dalam jumlah rumah tangga, buang sebagai residu."
  },
  {
    nama: "Pisau Cukur Sekali Pakai",
    kataKunci: ["pisau cukur", "alat cukur sekali pakai", "razor bekas", "silet cukur"],
    kategori: "residu",
    langkah: [
      "Tutup bagian pisau atau bungkus dengan bahan tebal.",
      "Masukkan ke wadah tertutup sebelum dibuang.",
      "Beri tahu petugas jika wadah berisi benda tajam."
    ],
    larangan: [
      "Jangan buang silet terbuka ke kantong sampah tipis.",
      "Jangan campur dengan barang daur ulang lepas."
    ],
    pemanfaatan: "Buang dengan aman sebagai residu agar tidak melukai orang."
  },
  {
    nama: "Debu & Isi Kantong Penyedot Debu",
    kataKunci: ["debu vacuum", "debu penyedot debu", "isi vacuum cleaner", "kantong vacuum"],
    kategori: "residu",
    langkah: [
      "Matikan dan cabut alat sebelum mengosongkan kantong atau wadah.",
      "Masukkan debu ke kantong tertutup agar tidak beterbangan.",
      "Buang ke residu."
    ],
    larangan: [
      "Jangan tuang debu ke saluran air.",
      "Jangan masukkan debu dan isi kantong ke kompos."
    ],
    pemanfaatan: "Tidak untuk daur ulang; buang sebagai residu."
  },
  {
    nama: "Kemasan Foil Berlapis",
    kataKunci: ["bungkus foil", "kemasan foil", "bungkus aluminium", "kemasan kopi sachet", "bungkus snack foil"],
    kategori: "residu",
    langkah: [
      "Kosongkan sisa makanan atau bubuk dari kemasan.",
      "Lipat atau kumpulkan agar tidak tercecer.",
      "Masukkan ke residu kecuali ada program yang menerima kemasan multilapis."
    ],
    larangan: [
      "Jangan campur dengan kaleng aluminium atau kertas bersih.",
      "Jangan bakar kemasan."
    ],
    pemanfaatan: "Kemasan multilapis sulit dipisahkan; kurangi pemakaian dan cek program khusus setempat."
  },
  {
    nama: "Gelas Kertas Berlapis Plastik",
    kataKunci: ["gelas kertas", "cup kertas", "gelas kopi", "cup kopi", "gelas minuman panas"],
    kategori: "residu",
    langkah: [
      "Kosongkan dan pisahkan tutup plastik.",
      "Cek apakah tempat pengumpulan menerima gelas kertas berlapis.",
      "Jika tidak ada program khusus, masukkan ke residu."
    ],
    larangan: [
      "Jangan campur dengan kertas bersih karena lapisannya berbeda.",
      "Jangan setor dalam keadaan masih berisi minuman."
    ],
    pemanfaatan: "Hanya dapat didaur ulang di fasilitas yang menerima gelas berlapis."
  },
  {
    nama: "Tekstil Rusak Berat",
    kataKunci: ["baju robek", "kain rusak", "tekstil rusak", "kain lapuk", "pakaian tidak layak"],
    kategori: "residu",
    langkah: [
      "Pastikan kain sudah tidak layak diperbaiki atau dipakai sebagai lap.",
      "Cari pengumpulan tekstil khusus jika tersedia.",
      "Jika tidak ada, bungkus dan buang sesuai aturan residu setempat."
    ],
    larangan: [
      "Jangan berikan pakaian berjamur atau rusak berat sebagai donasi.",
      "Jangan masukkan kain basah ke karung bersama sampah kering."
    ],
    pemanfaatan: "Sebagian tekstil dapat diolah menjadi lap atau bahan isian; pastikan program setempat menerimanya."
  },
  {
    nama: "Spons Cuci Piring Bekas",
    kataKunci: ["spons cuci piring", "spons dapur", "spons bekas", "busa cuci piring"],
    kategori: "residu",
    langkah: [
      "Peras sisa air dan sabun.",
      "Masukkan ke residu setelah tidak digunakan lagi.",
      "Ganti spons secara berkala dan jangan campur dengan kompos."
    ],
    larangan: [
      "Jangan masukkan spons bekas ke daur ulang plastik umum.",
      "Jangan bakar spons."
    ],
    pemanfaatan: "Tidak umum didaur ulang melalui pengumpulan rumah tangga."
  }
];
