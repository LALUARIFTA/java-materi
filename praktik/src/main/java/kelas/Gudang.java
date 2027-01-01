package kelas;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.NoSuchElementException;

// Satu koneksi privat ke H2 di memori. Setiap demo dimulai dengan database baru.
public class Gudang implements AutoCloseable {
    private final Connection db;

    public Gudang() throws SQLException {
        db = DriverManager.getConnection("jdbc:h2:mem:");
    }

    public void siapkan() throws SQLException {
        try (var sql = db.createStatement()) {
            sql.executeUpdate("CREATE TABLE lokasi (kode VARCHAR(20) PRIMARY KEY, stok INT NOT NULL CHECK (stok >= 0))");
            sql.executeUpdate("INSERT INTO lokasi VALUES ('A', 10), ('B', 2)");
        }
    }

    public synchronized int stok(String kode) throws SQLException {
        try (var cari = db.prepareStatement("SELECT stok FROM lokasi WHERE kode = ?")) {
            cari.setString(1, kode);
            try (var baris = cari.executeQuery()) {
                if (!baris.next()) throw new NoSuchElementException("Lokasi tidak ada");
                return baris.getInt("stok");
            }
        }
    }

    // Jangan bagi koneksi ini dengan operasi lain sebelum transaksi selesai.
    public synchronized void pindah(String asal, String tujuan, int jumlah) throws SQLException {
        if (jumlah <= 0 || asal.equals(tujuan)) {
            throw new IllegalArgumentException("Jumlah harus positif dan lokasi harus berbeda");
        }
        db.setAutoCommit(false);
        try {
            if (stok(asal) < jumlah) throw new IllegalStateException("Stok tidak cukup");
            ubah(asal, -jumlah);
            ubah(tujuan, jumlah);
            db.commit();
        } catch (SQLException | RuntimeException e) {
            db.rollback();
            throw e;
        } finally {
            db.setAutoCommit(true);
        }
    }

    private void ubah(String kode, int selisih) throws SQLException {
        try (var perintah = db.prepareStatement("UPDATE lokasi SET stok = stok + ? WHERE kode = ?")) {
            perintah.setInt(1, selisih);
            perintah.setString(2, kode);
            if (perintah.executeUpdate() == 0) throw new NoSuchElementException("Lokasi tidak ada");
        }
    }

    @Override
    public void close() throws SQLException {
        db.close();
    }

    public static void main(String[] args) throws SQLException {
        try (Gudang gudang = new Gudang()) {
            gudang.siapkan();
            System.out.println("A: " + gudang.stok("A"));
            System.out.println("B: " + gudang.stok("B"));
            try {
                gudang.pindah("A", "C", 4);
            } catch (NoSuchElementException e) {
                System.out.println("Dibatalkan: " + e.getMessage());
            }
            System.out.println("A setelah rollback: " + gudang.stok("A"));
            gudang.pindah("A", "B", 4);
            System.out.println("A dan B setelah commit: " + gudang.stok("A") + ", " + gudang.stok("B"));
        }
    }
}
