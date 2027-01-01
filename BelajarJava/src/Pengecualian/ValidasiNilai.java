package Pengecualian;

public class ValidasiNilai {
    public static int baca(String teks) {
        int nilai;
        try {
            nilai = Integer.parseInt(teks.strip());
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("Gunakan bilangan bulat bertipe int.", e);
        }
        if (nilai < 0 || nilai > 100) {
            throw new IllegalArgumentException("Nilai harus antara 0 dan 100.");
        }
        return nilai;
    }

    public static void main(String[] args) {
        String[] masukan = {" 75 ", "tujuh", "101", "0"};
        for (String teks : masukan) {
            try {
                int nilai = baca(teks);
                System.out.println("Nilai diterima: " + nilai);
            } catch (IllegalArgumentException e) {
                // Kesalahan satu baris tidak membatalkan baris berikutnya.
                System.out.println("'" + teks + "' ditolak: " + e.getMessage());
            }
        }
    }
}
