package Kontrol;

public class Perulangan {
    public static void main(String[] args) {
        int total = 0;
        for (int i = 1; i <= 5; i++) {
            if (i % 2 == 0) {
                continue; // Lewati bilangan genap, lanjutkan ke i berikutnya.
            }
            total += i;
        }
        System.out.println("Jumlah bilangan ganjil dari 1 sampai 5: " + total);

        int sisa = 3;
        while (sisa > 0) {
            System.out.println("Hitung mundur: " + sisa);
            sisa--;
        }

        // Angka 0 pun punya satu digit. Kondisi diperiksa setelah blok pertama.
        int bilangan = 0;
        int digit = 0;
        do {
            digit++;
            bilangan /= 10;
        } while (bilangan != 0);
        System.out.println("Banyak digit: " + digit);

        for (int angka = 10; angka <= 20; angka++) {
            if (angka % 7 == 0) {
                System.out.println("Kelipatan 7 pertama dalam rentang: " + angka);
                break; // Hentikan pencarian setelah menemukan satu jawaban.
            }
        }
    }
}
