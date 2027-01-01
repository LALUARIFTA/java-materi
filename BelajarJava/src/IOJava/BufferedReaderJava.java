package IOJava;

import java.io.BufferedReader;
import java.io.EOFException;
import java.io.IOException;
import java.io.InputStreamReader;

public class BufferedReaderJava {
    public static void main(String[] args) {
        jumlahkan(new BufferedReader(new InputStreamReader(System.in)));
    }

    public static void jumlahkan(BufferedReader input) {
        try {
            System.out.print("Angka pertama: ");
            int pertama = bacaAngka(input);
            System.out.print("Angka kedua: ");
            int kedua = bacaAngka(input);
            long hasil = (long) pertama + kedua;
            System.out.println("Hasil: " + hasil);
        } catch (NumberFormatException e) {
            System.out.println("Masukkan satu bilangan bulat bertipe int per baris.");
        } catch (EOFException e) {
            System.out.println("Masukan berakhir sebelum kedua angka lengkap.");
        } catch (IOException e) {
            System.out.println("Gagal membaca masukan: " + e.getMessage());
        }
    }

    private static int bacaAngka(BufferedReader input) throws IOException {
        String baris = input.readLine();
        if (baris == null) { // Akhir masukan berbeda dari baris kosong.
            throw new EOFException();
        }
        return Integer.parseInt(baris.strip());
    }
}
