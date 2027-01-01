package Fungsional;

import Kontrol.Percabangan;
import java.util.List;

public class StreamJava {
    record Peserta(String nama, int nilai) {}

    public static void main(String[] args) {
        List<Peserta> kelas = List.of(
            new Peserta("Citra", 90),
            new Peserta("Bima", 74),
            new Peserta("Ayu", 75)
        );

        // Pilih peserta, ambil namanya, urutkan, lalu kumpulkan hasilnya.
        List<String> lulus = kelas.stream()
                .filter(peserta -> Percabangan.lulus(peserta.nilai()))
                .map(Peserta::nama)
                .sorted()
                .toList();
        System.out.println("Peserta lulus: " + lulus);
        System.out.println("Jumlah peserta semula: " + kelas.size());
    }
}
