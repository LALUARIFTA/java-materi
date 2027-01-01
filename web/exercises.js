import { program } from './program.js';

// Kasus pertama juga menjadi contoh dan masukan awal untuk tombol Jalankan.
function exercise(id, title, lesson, intro, inputFormat, outputFormat, starter, hint, cases) {
    const tests = cases.map(([label, input, expected]) => ({ label, input, expected }));
    return {
        id: `latihan/${id}`, title, lesson, intro, inputFormat, outputFormat, tests,
        input: tests[0].input,
        hint: [starter.split('\n').at(-1).trim(), hint],
        code: program(`Scanner in = new Scanner(System.in);\n${starter}\n// Tulis solusi di bawah ini.\n`, {
            imports: 'import java.util.*;'
        })
    };
}

const dasar = [
    exercise('jumlah', 'Jumlah dua bilangan', 'operator',
        'Jumlahkan dua bilangan bulat. Tampilkan hasilnya saja, tanpa kalimat tambahan.',
        'Dua bilangan a dan b dipisahkan spasi. Masing-masing antara -1.000.000 dan 1.000.000.',
        'Satu bilangan bulat, yaitu a + b.',
        `int a = in.nextInt();
int b = in.nextInt();`,
        'Kedua bilangan sudah dibaca. Letakkan ekspresi penjumlahannya di dalam satu pemanggilan System.out.println.', [
            ['Dua bilangan positif', '7 5', '12'],
            ['Salah satu nol', '0 46', '46'],
            ['Hasil negatif', '-19 4', '-15'],
            ['Dua bilangan negatif', '-8 -13', '-21'],
            ['Saling meniadakan', '1000000 -1000000', '0']
        ]),
    exercise('paritas', 'Ganjil atau genap', 'percabangan',
        'Tentukan apakah sebuah bilangan habis dibagi dua, termasuk bila bilangannya negatif.',
        'Satu bilangan bulat n dari -10.000 hingga 10.000.',
        'Cetak Genap atau Ganjil. Perhatikan huruf kapitalnya.',
        'int n = in.nextInt();',
        'Uji apakah sisa pembagian dengan 2 sama dengan nol. Sisa untuk bilangan ganjil negatif tidak selalu 1.', [
            ['Genap positif', '24', 'Genap'],
            ['Ganjil positif', '7', 'Ganjil'],
            ['Nol', '0', 'Genap'],
            ['Ganjil negatif', '-9', 'Ganjil'],
            ['Genap negatif', '-10000', 'Genap']
        ]),
    exercise('predikat', 'Predikat nilai', 'percabangan',
        'Nilai mulai 90 mendapat A, mulai 75 mendapat B, dan sisanya C. Tolak nilai di luar 0–100.',
        'Satu bilangan bulat nilai dari -100 hingga 200.',
        'Satu huruf A, B, C atau teks Tidak valid untuk nilai di luar rentang.',
        'int nilai = in.nextInt();',
        'Setelah memeriksa rentang, mulai dari ambang tertinggi. Nilai 90 memenuhi dua syarat, tetapi hanya boleh mendapat A.', [
            ['Predikat B', '80', 'B'],
            ['Batas bawah A', '90', 'A'],
            ['Batas bawah B', '75', 'B'],
            ['Di bawah B', '74', 'C'],
            ['Melewati nilai tertinggi', '101', 'Tidak valid']
        ]),
    exercise('kelipatan', 'Deret kelipatan', 'perulangan',
        'Cetak n kelipatan positif pertama dari k, mulai dari k. Gunakan satu baris untuk setiap bilangan.',
        'Dua bilangan bulat k dan n, keduanya antara 1 dan 100.',
        'Tepat n baris. Baris ke-i berisi k dikali i, dengan i dimulai dari 1.',
        `int k = in.nextInt();
int n = in.nextInt();`,
        'Hitung dari satu sampai n, termasuk n. Perhatikan perbedaan print dan println.', [
            ['Tiga kelipatan', '5 3', '5\n10\n15'],
            ['Satu baris', '8 1', '8'],
            ['Kelipatan satu', '1 4', '1\n2\n3\n4'],
            ['Hasil tiga digit', '25 5', '25\n50\n75\n100\n125'],
            ['Kelipatan besar', '100 2', '100\n200']
        ]),
    exercise('vokal', 'Hitung huruf vokal', 'string',
        'Hitung semua kemunculan huruf a, i, u, e, o. Huruf besar dan kecil diperlakukan sama.',
        'Satu baris berisi 1–200 karakter berupa huruf Latin dasar, spasi, atau angka.',
        'Satu bilangan bulat yang menyatakan banyaknya huruf vokal.',
        'String teks = in.nextLine();',
        'Telusuri tiap karakter dengan charAt. Gunakan Character.toLowerCase lalu periksa apakah karakter tersebut muncul dalam "aiueo".', [
            ['Satu kata', 'Java', '2'],
            ['Campuran kapital', 'AiUeO', '5'],
            ['Tanpa vokal', 'rhythm 123', '0'],
            ['Beberapa kata', 'Belajar Kode', '5'],
            ['Vokal berulang', 'BUKU biru 99', '4']
        ]),
    exercise('maksimum', 'Nilai terbesar', 'array',
        'Temukan angka terbesar dari sekumpulan bilangan. Semua angka dapat bernilai negatif.',
        'Baris pertama berisi n (1–100). Baris kedua berisi n bilangan bulat dari -1.000 hingga 1.000.',
        'Satu bilangan terbesar dalam daftar.',
        `int n = in.nextInt();
int[] angka = new int[n];
for (int i = 0; i < n; i++) angka[i] = in.nextInt();`,
        'Mulai dari elemen pertama, bukan nol. Bandingkan dengan setiap elemen berikutnya dan simpan yang lebih besar.', [
            ['Campuran', '5\n4 9 3 7 1', '9'],
            ['Semua negatif', '4\n-19 -7 -8 -21', '-7'],
            ['Satu elemen', '1\n-1000', '-1000'],
            ['Terbesar di akhir', '4\n-1 0 2 1000', '1000'],
            ['Nilai sama', '3\n6 6 6', '6']
        ])
];

const menengah = [
    exercise('balik-kata', 'Balik urutan kata', 'string-builder',
        'Balik urutan kata dalam kalimat tanpa membalik huruf di dalam setiap kata. Rapikan spasi berlebih.',
        'Satu baris berisi 1–30 kata. Antar kata atau di tepi baris bisa ada beberapa spasi.',
        'Semua kata dalam urutan terbalik, dipisahkan tepat satu spasi.',
        'String kalimat = in.nextLine();',
        'Buang spasi tepi, pisahkan kata dengan split("\\\\s+"), lalu kunjungi mulai dari indeks terakhir.', [
            ['Tiga kata', 'aku belajar Java', 'Java belajar aku'],
            ['Satu kata', 'Kopi', 'Kopi'],
            ['Spasi beruntun', '  satu   dua   tiga  ', 'tiga dua satu'],
            ['Kata berulang', 'buku tulis buku biru', 'biru buku tulis buku'],
            ['Kapital dan angka', 'Java 21 hari INI', 'INI hari 21 Java']
        ]),
    exercise('belanja', 'Diskon belanja', 'kasir',
        'Hitung total belanja. Jika subtotal minimal Rp100.000, berikan diskon 10% yang dibulatkan ke bawah ke rupiah penuh.',
        'Baris pertama berisi n (1–50). Setiap n baris berikutnya berisi harga satuan (1–1.000.000) dan jumlah (1–1.000).',
        'Total setelah diskon sebagai bilangan bulat tanpa Rp atau pemisah ribuan.',
        `int n = in.nextInt();
long subtotal = 0;`,
        'Baca harga dan jumlah sebanyak n pasang dengan nextLong. Kurangi subtotal dengan potongan yang dihitung memakai pembagian bulat setelah seluruh baris dijumlahkan.', [
            ['Gabungan dua barang', '2\n25000 3\n18000 2', '99900'],
            ['Tepat batas diskon', '1\n50000 2', '90000'],
            ['Belum mendapat diskon', '1\n99999 1', '99999'],
            ['Pembulatan potongan', '1\n100009 1', '90009'],
            ['Subtotal melebihi int', '3\n1000000 1000\n1000000 1000\n1000000 1000', '2700000000']
        ]),
    exercise('unik', 'Peserta unik', 'koleksi',
        'Hitung peserta yang hadir tanpa menghitung nama yang sama dua kali. Perbedaan huruf kapital diabaikan.',
        'Bilangan n (1–500), diikuti n nama satu kata. Nama hanya berisi huruf A–Z atau a–z.',
        'Jumlah nama berbeda setelah kapitalisasi diseragamkan.',
        `int n = in.nextInt();
Set<String> hadir = new HashSet<>();`,
        'Baca setiap nama dengan in.next(). Ubah ke huruf kecil memakai Locale.ROOT sebelum memasukkannya ke Set.', [
            ['Nama berulang', '5\nAyu Tio Ayu Nina Tio', '3'],
            ['Satu peserta', '1\nReza', '1'],
            ['Beda kapitalisasi', '4\nRIA Ria ria rIa', '1'],
            ['Semua berbeda', '4\nA Ba C Ab', '4'],
            ['Sebagian sama', '6\nNina Nina Nino NINI nina nino', '3']
        ]),
    exercise('modus', 'Modus terkecil', 'peta-frekuensi',
        'Pilih angka yang paling sering muncul. Jika frekuensi tertinggi dimiliki beberapa angka, pilih angka terkecil di antaranya.',
        'Bilangan n (1–1.000), diikuti n bilangan bulat dari -1.000 hingga 1.000.',
        'Satu bilangan yang menjadi modus sesuai aturan seri.',
        `int n = in.nextInt();
Map<Integer, Integer> frekuensi = new HashMap<>();`,
        'Hitung dahulu semua frekuensi. Saat menelusuri entrySet, pertimbangkan baik jumlah kemunculan maupun angka kunci ketika jumlahnya sama.', [
            ['Modus tunggal', '6\n5 3 5 5 3 2', '5'],
            ['Seri', '4\n8 1 8 1', '1'],
            ['Semua unik', '4\n2 -4 -7 0', '-7'],
            ['Modus negatif', '5\n0 -1 0 -1 -1', '-1'],
            ['Hanya nol', '3\n0 0 0', '0']
        ]),
    exercise('ranking', 'Peringkat lomba', 'comparator',
        'Urutkan peserta dari nilai tertinggi. Jika nilainya sama, nama yang lebih dahulu dalam urutan abjad berada di atas.',
        'Bilangan n (1–100), diikuti n baris nama unik satu kata dan nilai 0–100. Nama hanya berisi huruf kecil a–z.',
        'Cetak nama peserta saja, satu nama per baris dalam urutan peringkat.',
        `int n = in.nextInt();
Map<String, Integer> skor = new HashMap<>();
for (int i = 0; i < n; i++) skor.put(in.next(), in.nextInt());`,
        'Urutkan daftar nama dari skor.keySet(). Balik hanya pembanding nilai, lalu tambahkan pembanding nama dengan thenComparing.', [
            ['Nilai seri', '3\nbudi 85\nayu 90\nandi 85', 'ayu\nandi\nbudi'],
            ['Semua seri', '3\nx 42\nab 42\na 42', 'a\nab\nx'],
            ['Nilai batas', '3\nana 0\nzen 100\nyuni 99', 'zen\nyuni\nana'],
            ['Satu peserta', '1\nfira 77', 'fira'],
            ['Dua kelompok seri', '4\nd 50\nb 60\na 50\nc 60', 'b\nc\na\nd']
        ]),
    exercise('kalender', 'Jatuh tempo buku', 'tanggal',
        'Tentukan tanggal pengembalian buku. Hari peminjaman tidak dihitung sebagai hari pertama masa pinjam.',
        'Tanggal pinjam dalam format yyyy-MM-dd (tahun 2000–2099), diikuti lama pinjam 0–365 hari.',
        'Tanggal setelah ditambah lama pinjam, tetap dalam format yyyy-MM-dd.',
        `String tanggal = in.next();
int hari = in.nextInt();`,
        'Gunakan java.time.LocalDate.parse. Operasi penambahan hari mengembalikan tanggal baru, bukan mengubah objek lama.', [
            ['Dua minggu', '2027-01-04 14', '2027-01-18'],
            ['Tahun kabisat', '2024-02-28 1', '2024-02-29'],
            ['Februari biasa', '2025-02-28 1', '2025-03-01'],
            ['Pergantian tahun', '2026-12-30 3', '2027-01-02'],
            ['Tanpa perpanjangan', '2030-05-12 0', '2030-05-12']
        ])
];

const mahir = [
    exercise('indeks', 'Indeks pertama', 'pencarian-biner',
        'Temukan posisi pertama target dalam array terurut menaik yang boleh berisi angka sama. Cobalah menggunakan pencarian biner.',
        'Baris pertama berisi n (1–1.000) dan target. Baris kedua berisi n bilangan terurut dari -10.000 hingga 10.000.',
        'Indeks pertama target, dimulai dari 0. Jika tidak ada, cetak -1.',
        `int n = in.nextInt(), target = in.nextInt();
int[] data = new int[n];
for (int i = 0; i < n; i++) data[i] = in.nextInt();`,
        'Saat menemukan target, simpan indeksnya dan lanjutkan mencari di sisi kiri. Indeks yang lebih kecil mungkin juga cocok.', [
            ['Target berulang', '6 4\n1 2 4 4 4 8', '2'],
            ['Tidak ditemukan', '3 5\n0 4 6', '-1'],
            ['Awal daftar', '5 -2\n-2 -2 -2 0 1', '0'],
            ['Akhir daftar', '4 9\n-8 -2 1 9', '3'],
            ['Satu elemen berbeda', '1 1\n2', '-1']
        ]),
    exercise('kurung', 'Kurung seimbang', 'deque',
        'Periksa apakah semua kurung ditutup oleh pasangan yang tepat dengan urutan bersarang yang benar.',
        'Satu baris sepanjang 1–1.000 karakter, hanya berisi tanda kurung () [] dan {} tanpa spasi.',
        'Cetak YA jika seimbang, selain itu cetak TIDAK.',
        `String teks = in.nextLine();
Deque<Character> tumpukan = new ArrayDeque<>();`,
        'Simpan kurung pembuka. Saat menemukan penutup, pastikan ada pembuka yang cocok di puncak. Di akhir, tumpukan harus kosong.', [
            ['Bersarang', '{[()]}', 'YA'],
            ['Urutan silang', '([)]', 'TIDAK'],
            ['Pembuka tersisa', '(()', 'TIDAK'],
            ['Penutup di depan', '][', 'TIDAK'],
            ['Pasangan berurutan', '(){}[()]', 'YA']
        ]),
    exercise('rentang', 'Jumlah rentang terbesar', 'dinamis',
        'Cari jumlah terbesar dari satu potongan berurutan yang tidak kosong. Jangan melewati elemen di tengah potongan.',
        'Bilangan n (1–1.000), diikuti n bilangan bulat dari -10.000 hingga 10.000.',
        'Cetak jumlah maksimum. Jika semua negatif, hasilnya juga negatif.',
        `int n = in.nextInt();
int pertama = in.nextInt();`,
        'Mulai dari angka pertama. Untuk tiap angka berikutnya, pilih memulai ulang atau memperpanjang rentang sebelumnya. Simpan nilai terbaik sepanjang proses.', [
            ['Gabungan terbaik', '8\n-2 1 -3 4 -1 2 1 -5', '6'],
            ['Semua negatif', '4\n-8 -1 -2 -3', '-1'],
            ['Satu elemen', '1\n7', '7'],
            ['Mulai ulang', '5\n4 1 -20 6 3', '9'],
            ['Pilih nol', '3\n-2 0 -1', '0']
        ]),
    exercise('koin', 'Koin paling sedikit', 'dinamis',
        'Bentuk nilai target dengan jumlah koin minimum. Setiap jenis koin boleh digunakan berkali-kali.',
        'Baris pertama berisi jumlah jenis n (1–20) dan target (0–1.000). Baris kedua berisi n pecahan bernilai 1–100.',
        'Jumlah koin minimum atau -1 jika target tidak bisa dibentuk. Target nol memerlukan nol koin.',
        `int n = in.nextInt(), target = in.nextInt();
int[] koin = new int[n];
for (int i = 0; i < n; i++) koin[i] = in.nextInt();`,
        'Gunakan tabel dari nilai nol hingga target. Jika sisa setelah mengambil sebuah koin dapat dibentuk, pertimbangkan jumlah koin sisa ditambah satu.', [
            ['Pilihan serakah gagal', '3 6\n2 3 5', '2'],
            ['Mustahil', '2 7\n2 4', '-1'],
            ['Target nol', '2 0\n3 7', '0'],
            ['Koin berulang', '1 12\n3', '4'],
            ['Pecahan tak terurut', '4 23\n9 2 7 1', '3']
        ]),
    exercise('rute', 'Rute terpendek', 'graf',
        'Hitung langkah paling sedikit dari gedung 0 ke gedung n − 1. Semua jalan dua arah dan setiap jalan bernilai satu langkah.',
        'Baris pertama berisi n gedung (1–100) dan m jalan (0–500). Setiap m baris berikutnya memuat dua nomor gedung dari 0 sampai n − 1.',
        'Jarak terpendek atau -1 jika tujuan tidak dapat dicapai.',
        `int n = in.nextInt(), m = in.nextInt();
List<List<Integer>> graf = new ArrayList<>();
for (int i = 0; i < n; i++) graf.add(new ArrayList<>());
for (int i = 0; i < m; i++) {
    int a = in.nextInt(), b = in.nextInt();
    graf.get(a).add(b);
    graf.get(b).add(a);
}
Deque<Integer> antrean = new ArrayDeque<>();`,
        'Isi jarak awal dengan -1 kecuali gedung 0. Jalankan BFS dan tandai gedung saat masuk antrean agar tidak diproses berulang.', [
            ['Lebih dari satu jalan', '5 5\n0 1\n1 2\n2 4\n0 3\n3 4', '2'],
            ['Tidak terhubung', '4 2\n0 1\n2 3', '-1'],
            ['Asal sama dengan tujuan', '1 0', '0'],
            ['Lewat arah sebaliknya', '4 3\n1 0\n2 1\n3 2', '3'],
            ['Jalan langsung dan siklus', '4 4\n0 1\n1 2\n2 0\n3 0', '1']
        ]),
    exercise('cache', 'Cache LRU', 'memori',
        'Hitung banyaknya akses yang menemukan data di cache. Saat penuh, keluarkan kunci yang paling lama tidak diakses.',
        'Kapasitas k (1–50) dan jumlah akses n (1–1.000), diikuti n kunci bilangan bulat 0–999. Cache mula-mula kosong.',
        'Banyak akses yang sudah ada di cache sebelum akses tersebut. Setiap akses memperbarui urutan pemakaian.',
        `int k = in.nextInt(), n = in.nextInt();
Map<Integer, Boolean> cache = new LinkedHashMap<>(16, 0.75f, true);`,
        'Pada LinkedHashMap dengan accessOrder, put pada kunci lama ikut memperbarui urutan. Jika ukuran melebihi kapasitas, hapus kunci pertama dalam urutan saat ini.', [
            ['Urutan akses diperbarui', '2 6\n1 2 1 3 1 2', '2'],
            ['Kapasitas satu', '1 5\n4 4 2 2 4', '2'],
            ['Tanpa pengulangan', '3 5\n1 2 3 4 5', '0'],
            ['Semua muat', '3 7\n1 2 3 3 1 2 2', '4'],
            ['Kunci yang sama', '2 4\n0 0 0 0', '3']
        ])
];

export const exerciseLevels = [
    { title: 'Dasar', lessons: dasar },
    { title: 'Menengah', lessons: menengah },
    { title: 'Mahir', lessons: mahir }
];
for (const level of exerciseLevels) {
    for (const item of level.lessons) {
        item.level = level.title;
        item.section = `Latihan ${level.title.toLowerCase()}`;
    }
}
export const exercises = exerciseLevels.flatMap(level => level.lessons);
