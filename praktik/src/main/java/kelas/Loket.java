package kelas;

import java.util.concurrent.Executors;

public class Loket {
    private int tiket = 1;

    // Pemeriksaan dan pengurangan harus berada dalam satu bagian kritis.
    public synchronized boolean beli() {
        if (tiket == 0) return false;
        tiket--;
        return true;
    }

    public static void main(String[] args) throws Exception {
        Loket loket = new Loket();
        try (var pool = Executors.newFixedThreadPool(2)) {
            var a = pool.submit(loket::beli);
            var b = pool.submit(loket::beli);
            int terjual = (a.get() ? 1 : 0) + (b.get() ? 1 : 0);
            System.out.println("Tiket terjual: " + terjual);
        }
    }
}
