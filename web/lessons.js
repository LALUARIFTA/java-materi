import { program } from './program.js';
import { dasar } from './materi/dasar.js';
import { objek } from './materi/objek.js';
import { data, fungsional } from './materi/data.js';
import { algoritma } from './materi/algoritma.js';
import { mahir } from './materi/mahir.js';

const awal = [
    {
        id: 'halo-java', title: 'Halo, Java!', minutes: 5, source: 'HaloJava.java',
        expected: 'Halo, Java!',
        solution: 'Ubah teks di antara tanda petik, misalnya menjadi \"Halo, Dini!\". Tambahkan System.out.println(\"Saya belajar Java.\"); di bawahnya, masih di dalam main.',
        intro: 'Kenali struktur program Java dan tampilkan pesan pertamamu di layar.',
        heading: 'Struktur program',
        lead: 'Klik Jalankan untuk mencoba kode di editor. Program kecil ini terdiri dari tiga bagian utama.',
        terms: [
            ['public class Main', 'Mendefinisikan kelas Main. Namanya sama dengan nama berkas, Main.java.'],
            ['main(String[] args)', 'Titik awal program. Perintah di dalamnya dijalankan dari atas ke bawah.'],
            ['System.out.println()', 'Mencetak teks ke layar, lalu berpindah ke baris berikutnya.']
        ],
        challenge: 'Ganti kata Java dengan namamu, lalu jalankan lagi. Coba cetak satu kalimat lagi di baris baru.',
        code: program('System.out.println("Halo, Java!");'),
        question: 'Apa yang berubah jika println diganti dengan print?',
        choices: ['Teks tidak dicetak', 'Tidak otomatis pindah baris', 'Teks berubah menjadi huruf besar'],
        correct: 1, why: 'print menulis teks tanpa menambah pemisah baris. Panggilan print berikutnya akan menyambung teks sebelumnya.'
    },
    {
        id: 'tipe-data', title: 'Variabel dan tipe data', minutes: 8, source: 'TipeData.java',
        expected: 'Ada kursi: true\n87',
        solution: 'Saat peserta sama dengan kapasitas, tersedia bernilai false. Baris kapasitas = 40; setelah deklarasi ditolak karena kapasitas sudah final. Ubah nilai awalnya jika perlu.',
        intro: 'Simpan data peserta kelas dan pilih tipe yang sesuai dengan nilainya.',
        heading: 'Apa isi variabel?',
        lead: 'Pada int peserta = 23, int adalah tipe, peserta adalah nama, dan 23 adalah nilai awal. Java memiliki delapan tipe primitif.',
        terms: [
            ['byte, short, int, long', 'Bilangan bulat 8, 16, 32, dan 64 bit. Gunakan akhiran L pada literal long yang besar.'],
            ['float, double', 'Bilangan pecahan. Tulis 1.5f untuk float dan 1.5 untuk double. Konversi (int) membuang pecahan menuju nol.'],
            ['char, boolean', 'char menyimpan satu unit kode UTF-16 seperti \'A\'. boolean hanya bernilai true atau false.']
        ],
        challenge: 'Ubah peserta menjadi 30. Setelah itu coba ubah nilai kapasitas lewat penugasan baru. Perhatikan efek final.',
        code: program(`final int kapasitas = 30;
int peserta = 23;
double rataRata = 87.75;
boolean tersedia = peserta < kapasitas;
System.out.println("Ada kursi: " + tersedia);
System.out.println((int) rataRata);`),
        question: 'Berapakah hasil (int) -2.9?', choices: ['-2', '-3', '2.9'], correct: 0,
        why: 'Konversi ke int memotong bagian pecahan menuju nol, bukan membulatkan ke bawah.'
    },
    {
        id: 'string', title: 'String', minutes: 7, source: 'StringJava.java',
        expected: '4\nJ\ntrue\n  Java  ',
        solution: 'trim() menyisakan java. equals(\"Java\") bernilai false, sedangkan equalsIgnoreCase(\"Java\") bernilai true. Teks awal tetap menyimpan spasi.',
        intro: 'Potong, bersihkan, dan bandingkan teks tanpa mengubah nilai aslinya.',
        heading: 'Mengolah teks',
        lead: 'String adalah objek yang isinya tidak bisa diubah. Metode seperti trim dan replace memberikan hasil yang perlu disimpan atau langsung dipakai.',
        terms: [
            ['length() dan charAt(i)', 'Panjang dihitung dalam unit kode UTF-16. Indeks pertama 0, indeks terakhir length() - 1.'],
            ['substring(0, 4)', 'Ambil teks dari indeks 0 hingga sebelum indeks 4. Pastikan teks cukup panjang.'],
            ['equals()', 'Bandingkan isi dua teks. Untuk objek, == memeriksa apakah kedua referensi menunjuk objek yang sama.']
        ],
        challenge: 'Ganti teks awal menjadi "  java  ". Bandingkan hasil equals dengan equalsIgnoreCase.',
        code: program(`String awal = "  Java  ";
String teks = awal.trim();
System.out.println(teks.length());
System.out.println(teks.charAt(0));
System.out.println(teks.equals("Java"));
System.out.println(awal);`),
        question: 'Apa hasil "Belajar Java".substring(0, 7)?', choices: ['Belaja', 'Java', 'Belajar'], correct: 2,
        why: 'Indeks 0 hingga 6 membentuk kata Belajar. Spasi di indeks 7 tidak disertakan.'
    },
    {
        id: 'operator', title: 'Operator', minutes: 8, source: 'Operator/',
        expected: '4\n1\n4.5',
        solution: 'Untuk 8 dan 2, hasilnya 4, 0, dan 4.0. Pembagi 0 membuat kondisi if salah sehingga operasi pembagian tidak dijalankan.',
        intro: 'Bagikan sembilan benda ke dua kelompok. Apa bedanya hasil bagi dan sisa bagi?',
        heading: 'Menghitung dan membandingkan',
        lead: 'Tipe operand menentukan cara Java menghitung hasil. Pembagian dua int membuang pecahan sebelum hasilnya disimpan.',
        terms: [
            ['+  -  *  /  %', 'Empat operator pertama untuk aritmatika dasar. Persen menghasilkan sisa pembagian, bukan persentase.'],
            ['=  +=  ++', 'Tanda = memberi nilai. x += 2 menambah dua. x++ menghasilkan nilai lama lalu menambah satu; ++x sebaliknya.'],
            ['==  !=  >=  &&  ||  !', 'Perbandingan menghasilkan boolean. && perlu dua kondisi benar, || cukup salah satu, dan ! membalik hasil.']
        ],
        challenge: 'Ubah jumlah menjadi 8, lalu pembagi menjadi 0. Mengapa program tetap aman ketika pembagi nol?',
        code: program(`int jumlah = 9;
int pembagi = 2;
if (pembagi != 0) {
    System.out.println(jumlah / pembagi);
    System.out.println(jumlah % pembagi);
    System.out.println((double) jumlah / pembagi);
} else {
    System.out.println("Pembagi tidak boleh nol");
}`),
        question: 'Berapa nilai x setelah double x = 9 / 2;?', choices: ['4.5', '4.0', '5.0'], correct: 1,
        why: 'Operasi 9 / 2 selesai sebagai pembagian int, yaitu 4. Baru setelah itu hasilnya dikonversi ke double.'
    },
    {
        id: 'scanner', title: 'Input dengan Scanner', minutes: 7, source: 'IOJava/ScannerJava.java',
        expected: '12',
        solution: 'Dengan long, jumlahnya 2147483648. Tanpa konversi hasilnya -2147483648 karena melampaui batas int. Pada 7 lima, pemeriksaan kedua menolak token lima.',
        intro: 'Baca dua bilangan dari masukan program, lalu tampilkan jumlahnya.',
        heading: 'Membaca per token',
        lead: 'Isi Masukan (stdin) sebelum menekan Jalankan. Scanner memecah teks menjadi token yang secara bawaan dipisahkan oleh spasi, tab, atau pergantian baris.',
        terms: [
            ['new Scanner(System.in)', 'Hubungkan pembaca ke aliran masukan standar program.'],
            ['hasNextInt()', 'Periksa token berikutnya tanpa mengambilnya. nextInt() membaca sekaligus mengubah token itu menjadi int.'],
            ['(long) a + b', 'Ubah salah satu operand sebelum menjumlahkan agar hasil dua int tidak meluap.']
        ],
        challenge: 'Coba masukan 2147483647 1. Hapus (long), jalankan lagi, lalu bandingkan hasilnya. Coba pula 7 lima.',
        input: '7 5',
        code: program(`Scanner input = new Scanner(System.in);
if (!input.hasNextInt()) {
    System.out.println("Angka pertama tidak valid");
    return;
}
int a = input.nextInt();
if (!input.hasNextInt()) {
    System.out.println("Angka kedua tidak valid");
    return;
}
int b = input.nextInt();
System.out.println((long) a + b);`, { imports: 'import java.util.Scanner;' }),
        question: 'Masukan mana yang bisa dibaca sebagai dua int berturut-turut?', choices: ['7 lima', '7.5', '7 5'], correct: 2,
        why: 'Spasi memisahkan 7 dan 5 menjadi dua token bilangan bulat.'
    },
    {
        id: 'buffered-reader', title: 'BufferedReader', minutes: 7, source: 'IOJava/BufferedReaderJava.java',
        expected: 'Halo, Ayu Lestari',
        solution: 'Sesudah membaca nama pertama, tulis String kedua = input.readLine();. Cetak hanya jika kedua != null agar akhir masukan tidak diperlakukan sebagai nama.',
        intro: 'Baca nama lengkap tanpa memisahkannya pada setiap spasi.',
        heading: 'Membaca per baris',
        lead: 'InputStreamReader mengubah byte menjadi karakter. BufferedReader mengumpulkan karakter dan memudahkan pembacaan satu baris sekaligus.',
        terms: [
            ['readLine()', 'Ambil satu baris tanpa tanda akhir baris. Spasi di tengah nama ikut terbaca.'],
            ['null atau ""', 'null berarti tidak ada lagi data. Teks kosong berarti ada baris, tetapi tidak berisi karakter.'],
            ['throws IOException', 'Nyatakan bahwa metode dapat meneruskan kesalahan baca. Versi lengkap menangkap kesalahan ini dengan catch.']
        ],
        challenge: 'Masukkan dua nama pada baris berbeda. Tambahkan satu pemanggilan readLine() untuk membaca nama kedua.',
        input: 'Ayu Lestari',
        code: program(`BufferedReader input = new BufferedReader(
    new InputStreamReader(System.in));
String nama = input.readLine();
if (nama == null || nama.trim().isEmpty()) {
    System.out.println("Nama belum diisi");
} else {
    System.out.println("Halo, " + nama.trim());
}`, { imports: 'import java.io.*;', throws: ' throws IOException' }),
        question: 'Apa yang dikembalikan readLine() saat aliran sudah habis?', choices: ['null', '0', 'Teks kosong'], correct: 0,
        why: 'null menandai akhir aliran. Memanggil trim() pada null akan gagal, jadi periksa null lebih dahulu.'
    },
    {
        id: 'percabangan', title: 'Percabangan', minutes: 8, source: 'Kontrol/Percabangan.java',
        expected: 'Lulus',
        solution: 'Sisipkan else if (nilai >= 90) sebelum cabang >= 75. Uji 89, 90, 100, dan 101: hasilnya Lulus, Istimewa, Istimewa, lalu Tidak valid.',
        intro: 'Pilih satu tindakan berdasarkan nilai ujian dan batas kelulusan.',
        heading: 'Memilih cabang',
        lead: 'Java memeriksa kondisi dari atas ke bawah. Begitu syarat terpenuhi, cabang lain dalam rangkaian yang sama dilewati.',
        terms: [
            ['if', 'Tolak nilai di luar rentang lebih dahulu. Tanpa pemeriksaan ini, 101 juga akan dianggap lulus.'],
            ['else if dan else', 'Periksa syarat kedua hanya bila syarat pertama salah. else menangani semua kasus yang tersisa.'],
            ['switch', 'Cocok untuk pilihan diskret seperti hari ke-1 hingga ke-7. Lihat contoh lengkap untuk bentuk case dengan panah.']
        ],
        challenge: 'Tambahkan kategori Istimewa untuk nilai 90–100. Letakkan setelah validasi, sebelum pemeriksaan lulus.',
        code: program(`int nilai = 75;
if (nilai < 0 || nilai > 100) {
    System.out.println("Tidak valid");
} else if (nilai >= 75) {
    System.out.println("Lulus");
} else {
    System.out.println("Latihan lagi");
}`),
        question: 'Apa hasil program awal jika nilai tepat 75?', choices: ['Latihan lagi', 'Tidak valid', 'Lulus'], correct: 2,
        why: 'Operator >= mencakup nilai yang sama dengan batas. Rentang 75 sampai 100 dinyatakan lulus.'
    },
    {
        id: 'perulangan', title: 'Perulangan', minutes: 9, source: 'Kontrol/Perulangan.java',
        expected: '1 -> 1\n3 -> 4\n5 -> 9',
        solution: 'Saat i bernilai 2, break langsung keluar dari perulangan. Hanya 1 -> 1 yang tercetak. continue pada contoh awal masih memberi kesempatan memproses 3 dan 5.',
        intro: 'Jumlahkan bilangan ganjil dan telusuri perubahan total di setiap putaran.',
        heading: 'Mengulang perintah',
        lead: 'Perulangan memerlukan kondisi berhenti. Cetak penghitung dan total agar kamu bisa mengikuti perubahan keduanya.',
        terms: [
            ['for', 'Tentukan nilai awal, syarat lanjut, lalu pembaruan. Pada contoh ini i berjalan dari 1 sampai 5.'],
            ['while dan do ... while', 'while memeriksa kondisi di awal. do memeriksanya di akhir, jadi badan perulangan pasti berjalan minimal sekali.'],
            ['continue dan break', 'continue melewati sisa satu putaran. break keluar dari perulangan terdekat.']
        ],
        challenge: 'Ganti continue dengan break. Prediksi total saat bilangan genap pertama ditemukan.',
        code: program(`int total = 0;
for (int i = 1; i <= 5; i++) {
    if (i % 2 == 0) continue;
    total += i;
    System.out.println(i + " -> " + total);
}`),
        question: 'Berapa total akhir jika batas atas pada kode awal diubah menjadi 7?', choices: ['16', '28', '12'], correct: 0,
        why: 'Perulangan melewati bilangan genap. Totalnya adalah 1 + 3 + 5 + 7 = 16.'
    },
    {
        id: 'array', title: 'Array', minutes: 8, source: 'Array/',
        expected: 'Banyak nilai: 3\nTotal: 250',
        solution: 'Ubah daftar awal menjadi {70, 85, 90, 100}. Total setelah perbaikan nilai pertama menjadi 350. Elemen terakhir adalah nilai[nilai.length - 1] asalkan array tidak kosong.',
        intro: 'Kelompokkan nilai dalam satu variabel dan akses tiap elemen lewat indeks.',
        heading: 'Satu tipe, banyak nilai',
        lead: 'Array memiliki panjang tetap. Isinya bisa berubah, tetapi kamu tidak bisa menambah slot baru ke array yang sama.',
        terms: [
            ['int[] nilai', 'Setiap slot menampung int. Jika dibuat dengan new int[3], ketiga slot dimulai dengan nilai 0.'],
            ['nilai.length', 'Banyaknya elemen, bukan indeks terakhir. Untuk array yang tidak kosong, indeks terakhir adalah length - 1.'],
            ['for (int n : nilai)', 'Gunakan for-each bila hanya butuh nilai. Untuk matriks int[][], tiap baris dapat memiliki panjang berbeda.']
        ],
        challenge: 'Tambahkan nilai 100 ke daftar. Cetak elemen terakhir tanpa menuliskan nomor indeksnya secara langsung.',
        code: program(`int[] nilai = {70, 85, 90};
nilai[0] = 75;
int total = 0;
for (int n : nilai) {
    total += n;
}
System.out.println("Banyak nilai: " + nilai.length);
System.out.println("Total: " + total);`),
        question: 'Indeks mana yang valid untuk array berisi tiga nilai?', choices: ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3'], correct: 1,
        why: 'Indeks dimulai dari 0. Mengakses indeks 3 pada array sepanjang 3 memicu ArrayIndexOutOfBoundsException.'
    },
    {
        id: 'metode', title: 'Metode', minutes: 8, source: 'Metode/MetodeJava.java',
        expected: '16.0\n12.0',
        solution: 'Di luar main buat static double luasSegitiga(double alas, double tinggi) { return alas * tinggi / 2; }. Panggil dengan luasSegitiga(5, 3) di dalam println untuk memperoleh 7.5.',
        intro: 'Pisahkan rumus luas dari perintah untuk menampilkan hasilnya.',
        heading: 'Memakai ulang rumus',
        lead: 'Metode adalah blok bernama yang bisa dipanggil berkali-kali. Panggilan luas(4, 3) mengirim dua argumen ke parameter panjang dan lebar.',
        terms: [
            ['static', 'Panggil metode lewat kelas tanpa membuat objek terlebih dahulu.'],
            ['return', 'Hentikan metode dan kirim hasil ke pemanggil. Metode void tidak mengembalikan nilai.'],
            ['Overloading', 'Nama metode boleh sama bila daftar parameternya berbeda. Hanya mengubah tipe kembalian tidak cukup.']
        ],
        challenge: 'Tambahkan metode luasSegitiga(double alas, double tinggi). Uji dengan alas 5 dan tinggi 3. Hasilnya harus 7.5.',
        code: program(`System.out.println(luas(4));
System.out.println(luas(4, 3));`, { methods: `    static double luas(double sisi) {
        return luas(sisi, sisi);
    }

    static double luas(double panjang, double lebar) {
        return panjang * lebar;
    }` }),
        question: 'Metode mana yang dipanggil pertama kali oleh luas(5)?', choices: ['Versi satu parameter', 'Versi dua parameter', 'Keduanya bersamaan'], correct: 0,
        why: 'Satu argumen cocok dengan versi satu parameter. Barulah metode ini memanggil luas(5, 5).'
    },
    {
        id: 'oop', title: 'Kelas dan objek', minutes: 12, source: 'OOP/',
        expected: 'true\nfalse',
        solution: 'new Buku().pinjam() bernilai true karena statusnya terpisah. Tambahkan void kembalikan() { dipinjam = false; } pada Buku. Setelah buku.kembalikan(), buku.pinjam() kembali berhasil.',
        intro: 'Modelkan peminjaman buku dan jaga agar satu buku tidak dipinjam dua kali.',
        heading: 'Keadaan milik objek',
        lead: 'Kelas menjelaskan data dan perilaku. Setiap objek Buku memiliki statusnya sendiri meskipun dibuat dari kelas yang sama.',
        terms: [
            ['new Buku()', 'Membuat satu objek lewat konstruktor. Nilai awal field boolean adalah false.'],
            ['private', 'Batasi akses ke status. Pemakai meminta perubahan melalui pinjam(), sehingga aturan tidak terlewati. Ini disebut enkapsulasi.'],
            ['extends dan implements', 'Kelas dapat mewarisi perilaku atau memenuhi kontrak interface. Contoh lengkap memperlihatkan polimorfisme lewat rumus luas.']
        ],
        challenge: 'Buat objek Buku kedua dan pinjam setelah buku pertama dipinjam. Tambahkan metode kembalikan() untuk membuka peminjaman lagi.',
        code: program(`Buku buku = new Buku();
System.out.println(buku.pinjam());
System.out.println(buku.pinjam());`) + `

class Buku {
    private boolean dipinjam;

    boolean pinjam() {
        if (dipinjam) return false;
        dipinjam = true;
        return true;
    }
}`,
        question: 'Mengapa panggilan pinjam() kedua menghasilkan false?', choices: ['Kelas hanya boleh dipakai sekali', 'Status objek sudah berubah', 'boolean selalu bernilai false'], correct: 1,
        why: 'Panggilan pertama mengubah dipinjam menjadi true. Panggilan berikutnya pada objek yang sama ditolak.'
    },
    {
        id: 'koleksi', title: 'Koleksi', minutes: 10, source: 'Koleksi/KoleksiJava.java',
        expected: '[teh, kopi, teh]\n[teh, kopi]',
        solution: 'Tambahkan pesanan.add(\"kopi\"); dua kali sebelum membuat menu. pesanan.size() menjadi 5 tetapi menu.size() tetap 2. Set ini adalah salinan, bukan tampilan langsung List.',
        intro: 'Catat pesanan minuman dan bedakan daftar pesanan dari daftar menu unik.',
        heading: 'Memilih koleksi',
        lead: 'Berbeda dari array, ArrayList dapat bertambah saat program berjalan. Tipe di dalam tanda sudut membatasi jenis elemen yang diterima.',
        terms: [
            ['List<String>', 'Simpan urutan dan izinkan pengulangan. Gunakan add untuk menambah dan get untuk mengambil berdasarkan indeks.'],
            ['Set<String>', 'Simpan elemen unik. LinkedHashSet mempertahankan urutan kemunculan pertama.'],
            ['Map<String, Integer>', 'Pasangkan nama dengan jumlah. getOrDefault(kunci, 0) memberi 0 untuk kunci yang belum ada.']
        ],
        challenge: 'Tambahkan dua pesanan kopi. Bandingkan ukuran List dan Set dengan size().',
        code: program(`List<String> pesanan = new ArrayList<>();
pesanan.add("teh");
pesanan.add("kopi");
pesanan.add("teh");
Set<String> menu = new LinkedHashSet<>(pesanan);
System.out.println(pesanan);
System.out.println(menu);`, { imports: 'import java.util.*;' }),
        question: 'Koleksi mana yang cocok untuk menghitung pesanan per minuman?', choices: ['Set<String>', 'List<Boolean>', 'Map<String, Integer>'], correct: 2,
        why: 'Map menghubungkan satu nama minuman sebagai kunci dengan satu jumlah sebagai nilai.'
    },
    {
        id: 'exception', title: 'Penanganan kesalahan', minutes: 9, source: 'Pengecualian/ValidasiNilai.java',
        expected: '75\nBukan bilangan bulat\nDi luar rentang\n0',
        solution: 'Untuk -1 muncul Di luar rentang. Nilai 100 diterima. Dengan menempatkan try di dalam perulangan, satu baris yang salah tidak membatalkan baris lain.',
        intro: 'Tangani masukan yang salah tanpa membatalkan semua data berikutnya.',
        heading: 'Ketika konversi gagal',
        lead: 'Teks yang bukan bilangan bulat dan bilangan di luar aturan kelas adalah dua masalah berbeda. Beri pesan yang sesuai untuk masing-masing.',
        terms: [
            ['try', 'Jalankan operasi yang bisa gagal. parseInt melempar NumberFormatException jika teks tidak mewakili int.'],
            ['throw', 'Laporkan pelanggaran aturan sendiri, misalnya nilai di luar rentang 0–100.'],
            ['catch', 'Tangani tipe kesalahan yang dikenali. Tangkap tipe yang lebih spesifik sebelum kelas induknya.']
        ],
        challenge: 'Tambahkan "-1" dan "100". Pastikan kegagalan pada satu nilai tidak menghentikan pemeriksaan nilai selanjutnya.',
        code: program(`String[] data = {"75", "tujuh", "101", "0"};
for (String teks : data) {
    try {
        int n = Integer.parseInt(teks);
        if (n < 0 || n > 100) {
            throw new IllegalArgumentException();
        }
        System.out.println(n);
    } catch (NumberFormatException e) {
        System.out.println("Bukan bilangan bulat");
    } catch (IllegalArgumentException e) {
        System.out.println("Di luar rentang");
    }
}`),
        question: 'Apa yang terjadi pada masukan "101"?', choices: ['Konversi berhasil, validasi menolak', 'Konversi gagal', 'Nilai otomatis menjadi 100'], correct: 0,
        why: '101 adalah int yang valid, tetapi aturan kelas hanya menerima 0–100.'
    },
    {
        id: 'berkas', title: 'Baca dan tulis berkas', minutes: 9, source: 'Berkas/CatatanJava.java',
        expected: 'Java\nArray',
        solution: 'Tambahkan \"Koleksi\" ke Arrays.asList, lalu ganti perulangan dengan System.out.println(Files.readAllLines(file).get(0));. Hanya Java yang tercetak. Periksa dulu isEmpty jika berkas bisa kosong.',
        intro: 'Simpan catatan ke berkas sementara dan baca kembali isinya di browser.',
        heading: 'Sistem berkas virtual',
        lead: 'Demo memakai ruang berkas di memori yang terpisah dari dokumen di perangkatmu. Setiap eksekusi dimulai dengan ruang kosong.',
        terms: [
            ['Path', 'Mewakili alamat berkas. Membuat Path saja belum membuat berkas.'],
            ['Files.write dan Files.readAllLines', 'Tulis beberapa baris, lalu baca kembali sebagai daftar teks. Cocok untuk berkas kecil.'],
            ['finally', 'Bersihkan berkas meskipun proses baca gagal. Untuk sumber daya seperti pembaca berkas, gunakan try-with-resources.']
        ],
        challenge: 'Tambahkan satu catatan, lalu tampilkan hanya baris pertama dengan get(0).',
        code: program(`Path file = Paths.get("catatan.txt");
try {
    Files.write(file, Arrays.asList("Java", "Array"));
    for (String baris : Files.readAllLines(file)) {
        System.out.println(baris);
    }
} finally {
    Files.deleteIfExists(file);
}`, { imports: 'import java.nio.file.*;\nimport java.util.Arrays;\nimport java.io.IOException;', throws: ' throws IOException' }),
        question: 'Blok mana yang tetap dijalankan ketika pembacaan melempar IOException?', choices: ['else', 'finally', 'switch'], correct: 1,
        why: 'Java menjalankan finally saat keluar dari try, termasuk saat pengecualian diteruskan ke pemanggil.'
    },
    {
        id: 'stream', title: 'Lambda dan Stream', minutes: 10, source: 'Fungsional/StreamJava.java',
        expected: '75\n85\n90',
        solution: 'Setelah map, nilai 74 menjadi 79 sehingga ikut lolos. Hasil terurut: 79, 80, 90, 95. Jika map baru dijalankan setelah filter, nilai 74 sudah dibuang.',
        intro: 'Saring nilai yang lulus, urutkan hasilnya, lalu tampilkan satu per satu.',
        heading: 'Aliran pengolahan data',
        lead: 'Stream menggambarkan urutan operasi pada data. Operasi perantara seperti filter menunggu operasi akhir seperti forEach sebelum memproses elemen.',
        terms: [
            ['n -> n >= 75', 'Lambda menerima satu nilai dan menghasilkan boolean. filter hanya meneruskan elemen yang memenuhi kondisi.'],
            ['sorted() dan map()', 'sorted mengurutkan elemen. map mengubah setiap elemen menjadi nilai baru. Keduanya tidak mengubah sumber.'],
            ['System.out::println', 'Referensi metode ini setara dengan n -> System.out.println(n) untuk pemanggilan forEach di sini.']
        ],
        challenge: 'Sisipkan .map(n -> n + 5) sebelum filter. Nilai mana yang sekarang ikut lulus?',
        code: program(`int[] nilai = {90, 74, 75, 60, 85};
Arrays.stream(nilai)
    .filter(n -> n >= 75)
    .sorted()
    .forEach(System.out::println);`, { imports: 'import java.util.Arrays;' }),
        question: 'Apa urutan keluaran kode awal?', choices: ['90, 75, 85', '85, 90', '75, 85, 90'], correct: 2,
        why: 'filter menyisakan 90, 75, dan 85. sorted mengurutkannya dari kecil ke besar.'
    },
    {
        id: 'rekap-nilai', title: 'Rekap nilai kelas', minutes: 15, source: 'Proyek/RekapNilai.java',
        expected: 'Ditolak: salah\nDitolak: 101\nJumlah: 3\nLulus: 2\nRata-rata: 80.0',
        solution: 'Mulai dengan int min = 100, max = 0;. Setelah validasi jalankan min = Math.min(min, n); dan max = Math.max(max, n);. Cetak keduanya hanya bila jumlah > 0. Pada data latihan, min 0 dan max 100.',
        intro: 'Gabungkan input, validasi, dan perulangan untuk membuat laporan nilai kelas.',
        heading: 'Rancang laporanmu',
        lead: 'Masukkan satu nilai per baris. Nilai valid berada pada rentang 0–100 dan batas kelulusan adalah 75. Baris kosong menandai akhir data.',
        terms: [
            ['Baca dan periksa', 'Konversikan setiap baris ke int. Abaikan masukan yang salah tanpa menambah jumlah peserta.'],
            ['Akumulasi', 'Catat jumlah nilai valid, total nilai, dan banyaknya peserta lulus. Dua peserta boleh mendapat nilai yang sama.'],
            ['Laporkan', 'Jika tidak ada data valid, jangan membagi dengan nol. Ubah total menjadi double sebelum menghitung rata-rata.']
        ],
        challenge: 'Tambahkan nilai terendah dan tertinggi. Uji masukan 0, 74, 75, 100 dan 101 pada baris terpisah. Harapannya: 4 data, 2 lulus, rata-rata 62.25.',
        input: '74\n75\nsalah\n101\n91',
        code: program(`Scanner input = new Scanner(System.in);
int jumlah = 0, lulus = 0;
long total = 0;
while (input.hasNextLine()) {
    String baris = input.nextLine().trim();
    if (baris.isEmpty()) break;
    try {
        int n = Integer.parseInt(baris);
        if (n < 0 || n > 100) {
            System.out.println("Ditolak: " + n);
            continue;
        }
        jumlah++;
        total += n;
        if (n >= 75) lulus++;
    } catch (NumberFormatException e) {
        System.out.println("Ditolak: " + baris);
    }
}
if (jumlah == 0) {
    System.out.println("Belum ada nilai valid");
} else {
    System.out.println("Jumlah: " + jumlah);
    System.out.println("Lulus: " + lulus);
    System.out.println("Rata-rata: " + (double) total / jumlah);
}`, { imports: 'import java.util.Scanner;' }),
        question: 'Jika masukannya 74, 75 dan 101 pada tiga baris, berapa rata-rata dan jumlah peserta lulus?', choices: ['74.5 dan 1', '75 dan 2', '83.33 dan 2'], correct: 0,
        why: '101 ditolak. Dua data yang tersisa memberi (74 + 75) / 2 = 74.5 dan hanya 75 yang lulus.'
    }
];

// ID menjaga tautan dan progres tetap berlaku ketika urutan kurikulum berubah.
const katalog = new Map([...awal, ...dasar, ...objek, ...data, ...fungsional, ...algoritma, ...mahir]
    .map(lesson => [lesson.id, lesson]));

function level(title, sections) {
    const lessons = Object.entries(sections).flatMap(([section, ids]) =>
        ids.map(id => Object.assign(katalog.get(id), { section, level: title })));
    return { title, lessons };
}

export const levels = [
    level('Dasar', {
        'Program pertama': ['halo-java', 'jalan-java', 'tipe-data', 'konversi', 'string', 'string-builder'],
        'Input dan alur program': ['operator', 'logika', 'scanner', 'buffered-reader', 'percabangan', 'switch', 'perulangan'],
        'Pengolahan nilai': ['array', 'matriks', 'metode', 'referensi', 'exception', 'debug', 'rekap-nilai']
    }),
    level('Menengah', {
        'Pemodelan objek': ['oop', 'konstruktor', 'pewarisan', 'antarmuka', 'enum', 'record'],
        'Koleksi dan tipe': ['koleksi', 'generics', 'imutabilitas', 'kesetaraan', 'peta-frekuensi', 'comparator'],
        'Data dan pustaka': ['exception-khusus', 'berkas', 'kelola-resource', 'tanggal', 'desimal'],
        'Pemrograman fungsional': ['lambda', 'stream', 'optional', 'kolektor', 'kasir']
    }),
    level('Mahir', {
        'Algoritma dan struktur data': algoritma.map(item => item.id),
        'Desain dan pengujian': ['wildcard', 'sealed', 'strategi', 'pengujian', 'memori'],
        'Sistem dan layanan': ['sinkronisasi', 'thread-virtual', 'http', 'jdbc', 'transaksi', 'gudang']
    })
];

export const lessons = levels.flatMap(level => level.lessons);
