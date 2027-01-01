import { program } from '../program.js';

export const mahir = [
    {
        id: 'wildcard', title: 'Generics dan wildcard', minutes: 12,
        intro: 'Salin data antarkoleksi tanpa kehilangan pemeriksaan tipe saat kompilasi.',
        heading: 'Tentukan arah data',
        lead: 'Integer adalah turunan Number, tetapi List<Integer> bukan turunan List<Number>. Jika keduanya bebas dipertukarkan, pemanggil bisa memasukkan Double ke daftar Integer.',
        terms: [
            ['T', 'Satu parameter tipe menghubungkan nilai yang dibaca dari sumber dengan nilai yang diterima tujuan.'],
            ['? extends T', 'Sumber menghasilkan nilai yang bisa dibaca sebagai T. Tipe persisnya tidak diketahui, jadi kita tidak bisa sembarang menambahkan nilai T.'],
            ['? super T', 'Tujuan menerima T atau turunannya. Saat membaca dari tujuan, tipe aman yang diketahui hanya Object. Ingat PECS: producer extends, consumer super.']
        ],
        expected: '[1.5, 2, 3]',
        code: program(`List<Integer> asal = Arrays.asList(2, 3);
List<Number> tujuan = new ArrayList<>();
tujuan.add(1.5);
salin(asal, tujuan);
System.out.println(tujuan);`, {
            imports: 'import java.util.*;',
            methods: `    static <T> void salin(List<? extends T> asal,
                          List<? super T> tujuan) {
        for (T isi : asal) tujuan.add(isi);
    }`
        }),
        challenge: 'Ganti tipe tujuan menjadi List<Object>. Lalu coba List<String> setelah menghapus tujuan.add(1.5). Mengapa hanya satu yang diterima?',
        solution: 'Object dapat menyimpan Integer dan Double. String bukan induk Integer, sehingga kompilator tidak dapat memilih T yang memenuhi kedua batas.',
        question: 'Mana parameter yang tepat untuk tujuan yang harus menerima Integer serta dapat berupa List<Number>?',
        choices: ['List<? extends Integer>', 'List<? super Integer>', 'List<Double>'], correct: 1,
        why: 'Batas bawah super Integer memperbolehkan List<Integer>, List<Number>, dan List<Object> sebagai tujuan.'
    },
    {
        id: 'sealed', title: 'Tipe sealed dan pola', minutes: 11,
        intro: 'Nyatakan pilihan hasil pembayaran sebagai tipe yang dibatasi secara eksplisit.',
        heading: 'Hasil bukan sekadar boolean',
        lead: 'Pembayaran berhasil membawa nomor bukti, sedangkan penolakan membawa alasan. Dengan dua tipe berbeda, sukses tidak perlu menyimpan alasan kosong atau sebaliknya.',
        terms: [
            ['sealed dan permits', 'Batasi implementasi langsung. Kelas turunannya harus final, sealed, atau non-sealed. Record sudah final secara implisit.'],
            ['instanceof Berhasil b', 'Pola sekaligus memeriksa tipe dan membuat variabel b dalam cabang yang cocok, tanpa cast terpisah.'],
            ['Kelengkapan kasus', 'Pada Java 21, switch dengan pola tanpa default dapat memeriksa bahwa semua varian tercakup saat kompilasi. Rangkaian if tidak memberikan jaminan itu.']
        ],
        expected: 'Bukti: INV-7\nDitolak: Saldo kurang',
        code: program(`cetak(new Berhasil("INV-7"));
cetak(new Gagal("Saldo kurang"));`, { methods: `    sealed interface Hasil permits Berhasil, Gagal {}
    record Berhasil(String bukti) implements Hasil {}
    record Gagal(String alasan) implements Hasil {}

    static void cetak(Hasil hasil) {
        if (hasil instanceof Berhasil b) {
            System.out.println("Bukti: " + b.bukti());
        } else if (hasil instanceof Gagal g) {
            System.out.println("Ditolak: " + g.alasan());
        }
    }` }),
        challenge: 'Tambahkan varian Menunggu yang menyimpan perkiraan menit. Coba buat record sebelum mengubah daftar permits.',
        solution: 'Kompilator menolak implementasi di luar daftar. Tambahkan Menunggu ke permits, buat record Menunggu(int menit) implements Hasil {}, lalu tangani pola Menunggu m dan baca m.menit().',
        question: 'Apa fungsi permits pada deklarasi sealed?',
        choices: ['Membuat semua metode static', 'Memaksa objek tidak pernah null', 'Menentukan turunan langsung yang diizinkan'], correct: 2,
        why: 'permits mengatur hierarki tipe. Validasi data dan penanganan null tetap tanggung jawab program.'
    },
    {
        id: 'strategi', title: 'Pola Strategy', minutes: 12,
        intro: 'Ganti kebijakan potongan harga tanpa menambah cabang di logika pembayaran.',
        heading: 'Pisahkan aturan yang berubah',
        lead: 'Saat promosi berganti, operasi menghitung total tetap sama. Alih-alih memeriksa nama setiap promo di kasir, berikan fungsi yang menentukan besarnya potongan.',
        terms: [
            ['Kontrak', 'Promo menerima subtotal dalam rupiah dan mengembalikan besar potongan, bukan harga akhir. Pastikan semua implementasi memahami satuan yang sama.'],
            ['Injeksi dependensi', 'Metode bayar menerima objek kebijakan dari luar. Pemanggil memilih strategi dan bisa mengujinya secara terpisah.'],
            ['Batas rancangan', 'Tidak perlu membuat hierarki kelas untuk satu rumus tetap. Pisahkan strategi jika variasinya memang berubah secara independen.']
        ],
        expected: '90000\n85000',
        code: program(`Promo reguler = total -> total / 10;
Promo kupon = total -> 15_000;
System.out.println(bayar(100_000, reguler));
System.out.println(bayar(100_000, kupon));`, {
            methods: `    interface Promo {
        long potongan(long total);
    }

    static long bayar(long total, Promo promo) {
        long diskon = promo.potongan(total);
        if (diskon < 0 || diskon > total) {
            throw new IllegalArgumentException("Diskon tidak valid");
        }
        return total - diskon;
    }`
        }),
        challenge: 'Buat strategi potongan Rp5.000 khusus subtotal minimal Rp50.000. Uji subtotal Rp49.999 dan Rp50.000.',
        solution: 'Gunakan Promo hemat = total -> total >= 50_000 ? 5_000 : 0;. Pemanggilan bayar menghasilkan 49999 dan 45000 tanpa mengubah isi metode bayar.',
        question: 'Keuntungan utama menerima Promo sebagai parameter adalah …',
        choices: ['Kebijakan dapat diganti tanpa mengubah bayar', 'Semua perhitungan otomatis paralel', 'Validasi diskon tidak diperlukan lagi'], correct: 0,
        why: 'Kasir menggunakan kontrak dan tidak bergantung pada nama atau jumlah promosi tertentu.'
    },
    {
        id: 'pengujian', title: 'Maven dan JUnit', minutes: 15,
        intro: 'Ubah aturan tarif menjadi kasus uji yang menangkap kesalahan satu gram.',
        heading: 'Uji perilaku di sekitar batas',
        lead: 'Kilogram pertama berharga Rp8.000. Setiap kilogram tambahan yang mulai terpakai menambah Rp3.000. Tetapkan hasil yang diharapkan sebelum menulis rumus.',
        terms: [
            ['Arrange, Act, Assert', 'Siapkan gram dan tarif yang diharapkan, panggil metode, lalu bandingkan. Jangan menyalin rumus produksi untuk menghitung harapan.'],
            ['AssertionError', 'Demo browser menggunakan pemeriksaan eksplisit. Pada JUnit, assertEquals memeriksa hasil, sedangkan assertThrows memeriksa penolakan nilai tidak sah.'],
            ['Maven', 'pom.xml menentukan versi JDK, dependensi, dan plugin. Perintah mvn test mengompilasi kode utama dan kode uji, lalu menjalankan pengujian dengan Surefire.']
        ],
        expected: '3 kasus lulus',
        code: program(`int[] gram = {1, 1000, 1001};
long[] harapan = {8000, 8000, 11000};
for (int i = 0; i < gram.length; i++) {
    if (ongkir(gram[i]) != harapan[i]) {
        throw new AssertionError("Berat: " + gram[i]);
    }
}
System.out.println(gram.length + " kasus lulus");`, { methods: `    static long ongkir(int gram) {
        if (gram <= 0) throw new IllegalArgumentException();
        return 8000L + (gram - 1) / 1000 * 3000L;
    }` }),
        jdk: { file: 'TarifTest', test: true, note: 'Periksa Tarif.java dan TarifTest.java. Uji normal harus lulus, termasuk penolakan berat nol dan negatif. Ubah rumus di Tarif.java lalu jalankan kembali untuk melihat laporan kegagalan JUnit.' },
        challenge: 'Ganti (gram - 1) dengan gram. Kasus mana yang mendeteksi perubahan ini? Tambahkan uji untuk 2.000 dan 2.001 gram.',
        solution: 'Uji 1.000 gram gagal karena tarif naik satu kilogram terlalu cepat. Harapan untuk 2.000 dan 2.001 gram masing-masing 11000 dan 14000.',
        question: 'Pasangan mana yang paling tepat menguji batas kilogram pertama?',
        choices: ['200 dan 300', '1000 dan 1001', '1500 dan 1600'], correct: 1,
        why: 'Keduanya mengapit titik perubahan. Satu gram tambahan mengubah tarif.'
    },
    {
        id: 'memori', title: 'Memori JVM dan cache', minutes: 14,
        intro: 'Batasi jumlah objek yang tetap dirujuk oleh cache berumur panjang.',
        heading: 'Kapan objek bisa dibersihkan?',
        lead: 'Objek di heap yang masih terjangkau dari akar GC tetap hidup. Garbage collector tidak tahu bahwa aplikasi tidak akan memakai suatu entri lagi selama cache masih merujuknya.',
        terms: [
            ['Stack dan heap', 'Pemanggilan metode memiliki frame lokal. Referensi lokal dapat menjangkau objek di heap. Berakhirnya satu metode tidak menghapus objek jika referensi lain masih ada.'],
            ['LRU', 'LinkedHashMap dengan accessOrder bernilai true memindahkan entri yang baru diakses ke belakang. Entri pertama adalah yang paling lama tidak diakses.'],
            ['Pengukuran', 'Batas entri bukan batas byte. Pada JVM, rekam alokasi dan aktivitas GC dengan Java Flight Recorder. Bandingkan beban yang sama, bukan satu hasil stopwatch browser.']
        ],
        expected: '[B, A]\n[A, C]',
        code: program(`Map<String, Integer> cache = new LinkedHashMap<>(4, 0.75f, true);
cache.put("A", 1);
cache.put("B", 2);
cache.get("A");
System.out.println(cache.keySet());
cache.put("C", 3);
if (cache.size() > 2) {
    String terlama = cache.keySet().iterator().next();
    cache.remove(terlama);
}
System.out.println(cache.keySet());`, { imports: 'import java.util.*;' }),
        challenge: 'Ubah accessOrder menjadi false. Bandingkan entri yang keluar. Mengapa remove belum menjamin memori langsung bebas?',
        solution: 'Dengan urutan penyisipan, akses A tidak memindahkannya. A dikeluarkan dan tersisa [B, C]. Referensi lain mungkin masih memegang objek; penjadwalan GC juga tidak langsung.',
        question: 'Pada kode awal, mengapa entri B dikeluarkan?', choices: ['B lebih kecil dari C', 'B selalu dihapus berdasarkan abjad', 'A baru saja diakses'], correct: 2,
        why: 'Urutan akses menjadi B, A, C. B paling lama tidak dipakai saat batas kapasitas terlewati.'
    },
    {
        id: 'sinkronisasi', title: 'Race condition dan lock', minutes: 14,
        intro: 'Cari kesalahan saat dua pembeli melihat satu tiket yang sama.',
        heading: 'Pemeriksaan dan perubahan harus satu kesatuan',
        lead: 'Demo browser sengaja mengurutkan dua pembacaan sebelum dua penulisan untuk memperlihatkan satu kemungkinan interleaving. Praktik JDK menjalankan dua thread sungguhan.',
        terms: [
            ['Race condition', 'Jika kedua pembeli membaca stok 1 sebelum salah satunya memperbarui stok, keduanya bisa merasa berhasil. Stok akhir 0 saja tidak membuktikan jumlah penjualan benar.'],
            ['synchronized', 'Lindungi pemeriksaan dan pengurangan dengan monitor yang sama. Satu thread menyelesaikan bagian kritis sebelum thread berikutnya masuk.'],
            ['volatile', 'Menjamin aturan visibilitas untuk pembacaan dan penulisan field, tetapi tidak membuat gabungan periksa-lalu-kurangi menjadi satu operasi atomik.']
        ],
        expected: 'Terjual tanpa koordinasi: 2\nStok akhir: 0',
        code: program(`int stok = 1;
int dilihatA = stok;
int dilihatB = stok;
int terjual = 0;
if (dilihatA > 0) {
    stok = dilihatA - 1;
    terjual++;
}
if (dilihatB > 0) {
    stok = dilihatB - 1;
    terjual++;
}
System.out.println("Terjual tanpa koordinasi: " + terjual);
System.out.println("Stok akhir: " + stok);`),
        jdk: { file: 'Loket', note: 'Dua tugas bersaing membeli tiket pada objek Loket yang sama. Perhatikan synchronized pada beli(). Hasil yang harus tetap: Tiket terjual: 1, siapa pun yang masuk lebih dahulu.' },
        challenge: 'Pindahkan pembacaan dilihatB tepat sebelum if kedua. Bandingkan jumlah yang terjual dengan stok akhir.',
        solution: 'Pembeli kedua membaca stok baru, sehingga hanya satu tiket terjual. Mengubah urutan pada satu contoh tidak memperbaiki program paralel: kedua operasi harus dilindungi bersama.',
        question: 'Bagian mana yang harus dilindungi monitor untuk mencegah penjualan berlebih?',
        choices: ['Pemeriksaan sekaligus pengurangan stok', 'Hanya pencetakan hasil', 'Hanya pembacaan stok awal'], correct: 0,
        why: 'Jika kunci dilepas di antara pemeriksaan dan perubahan, thread lain masih dapat mengambil tiket yang sama.'
    },
    {
        id: 'thread-virtual', title: 'Thread virtual dan Future', minutes: 15,
        intro: 'Pisahkan tugas I/O yang independen, lalu gabungkan hasilnya tanpa berbagi penghitung.',
        heading: 'Pisahkan pekerjaan dari penjadwalan',
        lead: 'Contoh browser menguji logika penggabungan secara berurutan. Pada praktik Java 21, dua tugas benar-benar membaca berkas berbeda menggunakan thread virtual.',
        terms: [
            ['ExecutorService', 'Ajukan tugas ke pelaksana. Thread virtual cocok untuk banyak tugas yang sering menunggu I/O; jumlah inti CPU tidak bertambah. Batasi akses ke sumber daya langka seperti koneksi basis data.'],
            ['Future.get()', 'Mengambil hasil dan menunggu bila perlu. Kegagalan tugas diteruskan sebagai ExecutionException. Menunggu tugas pertama sebelum mengajukan yang kedua menghilangkan kesempatan berjalan bersamaan.'],
            ['Kepemilikan hasil', 'Setiap tugas mengembalikan nilai sendiri. Pemanggil menggabungkannya dan menutup executor dengan try-with-resources.']
        ],
        expected: 'Total: 200',
        code: program(`String pagi = "125";
String siang = "75";
int a = baca(pagi);
int b = baca(siang);
System.out.println("Total: " + ((long) a + b));`, { methods: `    static int baca(String isi) {
        return Integer.parseInt(isi.trim());
    }` }),
        jdk: { file: 'TugasVirtual', note: 'Dua berkas sementara dibaca dengan newVirtualThreadPerTaskExecutor(). Periksa bahwa kedua submit dilakukan sebelum get. Hasilnya Total: 200. Berkas dibersihkan di finally.' },
        challenge: 'Gunakan "75x" sebagai nilai siang. Bandingkan letak kegagalan di browser dan titik pengambilan hasil pada contoh JDK.',
        solution: 'Di browser parseInt langsung melempar NumberFormatException. Jika isi berkas siang pada praktik JDK diganti menjadi 75x, siang.get() melaporkan ExecutionException dengan sebab yang sama. Jangan mengubah data gagal menjadi nol tanpa aturan bisnis.',
        question: 'Kapan dua tugas independen berpeluang berjalan bersamaan?',
        choices: ['Tunggu tugas pertama sebelum submit kedua', 'Ajukan keduanya, kemudian ambil hasil', 'Panggil metode langsung dua kali'], correct: 1,
        why: 'Dua tugas sudah tersedia bagi executor sebelum pemanggil mulai menunggu.'
    },
    {
        id: 'http', title: 'HTTP dan layanan lokal', minutes: 14,
        intro: 'Petakan metode dan alamat permintaan ke kode status serta isi respons.',
        heading: 'Kontrak antara klien dan server',
        lead: 'Di editor, uji keputusan rute sebagai fungsi murni. Contoh JDK mengirim permintaan HTTP ke server sementara di komputer sendiri, tanpa layanan internet.',
        terms: [
            ['GET dan POST', 'GET digunakan untuk membaca. POST mengirim data untuk diproses. Pilih metode sesuai efek operasi, bukan hanya bentuk URL.'],
            ['Status HTTP', '200 menunjukkan permintaan berhasil. 404 berarti sumber tidak ditemukan, sedangkan 405 berarti rute ada tetapi metode tidak didukung.'],
            ['HttpClient', 'Respons HTTP 404 tetap merupakan respons yang sah. Periksa statusCode sebelum menafsirkan body; kesalahan jaringan merupakan jalur berbeda.']
        ],
        expected: '200 Siap\n404 Tidak ditemukan\n405 Gunakan GET',
        code: program(`System.out.println(rute("GET", "/kabar"));
System.out.println(rute("GET", "/lain"));
System.out.println(rute("POST", "/kabar"));`, { methods: `    static String rute(String metode, String path) {
        if (!path.equals("/kabar")) return "404 Tidak ditemukan";
        if (!metode.equals("GET")) return "405 Gunakan GET";
        return "200 Siap";
    }` }),
        jdk: { file: 'Kabar', note: 'HttpServer memilih port kosong di 127.0.0.1. HttpClient mengirim dua GET dan mencetak 200 Siap lalu 404 Tidak ditemukan. Server otomatis berhenti setelah dua permintaan.' },
        challenge: 'Tambahkan rute GET /versi yang menjawab 200 v1. Pastikan POST /versi ditolak dan alamat tak dikenal tetap 404.',
        solution: 'Periksa dulu apakah path cocok dengan salah satu dari dua rute. Setelah itu tolak metode selain GET, lalu pilih isi respons berdasarkan path. Dengan urutan ini, alamat yang salah tidak diberi status 405.',
        question: 'Klien menerima respons 404. Apa kesimpulan yang sesuai?',
        choices: ['Koneksi tidak pernah tersambung', 'Semua data kosong', 'Server merespons tetapi sumber tidak ditemukan'], correct: 2,
        why: '404 adalah status protokol HTTP, bukan kegagalan membuka koneksi.'
    },
    {
        id: 'jdbc', title: 'JDBC dan basis data', minutes: 16,
        intro: 'Bedakan stok yang benar-benar nol dari lokasi yang tidak ditemukan.',
        heading: 'Baca baris secara eksplisit',
        lead: 'Contoh browser mengajarkan kontrak pencarian memakai Map. Praktik JDK menggunakan JDBC dan basis data H2 di memori untuk membaca tabel lokasi yang sebenarnya.',
        terms: [
            ['Connection', 'DriverManager membuka koneksi. Tutup koneksi setelah dipakai. Dalam latihan, database H2 privat hilang ketika koneksinya ditutup.'],
            ['PreparedStatement', 'Gunakan SELECT stok FROM lokasi WHERE kode = ? lalu setString(1, kode). Parameter dipasang berdasarkan posisi yang dimulai dari 1, bukan digabungkan ke teks SQL.'],
            ['ResultSet', 'Kursor mula-mula berada sebelum baris pertama. Panggil next() sebelum getInt. Hasil false menandakan tidak ada baris, berbeda dari baris dengan stok 0.']
        ],
        expected: 'A: 10\nB: 0\nC: tidak ada',
        code: program(`Map<String, Integer> stok = new HashMap<>();
stok.put("A", 10);
stok.put("B", 0);
for (String kode : new String[]{"A", "B", "C"}) {
    Integer nilai = stok.get(kode);
    String hasil = nilai == null ? "tidak ada" : nilai.toString();
    System.out.println(kode + ": " + hasil);
}`, { imports: 'import java.util.*;' }),
        jdk: { file: 'Gudang', note: 'Buka metode siapkan() dan stok(). Pada basis data praktik, A berisi 10 dan B berisi 2. Panggilan stok("C") melempar NoSuchElementException, bukan mengembalikan nol. Langkah sesudahnya menunjukkan transaksi.' },
        challenge: 'Tambahkan entri C dengan stok nol. Mengapa getOrDefault(kode, 0) tidak tepat untuk kontrak ini?',
        solution: 'C sekarang harus ditampilkan sebagai 0. Dengan nilai bawaan 0, lokasi yang tidak ada dan lokasi kosong tidak dapat dibedakan. Dalam skema praktik kolom stok juga diberi NOT NULL.',
        question: 'Apa langkah pertama setelah executeQuery() sebelum mengambil nilai dari baris pertama?',
        choices: ['Periksa hasil next()', 'Langsung getInt(0)', 'Lakukan commit untuk membaca'], correct: 0,
        why: 'next memajukan kursor dan melaporkan apakah baris tersedia.'
    },
    {
        id: 'transaksi', title: 'Commit dan rollback', minutes: 16,
        intro: 'Pastikan pengurangan dan penambahan stok berhasil bersama atau dibatalkan bersama.',
        heading: 'Pertahankan jumlah total',
        lead: 'Memindahkan empat unit dari A ke B tidak boleh mengubah jumlah keseluruhan. Demo memeriksa semua syarat sebelum mengubah array. Di JDK, kedua UPDATE benar-benar berada dalam satu transaksi JDBC.',
        terms: [
            ['setAutoCommit(false)', 'Gunakan koneksi yang sama untuk semua langkah transaksi agar setiap UPDATE tidak langsung disahkan terpisah.'],
            ['commit dan rollback', 'Periksa jumlah baris yang berubah. Jika tujuan hilang setelah asal dikurangi, rollback membatalkan pengurangan. Commit hanya setelah semua langkah berhasil.'],
            ['Isolasi', 'Atomicity tidak sendirian mencegah benturan antarkoneksi. Praktik ini memakai satu koneksi tersinkronisasi. Untuk banyak koneksi pertimbangkan UPDATE bersyarat dan aturan isolasi database.']
        ],
        expected: 'Dibatalkan: 10, 2\nBerhasil: 6, 6',
        code: program(`int[] stok = {10, 2};
pindah(stok, 4, false);
pindah(stok, 4, true);`, { methods: `    static void pindah(int[] stok, int n, boolean tujuanAda) {
        boolean sah = n > 0 && n <= stok[0] && tujuanAda;
        if (sah) {
            stok[0] -= n;
            stok[1] += n;
        }
        String status = sah ? "Berhasil" : "Dibatalkan";
        System.out.println(status + ": " + stok[0] + ", " + stok[1]);
    }` }),
        jdk: { file: 'Gudang', note: 'Ikuti urutan pindah("A", "C", 4). UPDATE pertama berhasil, tetapi tujuan C tidak ada. Setelah rollback, stok A tetap 10. Pemindahan kedua menuju B di-commit dan menghasilkan 6, 6.' },
        challenge: 'Uji jumlah 0, 11, lalu 10 pada stok awal dengan tujuan yang ada. Pastikan total tetap 12.',
        solution: 'Dua percobaan pertama ditolak tanpa perubahan. Seluruh stok 10 boleh dipindahkan, sehingga hasil terakhir 0, 12. Uji pula kegagalan setelah UPDATE pertama pada GudangTest.',
        question: 'UPDATE pertama berhasil dan UPDATE kedua tidak menemukan tujuan. Apa yang perlu dilakukan?',
        choices: ['Commit perubahan pertama', 'Rollback seluruh transaksi', 'Buka koneksi baru untuk commit'], correct: 1,
        why: 'Dua perubahan membentuk satu operasi bisnis. Menyimpan pengurangan saja akan menghilangkan stok.'
    },
    {
        id: 'gudang', title: 'Proyek API gudang', minutes: 30,
        intro: 'Rangkai validasi, layanan pemindahan stok, transaksi, dan respons HTTP yang dapat diuji.',
        heading: 'Satu perintah, satu hasil',
        lead: 'Stok awal A = 10 dan B = 2. Kirim satu baris per permintaan: kode asal, kode tujuan, lalu jumlah. Editor menjalankan aturan bisnis lokal; proyek JDK menghubungkan klien HTTP, server, JDBC, dan H2.',
        terms: [
            ['Lapisan HTTP', 'Pisahkan format permintaan dari logika bisnis. Data salah menghasilkan 400, lokasi hilang 404, dan jumlah melebihi stok 409.'],
            ['Layanan pemindahan', 'Periksa jumlah positif dan lokasi berbeda. Jangan memperbarui satu sisi jika sisi lain gagal. Demo menyimpan data di Map, versi JDK menggunakan transaksi.'],
            ['Uji integrasi', 'Kirim permintaan berhasil dan gagal secara berurutan. Periksa status respons sekaligus stok akhir: jumlah A dan B harus tetap 12.']
        ],
        input: 'A B 4\nA B 7\nA C 1', expected: '200\n409\n404\nA: 6, B: 6',
        code: program(`Map<String, Integer> stok = new HashMap<>();
stok.put("A", 10);
stok.put("B", 2);
Scanner input = new Scanner(System.in);
while (input.hasNextLine()) {
    System.out.println(pindah(stok, input.nextLine()));
}
System.out.println("A: " + stok.get("A") + ", B: " + stok.get("B"));`, {
            imports: 'import java.util.*;',
            methods: `    static int pindah(Map<String, Integer> stok, String isi) {
        String[] p = isi.trim().split("\\\\s+");
        if (p.length != 3 || p[0].equals(p[1])) return 400;
        int n;
        try {
            n = Integer.parseInt(p[2]);
        } catch (NumberFormatException e) {
            return 400;
        }
        if (n <= 0) return 400;
        if (!stok.containsKey(p[0]) || !stok.containsKey(p[1])) return 404;
        if (stok.get(p[0]) < n) return 409;
        stok.put(p[0], stok.get(p[0]) - n);
        stok.put(p[1], stok.get(p[1]) + n);
        return 200;
    }`
        }),
        jdk: { file: 'ApiGudang', note: 'ApiGudang menjalankan server lokal, mengirim tiga POST /pindah, lalu menutup koneksi dan server. Cocokkan 200, 409, 404 dan stok akhir 6, 6. Jalankan mvn test untuk memeriksa pembatalan saat tujuan tidak ditemukan.' },
        challenge: 'Dari keadaan awal kirim B A 2, A A 1, A B dua, lalu A B 12 pada empat baris. Jelaskan status dan stok akhir sebelum menjalankan.',
        solution: 'Status: 200, 400, 400, 200. Pemindahan pertama memberi A = 12 dan B = 0. Dua kesalahan berikutnya tidak mengubah data. Pemindahan terakhir sah dan menghasilkan A = 0, B = 12.',
        question: 'Setelah A B 4 berhasil, permintaan A B 7 ditolak. Berapa stok A dan B?',
        choices: ['-1 dan 13', '10 dan 2', '6 dan 6'], correct: 2,
        why: 'Setelah pemindahan pertama, A hanya memiliki 6. Permintaan kedua melebihi stok dan tidak mengubah lokasi mana pun.'
    }
];
