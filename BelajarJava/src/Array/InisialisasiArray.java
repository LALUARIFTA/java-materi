package Array;

import java.util.Arrays;

public class InisialisasiArray {
    public static void main(String[] args) {
        int[] nilai = {70, 85, 90};
        System.out.println("Nilai awal: " + Arrays.toString(nilai));
        System.out.println("Banyak elemen: " + nilai.length);
        System.out.println("Elemen terakhir: " + nilai[nilai.length - 1]);

        nilai[0] = 75;
        System.out.println("Setelah perbaikan: " + Arrays.toString(nilai));

        // Panjang tetap; elemen int yang belum diisi bernilai 0.
        int[] cadangan = new int[3];
        System.out.println("Array baru: " + Arrays.toString(cadangan));
    }
}
