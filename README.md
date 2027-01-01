# KelasJava

**[Mulai belajar](https://laluarifta.github.io/java-materi/)** · [Latihan coding](https://laluarifta.github.io/java-materi/#latihan) · [Playground](https://laluarifta.github.io/java-materi/#playground) · [Kuis](https://laluarifta.github.io/java-materi/#kuis)

60 materi Java berbahasa Indonesia. Setiap materi menyertakan program yang bisa disunting, hasil pembanding, tantangan, pembahasan, dan soal dengan umpan balik.

## Pilih jalurmu

| Jenjang | Yang dipelajari | Proyek penutup |
| --- | --- | --- |
| [Dasar](https://laluarifta.github.io/java-materi/#halo-java) · 20 materi | JDK dan JVM, variabel, konversi, teks, operator, input, percabangan, perulangan, array, metode, pengecualian, dan penelusuran bug | [Rekap nilai kelas](https://laluarifta.github.io/java-materi/#rekap-nilai) |
| [Menengah](https://laluarifta.github.io/java-materi/#oop) · 22 materi | OOP, pewarisan, interface, record, generics, koleksi, pembanding, berkas, tanggal, BigDecimal, lambda, Stream, dan Optional | [Kasir mini](https://laluarifta.github.io/java-materi/#kasir) |
| [Mahir](https://laluarifta.github.io/java-materi/#kompleksitas) · 18 materi | Efisiensi algoritma, rekursi, graf, pemrograman dinamis, pola desain, pengujian, memori JVM, konkurensi, HTTP, JDBC, dan transaksi | [API gudang](https://laluarifta.github.io/java-materi/#gudang) |

1. Pilih jenjang melalui panel materi. Di ponsel, buka menu kiri atas. Tekan `/` di luar editor untuk mencari materi lintas jenjang.
2. Isi tab **Input** bila program membaca masukan. Di **Tebak output**, tulis perkiraan baris pertama dan tekan **Uji tebakan**. Hasilnya mengikuti kode dan input yang kamu ubah. Untuk langsung menjalankan kode, gunakan **Jalankan** atau **Ctrl+Enter** / **⌘+Enter**.
3. Kerjakan **Coba sendiri**. Buka **Petunjuk** dari Kopi untuk menyorot baris terkait di editor, lalu bandingkan dengan pembahasan. **Unduh Main.java** menyimpan kode yang sedang disunting.
4. Jawab **Cek pemahaman** dengan benar untuk menandai materi selesai. Di tab **Kuis**, pilih satu jenjang atau seluruh materi.
5. Tandai materi melalui ikon di sebelah judul. Buka **Belajarku** untuk melihat daftar tersimpan, progres per jenjang, dan melanjutkan materi terakhir. Data ini tersimpan di browser yang sama bila penyimpanan lokal diizinkan.

[CodeMirror](https://codemirror.net/) dan [Java WASM](https://github.com/live-codes/java) memungkinkan penyuntingan serta kompilasi dengan `javac` dan TeaVM di perangkatmu. Gunakan browser terbaru dengan dukungan WebAssembly GC. Saat pertama dijalankan, alat kompilasi diunduh sekitar 8 MB. Perubahan di editor hilang saat halaman dimuat ulang; berkas virtual hanya berlaku selama satu eksekusi.

## Latihan coding dengan penilaian otomatis

Tersedia 18 latihan, masing-masing enam soal untuk [Dasar](https://laluarifta.github.io/java-materi/#latihan/jumlah), [Menengah](https://laluarifta.github.io/java-materi/#latihan/balik-kata), dan [Mahir](https://laluarifta.github.io/java-materi/#latihan/indeks).

1. Baca format input dan output. Lengkapi `Main.java` menggunakan `System.in` dan `System.out`.
2. **Jalankan** mencoba kode dengan isi tab **Input** tanpa mengubah skor.
3. **Nilai kode** menjalankan solusi terhadap lima kasus terpisah, termasuk contoh dan kasus batas. Setiap keluaran benar bernilai 20 poin. Urutan baris dan kapitalisasi harus tepat. Spasi atau tab di akhir baris dan satu pemisah baris terakhir diabaikan.
4. Di **Penilaian**, buka rincian kasus untuk membandingkan hasil. Pilih **Coba input ini** untuk mencoba ulang satu kasus. Kesalahan kompilasi dan penilaian yang dihentikan tidak mengubah skor.
5. Nilai 100 menuntaskan latihan. Skor terbaik tersimpan di browser, terpisah dari materi dan kuis. Lihat jumlah latihan tuntas di **Belajarku**. Unduh kode sebelum memuat ulang halaman.

Penilaian ini untuk latihan mandiri. Kode dijalankan di perangkatmu dan dinilai berdasarkan keluaran, bukan cara penulisan atau kompleksitas algoritmanya.

## Praktik tingkat mahir dengan JDK 21

Demo browser menjelaskan logika. Untuk mencoba thread, server HTTP, dan transaksi sungguhan, gunakan [proyek Maven](praktik/pom.xml) dengan JDK 21 dan Maven 3.9. Dari folder utama repositori:

```sh
cd praktik
mvn test
mvn -q compile exec:java "-Dexec.mainClass=kelas.ApiGudang"
```

`mvn test` menjalankan [uji tarif](praktik/src/test/java/kelas/TarifTest.java) serta [uji transaksi dan HTTP](praktik/src/test/java/kelas/GudangTest.java). Ganti nama kelas untuk mencoba praktik lain:

| Kelas | Perilaku yang diamati |
| --- | --- |
| [kelas.Loket](praktik/src/main/java/kelas/Loket.java) | Dua pembeli berebut satu tiket; hanya satu yang berhasil. |
| [kelas.TugasVirtual](praktik/src/main/java/kelas/TugasVirtual.java) | Dua thread virtual membaca berkas sementara dan menggabungkan hasil. |
| [kelas.Kabar](praktik/src/main/java/kelas/Kabar.java) | Klien mengirim dua permintaan GET dan menerima 200 serta 404. |
| [kelas.Gudang](praktik/src/main/java/kelas/Gudang.java) | Dua UPDATE dijalankan dalam satu transaksi. Tujuan yang hilang memicu rollback. |
| [kelas.ApiGudang](praktik/src/main/java/kelas/ApiGudang.java) | Tiga POST menghasilkan 200, 409, dan 404. Stok akhir A dan B masing-masing 6. |

Maven mengunduh dependensi pada penggunaan awal. H2 berjalan di memori tanpa instalasi server basis data. Server HTTP latihan hanya mendengarkan di `127.0.0.1`, memilih port kosong, dan berhenti otomatis.

## Latihan terminal tanpa Maven

Kumpulan [contoh NetBeans](BelajarJava/src/) memiliki menu mandiri berisi 16 contoh. Nomor menu terminal berbeda dari urutan website. Dengan JDK 21, dari folder utama repositori:

```sh
cd BelajarJava
javac --release 21 -encoding UTF-8 -d out -sourcepath src src/BelajarJava.java test/UjiNilai.java
java -cp out BelajarJava
java -cp out UjiNilai
```

Di NetBeans, buka `BelajarJava` melalui **File → Open Project**. Gunakan **Run Project** untuk menu atau **Run File** untuk satu contoh. Untuk menjalankan hasil unduhan dari situs, buka folder unduhan dan ketik `java Main.java`.

## Menjalankan website secara lokal

Dari folder utama repositori, gunakan Node.js 24:

```sh
npm ci
npm run dev
```

Buka [127.0.0.1:4173](http://127.0.0.1:4173). [Urutan belajar](web/lessons.js) menghubungkan [modul](web/materi/) berdasarkan ID, sehingga tautan dan progres lama tetap berlaku. `npm run build` menghasilkan `dist/` untuk disajikan melalui HTTP. [GitHub Actions](.github/workflows/pages.yml) menguji contoh JDK dan praktik Maven sebelum menerbitkan situs dari `main`.
