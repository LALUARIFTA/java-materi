package IOJava;

import java.util.Scanner;

public class ScannerJava {
    public static void main(String[] args) {
        jumlahkan(new Scanner(System.in));
    }

    public static void jumlahkan(Scanner input) {
        System.out.print("Angka pertama: ");
        if (!input.hasNextInt()) {
            System.out.println("Angka pertama harus berupa bilangan bulat bertipe int.");
            return;
        }
        int pertama = input.nextInt();

        System.out.print("Angka kedua: ");
        if (!input.hasNextInt()) {
            System.out.println("Angka kedua harus berupa bilangan bulat bertipe int.");
            return;
        }
        int kedua = input.nextInt();

        // Ubah salah satu operand sebelum penjumlahan agar hasil tidak meluap.
        long hasil = (long) pertama + kedua;
        System.out.println("Hasil: " + hasil);
    }
}
