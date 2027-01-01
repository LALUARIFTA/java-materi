import { program } from '../program.js';

export const dasar = [
    {
        id: 'jalan-java', title: 'JDK, JVM dan terminal', minutes: 8,
        intro: 'Ikuti perjalanan Main.java dari teks sampai menjadi program yang berjalan.',
        heading: 'Dari kode ke keluaran',
        lead: 'Editor ini menyiapkan alat kompilasi di browser. Untuk mencoba di komputer, pasang JDK 21, unduh Main.java, lalu buka terminal di folder unduhan.',
        terms: [
            ['javac -version', 'JDK berisi alat pengembangan. Periksa bahwa javac dan java -version memakai versi yang sesuai.'],
            ['javac Main.java', 'Kompilator memeriksa sintaks dan tipe, lalu menghasilkan Main.class berisi bytecode. Jika kompilasi gagal, perbaiki pesan pertama dahulu.'],
            ['java Main satu dua', 'JVM memuat kelas Main dan meneruskan dua argumen ke main. Di browser, TeaVM menjalankan hasil kompilasi sebagai WebAssembly tanpa argumen terminal.']
        ],
        expected: 'Argumen: 0\nSelamat belajar!',
        code: program(`// args bukan masukan dari keyboard.
System.out.println("Argumen: " + args.length);
System.out.println("Selamat belajar!");`),
        challenge: 'Hapus titik koma terakhir dan jalankan. Perbaiki kode, lalu coba mengisi Masukan dengan dua kata. Apakah args.length berubah?',
        solution: 'Kompilator meminta tanda ;. Setelah diperbaiki, Masukan tetap tidak mengubah args.length: kotak itu memasok System.in. Di terminal, java Main satu dua menghasilkan Argumen: 2.',
        question: 'Berkas apa yang dihasilkan javac Main.java untuk contoh ini di JDK?',
        choices: ['Main.class', 'Main.exe', 'Main.jar'], correct: 0,
        why: 'javac menghasilkan bytecode kelas. Mengemasnya ke arsip JAR adalah langkah terpisah.'
    },
    {
        id: 'konversi', title: 'Konversi dan batas angka', minutes: 7,
        intro: 'Bedakan teks angka, bilangan bulat, dan hasil perhitungan yang melebihi batas.',
        heading: 'Kapan perlu long?',
        lead: 'Java menentukan tipe operasi sebelum menyimpan hasilnya. Mengubah tipe variabel tujuan saja tidak memperlebar operasi di sisi kanan.',
        terms: [
            ['Integer.parseInt', 'Mengubah teks desimal menjadi int. Spasi di ujung bisa dibuang dengan trim. Teks yang tak sesuai atau di luar rentang int akan ditolak.'],
            ['Integer.MAX_VALUE', 'Nilai terbesar int adalah 2.147.483.647. Penjumlahan int biasa yang melewati batas melingkar ke nilai negatif.'],
            ['(long) n + 1', 'Konversikan salah satu operand sebelum penjumlahan. Jika hasil harus tetap int, Math.addExact bisa melaporkan luapan sebagai kesalahan.']
        ],
        expected: '421\n43\n-2147483648\n2147483648',
        code: program(`String teks = "42";
System.out.println(teks + 1);
System.out.println(Integer.parseInt(teks) + 1);
int n = Integer.MAX_VALUE;
System.out.println(n + 1);
System.out.println((long) n + 1);`),
        challenge: 'Pindahkan konversi sehingga baris terakhir menghitung (long) (n + 1). Prediksi tanda hasilnya.',
        solution: 'Hasilnya -2147483648. Tanda kurung membuat n + 1 dihitung sebagai int terlebih dahulu. Alternatif aman untuk contoh awal adalah n + 1L.',
        question: 'Ekspresi mana yang menjumlahkan dua nilai, bukan menyambung teks?',
        choices: ['"4" + 2', 'Integer.parseInt("4") + 2', '4 + "2"'], correct: 1,
        why: 'parseInt menghasilkan int. Dua operand int membuat + melakukan penjumlahan.'
    },
    {
        id: 'string-builder', title: 'Merangkai teks', minutes: 6,
        intro: 'Susun nomor antrean dan nama pelanggan tanpa mengubah teks asal.',
        heading: 'Teks tetap dan penampung yang bisa diubah',
        lead: 'Gunakan + untuk gabungan pendek. Saat merangkai banyak bagian bertahap, StringBuilder menyimpan karakter yang bisa diperbarui dalam satu penampung.',
        terms: [
            ['append', 'Tambahkan teks atau angka ke ujung. Hasil pemanggilan adalah penampung yang sama, jadi append bisa dirangkai.'],
            ['insert', 'Sisipkan teks sebelum indeks tertentu. Indeks 0 berarti permulaan; penyisipan di depan dapat menggeser semua karakter lain.'],
            ['toString()', 'Ambil String dari keadaan saat ini. Mengubah penampung sesudahnya tidak mengubah String yang sudah diambil.']
        ],
        expected: 'A-17\nA-17: Ayu',
        code: program(`StringBuilder tiket = new StringBuilder();
tiket.append("A-").append(17);
String nomor = tiket.toString();
tiket.append(": Ayu");
System.out.println(nomor);
System.out.println(tiket);`),
        challenge: 'Setelah mengambil nomor, sisipkan kata Loket dan satu spasi di awal tiket. Bagaimana kedua baris berubah?',
        solution: 'Tambahkan tiket.insert(0, "Loket ");. Baris pertama tetap A-17, sedangkan baris kedua menjadi Loket A-17: Ayu.',
        question: 'Metode mana yang menghasilkan String terpisah dari penampung?',
        choices: ['append()', 'insert()', 'toString()'], correct: 2,
        why: 'toString mengambil isi saat itu. append dan insert mengubah penampung.'
    },
    {
        id: 'logika', title: 'Logika dan kondisi', minutes: 7,
        intro: 'Gabungkan syarat untuk menentukan siapa yang boleh masuk ke kelas.',
        heading: 'Baca kondisi sebagai aturan',
        lead: 'Peserta harus terdaftar. Biaya dianggap terpenuhi jika ia sudah membayar atau mendapatkan beasiswa. Tanda kurung menunjukkan aturan mana yang dikelompokkan.',
        terms: [
            ['&& dan ||', 'AND mensyaratkan kedua sisi benar. OR cukup salah satu. && dikerjakan sebelum || jika tidak ada tanda kurung.'],
            ['Evaluasi singkat', 'Jika sisi kiri && salah, sisi kanan dilewati. Untuk ||, sisi kanan dilewati saat sisi kiri benar. Urutan penting untuk menjaga operasi yang belum aman.'],
            ['kondisi ? a : b', 'Ekspresi bersyarat menghasilkan a bila kondisi benar, b bila salah. Hanya cabang yang dipilih yang dihitung.']
        ],
        expected: 'Ditolak\nfalse',
        code: program(`boolean terdaftar = false;
boolean bayar = false;
boolean beasiswa = true;
boolean boleh = terdaftar && (bayar || beasiswa);
System.out.println(boleh ? "Masuk" : "Ditolak");
int pembagi = 0;
boolean habis = pembagi != 0 && 6 % pembagi == 0;
System.out.println(habis);`),
        challenge: 'Hilangkan tanda kurung di sekitar bayar || beasiswa. Temukan kasus ketika aturan pendaftaran tidak lagi terpenuhi.',
        solution: 'Dengan data awal hasilnya berubah menjadi Masuk. Tanpa kurung, (terdaftar && bayar) || beasiswa membolehkan semua penerima beasiswa, termasuk yang belum terdaftar.',
        question: 'Mengapa 6 % pembagi tidak menyebabkan kesalahan pada contoh awal?',
        choices: ['Sisi kanan && dilewati', 'Sisa bagi nol selalu nol', 'Java mengubah pembagi menjadi satu'], correct: 0,
        why: 'pembagi != 0 sudah salah, sehingga hasil && pasti salah dan sisa bagi tidak dihitung.'
    },
    {
        id: 'switch', title: 'Pilihan dengan switch', minutes: 7,
        intro: 'Tentukan jadwal dari nomor hari dengan satu ekspresi switch.',
        heading: 'Memetakan nilai tertentu',
        lead: 'Untuk rentang seperti nilai ujian gunakan if. Untuk beberapa nilai diskret yang jelas, switch dapat langsung menghasilkan nilai yang disimpan.',
        terms: [
            ['case 1, 3, 5', 'Satu aturan boleh menangani beberapa label. Label yang sama tidak boleh didefinisikan dua kali.'],
            ['-> dan yield', 'Panah memilih satu cabang tanpa berlanjut ke cabang berikutnya. Dalam blok berisi beberapa perintah, yield memberikan nilai hasil.'],
            ['default', 'Sediakan hasil untuk nomor lain. Ekspresi switch harus mencakup semua kemungkinan masukannya.']
        ],
        expected: 'Praktik 2 jam',
        code: program(`int hari = 4;
String jadwal = switch (hari) {
    case 1, 3, 5 -> "Teori";
    case 2, 4 -> {
        int jam = 2;
        yield "Praktik " + jam + " jam";
    }
    case 6, 7 -> "Libur";
    default -> "Hari tidak valid";
};
System.out.println(jadwal);`),
        challenge: 'Buat Sabtu (6) menjadi hari proyek. Uji juga Minggu (7) dan nomor 8.',
        solution: 'Pisahkan case 6 -> "Proyek"; dan case 7 -> "Libur";. Nomor 8 masuk ke default. Jangan tinggalkan 6 pada label lama.',
        question: 'Kata kunci apa yang menghasilkan nilai dari blok dalam ekspresi switch?',
        choices: ['continue', 'yield', 'break'], correct: 1,
        why: 'yield menyerahkan nilai ke ekspresi switch. return justru keluar dari metode.'
    },
    {
        id: 'matriks', title: 'Array dua dimensi', minutes: 9,
        intro: 'Hitung kapasitas ruang dengan jumlah kursi yang berbeda di setiap baris.',
        heading: 'Array yang berisi array',
        lead: 'Di Java, setiap baris memiliki panjangnya sendiri. Baris kosong tetap merupakan array yang sah, berbeda dari baris yang belum dibuat dan masih null.',
        terms: [
            ['int[][]', 'Indeks pertama memilih baris. Indeks kedua memilih elemen di dalam baris itu. Keduanya dimulai dari nol.'],
            ['kursi[i].length', 'Gunakan panjang baris yang sedang diproses, bukan selalu panjang baris pertama.'],
            ['Perulangan bersarang', 'Perulangan luar mengunjungi baris. Perulangan dalam mengunjungi setiap kursi dan dapat berjalan nol kali.']
        ],
        expected: 'Baris 1: 2\nBaris 2: 0\nBaris 3: 1\nTotal: 3',
        code: program(`int[][] kursi = {{1, 0, 1}, {}, {0, 1}};
int total = 0;
for (int i = 0; i < kursi.length; i++) {
    int terisi = 0;
    for (int isi : kursi[i]) terisi += isi;
    total += terisi;
    System.out.println("Baris " + (i + 1) + ": " + terisi);
}
System.out.println("Total: " + total);`),
        challenge: 'Nilai 1 berarti terisi. Hitung jumlah kursi kosong, termasuk bila ada baris yang panjangnya nol.',
        solution: 'Tambahkan variabel kosong sebelum perulangan. Pada setiap baris hitung kosong += kursi[i].length - terisi;. Total kursi kosong adalah 2.',
        question: 'Apa yang terjadi pada for-each saat mencapai baris kedua?',
        choices: ['Seluruh program berhenti', 'Satu elemen nol dibaca', 'Badan perulangan dilewati'], correct: 2,
        why: 'Baris kedua adalah array kosong, jadi tidak memiliki elemen untuk dibaca.'
    },
    {
        id: 'referensi', title: 'Lingkup dan referensi', minutes: 9,
        intro: 'Telusuri apa yang disalin ketika sebuah metode menerima array.',
        heading: 'Java meneruskan nilai',
        lead: 'Setiap parameter menerima salinan nilai argumen. Untuk array, nilai yang disalin adalah referensi ke objek, bukan salinan seluruh isinya.',
        terms: [
            ['Lingkup lokal', 'Nama parameter hanya tersedia dalam metode itu. Parameter dan variabel pemanggil adalah dua tempat penyimpanan yang berbeda.'],
            ['angka[0] = 7', 'Kedua referensi mula-mula menunjuk array yang sama. Mengubah isinya dapat terlihat dari pemanggil.'],
            ['angka = new int[]{9}', 'Penugasan ini mengganti referensi lokal saja. Variabel pemanggil tetap menunjuk array semula.']
        ],
        expected: '9\n7',
        code: program(`int[] data = {3};
ubah(data);
System.out.println(data[0]);`, { methods: `    static void ubah(int[] angka) {
        angka[0] = 7;
        angka = new int[]{9};
        System.out.println(angka[0]);
    }` }),
        challenge: 'Ganti pemanggilan menjadi ubah(data.clone());. Prediksi nilai terakhir dan jelaskan mengapa.',
        solution: 'Baris terakhir menjadi 3. clone membuat array int terpisah. Pada array dua dimensi, clone hanya menyalin array luar sehingga isi baris masih dapat dibagi.',
        question: 'Apa isi data[0] setelah metode awal selesai?', choices: ['7', '9', '3'], correct: 0,
        why: 'Data asli diperbarui menjadi 7 sebelum parameter lokal menunjuk array baru.'
    },
    {
        id: 'debug', title: 'Menelusuri bug', minutes: 8,
        intro: 'Bedakan kesalahan kompilasi, kegagalan saat berjalan, dan hasil yang salah.',
        heading: 'Periksa data di batas',
        lead: 'Program ini menghitung rata-rata nilai. Sebelum menjalankan, tentukan hasil untuk dua nilai berurutan dan untuk array kosong. Gunakan hasil itu sebagai pembanding.',
        terms: [
            ['Kesalahan kompilasi', 'Sintaks atau tipe tidak cocok. Mulai dari nama berkas dan nomor baris pertama yang dilaporkan.'],
            ['Kesalahan saat berjalan', 'Program lolos kompilasi tetapi operasi gagal, misalnya membaca indeks yang tidak tersedia. Cari operasi penyebabnya.'],
            ['Kesalahan logika', 'Program berjalan tetapi hasil meleset. Cetak nilai perantara atau pasang breakpoint di IDE dan bandingkan dengan perhitungan tangan.']
        ],
        expected: '74.5',
        code: program(`int[] nilai = {74, 75};
if (nilai.length == 0) {
    System.out.println("Belum ada data");
    return;
}
long total = 0;
for (int n : nilai) total += n;
double rata = (double) total / nilai.length;
System.out.println(rata);`),
        challenge: 'Hilangkan (double), jalankan, lalu telusuri nilai total sebelum pembagian. Perbaiki dan uji lagi dengan array kosong.',
        solution: 'Total 149 benar, tetapi pembagian bilangan bulat menghasilkan 74.0. Kembalikan (double) sebelum total agar hasilnya 74.5. Masukan {} harus mencetak Belum ada data.',
        question: 'Program selesai tanpa pesan kesalahan, tetapi memberi 74.0 untuk 74 dan 75. Jenis bug apa ini?',
        choices: ['Sintaks', 'Logika', 'Berkas hilang'], correct: 1,
        why: 'Pembagian bilangan bulat adalah operasi sah, tetapi tidak menghitung rata-rata pecahan yang dimaksud.'
    }
];
