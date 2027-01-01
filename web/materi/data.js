import { program } from '../program.js';

export const data = [
    {
        id: 'peta-frekuensi', title: 'Peta frekuensi', minutes: 10,
        intro: 'Hitung kemunculan setiap kata ulasan dan pertahankan urutan Map yang stabil.',
        heading: 'Menghitung dengan Map',
        lead: 'Map memetakan kata ke jumlah kemunculannya. Pilih LinkedHashMap agar urutan kunci mengikuti urutan kemunculan pertama, bukan urutan yang tidak dijamin.',
        terms: [
            ['Map<String, Integer>', 'Simpan pasangan kunci dan nilai. Setiap kunci hanya muncul sekali sehingga tiap kata unik dengan satu angka penghitung.'],
            ['merge(kata, 1, Integer::sum)', 'Tambahkan nilai 1 bila kata belum ada, atau jumlahkan dengan nilai lama bila sudah ada. Ini menggantikan pola get lalu put yang lebih panjang.'],
            ['getOrDefault(kunci, 0)', 'Ambil nilai kunci atau kembalikan nilai awal bila kunci tidak ada. get biasa memberi null sehingga perlu dicek lebih dahulu.']
        ],
        challenge: 'Ubah kata pertama menjadi "kurang". Prediksi urutan keluaran LinkedHashMap, lalu ganti LinkedHashMap dengan HashMap di deklarasi dan impor. Apakah urutannya dijamin sama?',
        solution: 'Dengan LinkedHashMap urutannya mengikuti kemunculan pertama: kurang, mantap, oke. HashMap tidak menjanjikan urutan, jadi jangan mengandalkannya untuk keluaran yang harus stabil.',
        code: program(`String[] komentar = {"mantap", "mantap", "oke", "mantap", "kurang", "oke"};
Map<String, Integer> frekuensi = new LinkedHashMap<>();
for (String kata : komentar) {
    frekuensi.merge(kata, 1, Integer::sum);
}
for (Map.Entry<String, Integer> e : frekuensi.entrySet()) {
    System.out.println(e.getKey() + " = " + e.getValue());
}
System.out.println(frekuensi.getOrDefault("jelek", 0));`, { imports: 'import java.util.LinkedHashMap;\nimport java.util.Map;' }),
        expected: 'mantap = 3\noke = 2\nkurang = 1\n0',
        question: 'Setelah merge("oke", 1, Integer::sum) dipanggil sekali lagi, berapa nilai kunci oke?',
        choices: ['2', '3', '1'],
        correct: 1,
        why: 'Kunci oke sudah bernilai 2. merge menjumlahkan 1 ke nilai lama sehingga menjadi 3.'
    },
    {
        id: 'comparator', title: 'Pengurutan bertingkat', minutes: 10,
        intro: 'Urutkan peserta lomba dari nilai tertinggi, dengan nama sebagai penentu saat nilai sama.',
        heading: 'Menyusun kunci ganda',
        lead: 'Comparator menentukan cara membandingkan dua elemen. List.sort menerapkan aturan itu pada daftar asli. Bila nilai seri, thenComparing menentukan siapa yang tampil lebih dahulu.',
        terms: [
            ['Comparator.comparingInt(Peserta::nilai)', 'Buat pembanding dengan kunci bertipe int tanpa mengekotakkan setiap nilai ke Integer. Ini lebih hemat dari comparing biasa.'],
            ['.reversed().thenComparing(...)', 'reversed membalik hanya kunci sebelumnya, yaitu nilai. thenComparing lalu memutuskan nilai seri berdasarkan nama secara menaik.'],
            ['List.sort(comparator)', 'Urutkan daftar di tempat. Berbeda dengan stream sorted yang menghasilkan aliran baru dan membiarkan daftar aslinya tetap.']
        ],
        challenge: 'Tambah peserta "Andi" dengan nilai 85. Perhatikan posisinya karena nama dipakai sebagai penentu seri.',
        solution: 'Andi 85 akan muncul setelah Ayu 90 dan sebelum Budi 85, karena A lebih kecil dari B pada urutan abjad. Urutan menjadi Ayu, Andi, Budi, Citra, Dimas.',
        code: program(`List<Peserta> peserta = new ArrayList<>();
peserta.add(new Peserta("Budi", 85));
peserta.add(new Peserta("Ayu", 90));
peserta.add(new Peserta("Citra", 85));
peserta.add(new Peserta("Dimas", 78));
peserta.sort(Comparator.comparingInt(Peserta::nilai).reversed()
    .thenComparing(Peserta::nama));
for (Peserta p : peserta) {
    System.out.println(p.nama() + " " + p.nilai());
}`, { imports: 'import java.util.ArrayList;\nimport java.util.Comparator;\nimport java.util.List;', methods: '    record Peserta(String nama, int nilai) {}' }),
        expected: 'Ayu 90\nBudi 85\nCitra 85\nDimas 78',
        question: 'Apa yang terjadi bila reversed diletakkan setelah thenComparing?',
        choices: ['Semua kunci dibalik', 'Hanya nilai yang dibalik', 'Program tidak bisa dikompilasi'],
        correct: 0,
        why: 'reversed membalik seluruh pembanding yang sudah terbentuk saat itu, sehingga urutan nama juga ikut menurun.'
    },
    {
        id: 'exception-khusus', title: 'Pengecualian khusus', minutes: 11,
        intro: 'Buat aturan domain sendiri untuk saldo, dan bedakan kesalahan yang wajib ditangani dengan yang tidak.',
        heading: 'Checked dan unchecked',
        lead: 'SaldoTidakCukupException mewakili kondisi bisnis yang bisa dipulihkan. Kompiler mewajibkan pemanggil menanganinya karena kelas ini menurun dari Exception.',
        terms: [
            ['extends Exception', 'Checked exception harus dinyatakan lewat throws atau ditangkap dengan catch. Gunakan untuk kondisi yang bisa diperkirakan dan perlu dipulihkan pemanggil.'],
            ['extends RuntimeException', 'Unchecked exception seperti IllegalArgumentException tidak wajib dideklarasikan. Pakai untuk pemakaian API yang salah, misalnya jumlah negatif.'],
            ['throw new ...', 'Ciptakan dan lempar objek pengecualian. Konstruktor meneruskan pesan lewat super sehingga getMessage() bisa dibaca di catch.']
        ],
        challenge: 'Tambah pemeriksaan saldo minimum nol agar saldo negatif ditolak dengan IllegalArgumentException, lalu lempar SaldoTidakCukupException hanya ketika jumlah melebihi saldo.',
        solution: 'Tambahkan if (saldo < 0) throw new IllegalArgumentException("Saldo tidak valid"); sebelum pemeriksaan jumlah. Panggilan transfer(100000, -5) tetap ditolak karena jumlah tidak positif.',
        code: program(`try {
    transfer(100000, 25000);
    transfer(100000, 50000);
    transfer(100000, 150000);
} catch (SaldoTidakCukupException e) {
    System.out.println("Gagal: " + e.getMessage());
}
try {
    transfer(100000, -5);
} catch (SaldoTidakCukupException e) {
    System.out.println("Gagal: " + e.getMessage());
} catch (IllegalArgumentException e) {
    System.out.println(e.getMessage());
}`, { methods: `    static void transfer(int saldo, int jumlah) throws SaldoTidakCukupException {
        if (jumlah <= 0) {
            throw new IllegalArgumentException("Jumlah harus positif");
        }
        if (jumlah > saldo) {
            throw new SaldoTidakCukupException("saldo kurang " + (jumlah - saldo));
        }
        System.out.println("Transfer berhasil: " + jumlah);
    }` }) + `

class SaldoTidakCukupException extends Exception {
    SaldoTidakCukupException(String pesan) {
        super(pesan);
    }
}`,
        expected: 'Transfer berhasil: 25000\nTransfer berhasil: 50000\nGagal: saldo kurang 50000\nJumlah harus positif',
        question: 'Mengapa transfer harus menyatakan throws SaldoTidakCukupException tetapi tidak untuk IllegalArgumentException?',
        choices: ['Karena hanya kesalahan bisnis yang bisa dipulihkan', 'Karena checked exception wajib dideklarasikan', 'Karena IllegalArgumentException tidak pernah dilempar'],
        correct: 1,
        why: 'SaldoTidakCukupException menurun dari Exception sehingga checked dan wajib diumumkan. IllegalArgumentException unchecked sehingga tidak perlu ditulis di throws.'
    },
    {
        id: 'kelola-resource', title: 'Mengelola sumber daya', minutes: 8,
        intro: 'Baca teks dari memori dan pastikan pembaca tertutup otomatis walau terjadi kesalahan.',
        heading: 'Try-with-resources',
        lead: 'StringReader menyediakan isi tetap tanpa berkas sungguhan. Try-with-resources menutup pembaca saat blok selesai, tidak peduli jalur keluar yang ditempuh.',
        terms: [
            ['try (BufferedReader pembaca = ...)', 'Sumber daya yang dideklarasikan di tanda kurung ditutup otomatis ketika blok selesai, termasuk saat pengecualian terjadi.'],
            ['new StringReader(isi)', 'Bungkus teks biasa menjadi sumber karakter sehingga bisa dibaca dengan API yang sama seperti membaca berkas.'],
            ['readLine() sampai null', 'Setiap panggilan mengambil satu baris tanpa tanda akhir baris. null menandai akhir data, bukan baris kosong.']
        ],
        challenge: 'Ganti isi dengan "Kopi Arabika\\nTeh Hijau\\nRoti Bakar". Jalankan dan periksa baris mana yang kini menjadi terpanjang.',
        solution: 'Kopi Arabika panjangnya 12 karakter, Teh Hijau 9, dan Roti Bakar 10. Yang terpanjang tetap baris pertama, Kopi Arabika, karena 12 adalah panjang terbesar.',
        code: program(`String isi = "Kopi\\nGula pasir\\nTeh\\nRoti";
try (BufferedReader pembaca = new BufferedReader(new StringReader(isi))) {
    String baris = pembaca.readLine();
    int nomor = 1;
    String terpanjang = "";
    while (baris != null) {
        System.out.println(nomor + ": " + baris);
        if (baris.length() > terpanjang.length()) {
            terpanjang = baris;
        }
        nomor++;
        baris = pembaca.readLine();
    }
    System.out.println("Terpanjang: " + terpanjang);
}`, { imports: 'import java.io.BufferedReader;\nimport java.io.IOException;\nimport java.io.StringReader;', throws: ' throws IOException' }),
        expected: '1: Kopi\n2: Gula pasir\n3: Teh\n4: Roti\nTerpanjang: Gula pasir',
        question: 'Kapan sumber daya dalam try-with-resources ditutup?',
        choices: ['Saat program selesai', 'Saat blok try berakhir, apa pun caranya', 'Hanya bila tidak ada pengecualian'],
        correct: 1,
        why: 'Java menutup sumber daya ketika keluar dari blok try, termasuk keluar karena pengecualian atau return.'
    },
    {
        id: 'tanggal', title: 'Tanggal dan durasi', minutes: 9,
        intro: 'Hitung jatuh tempo pinjaman buku dan telusuri aritmatika tanggal tanpa mengubah nilai aslinya.',
        heading: 'Menghitung LocalDate',
        lead: 'LocalDate adalah nilai tanggal tanpa zona waktu. Semua operasinya menghasilkan objek baru sehingga tanggal semula tidak pernah berubah.',
        terms: [
            ['LocalDate.of(2027, 1, 4)', 'Buat tanggal dengan tahun, bulan, dan hari. Bulan dihitung mulai dari 1, bukan 0 seperti pada Calendar lama.'],
            ['plusDays dan plusWeeks', 'Geser tanggal maju. Hasilnya objek baru; tanpa menyimpan hasilnya, tanggal semula tidak berubah.'],
            ['ChronoUnit.DAYS.between(a, b)', 'Hitung selisih hari antara dua tanggal. Tanggal pertama lebih awal memberi selisih positif.']
        ],
        challenge: 'Ganti plusWeeks(1) dengan plusMonths(1). Prediksi sisa hari, lalu jalankan untuk membuktikan bahwa pergeseran bulan memakai kalender nyata.',
        solution: 'Jatuh tempo 18 Januari 2027 ditambah satu bulan menjadi 18 Februari 2027. Dari 4 Januari ke 18 Februari ada 14 + 31 = 45 hari, bukan 44 hari seperti jika selalu memakai 30 hari per bulan.',
        code: program(`LocalDate pinjam = LocalDate.of(2027, 1, 4);
LocalDate jatuhTempo = pinjam.plusDays(14);
System.out.println("Pinjam: " + pinjam);
System.out.println("Jatuh tempo: " + jatuhTempo);
System.out.println("Hari: " + jatuhTempo.getDayOfWeek());
LocalDate perpanjang = jatuhTempo.plusWeeks(1);
System.out.println("Perpanjangan: " + perpanjang);
System.out.println("Sisa hari: " + ChronoUnit.DAYS.between(pinjam, perpanjang));
System.out.println("Setelah akhir Februari: " + LocalDate.parse("2027-02-28").plusDays(1));`, { imports: 'import java.time.LocalDate;\nimport java.time.temporal.ChronoUnit;' }),
        expected: 'Pinjam: 2027-01-04\nJatuh tempo: 2027-01-18\nHari: MONDAY\nPerpanjangan: 2027-01-25\nSisa hari: 21\nSetelah akhir Februari: 2027-03-01',
        question: 'Mengapa kode awal tidak memakai LocalDate.now()?',
        choices: ['Karena hasilnya bergantung pada tanggal saat dijalankan', 'Karena LocalDate tidak mendukung now', 'Karena now() hanya untuk zona waktu'],
        correct: 0,
        why: 'now() bergantung pada waktu sistem sehingga keluarannya tidak tentu. Contoh memakai tanggal tetap agar hasilnya selalu sama.'
    },
    {
        id: 'desimal', title: 'Desimal yang teliti', minutes: 10,
        intro: 'Hitung pajak belanja dari teks harga dan lihat bedanya dengan bilangan pecahan double.',
        heading: 'Menghindari sisa pembulatan biner',
        lead: 'double menyimpan pecahan dalam basis dua, sehingga 0.1 + 0.2 tidak pernah tepat 0.3. BigDecimal dari teks menyimpan angka desimal persis seperti yang ditulis.',
        terms: [
            ['new BigDecimal("185000.75")', 'Bangun dari teks, bukan dari double. new BigDecimal(0.1) mewarisi nilai biner yang sudah tidak persis.'],
            ['multiply dan add', 'Operasi mengembalikan BigDecimal baru. Skala hasil perkalian adalah jumlah skala kedua operan.'],
            ['setScale(2, RoundingMode.HALF_UP)', 'Bulatkan ke dua angka di belakang koma. Tanpa mode pembulatan, operasi ini bisa melempar ArithmeticException.']
        ],
        challenge: 'Ganti pajak 0.11 menjadi 0.115. Perhatikan bahwa HALF_UP membulatkan digit berikutnya ke atas.',
        solution: '185000.75 dikali 0.115 sama dengan 21275.08625. setScale dengan HALF_UP membulatkan menjadi 21275.09 karena digit setelahnya adalah 6.',
        code: program(`System.out.println(0.1 + 0.2);
BigDecimal harga = new BigDecimal("185000.75");
BigDecimal pajak = harga.multiply(new BigDecimal("0.11"));
System.out.println("Pajak mentah: " + pajak);
BigDecimal pajakBulat = pajak.setScale(2, RoundingMode.HALF_UP);
System.out.println("Pajak: " + pajakBulat);
System.out.println("Total: " + harga.add(pajakBulat));
System.out.println("Setara: " + new BigDecimal("1.0").compareTo(new BigDecimal("1.00")));`, { imports: 'import java.math.BigDecimal;\nimport java.math.RoundingMode;' }),
        expected: '0.30000000000000004\nPajak mentah: 20350.0825\nPajak: 20350.08\nTotal: 205350.83\nSetara: 0',
        question: 'Mengapa new BigDecimal("1.0") dan new BigDecimal("1.00") tidak equals?',
        choices: ['Karena keduanya sama persis', 'Karena isinya berbeda', 'Karena equals turut membandingkan skala'],
        correct: 2,
        why: 'equals mempertimbangkan skala. Bandingkan nilai angka saja dengan compareTo yang mengembalikan 0 saat keduanya setara.'
    }
];

export const fungsional = [
    {
        id: 'lambda', title: 'Lambda dan Predicate', minutes: 9,
        intro: 'Tulis fungsi tanpa kelas lewat interface fungsional, lalu gabungkan syarat dengan Predicate.',
        heading: 'Fungsi sebagai nilai',
        lead: 'Interface dengan satu metode abstrak bisa diimplementasikan oleh lambda. Predicate adalah interface fungsional baku untuk menguji satu nilai menjadi boolean.',
        terms: [
            ['@FunctionalInterface', 'Tandai interface dengan tepat satu metode abstrak. Menambah metode kedua membuat lambda tidak bisa lagi memilih satu implementasi.'],
            ['(harga, jumlah) -> harga * jumlah', 'Lambda menuliskan implementasi metode abstrak. Tipe parameter disimpulkan dari metode interface.'],
            ['predicate.and(other)', 'Gabungkan dua syarat menjadi satu. Keduanya harus true agar hasil akhir true. Ada juga or dan negate.']
        ],
        challenge: 'Tambahkan syarat kata harus diawali huruf m menggunakan startsWith("m"), lalu gabungkan dengan and pada layak.',
        solution: 'Predicate<String> diawaliM = kata -> kata.startsWith("m"); layak = cukupPanjang.and(bukanNegatif).and(diawaliM). Dari daftar, hanya mantap yang memenuhi ketiganya sehingga keluaran Lolos menjadi satu baris.',
        code: program(`KalkulatorHarga total = (harga, jumlah) -> harga * jumlah;
System.out.println("Total: " + total.hitung(15000, 3));
Predicate<String> cukupPanjang = kata -> kata.length() >= 5;
Predicate<String> bukanNegatif = kata -> !kata.equalsIgnoreCase("jelek");
Predicate<String> layak = cukupPanjang.and(bukanNegatif);
for (String kata : List.of("mantap", "oke", "jelek", "keren")) {
    if (layak.test(kata)) {
        System.out.println("Lolos: " + kata);
    }
}`, { imports: 'import java.util.List;\nimport java.util.function.Predicate;' }) + `

@FunctionalInterface
interface KalkulatorHarga {
    int hitung(int harga, int jumlah);
}`,
        expected: 'Total: 45000\nLolos: mantap\nLolos: keren',
        question: 'Apa syarat sebuah lambda bisa dipakai untuk sebuah interface?',
        choices: ['Interface itu harus punya tepat satu metode abstrak', 'Interface harus extends Predicate', 'Interface harus bernama Kalkulator'],
        correct: 0,
        why: 'Lambda menyediakan satu implementasi untuk satu metode abstrak. Dua metode abstrak membuat lambda ambigu.'
    },
    {
        id: 'optional', title: 'Optional tanpa get buta', minutes: 8,
        intro: 'Cari produk berdasarkan kode dan tangani kemungkinan kode tidak terdaftar.',
        heading: 'Membungkus ketidakhadiran',
        lead: 'Optional membuat kemungkinan kosong terlihat dari tipe. orElse memberikan nilai pengganti dan ifPresentOrElse menyediakan dua tindakan berbeda untuk keadaan ada atau kosong.',
        terms: [
            ['Optional.ofNullable(nilai)', 'Bungkus nilai yang mungkin null. Gunakan Optional.empty untuk menyatakan ketidakhadiran tanpa null.'],
            ['orElse(cadangan)', 'Kembalikan nilai bila ada, atau cadangan bila kosong. Tidak melempar pengecualian selama cadangan disediakan.'],
            ['ifPresentOrElse(ada, kosong)', 'Jalankan lambda pertama bila ada nilai, lambda kedua bila kosong. Kedua cabang dijamin tertulis.']
        ],
        challenge: 'Ganti kode "SUSU-03" menjadi "KOPI-01" pada penelusuran pertama. Jalankan dan amati cabang mana yang kini aktif.',
        solution: 'Kode KOPI-01 terdaftar, sehingga orElse mengembalikan Kopi Arabika dan ifPresentOrElse menjalankan cabang ada, mencetak Ada: Kopi Arabika.',
        code: program(`Map<String, String> stok = Map.of(
    "KOPI-01", "Kopi Arabika",
    "TEH-02", "Teh Hijau");
Optional<String> dicari = Optional.ofNullable(stok.get("SUSU-03"));
System.out.println(dicari.orElse("Produk tidak dikenal"));
dicari.ifPresentOrElse(
    nama -> System.out.println("Ada: " + nama),
    () -> System.out.println("Kode SUSU-03 tidak terdaftar"));
Optional<String> kopi = Optional.ofNullable(stok.get("KOPI-01"));
System.out.println(kopi.map(String::toUpperCase).orElse("-"));`, { imports: 'import java.util.Map;\nimport java.util.Optional;' }),
        expected: 'Produk tidak dikenal\nKode SUSU-03 tidak terdaftar\nKOPI ARABIKA',
        question: 'Apa akibat memanggil get() pada Optional kosong?',
        choices: ['Mengembalikan null', 'Mengembalikan cadangan orElse', 'Melempar NoSuchElementException'],
        correct: 2,
        why: 'get() tanpa pemeriksaan isPresent melempar NoSuchElementException. Pola orElse atau ifPresentOrElse lebih aman.'
    },
    {
        id: 'kolektor', title: 'Pengelompokan dengan Collector', minutes: 10,
        intro: 'Rekap penjualan per kategori dan pertahankan urutan kategori sesuai kemunculannya.',
        heading: 'Mengelompokkan dan menjumlah',
        lead: 'Collectors.groupingBy membagi elemen ke dalam Map berdasarkan kunci. Dengan penyedia LinkedHashMap, urutan kunci mengikuti urutan kemunculan, bukan urutan tak tentu.',
        terms: [
            ['Collectors.groupingBy(Penjualan::kategori)', 'Buat Map dari kategori ke daftar elemen. Kunci diambil lewat referensi metode kategori().'],
            ['LinkedHashMap::new', 'Penyedia peta ini menjaga urutan kemunculan kunci. Tanpa argumen ini, groupingBy memakai HashMap yang tidak menjanjikan urutan.'],
            ['Collectors.summingInt(Penjualan::jumlah)', 'Collector akhir yang menjumlahkan jumlah untuk tiap kelompok. Ada juga counting untuk menghitung elemen.']
        ],
        challenge: 'Ganti Collectors.summingInt(Penjualan::jumlah) dengan Collectors.counting(). Sesuaikan tipe nilai Map. Bandingkan banyaknya entri dengan jumlah unit yang terjual.',
        solution: 'Gunakan Map<String, Long> karena counting menghasilkan Long. Minuman dan Makanan masing-masing memiliki 2 entri, meski jumlah unitnya 8 dan 10.',
        code: program(`List<Penjualan> penjualan = List.of(
    new Penjualan("Kopi", "Minuman", 5),
    new Penjualan("Teh", "Minuman", 3),
    new Penjualan("Roti", "Makanan", 4),
    new Penjualan("Gorengan", "Makanan", 6));
Map<String, Integer> perKategori = penjualan.stream()
    .collect(Collectors.groupingBy(
        Penjualan::kategori,
        LinkedHashMap::new,
        Collectors.summingInt(Penjualan::jumlah)));
perKategori.forEach((kategori, total) -> System.out.println(kategori + ": " + total));
System.out.println(penjualan.stream()
    .map(Penjualan::produk)
    .collect(Collectors.joining(", ")));`, { imports: 'import java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport java.util.stream.Collectors;' }) + `

record Penjualan(String produk, String kategori, int jumlah) {}`,
        expected: 'Minuman: 8\nMakanan: 10\nKopi, Teh, Roti, Gorengan',
        question: 'Mengapa kode menyertakan LinkedHashMap::new pada groupingBy?',
        choices: ['Agar pengelompokan lebih cepat', 'Agar urutan kunci mengikuti kemunculan', 'Agar Map bisa menyimpan nilai null'],
        correct: 1,
        why: 'Tanpa penyedia itu, HashMap menentukan urutan sendiri. LinkedHashMap mempertahankan urutan Minuman lalu Makanan.'
    },
    {
        id: 'kasir', title: 'Proyek kasir mini', minutes: 15,
        intro: 'Gabungkan Scanner, validasi, dan diskon menjadi program kasir yang menolak baris masukan yang salah.',
        heading: 'Menghitung belanja',
        lead: 'Setiap baris berisi nama, harga, dan jumlah yang dipisahkan spasi. Baris kosong menandai akhir data. Baris yang tidak memenuhi format dilewati tanpa menghentikan program.',
        terms: [
            ['nextLine dan split', 'Baca satu baris lalu pisahkan pada satu atau beberapa spasi atau tab. Nama barang harus satu kata. Baris kosong mengakhiri masukan.'],
            ['Long.parseLong dan try-catch', 'Ubah token menjadi angka. Teks yang bukan angka ditolak lewat pengecualian, bukan dibiarkan menghentikan program.'],
            ['subtotal >= 100000', 'Batas diskon termasuk Rp100.000. Sebelum mengalikan, cek apakah harga muat dalam sisa kapasitas long dibagi jumlah barang.']
        ],
        challenge: 'Tambahkan pajak 11 persen pada total akhir, lalu bulatkan ke bawah ke kelipatan seribu rupiah terdekat. Uji masukan awal.',
        solution: 'Total setelah diskon adalah 99900. Pajak 11 persen adalah 10989, sehingga total kena pajak 110889. Untuk bilangan positif, totalKenaPajak / 1000 * 1000 dengan tipe long menghasilkan 110000.',
        input: 'Kopi 25000 3\nGula 18000 2\nRoti 9000 0\nBakso seribu',
        code: program(`Scanner masukan = new Scanner(System.in);
long subtotal = 0;
int barangValid = 0;
while (masukan.hasNextLine()) {
    String baris = masukan.nextLine().trim();
    if (baris.isEmpty()) break;
    String[] bagian = baris.split("\\\\s+");
    if (bagian.length != 3) {
        System.out.println("Ditolak: " + baris + " (format tidak lengkap)");
        continue;
    }
    String nama = bagian[0];
    long harga;
    int jumlah;
    try {
        harga = Long.parseLong(bagian[1]);
    } catch (NumberFormatException e) {
        System.out.println("Ditolak: " + baris + " (harga tidak valid)");
        continue;
    }
    try {
        jumlah = Integer.parseInt(bagian[2]);
    } catch (NumberFormatException e) {
        System.out.println("Ditolak: " + baris + " (jumlah tidak valid)");
        continue;
    }
    if (harga <= 0 || jumlah <= 0) {
        System.out.println("Ditolak: " + baris + " (nilai tidak positif)");
        continue;
    }
    if (harga > (Long.MAX_VALUE - subtotal) / jumlah) {
        System.out.println("Ditolak: total terlalu besar");
        continue;
    }
    barangValid++;
    long totalBaris = harga * jumlah;
    subtotal += totalBaris;
    System.out.println(nama + " x" + jumlah + " = " + totalBaris);
}
System.out.println("Subtotal: " + subtotal);
if (subtotal >= 100000) {
    long diskon = subtotal / 10;
    System.out.println("Diskon 10%: " + diskon);
    System.out.println("Total: " + (subtotal - diskon));
} else {
    System.out.println("Total: " + subtotal);
}
System.out.println("Barang valid: " + barangValid);`, { imports: 'import java.util.Scanner;' }),
        expected: 'Kopi x3 = 75000\nGula x2 = 36000\nDitolak: Roti 9000 0 (nilai tidak positif)\nDitolak: Bakso seribu (format tidak lengkap)\nSubtotal: 111000\nDiskon 10%: 11100\nTotal: 99900\nBarang valid: 2',
        question: 'Jika masukan hanya satu baris Kopi 50000 2, apakah diskon 10% muncul?',
        choices: ['Tidak, diskon hanya untuk lebih dari 100000', 'Ya, karena syaratnya subtotal >= 100000', 'Ya, karena ada dua barang'],
        correct: 1,
        why: 'Operator >= menyertakan nilai yang sama dengan batas. Subtotal tepat 100000 memenuhi syarat diskon.'
    }
];
