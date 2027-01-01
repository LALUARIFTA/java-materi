package Array;

public class LoopingArray {
    public static void main(String[] args) {
        int[] angka = new int[10];
        // Indeks 0 sampai 9 menyimpan bilangan 1 sampai 10.
        for (int i = 0; i < angka.length; i++) {
            angka[i] = i + 1;
        }

        int total = 0;
        for (int bilangan : angka) {
            total += bilangan;
        }
        System.out.println("Jumlah 1 sampai " + angka.length + ": " + total);
    }
}
