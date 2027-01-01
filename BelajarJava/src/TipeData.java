public class TipeData {
    public static void main(String[] args) {
        // Tipe, nama variabel, lalu nilai awal. Garis bawah memisahkan ribuan.
        byte jumlahPertemuan = 12;
        short kapasitas = 250;
        int peserta = 123;
        long ukuranBerkas = 3_000_000_000L;
        float durasiJam = 1.5f;
        double nilai = 87.75;
        char kelas = 'A';
        boolean masihTersedia = peserta < kapasitas;

        System.out.println("Kelas " + kelas + ": " + peserta + " dari " + kapasitas + " kursi");
        System.out.println("Masih tersedia: " + masihTersedia);
        System.out.println(jumlahPertemuan + " pertemuan, masing-masing " + durasiJam + " jam");
        System.out.println("Ukuran berkas: " + ukuranBerkas + " byte");

        final int NILAI_MAKSIMUM = 100;
        double maksimum = NILAI_MAKSIMUM; // int ke double secara otomatis
        int nilaiBulat = (int) nilai;     // Bagian pecahan dibuang, bukan dibulatkan.
        System.out.println("Nilai: " + nilai + " dari " + maksimum);
        System.out.println("Setelah konversi ke int: " + nilaiBulat);
    }
}
