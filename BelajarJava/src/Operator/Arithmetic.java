package Operator;

public class Arithmetic {
    public static void main(String[] args) {
        System.out.println("5 + 1 = " + (5 + 1));
        System.out.println("4 - 1 = " + (4 - 1));
        System.out.println("5 * 5 = " + (5 * 5));
        System.out.println("20 / 2 = " + (20 / 2));

        // Tipe kedua operand menentukan cara pembagian, bukan tipe penampungnya.
        int jumlah = 9;
        int kelompok = 2;
        System.out.println("9 / 2 = " + (jumlah / kelompok));
        System.out.println("9.0 / 2 = " + ((double) jumlah / kelompok));
        System.out.println("8 % 2 = " + (8 % 2));
        System.out.println("9 % 2 = " + (jumlah % kelompok));
    }
}
