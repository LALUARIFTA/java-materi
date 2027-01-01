package Berkas;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class CatatanJava {
    public static void main(String[] args) {
        try {
            // Nama unik: latihan ini tidak menimpa catatan milik pengguna.
            Path berkas = Files.createTempFile("catatan-java-", ".txt");
            try {
                List<String> catatan = List.of("Belajar array", "Berlatih metode");
                Files.write(berkas, catatan); // UTF-8 secara bawaan
                for (String baris : Files.readAllLines(berkas)) {
                    System.out.println("Catatan: " + baris);
                }
            } finally {
                // Tetap bersihkan berkas jika proses baca atau tulis gagal.
                Files.deleteIfExists(berkas);
            }
        } catch (IOException e) {
            System.out.println("Gagal mengolah berkas: " + e.getMessage());
        }
    }
}
