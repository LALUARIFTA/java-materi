package Kontrol;

public class Percabangan {
    public static final int BATAS_LULUS = 75;

    public static void main(String[] args) {
        int nilai = 75;
        if (nilai < 0 || nilai > 100) {
            System.out.println("Nilai di luar rentang 0-100.");
        } else if (lulus(nilai)) {
            System.out.println(nilai + ": Lulus");
        } else {
            System.out.println(nilai + ": Perlu latihan lagi");
        }

        // switch menghasilkan satu nilai. Beberapa kasus bisa berbagi hasil.
        int hari = 6; // Senin = 1, Minggu = 7
        String jadwal = switch (hari) {
            case 1, 3, 5 -> "Belajar teori";
            case 2, 4 -> "Praktikum";
            case 6, 7 -> "Libur";
            default -> "Nomor hari tidak valid";
        };
        System.out.println("Jadwal hari ke-" + hari + ": " + jadwal);
    }

    // Panggil setelah memastikan nilai berada dalam rentang 0-100.
    public static boolean lulus(int nilai) {
        return nilai >= BATAS_LULUS;
    }
}
