package Operator;

public class Unary {
    public static void main(String[] args) {
        int nomor = 5;
        System.out.println("+nomor: " + (+nomor));
        System.out.println("-nomor: " + (-nomor));

        int sebelum = nomor++; // Ambil nilai lama, lalu naikkan nomor.
        System.out.println("nomor++ menghasilkan " + sebelum + ", nomor sekarang " + nomor);
        int sesudah = ++nomor; // Naikkan nomor, lalu ambil nilai baru.
        System.out.println("++nomor menghasilkan " + sesudah + ", nomor sekarang " + nomor);
        nomor--;
        System.out.println("Setelah nomor--: " + nomor);

        boolean selesai = false;
        System.out.println("!selesai: " + !selesai);
    }
}
