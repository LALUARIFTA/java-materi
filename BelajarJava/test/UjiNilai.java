import Kontrol.Percabangan;
import Pengecualian.ValidasiNilai;

public class UjiNilai {
    public static void main(String[] args) {
        cekNilai("0", 0, false);
        cekNilai("74", 74, false);
        cekNilai(" 75 ", 75, true);
        cekNilai("100", 100, true);
        cekDitolak("-1");
        cekDitolak("101");
        cekDitolak("75.5");
        cekDitolak("tujuh");
        System.out.println("Semua kasus uji nilai lulus.");
    }

    private static void cekNilai(String teks, int harapan, boolean harusLulus) {
        int nilai = ValidasiNilai.baca(teks);
        if (nilai != harapan || Percabangan.lulus(nilai) != harusLulus) {
            throw new AssertionError("Hasil tidak sesuai untuk masukan: " + teks);
        }
    }

    private static void cekDitolak(String teks) {
        try {
            ValidasiNilai.baca(teks);
        } catch (IllegalArgumentException e) {
            return; // Penolakan memang diharapkan untuk kasus ini.
        }
        throw new AssertionError("Masukan seharusnya ditolak: " + teks);
    }
}
