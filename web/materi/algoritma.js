// Modul algoritma lanjutan: kompleksitas, rekursi, pengurutan, pencarian biner, deque, graf, dan pemrograman dinamis.
import { program } from '../program.js';

export const algoritma = [
    {
        id: 'kompleksitas',
        title: 'Kompleksitas',
        minutes: 12,
        intro: 'Hitung operasi yang benar-benar dijalankan agar kamu bisa membandingkan algoritma saat data membesar.',
        heading: 'Menghitung operasi',
        lead: 'Program ini menghitung perbandingan pada pencarian linear O(n) dan penghitungan pasangan O(n^2), lalu membandingkan pertumbuhannya ketika data dilipatgandakan sepuluh kali.',
        terms: [
            ['Big O', 'Batas atas laju pertumbuhan biaya saat ukuran masukan meningkat. O(n) berarti untuk n yang cukup besar, biaya tidak melebihi suatu konstanta dikali n. Notasi ini tidak menyatakan durasi dalam detik.'],
            ['Operasi dominan', 'Di sini kita menghitung perbandingan elemen, bukan jumlah pasangan yang cocok. Dua nilai berbeda tetap membutuhkan satu perbandingan.'],
            ['Kasus terburuk', 'Pencarian linear harus memeriksa semua elemen bila target tidak ada. Sebutkan kasus yang dianalisis: notasi Big O juga bisa dipakai untuk biaya rata-rata atau kasus terbaik.']
        ],
        challenge: 'Tambahkan ukuran ketiga n=800 dan prediksi dulu angka cari serta pasangan dari pola n dan n kali (n-1) bagi 2 sebelum menjalankan. Lalu panggil cariLinear(kecil, 5) yang nilainya di tengah array dan catat operasinya dibanding kasus terburuk 8.',
        solution: 'Untuk n=800 dan target yang tidak ada, pencarian membutuhkan 800 perbandingan dan pemeriksaan pasangan 800 × 799 / 2 = 319600. Target 5 pada array kecil berada di indeks 3 sehingga cukup 4 perbandingan.',
        code: program(`int[] kecil = {7, 3, 9, 5, 1, 8, 2, 6};
int[] besar = new int[80];
for (int i = 0; i < besar.length; i++) {
    besar[i] = i % 10;
}
cariLinear(kecil, -999);
long cari8 = operasi;
cariLinear(besar, -999);
long cari80 = operasi;
int pasangan8 = hitungPasanganSama(kecil);
long operasi8 = operasi;
int pasangan80 = hitungPasanganSama(besar);
long operasi80 = operasi;
System.out.println("n=8 : cari " + cari8 + " operasi, pasangan " + operasi8 + " operasi");
System.out.println("n=80: cari " + cari80 + " operasi, pasangan " + operasi80 + " operasi");
System.out.println("n=8 pasangan sama " + pasangan8 + ", n=80 pasangan sama " + pasangan80);
System.out.println("Data 10x lipat: cari jadi " + (cari80 / cari8) + "x, pasangan jadi " + Math.round((double) operasi80 / operasi8) + "x");`, {
            methods: `    static long operasi;

    static int cariLinear(int[] data, int target) {
        operasi = 0;
        for (int i = 0; i < data.length; i++) {
            operasi++;
            if (data[i] == target) return i;
        }
        return -1;
    }

    static int hitungPasanganSama(int[] data) {
        operasi = 0;
        int sama = 0;
        for (int i = 0; i < data.length; i++) {
            for (int j = i + 1; j < data.length; j++) {
                operasi++;
                if (data[i] == data[j]) sama++;
            }
        }
        return sama;
    }`
        }),
        expected: 'n=8 : cari 8 operasi, pasangan 28 operasi\nn=80: cari 80 operasi, pasangan 3160 operasi\nn=8 pasangan sama 0, n=80 pasangan sama 280\nData 10x lipat: cari jadi 10x, pasangan jadi 113x',
        question: 'Jika data diperbesar dari 80 menjadi 800, kira-kira berapa operasi hitungPasanganSama?',
        choices: ['Sekitar 31600 karena naik sepuluh kali lipat', 'Sekitar 319600 karena rumusnya n kali (n-1) bagi 2', 'Tetap 3160 karena jumlah pasangan tidak bergantung pada ukuran data'],
        correct: 1,
        why: 'Pasangan berbeda berjumlah n(n-1)/2. Untuk n=800 hasilnya 800x799/2 = 319600, sekitar 101 kali lipat dibanding n=80, sesuai prediksi pertumbuhan O(n^2).'
    },
    {
        id: 'rekursi',
        title: 'Rekursi',
        minutes: 12,
        intro: 'Ikuti panggilan rekursif turun ke kasus dasar dan naik kembali untuk memahami isi call stack.',
        heading: 'Kasus dasar dan call stack',
        lead: 'Setiap panggilan jumlah(n) mencetak baris menjorok sesuai kedalamannya, sehingga terlihat jelas tumpukan terbentuk ke bawah lalu diselesaikan dari bingkai terdalam ke luar.',
        terms: [
            ['Kasus dasar', 'Kondisi yang menghentikan pemanggilan, di sini n == 0. Tanpanya fungsi memanggil dirinya tanpa henti sampai stack kehabisan ruang dan melempar StackOverflowError, jadi setiap rekursi wajib punya pintu keluar yang pasti tercapai.'],
            ['Call stack', 'Tumpukan bingkai untuk setiap panggilan yang menyimpan parameter dan variabel lokal. Rekursi turun mengisi stack, lalu naik ketika nilai dikembalikan berurutan dari kasus dasar; itulah mengapa pesan penjumlahan muncul dari terdalam ke luar.'],
            ['Kedalaman rekursi', 'Jumlah panggilan yang belum selesai, di sini mencapai n+1 bingkai. Semakin dalam semakin boros memori, sehingga untuk penjumlahan linear seperti ini loop biasa adalah trade-off yang lebih hemat dan sama benarnya.']
        ],
        challenge: 'Tolak n negatif sebelum memanggil jumlah lagi. Kemudian ganti kasus dasar dengan n <= 1 yang mengembalikan n. Bandingkan kedalaman untuk jumlah(4, 0).',
        solution: 'Tambahkan if (n < 0) throw new IllegalArgumentException(); di awal metode. Tanpa pemeriksaan, n negatif justru menjauh dari nol. Untuk n = 4, berhenti di 1 memangkas jumlah bingkai dari 5 menjadi 4 tanpa mengubah hasil 10.',
        code: program(`int total = jumlah(4, 0);
System.out.println("Total tabungan = " + total);`, {
            methods: `    static int jumlah(int n, int kedalaman) {
        String spasi = "  ".repeat(kedalaman);
        System.out.println(spasi + "panggil jumlah(" + n + ")");
        if (n == 0) {
            System.out.println(spasi + "kasus dasar: kembalikan 0");
            return 0;
        }
        int hasil = n + jumlah(n - 1, kedalaman + 1);
        System.out.println(spasi + "jumlah(" + n + ") = " + n + " + " + (hasil - n) + " = " + hasil);
        return hasil;
    }`
        }),
        expected: 'panggil jumlah(4)\n  panggil jumlah(3)\n    panggil jumlah(2)\n      panggil jumlah(1)\n        panggil jumlah(0)\n        kasus dasar: kembalikan 0\n      jumlah(1) = 1 + 0 = 1\n    jumlah(2) = 2 + 1 = 3\n  jumlah(3) = 3 + 3 = 6\njumlah(4) = 4 + 6 = 10\nTotal tabungan = 10',
        question: 'Pesan "kasus dasar: kembalikan 0" muncul sebelum "jumlah(1) = 1 + 0 = 1". Apa yang ditunjukkan urutan ini?',
        choices: ['Kasus dasar dijalankan paling akhir setelah seluruh penjumlahan selesai', 'Java menunda semua pencetakan sampai main selesai', 'Panggilan menurun berhenti di kasus dasar, lalu penjumlahan naik dari bingkai terdalam ke luar'],
        correct: 2,
        why: 'Panggilan terluar menunggu paling lama. Setelah kasus dasar mengembalikan 0, jumlah(1), jumlah(2), jumlah(3), dan jumlah(4) diselesaikan berurutan.'
    },
    {
        id: 'pengurutan',
        title: 'Insertion sort',
        minutes: 12,
        intro: 'Bangun urutan nilai ujian sedikit demi sedikit dan lihat invariant awalan terurut bekerja pada setiap iterasi.',
        heading: 'Insertion sort dan invariant',
        lead: 'Sebelum iterasi ke-i, bagian indeks 0 sampai i-1 dijamin terurut; tugas iterasi itu hanya menyisipkan satu kunci ke tempatnya sambil menggeser elemen yang lebih besar ke kanan.',
        terms: [
            ['Invariant', 'Kondisi yang tetap benar di setiap iterasi: bagian kiri 0 sampai i-1 selalu terurut. Invariant menjadi bukti kebenaran algoritma sekaligus alat debugging; jika hasil akhir salah, cari iterasi yang melanggarnya.'],
            ['Kunci (key)', 'Elemen yang sedang disisipkan. Loop dalam menggeser elemen yang lebih besar satu langkah ke kanan, lalu kunci menempati celahnya. Jebakan: menimpa kunci dari array saat menggeser akan menghilangkan nilai aslinya, simpan kunci di variabel dulu.'],
            ['Best case O(n)', 'Jika data sudah terurut, tidak ada pergeseran dan setiap elemen hanya dibandingkan sekali dengan tetangganya. Data hampir terurut juga cepat; kebalikannya data terbalik memicu O(n^2), dan untuk data besar nyata Arrays.sort dengan O(n log n) lebih tepat.']
        ],
        challenge: 'Ganti data awal menjadi {85, 90, 70, 65, 78} dan prediksi total geser sebelum menjalankan; kemudian coba {65, 70, 78, 85, 90} yang sudah terurut. Tambahkan penghitung perbandingan pada loop dalam untuk membandingkan jumlah perbandingan di kedua ujung tersebut.',
        solution: 'Data pertama memicu 7 pergeseran dan 9 perbandingan nilai, sedangkan data terurut hanya 4 perbandingan tanpa pergeseran. Kasus terburuk untuk lima angka berbeda adalah urutan menurun penuh dengan 10 pergeseran.',
        code: program(`int[] nilai = {78, 65, 90, 70, 85};
System.out.println("awal: " + Arrays.toString(nilai));
urutSisip(nilai);
System.out.println("akhir: " + Arrays.toString(nilai));`, {
            imports: 'import java.util.Arrays;',
            methods: `    static void urutSisip(int[] nilai) {
        int geser = 0;
        for (int i = 1; i < nilai.length; i++) {
            int kunci = nilai[i];
            int j = i - 1;
            while (j >= 0 && nilai[j] > kunci) {
                nilai[j + 1] = nilai[j];
                geser++;
                j--;
            }
            nilai[j + 1] = kunci;
            System.out.println("i=" + i + ": " + Arrays.toString(nilai) + " geser " + geser);
        }
    }`
        }),
        expected: 'awal: [78, 65, 90, 70, 85]\ni=1: [65, 78, 90, 70, 85] geser 1\ni=2: [65, 78, 90, 70, 85] geser 1\ni=3: [65, 70, 78, 90, 85] geser 3\ni=4: [65, 70, 78, 85, 90] geser 4\nakhir: [65, 70, 78, 85, 90]',
        question: 'Pada data awal {78, 65, 90, 70, 85}, mengapa iterasi i=2 tidak menggeser satu elemen pun?',
        choices: ['Karena kunci 90 sudah lebih besar atau sama dengan seluruh awalan yang terurut', 'Karena 90 langsung diletakkan di indeks 0', 'Karena seluruh array sudah terurut sempurna pada iterasi kedua'],
        correct: 0,
        why: 'Invariant menjamin [65, 78] sudah terurut dan 90 >= 78, jadi kondisi loop dalam langsung gagal dan kunci kembali ke posisinya. Ini contoh langkah berbiaya O(1) ketika data kebetulan sudah rapi.'
    },
    {
        id: 'pencarian-biner',
        title: 'Pencarian biner',
        minutes: 12,
        intro: 'Temukan NIM di daftar terurut dengan membelah kisaran pencarian menjadi dua bagian pada setiap langkah.',
        heading: 'Membelah kisaran',
        lead: 'Indeks tengah dibandingkan dengan target, lalu separuh kisaran dibuang; program juga menunjukkan apa yang terjadi ketika prasyarat terurut dilanggar.',
        terms: [
            ['Prasyarat terurut', 'Biner membandingkan elemen tengah untuk membuang separuh kisaran, dan keputusan buang kiri atau kanan hanya valid jika data terurut. Jebakan: pada data acak algoritma gagal diam-diam, misalnya mengembalikan -1 padahal nilai ada, karena arah lompatannya salah.'],
            ['Indeks tengah', 'mid = (lo + hi) / 2 membelah kisaran, lalu lo = mid + 1 atau hi = mid - 1 menjaga kisaran selalu menyusut sehingga loop pasti berakhir. Untuk array sangat besar gunakan bentuk lo + (hi - lo) / 2 agar penjumlahan lo + hi tidak meluap int.'],
            ['O(log n)', 'Setiap langkah membagi dua sisa pencarian, jadi 1 juta data cukup sekitar 20 langkah. Trade-off: butuh data terurut dan akses acak seperti array; pada LinkedList yang harus menyusuri simpul demi simpul untuk mencapai tengah, keunggulan itu hilang.']
        ],
        challenge: 'Cari 1047 yang tepat berada di tengah pertama, lalu 1099 yang tidak ada, dan bandingkan jumlah langkahnya. Setelah itu ganti array menjadi {1063, 1010, 1022, 1035, 1047, 1051, 1078, 1090} seperti variabel kacau, jalankan Arrays.sort di atasnya sebelum mencari 1063, dan buktikan indeks kembali benar.',
        solution: '1047 ditemukan dalam 1 langkah. Untuk 1099, indeks yang diperiksa adalah 3, 5, 6, 7: ada 4 langkah sebelum hasil -1. Pada array kacau, panggil java.util.Arrays.sort(kacau); agar 1063 ditemukan kembali di indeks 5.',
        code: program(`int[] nim = {1010, 1022, 1035, 1047, 1051, 1063, 1078, 1090};
jejak = true;
int idx = cariBiner(nim, 1063);
jejak = false;
System.out.println("Biner terurut: 1063 di indeks " + idx + " setelah " + langkah + " langkah");
cariLinear(nim, 1063);
System.out.println("Linear butuh " + langkah + " perbandingan");
int[] kacau = {1063, 1010, 1022, 1035, 1047, 1051, 1078, 1090};
System.out.println("Biner tanpa urutan: indeks " + cariBiner(kacau, 1063) + " setelah " + langkah + " langkah");`, {
            methods: `    static int langkah;
    static boolean jejak;

    static int cariBiner(int[] terurut, int target) {
        int lo = 0;
        int hi = terurut.length - 1;
        langkah = 0;
        while (lo <= hi) {
            langkah++;
            int mid = lo + (hi - lo) / 2;
            if (jejak) {
                System.out.println("langkah " + langkah + ": lo=" + lo + " mid=" + mid + " hi=" + hi + " nilai=" + terurut[mid]);
            }
            if (terurut[mid] == target) return mid;
            if (terurut[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }

    static int cariLinear(int[] data, int target) {
        langkah = 0;
        for (int i = 0; i < data.length; i++) {
            langkah++;
            if (data[i] == target) return i;
        }
        return -1;
    }`
        }),
        expected: 'langkah 1: lo=0 mid=3 hi=7 nilai=1047\nlangkah 2: lo=4 mid=5 hi=7 nilai=1063\nBiner terurut: 1063 di indeks 5 setelah 2 langkah\nLinear butuh 6 perbandingan\nBiner tanpa urutan: indeks -1 setelah 3 langkah',
        question: 'Mengapa cariBiner pada array kacau mengembalikan -1 padahal 1063 ada di indeks 0?',
        choices: ['Indeks 0 tidak pernah valid', 'Nilai tengah 1035 mengarahkan pencarian ke kanan', 'Tidak ada elemen yang diperiksa'],
        correct: 1,
        why: 'Pada array kacau, 1035 < 1063 membuat lo menjadi 4. Indeks 0 terbuang karena asumsi bahwa array sudah terurut ternyata salah.'
    },
    {
        id: 'deque',
        title: 'Deque: stack vs queue',
        minutes: 10,
        intro: 'Pakai satu struktur ArrayDeque dua cara: sebagai tumpukan undo dan sebagai antrean loket.',
        heading: 'Stack vs queue',
        lead: 'push/pop bekerja di ujung depan menghasilkan LIFO, offer/poll melayani dari depan sesuai urutan datang menghasilkan FIFO; demo terakhir membalik kata kasur menjadi rusak untuk membuktikan arah keluar.',
        terms: [
            ['Deque', 'ArrayDeque mendukung kedua ujung. push menambah di depan, offer di belakang, sedangkan pop dan poll mengambil dari depan. Biaya operasi tersebut O(1) teramortisasi karena sesekali array perlu diperbesar.'],
            ['LIFO vs FIFO', 'Stack mengambil elemen terakhir masuk (undo, backtracking, call stack), queue mengambil elemen pertama masuk (antrean cetak, pesan, BFS). Jebakan: mencampur push dan offer pada satu deque membuat urutan keluar sulit diprediksi; pilih satu sisi masuk dan satu sisi keluar.'],
            ['peek vs pop', 'peek/getFirst melihat tanpa menghapus, pop/poll menghapus sekaligus mengembalikan. Pada deque kosong pop melempar NoSuchElementException sedangkan poll mengembalikan null, jadi tentukan apakah keadaan kosong itu bug yang perlu dilempar atau kondisi wajar yang diperiksa.']
        ],
        challenge: 'Pindahkan A01 sampai A03 dari queue ke stack lalu kembali ke queue sehingga urutan layani berubah menjadi A03, A02, A01. Kemudian panggil riwayat.pop() sekali lagi pada deque yang sudah kosong untuk melihat NoSuchElementException, ganti dengan poll(), dan catat apa yang dicetak.',
        solution: 'Memindahkan antrean lewat stack membalik urutan: A03 masuk stack terakhir lalu keluar pertama, sehingga queue menyimpan A03, A02, A01 dan yang dilayani lebih dulu A03. pop() pada deque kosong melempar NoSuchElementException karena kontraknya menuntut elemen, sedangkan poll() mengembalikan null yang aman diperiksa dengan if.',
        code: program(`ArrayDeque<String> riwayat = new ArrayDeque<>();
riwayat.push("buka berkas");
riwayat.push("ketik paragraf");
riwayat.push("hapus kata");
System.out.println("Stack (LIFO), terakhir masuk keluar duluan:");
while (!riwayat.isEmpty()) {
    System.out.println("  undo: " + riwayat.pop());
}

ArrayDeque<String> loket = new ArrayDeque<>();
loket.offer("A01");
loket.offer("A02");
loket.offer("A03");
System.out.println("Queue (FIFO), lebih dulu datang dilayani:");
while (!loket.isEmpty()) {
    System.out.println("  layani: " + loket.poll());
}

String kata = "kasur";
ArrayDeque<Character> huruf = new ArrayDeque<>();
for (int i = 0; i < kata.length(); i++) {
    huruf.push(kata.charAt(i));
}
StringBuilder balik = new StringBuilder();
while (!huruf.isEmpty()) {
    balik.append(huruf.pop());
}
System.out.println("Huruf " + kata + " di-push lalu pop menjadi " + balik);`, {
            imports: 'import java.util.ArrayDeque;'
        }),
        expected: 'Stack (LIFO), terakhir masuk keluar duluan:\n  undo: hapus kata\n  undo: ketik paragraf\n  undo: buka berkas\nQueue (FIFO), lebih dulu datang dilayani:\n  layani: A01\n  layani: A02\n  layani: A03\nHuruf kasur di-push lalu pop menjadi rusak',
        question: 'Saat deque kosong, apa perbedaan hasil pop() dan poll()?',
        choices: ['pop() mengembalikan null, poll() melempar NoSuchElementException', 'Keduanya sama-sama mengembalikan null', 'pop() melempar NoSuchElementException, poll() mengembalikan null'],
        correct: 2,
        why: 'Metode gaya stack pop dan removeFirst menuntut elemen sehingga melempar pengecualian saat kosong; varian poll menganggap kosong sebagai keadaan wajar dan mengembalikan null. Pilih exception bila kosong berarti bug, pilih null bila kosong memang diantisipasi.'
    },
    {
        id: 'graf',
        title: 'Graf dan BFS',
        minutes: 14,
        intro: 'Hitung jarak terpendek dari Gerbang ke setiap gedung kampus dengan BFS pada graf tak berbobot.',
        heading: 'BFS dan jarak terpendek',
        lead: 'Antrean memproses simpul lapis demi lapis: jarak 0 dulu, lalu 1, lalu 2, dan array induk mencatat siapa yang pertama menjangkau tiap simpul sehingga jalur bisa disusun mundur.',
        terms: [
            ['BFS (Breadth-First Search)', 'Penelusuran lapis demi lapis memakai queue: semua tetangga terdekat dilayani sebelum yang lebih jauh. Karena setiap simpul pertama kali dicapai lewat sisi terpendeknya, jarak BFS dijamin minimum pada graf tak berbobot.'],
            ['Array jarak', 'jarak[v] menyimpan langkah terpendek dari asal; nilai -1 berarti belum dikunjungi sekaligus menjadi penanda agar simpul tidak masuk antrean dua kali. Jebakan: tanpa penanda itu, graf bercabang kembali membuat simpul masuk antrean berulang dan antrean membengkak.'],
            ['Jejak induk (parent)', 'asalnya[v] mencatat simpul yang pertama menjangkau v. Pada daftar ketetanggaan, penelusuran BFS memerlukan waktu O(V + E) untuk V simpul dan E sisi, dengan ruang tambahan O(V). DFS tidak menjamin jalur terpendek.']
        ],
        challenge: 'Hapus sisi Lab–Parkir pada kedua arah: hapus 5 di baris Lab dan 3 di baris Parkir. Lalu tambahkan sisi Kafe–Parkir dengan menambahkan 5 di baris Kafe dan 2 di baris Parkir. Bagaimana jarak berubah?',
        solution: 'Tanpa sisi ke Parkir, jaraknya -1 sehingga tidak ada jalur. Sesudah terhubung ke Kafe, jaraknya 2 lewat Gerbang -> Kafe -> Parkir, satu langkah lebih pendek dari rute awal.',
        code: program(`bfs(0, 5);`, {
            imports: 'import java.util.ArrayDeque;\nimport java.util.Arrays;',
            methods: `    static final String[] nama = {"Gerbang", "Perpus", "Kafe", "Lab", "FTI", "Parkir"};
    static int[][] tetangga = {
        {1, 2},
        {0, 3},
        {0, 4},
        {1, 4, 5},
        {2, 3},
        {3}
    };

    static void bfs(int asal, int tujuan) {
        int[] jarak = new int[nama.length];
        int[] asalnya = new int[nama.length];
        Arrays.fill(jarak, -1);
        Arrays.fill(asalnya, -1);
        ArrayDeque<Integer> antrean = new ArrayDeque<>();
        jarak[asal] = 0;
        antrean.offer(asal);
        while (!antrean.isEmpty()) {
            int kini = antrean.poll();
            for (int t : tetangga[kini]) {
                if (jarak[t] == -1) {
                    jarak[t] = jarak[kini] + 1;
                    asalnya[t] = kini;
                    antrean.offer(t);
                }
            }
        }
        for (int i = 0; i < nama.length; i++) {
            System.out.println(nama[i] + ": " + jarak[i] + " langkah");
        }
        if (jarak[tujuan] == -1) {
            System.out.println("Tujuan tidak terjangkau");
            return;
        }
        ArrayDeque<String> jalur = new ArrayDeque<>();
        for (int v = tujuan; v != -1; v = asalnya[v]) {
            jalur.addFirst(nama[v]);
        }
        System.out.println("Jalur terpendek: " + String.join(" -> ", jalur));
    }`
        }),
        expected: 'Gerbang: 0 langkah\nPerpus: 1 langkah\nKafe: 1 langkah\nLab: 2 langkah\nFTI: 2 langkah\nParkir: 3 langkah\nJalur terpendek: Gerbang -> Perpus -> Lab -> Parkir',
        question: 'Mengapa BFS menjamin jarak terpendek pada graf tak berbobot?',
        choices: ['Karena queue memproses simpul berurutan menurut lapisan jaraknya dari asal', 'Karena BFS membandingkan semua jalur yang mungkin lalu memilih yang terpendek', 'Karena tetangga yang berjarak jauh langsung dibuang dari antrean'],
        correct: 0,
        why: 'Simpul masuk antrean sesuai lapisan jarak 0, 1, 2, dan seterusnya, serta tiap simpul hanya diproses sekali; saat pertama dijangkau, jarak itu pasti minimum dan tidak akan berubah. Membandingkan semua jalur adalah pekerjaan brute force yang jauh lebih mahal.'
    },
    {
        id: 'dinamis',
        title: 'Pemrograman dinamis',
        minutes: 14,
        intro: 'Bentuk kembalian Rp6000 dengan koin paling sedikit dan lihat mengapa strategi serakah bisa gagal.',
        heading: 'Tabel dp dari bawah ke atas',
        lead: 'dp[nilai] menyimpan koin paling sedikit untuk membentuk nilai tersebut; tabel diisi dari 0 ke target sehingga setiap keputusan memakai jawaban yang sudah pasti benar.',
        terms: [
            ['Overlapping subproblems', 'Submasalah yang sama dihitung berulang kali; DP menghitungnya sekali dan menyimpan hasilnya di tabel dp. Jebakan: jika submasalah tidak tumpang tindih seperti traversal pohon biasa, menyimpan hasil hanya memboroskan memori.'],
            ['Substruktur optimal', 'Solusi optimal memuat solusi optimal submasalahnya: kembalian terbaik untuk Rp6000 memakai kembalian terbaik untuk sisanya. Prinsip inilah yang membenarkan mengisi tabel dari nilai kecil ke besar tanpa menyesal pilihan sebelumnya.'],
            ['Memoisasi vs tabulasi', 'Memoisasi menyimpan hasil saat rekursi turun, tabulasi mengisi tabel dari dasar ke atas dengan loop seperti di sini. Keduanya sama-sama O(target kali jumlah koin), tetapi tabulasi menghindari kedalaman stack dan alurnya lebih mudah dilacak.']
        ],
        challenge: 'Ubah target menjadi 1 untuk mengetes cabang tidak bisa dibentuk, lalu tambahkan 1 di awal array koin dan jalankan target 6 lagi: tabel tak lagi memuat -1 dan rincian berubah menjadi Rp1000 + Rp5000. Bandingkan dengan strategi serakah pada koin {2, 3, 5} yang mengambil 5000 lebih dulu lalu macet di sisa 1000.',
        solution: 'Target 1 dengan koin {2, 3, 5} menghasilkan dp[1] = -1 dan pesan tidak bisa dibentuk; inilah kasus batas yang wajib ditangani. Setelah koin 1 ditambahkan, dp[6] tetap 2 tetapi rinciannya menjadi Rp1000 + Rp5000 karena pemilihan koin terakhir bergeser; DP memilih pecahan yang menyisakan submasalah optimal, bukan sekadar yang paling besar.',
        code: program(`int target = 6;
hitungKembalian(target);
System.out.println("Tabel dp: " + Arrays.toString(dp));
if (dp[target] == -1) {
    System.out.println("Rp" + target + "000 tidak bisa dibentuk");
    return;
}
StringBuilder rincian = new StringBuilder();
for (int sisa = target; sisa > 0; sisa -= dipakai[sisa]) {
    if (rincian.length() > 0) {
        rincian.append(" + ");
    }
    rincian.append("Rp").append(dipakai[sisa]).append("000");
}
System.out.println("Kembalian Rp" + target + "000: " + dp[target] + " koin, rincian " + rincian);`, {
            imports: 'import java.util.Arrays;',
            methods: `    static int[] koin = {2, 3, 5};
    static int[] dp;
    static int[] dipakai;

    static void hitungKembalian(int target) {
        dp = new int[target + 1];
        dipakai = new int[target + 1];
        dp[0] = 0;
        for (int nilai = 1; nilai <= target; nilai++) {
            int terbaik = -1;
            for (int c : koin) {
                if (c <= nilai && dp[nilai - c] != -1 && (terbaik == -1 || dp[nilai - c] + 1 < terbaik)) {
                    terbaik = dp[nilai - c] + 1;
                    dipakai[nilai] = c;
                }
            }
            dp[nilai] = terbaik;
        }
    }`
        }),
        expected: 'Tabel dp: [0, -1, 1, 1, 2, 1, 2]\nKembalian Rp6000: 2 koin, rincian Rp3000 + Rp3000',
        question: 'Mengapa strategi serakah (ambil pecahan terbesar dulu) gagal untuk target 6 dengan koin {2, 3, 5}?',
        choices: ['Karena 3000 + 3000 bukan kombinasi yang valid untuk Rp6000', 'Karena 5000 dipilih lebih dulu menyisakan Rp1000 yang tidak bisa dibentuk koin mana pun', 'Karena serakah membutuhkan tabel dp yang lebih besar daripada DP'],
        correct: 1,
        why: 'Pilihan lokal terbaik mengunci sisa Rp1000 yang tak terpecahkan oleh {2, 3, 5}. DP menunda keputusan lewat tabel: menyisakan Rp3000 terbukti optimal karena dp[3] = 1 sudah dijamin benar, itulah substruktur optimal.'
    }
];
