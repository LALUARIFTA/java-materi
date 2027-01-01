package Operator;

public class Conditional {
    public static void main(String[] args) {
        boolean terdaftar = true;
        boolean sudahBayar = false;
        boolean penerimaBeasiswa = true;

        boolean biayaTerpenuhi = sudahBayar || penerimaBeasiswa;
        boolean bolehMasuk = terdaftar && biayaTerpenuhi;
        System.out.println("Sudah bayar atau mendapat beasiswa: " + biayaTerpenuhi);
        System.out.println("Terdaftar dan biaya terpenuhi: " + bolehMasuk);
        System.out.println(bolehMasuk ? "Silakan masuk" : "Periksa pendaftaran");

        // Saat syarat kiri false, && tidak mengevaluasi pembagian di kanan.
        int pembagi = 0;
        boolean habisDibagi = pembagi != 0 && 12 % pembagi == 0;
        System.out.println("Pembagi valid dan sisa pembagian 12 nol: " + habisDibagi);
    }
}
