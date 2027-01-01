import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.Scanner;

public class BelajarJava {
    public static void main(String[] args) throws IOException {
        System.out.println("""
                Kelas Java - pilih satu contoh
                 1. Halo, Java!              9. Array
                 2. Tipe data              10. Metode
                 3. String                 11. Kelas dan objek
                 4. Operator               12. Koleksi
                 5. Scanner                13. Penanganan kesalahan
                 6. BufferedReader         14. Baca dan tulis berkas
                 7. Percabangan            15. Lambda dan Stream
                 8. Perulangan             16. Proyek rekap nilai
                """);
        System.out.print("Pilih nomor (0 untuk keluar): ");
        // Teruskan pembaca yang sama supaya baris setelah pilihan tidak hilang.
        BufferedReader input = new BufferedReader(new InputStreamReader(System.in));
        String pilihan = input.readLine();
        if (pilihan == null) {
            return;
        }
        switch (pilihan.strip()) {
            case "0" -> System.out.println("Sampai jumpa!");
            case "1" -> HaloJava.main(args);
            case "2" -> TipeData.main(args);
            case "3" -> StringJava.main(args);
            case "4" -> {
                Operator.Arithmetic.main(args);
                Operator.Assignment.main(args);
                Operator.Unary.main(args);
                Operator.EqualityAndRelational.main(args);
                Operator.Conditional.main(args);
            }
            case "5" -> IOJava.ScannerJava.jumlahkan(new Scanner(input));
            case "6" -> IOJava.BufferedReaderJava.jumlahkan(input);
            case "7" -> Kontrol.Percabangan.main(args);
            case "8" -> Kontrol.Perulangan.main(args);
            case "9" -> {
                Array.InisialisasiArray.main(args);
                Array.LoopingArray.main(args);
                Array.MultiDimensionalArray.main(args);
            }
            case "10" -> Metode.MetodeJava.main(args);
            case "11" -> {
                OOP.Buku.main(args);
                OOP.Polimorfisme.main(args);
            }
            case "12" -> Koleksi.KoleksiJava.main(args);
            case "13" -> Pengecualian.ValidasiNilai.main(args);
            case "14" -> Berkas.CatatanJava.main(args);
            case "15" -> Fungsional.StreamJava.main(args);
            case "16" -> Proyek.RekapNilai.jalankan(new Scanner(input));
            default -> System.out.println("Pilihan tidak tersedia. Gunakan nomor 0-16.");
        }
    }
}
