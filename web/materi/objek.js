// Modul objek: dari konstruktor hingga generics. Cuplikan tetap satu berkas Main.java.
import { program } from '../program.js';

export const objek = [
    {
        id: 'konstruktor', title: 'Konstruktor', minutes: 8,
        expected: 'Saldo awal tidak boleh negatif\nSari: 50000\nBudi: 0',
        solution: 'Tambahkan void setor(int jumlah) { if (jumlah <= 0) throw new IllegalArgumentException("Setoran harus positif"); saldo = Math.addExact(saldo, jumlah); } lalu panggil gaji.setor(20000); sebelum mencetak saldo. Saldo Budi menjadi 20000.',
        intro: 'Buat rekening dengan dua pilihan konstruktor dan periksa saldo awalnya.',
        heading: 'Menentukan keadaan awal',
        lead: 'Konstruktor menentukan nilai awal dan menolak data rusak sebelum objek selesai dibuat. Kata this membedakan milik objek dari parameter yang menutupinya.',
        terms: [
            ['this.pemilik', 'Field milik objek, bukan parameter pemilik. Tanpa this, penugasan hanya menyentuh parameter lokal dan kompilasi gagal karena field final belum diisi.'],
            ['this(pemilik, 0)', 'Memanggil konstruktor lain di baris pertama. Semua cara membuat objek lewat satu pintu validasi, sehingga aturan tidak dobel ditulis.'],
            ['IllegalArgumentException', 'Sinyal argumen tidak sah yang dilempar sebelum field ditulis. Objek gagal jadi daripada hidup membawa data bermasalah.']
        ],
        challenge: 'Tambahkan metode setor(int jumlah) yang menolak setoran nol atau negatif. Setor 20000 ke rekening gaji. Periksa bahwa saldo tabungan Sari tetap sama.',
        code: program(`AkunBank tabungan = new AkunBank("Sari", 50000);
AkunBank gaji = new AkunBank("Budi");
try {
    new AkunBank("Rina", -100);
} catch (IllegalArgumentException e) {
    System.out.println(e.getMessage());
}
System.out.println(tabungan.pemilik() + ": " + tabungan.saldo());
System.out.println(gaji.pemilik() + ": " + gaji.saldo());`) + `

class AkunBank {
    private final String pemilik;
    private int saldo;

    AkunBank(String pemilik, int saldoAwal) {
        if (saldoAwal < 0) throw new IllegalArgumentException("Saldo awal tidak boleh negatif");
        this.pemilik = pemilik;
        saldo = saldoAwal;
    }

    AkunBank(String pemilik) {
        this(pemilik, 0);
    }

    String pemilik() {
        return pemilik;
    }

    int saldo() {
        return saldo;
    }
}`,
        question: 'Apa yang terjadi pada objek AkunBank ketika konstruktor melempar IllegalArgumentException?',
        choices: ['Objek tetap dibuat dan menyimpan saldo -100', 'Konstruktor tidak selesai dan pemanggil tidak menerima objek', 'Konstruktor diganti otomatis dengan saldo 0'],
        correct: 1,
        why: 'new gagal di tengah jalan dan tidak menghasilkan referensi apa pun. try di main menangkap pengecualian, pesan Saldo awal tidak boleh negatif tercetak, lalu program melanjutkan baris berikutnya.'
    },
    {
        id: 'imutabilitas', title: 'Imutabilitas', minutes: 9,
        expected: '[beras, gula]\nTertolak: isi tidak dapat diubah\n[tepung, gula]',
        solution: 'Ganti konstruktor menjadi this.isi = isi; tanpa menyalin. Jalankan lagi: baris pertama menjadi [tepung, gula] karena field dan daftar kini merujuk ArrayList yang sama. Salinan defensif di konstruktor memutus referensi sejak awal, dan List.copyOf di getter menutup jalur kedua lewat hasil kembalian.',
        intro: 'Lindungi isi Keranjang belanja dari perubahan yang datang dari luar kelas.',
        heading: 'Memutus jalur perubahan',
        lead: 'Objek yang bisa diubah siapa pun dari luar sulit dipercaya. final mengunci penugasan field, salinan defensif menjaga isinya.',
        terms: [
            ['final', 'Mengunci penugasan ulang, bukan isinya. ArrayList final masih bisa di-add; yang tidak bisa hanyalah menunjuk field ke daftar lain.'],
            ['new ArrayList<>(isi)', 'Salinan defensif saat masuk. Konstruktor menduplikasi daftar pemanggil sehingga perubahan daftar asal tidak menjangkau objek.'],
            ['List.copyOf(isi)', 'Salinan defensif saat keluar. Hasil isi() tidak dapat diubah; add dari luar memicu UnsupportedOperationException sebelum data bergeser.']
        ],
        challenge: 'Ganti konstruktor menjadi this.isi = isi; tanpa menyalin. Jalankan lagi dan jelaskan mengapa baris pertama berubah menjadi [tepung, gula], lalu kembalikan salinannya supaya keranjang tetap [beras, gula].',
        code: program(`List<String> daftar = new ArrayList<>();
daftar.add("beras");
daftar.add("gula");
Keranjang belanja = new Keranjang(daftar);
daftar.set(0, "tepung");
System.out.println(belanja.isi());
try {
    belanja.isi().add("roti");
} catch (UnsupportedOperationException e) {
    System.out.println("Tertolak: isi tidak dapat diubah");
}
System.out.println(daftar);`, { imports: 'import java.util.ArrayList;\nimport java.util.List;' }) + `

class Keranjang {
    private final List<String> isi;

    Keranjang(List<String> isi) {
        this.isi = new ArrayList<>(isi);
    }

    List<String> isi() {
        return List.copyOf(isi);
    }
}`,
        question: 'Mengapa belanja.isi().add("roti") di dalam try gagal?',
        choices: ['Keranjang sudah penuh sehingga add ditolak', 'Hasil isi() adalah salinan List.copyOf yang tidak mengizinkan perubahan', 'String roti tidak ada di daftar asal'],
        correct: 1,
        why: 'isi() mengembalikan salinan tak berubah. Java melempar UnsupportedOperationException sebelum ada data bergeser, dan keranjang asli tetap [beras, gula].'
    },
    {
        id: 'pewarisan', title: 'Pewarisan', minutes: 12,
        expected: 'Dewi membayar Rp25000 selesai 30 menit\nBudi membayar Rp80000',
        solution: 'Buat class Salon extends Layanan dengan konstruktor yang memanggil super(pelanggan) dan override biaya() mengembalikan 60000. Tambahkan new Salon("Rina") ke array; rincian() diwariskan begitu saja sehingga hasilnya Rina membayar Rp60000 tanpa mengubah Layanan sama sekali.',
        intro: 'Bagikan rincian tagihan kepada semua layanan bengkel lewat kelas abstract.',
        heading: 'Kontrak kelas dasar',
        lead: 'Kelas abstract menampung yang sama dan menyerahkan yang berbeda. Subclass wajib melengkapi metode abstract dan boleh melengkapinya lewat override dengan super.',
        terms: [
            ['abstract', 'Kelas abstract tidak bisa di-new dan metode abstract tidak punya isi. Kontraknya wajib dilengkapi subclass; lupa biaya() langsung gagal kompilasi.'],
            ['super', 'Dua wajah: super(pelanggan) memanggil konstruktor kelas dasar dari baris pertama subclass, sedangkan super.rincian() memanggil versi dasar di dalam override untuk ditambah, bukan diganti.'],
            ['@Override', 'Penanda metode yang menggantikan versi dasar. Tanpa anotasi, salah ketik nama diam-diam menjadi metode baru yang tidak pernah dipanggil.']
        ],
        challenge: 'Tambahkan subclass Salon extends Layanan dengan biaya() mengembalikan 60000, masukkan new Salon("Rina") ke array, lalu jalankan. Rina harus tercetak membayar Rp60000 tanpa menyentuh Layanan sama sekali.',
        code: program(`Layanan[] pesanan = { new Cuci("Dewi"), new Servis("Budi") };
for (Layanan l : pesanan) {
    System.out.println(l.rincian());
}`) + `

abstract class Layanan {
    private final String pelanggan;

    Layanan(String pelanggan) {
        this.pelanggan = pelanggan;
    }

    abstract int biaya();

    String rincian() {
        return pelanggan + " membayar Rp" + biaya();
    }
}

class Cuci extends Layanan {
    Cuci(String pelanggan) {
        super(pelanggan);
    }

    @Override
    int biaya() {
        return 25000;
    }

    @Override
    String rincian() {
        return super.rincian() + " selesai 30 menit";
    }
}

class Servis extends Layanan {
    Servis(String pelanggan) {
        super(pelanggan);
    }

    @Override
    int biaya() {
        return 80000;
    }
}`,
        question: 'Mengapa array bertipe Layanan bisa berisi Cuci dan Servis sekaligus?',
        choices: ['Array menerima tipe apa pun tanpa syarat', 'Layanan otomatis mengubah diri menjadi subclass saat disimpan', 'Cuci dan Servis adalah Layanan karena keduanya extends Layanan'],
        correct: 2,
        why: 'extends menjadikan setiap subclass bertipe kelas dasarnya. Referensi Layanan menjamin rincian() dan biaya() tersedia, dan pemanggilan menjalankan versi milik objek nyata.'
    },
    {
        id: 'antarmuka', title: 'Antarmuka', minutes: 10,
        expected: 'Bayar tunai Rp15000\nSisa saldo 20000\nSaldo kurang',
        solution: 'Tambahkan class QRIS implements Pembayaran dengan public String proses(int jumlah) { return "QRIS Rp" + jumlah; }, lalu ganti pembuatan kasir pertama menjadi new Kasir(new QRIS()). Kasir tidak berubah satu baris pun dan mencetak QRIS Rp15000 karena ia hanya mengandalkan kontrak interface.',
        intro: 'Sambungkan kasir dengan cara bayar apa pun lewat kontrak Pembayaran.',
        heading: 'Kontrak antar kelas',
        lead: 'Interface menjelaskan apa yang bisa dilakukan tanpa menjelaskan bagaimana. Kasir menyimpan satu Pembayaran sebagai bagian penyusunnya dan tidak peduli kelas mana yang diisi.',
        terms: [
            ['interface', 'Daftar kemampuan tanpa isi. Satu kelas dapat implements banyak interface, berbeda dari extends yang hanya boleh satu.'],
            ['private final Pembayaran metode', 'Komposisi: Kasir memiliki bagian berupa Pembayaran. Perilakunya ditukar lewat konstruktor tanpa mengubah satu baris pun di Kasir.'],
            ['implements', 'Kelas yang menandatangani kontrak wajib menulis isi proses(int) dengan modifier public sesuai janji interface.']
        ],
        challenge: 'Tambahkan kelas QRIS implements Pembayaran dengan proses mengembalikan "QRIS Rp" + jumlah. Ganti pembuatan kasir pertama menjadi new Kasir(new QRIS()) dan jalankan; kasir tidak perlu diubah sedikit pun.',
        code: program(`Kasir tunai = new Kasir(new Tunai());
tunai.terima(15000);
Kasir dompet = new Kasir(new DompetDigital(50000));
dompet.terima(30000);
dompet.terima(30000);`) + `

interface Pembayaran {
    String proses(int jumlah);
}

class Tunai implements Pembayaran {
    @Override
    public String proses(int jumlah) {
        return "Bayar tunai Rp" + jumlah;
    }
}

class DompetDigital implements Pembayaran {
    private int saldo;

    DompetDigital(int saldo) {
        this.saldo = saldo;
    }

    @Override
    public String proses(int jumlah) {
        if (jumlah > saldo) return "Saldo kurang";
        saldo -= jumlah;
        return "Sisa saldo " + saldo;
    }
}

class Kasir {
    private final Pembayaran metode;

    Kasir(Pembayaran metode) {
        this.metode = metode;
    }

    void terima(int jumlah) {
        System.out.println(metode.proses(jumlah));
    }
}`,
        question: 'Apa yang membuat dompet.terima(30000) kedua mencetak Saldo kurang?',
        choices: ['Objek DompetDigital yang sama mengingat saldo 20000 hasil transaksi pertama', 'Kasir menyimpan jumlah pertama dan membandingkannya', 'Interface membatasi transaksi hanya dua kali'],
        correct: 0,
        why: 'Kasir menyimpan referensi DompetDigital yang saldonya berubah tiap proses. Transaksi pertama menyisakan 20000, sehingga permintaan 30000 gagal pemeriksaan jumlah > saldo.'
    },
    {
        id: 'enum', title: 'Enum', minutes: 9,
        expected: 'BARU: Menunggu diproses\nDIPROSES: Sedang dimasak\nSELESAI: Siap diambil\ntrue',
        solution: 'Tambahkan DIBATALKAN("Pesanan batal") di akhir daftar. Ganti penjaga menjadi if (this == SELESAI || this == DIBATALKAN) return this;. Tanpa penjaga itu, berikutnya() pada konstanta terakhir akan mengakses indeks yang tidak ada.',
        intro: 'Tandai pesanan makanan dengan status yang langkah transisinya tinggal di enum itu sendiri.',
        heading: 'Keadaan yang terbatas',
        lead: 'Enum mendefinisikan sekumpulan konstanta resmi yang boleh membawa field dan metode, sehingga aturan perpindahan status hidup di satu tempat.',
        terms: [
            ['enum Status', 'Tipe baru dengan nilai terbatas: BARU, DIPROSES, SELESAI. Nilai lain tidak sah, jadi salah status tertangkap saat kompilasi, bukan saat berjalan.'],
            ['Konstruktor enum', 'Selalu private dan dijalankan sekali per konstanta untuk mengisi field keterangan. Tidak bisa dipanggil dengan new dari luar.'],
            ['values() dan ordinal()', 'values() mengembalikan seluruh konstanta menurut urutan deklarasi dan ordinal() memberi posisi mulai nol. Berikutnya dibaca lewat values()[ordinal() + 1].']
        ],
        challenge: 'Tambahkan konstanta DIBATALKAN("Pesanan batal") di akhir daftar. Pastikan berikutnya() dari DIBATALKAN maupun SELESAI mengembalikan status itu sendiri.',
        code: program(`Status status = Status.BARU;
System.out.println(status + ": " + status.keterangan());
status = status.berikutnya();
System.out.println(status + ": " + status.keterangan());
status = status.berikutnya();
status = status.berikutnya();
System.out.println(status + ": " + status.keterangan());
System.out.println(status.berikutnya() == status);`) + `

enum Status {
    BARU("Menunggu diproses"),
    DIPROSES("Sedang dimasak"),
    SELESAI("Siap diambil");

    private final String keterangan;

    Status(String keterangan) {
        this.keterangan = keterangan;
    }

    Status berikutnya() {
        if (this == SELESAI) return this;
        return values()[ordinal() + 1];
    }

    String keterangan() {
        return keterangan;
    }
}`,
        question: 'Mengapa perbandingan status.berikutnya() == status pada SELESAI menghasilkan true?',
        choices: ['values() mengembalikan daftar baru pada setiap panggilan', 'Enum otomatis kembali ke BARU setelah selesai', 'Metode mengembalikan this karena pemeriksaan this == SELESAI mencegah indeks keluar batas'],
        correct: 2,
        why: 'Tanpa pengaman itu, values()[ordinal() + 1] akan keluar dari array dan melempar ArrayIndexOutOfBoundsException. SELESAI adalah keadaan akhir, jadi metode mengembalikan konstanta yang sama.'
    },
    {
        id: 'record', title: 'Record', minutes: 9,
        expected: 'Java Dasar\n95000\nProduk[nama=Java Dasar, harga=95000]\nHarga tidak boleh negatif\ntrue',
        solution: 'Tambahkan record Ukuran(int panjang, int lebar) dengan blok Ukuran { } yang menukar nilai lewat variabel sementara bila panjang > lebar. Penugasan ulang parameter sah di konstruktor compact; Java baru menyimpan nilai akhir ke field setelah blok berakhir, sehingga new Ukuran(30, 10) tercetak sebagai Ukuran[panjang=10, lebar=30].',
        intro: 'Simpan data produk sebagai record dan sempurnakan nilainya di konstruktor compact.',
        heading: 'Data yang menulis dirinya',
        lead: 'Satu baris record membuat field final, accessor, equals, hashCode, dan toString. Konstruktor compact menyediakan tempat memeriksa dan merapikan data sebelum disimpan.',
        terms: [
            ['record Produk(...)', 'Kelas data: komponen nama dan harga menjadi field private final secara otomatis. Record tidak punya setter dan tidak bisa di-extends.'],
            ['Produk {', 'Konstruktor compact tanpa daftar parameter. Menulis ulang parameter di dalamnya mengubah nilai sebelum disimpan ke field; nama komponen tidak boleh diganti.'],
            ['equals bawaan', 'Membandingkan tipe lalu setiap komponen dengan equals-nya. Dua record bernilai sama adalah setara walau dibuat dari objek berbeda.']
        ],
        challenge: 'Tambahkan record Ukuran(int panjang, int lebar) dengan konstruktor compact yang menukar kedua nilai bila panjang lebih besar, lalu cetak new Ukuran(30, 10). Hasilnya harus Ukuran[panjang=10, lebar=30].',
        code: program(`Produk buku = new Produk("  Java Dasar  ", 95000);
System.out.println(buku.nama());
System.out.println(buku.harga());
System.out.println(buku);
try {
    new Produk("Penghapus", -1000);
} catch (IllegalArgumentException e) {
    System.out.println(e.getMessage());
}
System.out.println(buku.equals(new Produk("Java Dasar", 95000)));`) + `

record Produk(String nama, int harga) {
    Produk {
        if (harga < 0) throw new IllegalArgumentException("Harga tidak boleh negatif");
        nama = nama.trim();
    }
}`,
        question: 'Mengapa buku.equals(new Produk("Java Dasar", 95000)) bernilai true?',
        choices: ['Keduanya merujuk objek yang sama di memori', 'Compact constructor menyatukan keduanya menjadi satu', 'equals record membandingkan nilai setiap komponen'],
        correct: 2,
        why: 'Keduanya objek berbeda di memori sehingga == bernilai false, tetapi nama dan harga komponennya sama. equals record membandingkan komponen, dan hashCode yang menyertainya juga sama.'
    },
    {
        id: 'kesetaraan', title: 'Kesetaraan', minutes: 10,
        expected: 'Ukuran kelas: 2\nDicari: false',
        solution: 'Tambahkan @Override public boolean equals(Object lain) { return lain instanceof Siswa s && npm == s.npm && java.util.Objects.equals(nama, s.nama); } dan @Override public int hashCode() { return java.util.Objects.hash(nama, npm); }. Ukuran kelas menjadi 1 dan pencarian menghasilkan true.',
        intro: 'Temukan mengapa dua siswa identik dianggap dua orang di dalam HashSet.',
        heading: 'Pakta equals dan hashCode',
        lead: 'HashSet menempatkan elemen lewat hashCode lalu menguji equals di dalam keranjangnya. Kelas yang tidak menulis keduanya memecah siswa identik menjadi dua orang.',
        terms: [
            ['equals', 'Versi bawaan Object membandingkan referensi seperti ==. Override diperlukan agar dua objek bernilai sama dianggap satu kesatuan.'],
            ['hashCode', 'Bilangan yang dipakai untuk menentukan lokasi pencarian. Objek setara wajib memiliki hashCode yang sama, tetapi dua objek berbeda juga bisa memiliki hashCode sama.'],
            ['HashSet.add', 'Mencari keranjang berdasarkan hashCode, lalu memanggil equals pada isinya. Hash berbeda langsung dihitung objek baru sehingga equals tidak sempat ditanya.']
        ],
        challenge: 'Tambahkan @Override equals dan hashCode pada Siswa: sama bila npm dan nama-nya sama, dan hashCode dihitung dengan Objects.hash(nama, npm). Jalankan lagi; ukuran kelas harus 1 dan pencarian harus true.',
        code: program(`Set<Siswa> kelas = new HashSet<>();
kelas.add(new Siswa("Rina", 101));
kelas.add(new Siswa("Rina", 101));
System.out.println("Ukuran kelas: " + kelas.size());
System.out.println("Dicari: " + kelas.contains(new Siswa("Rina", 101)));`, { imports: 'import java.util.HashSet;\nimport java.util.Set;' }) + `

class Siswa {
    private final String nama;
    private final int npm;

    Siswa(String nama, int npm) {
        this.nama = nama;
        this.npm = npm;
    }
}`,
        question: 'Mengapa ukuran kelas menjadi 2 padahal kedua Siswa berisi nama dan npm yang sama?',
        choices: ['HashSet tidak memeriksa kesetaraan', 'equals bawaan memeriksa identitas objek, bukan isi field', 'npm bertipe int sehingga tidak ikut dibandingkan'],
        correct: 1,
        why: 'Setiap new menghasilkan objek berbeda. Tanpa override, equals memberikan false untuk kedua objek tersebut, bahkan jika hashCode kebetulan sama.'
    },
    {
        id: 'generics', title: 'Generik', minutes: 10,
        expected: 'Kartu hilang\n90\nCitra',
        solution: 'Buat Kotak<Integer> stok, panggil stok.taruh(25) lalu cetak stok.ambil() + 5 tanpa cast; hasilnya 30 karena ambil() langsung bertipe Integer. Selanjutnya hapus <> pada deklarasi kartu menjadi Kotak kartu dan ganti cetakan menjadi kartu.ambil().length(): kompiler menolaknya karena versi raw hanya menjanjikan Object.',
        intro: 'Buat kotak serbaguna dan metode terbesar yang bekerja untuk tipe mana pun yang bisa dibandingkan.',
        heading: 'Tipe sebagai parameter',
        lead: 'Generik menunda keputusan tipe sampai objek dibuat atau metode dipanggil. Pembatas extends menjanjikan kemampuan minimum, sehingga compareTo boleh dipanggil tanpa cast.',
        terms: [
            ['Kotak<T>', 'Parameter tipe milik kelas. Setiap Kotak<String> atau Kotak<Integer> memilih T sendiri, dan ambil() langsung mengembalikan tipe itu tanpa cast.'],
            ['<T extends Comparable<T>>', 'Pembatas di depan tipe kembalian metode. Hanya tipe yang bisa membandingkan diri diterima, dan itulah izin memanggil compareTo di dalamnya.'],
            ['Raw type', 'Menulis Kotak tanpa <T> menghapus informasi tipe: ambil() mengembalikan Object dan pemanggilan metode String gagal kompilasi atau cast paksa meledak saat berjalan.']
        ],
        challenge: 'Tambahkan Kotak<Integer> stok dengan taruh(25) lalu cetak stok.ambil() + 5 tanpa cast. Selanjutnya hapus <> pada deklarasi kartu menjadi Kotak kartu, ganti cetakan menjadi kartu.ambil().length(), dan jalankan untuk melihat kompiler menolak raw type.',
        code: program(`Kotak<String> kartu = new Kotak<>();
kartu.taruh("Kartu hilang");
System.out.println(kartu.ambil());
List<Integer> angka = List.of(70, 85, 90);
System.out.println(terbesar(angka));
List<String> nama = List.of("Budi", "Agus", "Citra");
System.out.println(terbesar(nama));`, { imports: 'import java.util.List;', methods: `    static <T extends Comparable<T>> T terbesar(List<T> nilai) {
        if (nilai.isEmpty()) throw new IllegalArgumentException("Daftar kosong");
        T hasil = nilai.get(0);
        for (T n : nilai) {
            if (n.compareTo(hasil) > 0) hasil = n;
        }
        return hasil;
    }` }) + `

class Kotak<T> {
    private T nilai;

    void taruh(T nilai) {
        this.nilai = nilai;
    }

    T ambil() {
        return nilai;
    }
}`,
        question: 'Apa yang diberikan pembatas extends Comparable<T> pada metode terbesar?',
        choices: ['List otomatis terurut sebelum diproses', 'T boleh tipe apa pun, termasuk yang tidak punya urutan', 'Izin memanggil compareTo karena T dijamin punya perbandingan'],
        correct: 2,
        why: 'Pembatas menyempitkan T ke tipe yang mengimplementasikan Comparable. Karena janji itu, n.compareTo(hasil) lolos kompilasi untuk List<Integer> maupun List<String>.'
    }
];
