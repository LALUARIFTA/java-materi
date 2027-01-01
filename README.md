# KelasJava

**[Buka website belajar Java](https://laluarifta.github.io/java-materi/)** · [Playground](https://laluarifta.github.io/java-materi/#playground) · [Kuis](https://laluarifta.github.io/java-materi/#kuis)

Belajar Java dalam bahasa Indonesia lewat 16 materi dengan contoh yang bisa diubah dan dijalankan langsung di browser. Tidak perlu memasang JDK untuk mencoba demo.

## Mulai dalam satu menit

1. Buka [Halo, Java!](https://laluarifta.github.io/java-materi/#halo-java) dan tekan **Jalankan**. Hasilnya `Halo, Java!`.
2. Ganti `Java` dengan namamu di editor, lalu tekan **Ctrl+Enter** atau **⌘+Enter**. Bandingkan hasilnya.
3. Jawab **Cek pemahaman** dengan benar untuk menandai materi selesai. Progres tersimpan di browser yang sama jika penyimpanan lokal diizinkan.
4. Pada [contoh Scanner](https://laluarifta.github.io/java-materi/#scanner), isi **Masukan (stdin)** dengan `7 5` sebelum menjalankan. Hasilnya `12`.

| Urutan | Materi | Contoh yang bisa dicoba |
| --- | --- | --- |
| 1–6 | Program pertama, tipe data, String, operator, Scanner, BufferedReader | [Pembagian bulat dan desimal](https://laluarifta.github.io/java-materi/#operator) |
| 7–11 | Percabangan, perulangan, array, metode, kelas dan objek | [Peminjaman buku](https://laluarifta.github.io/java-materi/#oop) |
| 12–15 | Koleksi, penanganan kesalahan, berkas, lambda dan Stream | [Saring nilai yang lulus](https://laluarifta.github.io/java-materi/#stream) |
| 16 | Proyek rekap nilai kelas | [Uji nilai 0, 74, 75, 100 dan 101](https://laluarifta.github.io/java-materi/#rekap-nilai), satu per baris |

Editor memakai [CodeMirror](https://codemirror.net/) dan [Java WASM](https://github.com/live-codes/java) untuk mengompilasi `Main.java` dengan `javac` dan TeaVM di perangkatmu. Gunakan browser terbaru dengan dukungan WebAssembly GC. Eksekusi pertama mengunduh alat kompilasi sekitar 8 MB. Pustaka Java di browser tidak selengkap JDK; berkas virtual hanya berlaku selama satu eksekusi. Salin kode yang ingin disimpan sebelum memuat ulang halaman.

## Contoh lengkap dengan JDK 21

Program di [BelajarJava/src](BelajarJava/src/) dapat dijalankan secara terpisah. Dari direktori utama repositori:

```sh
cd BelajarJava
javac --release 21 -encoding UTF-8 -d out -sourcepath src src/BelajarJava.java
java -cp out BelajarJava
```

Pilih satu nomor sesuai urutan di website. Untuk menjalankan kelas tertentu atau menguji batas kelulusan, tetap di direktori `BelajarJava`:

```sh
java -cp out IOJava.ScannerJava
java -cp out Proyek.RekapNilai
javac --release 21 -encoding UTF-8 -cp out -d out test/UjiNilai.java
java -cp out UjiNilai
```

Di NetBeans buka folder `BelajarJava` melalui **File → Open Project**. Gunakan **Run Project** untuk menu atau **Run File** untuk satu contoh.

## Menjalankan website secara lokal

Dengan Node.js 24, dari direktori utama repositori:

```sh
npm ci
npm run dev
```

Buka [127.0.0.1:4173](http://127.0.0.1:4173). Materi, kode demo, dan kuis berada di [web/lessons.js](web/lessons.js). `npm run build` menghasilkan situs statis di `dist/` yang harus disajikan melalui HTTP. [GitHub Actions](.github/workflows/pages.yml) membangun situs dari `main`, menguji contoh JDK, lalu menerbitkannya ke Pages.
