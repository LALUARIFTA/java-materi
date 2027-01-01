package Proyek;

import Kontrol.Percabangan;
import Pengecualian.ValidasiNilai;
import java.util.ArrayList;
import java.util.IntSummaryStatistics;
import java.util.List;
import java.util.Locale;
import java.util.Scanner;

public class RekapNilai {
    public static void main(String[] args) {
        jalankan(new Scanner(System.in));
    }

    public static void jalankan(Scanner input) {
        System.out.println("Masukkan nilai 0-100, satu per baris. Akhiri dengan baris kosong.");
        List<Integer> nilai = new ArrayList<>();
        while (input.hasNextLine()) {
            String baris = input.nextLine();
            if (baris.isBlank()) {
                break;
            }
            try {
                nilai.add(ValidasiNilai.baca(baris));
            } catch (IllegalArgumentException e) {
                System.out.println("Ditolak: " + e.getMessage());
            }
        }

        if (nilai.isEmpty()) {
            System.out.println("Belum ada nilai yang valid.");
            return;
        }

        IntSummaryStatistics statistik = nilai.stream()
                .mapToInt(Integer::intValue)
                .summaryStatistics();
        long lulus = nilai.stream().filter(Percabangan::lulus).count();
        System.out.println("Jumlah nilai: " + statistik.getCount());
        System.out.println("Terendah: " + statistik.getMin());
        System.out.println("Tertinggi: " + statistik.getMax());
        System.out.printf(Locale.ROOT, "Rata-rata: %.2f%n", statistik.getAverage());
        System.out.println("Lulus (>= " + Percabangan.BATAS_LULUS + "): " + lulus);
    }
}
