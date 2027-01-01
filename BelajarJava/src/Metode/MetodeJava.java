package Metode;

public class MetodeJava {
    public static void main(String[] args) {
        tampilkanLuas("Persegi", luas(4));
        tampilkanLuas("Persegi panjang", luas(4, 3));
    }

    // Nama sama, jumlah parameter berbeda. Versi satu parameter memakai versi dua parameter.
    static double luas(double sisi) {
        return luas(sisi, sisi);
    }

    static double luas(double panjang, double lebar) {
        return panjang * lebar;
    }

    // void berarti metode ini tidak mengembalikan nilai.
    static void tampilkanLuas(String nama, double hasil) {
        System.out.println(nama + ": " + hasil + " cm persegi");
    }
}
