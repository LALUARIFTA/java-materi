# Belajar Java Fundamental

Kumpulan latihan tipe data, string, operator, input terminal, dan array. Setiap contoh dijalankan sebagai program terpisah. [BelajarJava.java](BelajarJava/src/BelajarJava.java) hanya berisi daftar materi dan `main` kosong, jadi pilih kelas latihan yang ingin dicoba.

## Coba penjumlahan dengan Scanner

Gunakan JDK 21. Konfigurasi [proyek NetBeans](BelajarJava/nbproject/project.properties) memakai level bahasa Java 20. Perintah berikut dapat dijalankan dari direktori utama repo tanpa NetBeans atau pustaka tambahan:

```sh
cd BelajarJava
javac -encoding UTF-8 -d out src/IOJava/ScannerJava.java
java -cp out IOJava.ScannerJava
```

Masukkan dua angka, masing-masing diikuti Enter. Periksa hasil penjumlahan di terminal. Untuk mencoba operator tanpa masukan, tetap dari folder `BelajarJava`:

```sh
javac -encoding UTF-8 -d out src/Operator/Arithmetic.java
java -cp out Operator.Arithmetic
```

Pada bagian sisa bagi, `8 % 2` menghasilkan `0` dan `9 % 2` menghasilkan `1`.

## Peta latihan

| Topik | Kode | Fokus |
| --- | --- | --- |
| Dasar | [TipeData](BelajarJava/src/TipeData.java) dan [Sring](BelajarJava/src/Sring.java) | Tipe primitif, karakter, panjang string, dan akses karakter |
| Operator | [Operator/](BelajarJava/src/Operator/) | Aritmatika, penugasan, operator unary, perbandingan, dan kondisi |
| Input | [ScannerJava](BelajarJava/src/IOJava/ScannerJava.java) dan [BufferedReader](BelajarJava/src/IOJava/BufferedReader.java) | Baca angka dari terminal |
| Array | [Inisialisasi](BelajarJava/src/Array/inisiasiAray.java), [perulangan](BelajarJava/src/Array/LoopingArray.java), [multidimensi](BelajarJava/src/Array/MultiDimensionalArray.java) | Indeks, panjang, dan penelusuran elemen |

Di NetBeans, pilih **File → Open Project**, buka `BelajarJava`, lalu gunakan **Run File** pada contoh yang dipilih. Nama berkas `Sring.java` dan `inisiasiAray.java` mengikuti ejaan dalam repo.

## Kendala kompilasi

Kelas lokal `IOJava.BufferedReader` memiliki nama sederhana yang sama dengan impor `java.io.BufferedReader`. Ini menghalangi kompilasi seluruh proyek sekaligus. Perintah di atas hanya mengompilasi kelas yang diperlukan. Untuk mempelajari versi `BufferedReader`, bedakan nama kelas latihan dari nama pustaka pada salinan kerja dan sesuaikan nama berkasnya.
