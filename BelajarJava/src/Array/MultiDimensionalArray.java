package Array;

public class MultiDimensionalArray {
    public static void main(String[] args) {
        // Setiap baris adalah array tersendiri, jadi panjangnya boleh berbeda.
        char[][] kursi = {
            {'A', 'B'},
            {'C', 'D', 'E'}
        };

        for (int baris = 0; baris < kursi.length; baris++) {
            for (int kolom = 0; kolom < kursi[baris].length; kolom++) {
                System.out.printf("kursi[%d][%d] = %c%n", baris, kolom, kursi[baris][kolom]);
            }
        }
    }
}
