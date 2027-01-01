package Koleksi;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class KoleksiJava {
    public static void main(String[] args) {
        // List menyimpan urutan dan mengizinkan nilai berulang.
        List<String> pesanan = new ArrayList<>();
        pesanan.add("teh");
        pesanan.add("kopi");
        pesanan.add("teh");
        System.out.println("Semua pesanan: " + pesanan);

        // LinkedHashSet mempertahankan urutan kemunculan pertama.
        Set<String> menu = new LinkedHashSet<>(pesanan);
        System.out.println("Minuman unik: " + menu);

        Map<String, Integer> jumlah = new LinkedHashMap<>();
        for (String minuman : pesanan) {
            int sebelumnya = jumlah.getOrDefault(minuman, 0);
            jumlah.put(minuman, sebelumnya + 1);
        }
        System.out.println("Jumlah per minuman: " + jumlah);
    }
}
