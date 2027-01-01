package kelas;

public class Tarif {
    public static long ongkir(int gram) {
        if (gram <= 0) {
            throw new IllegalArgumentException("Berat harus positif");
        }
        // Kilogram pertama Rp8.000, tiap kilogram berikutnya yang dimulai Rp3.000.
        return 8_000L + (gram - 1) / 1_000 * 3_000L;
    }
}
