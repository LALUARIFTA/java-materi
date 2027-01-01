package OOP;

public class Buku {
    private final String judul;
    private boolean dipinjam;

    public Buku(String judul) {
        this.judul = judul;
    }

    public String getJudul() {
        return judul;
    }

    public boolean pinjam() {
        if (dipinjam) {
            return false; // Satu eksemplar tidak bisa dipinjam dua kali sekaligus.
        }
        dipinjam = true;
        return true;
    }

    public void kembalikan() {
        dipinjam = false;
    }

    public static void main(String[] args) {
        Buku pertama = new Buku("Dasar Java");
        Buku kedua = new Buku("Logika Pemrograman");
        System.out.println("Pinjam " + pertama.getJudul() + ": " + pertama.pinjam());
        System.out.println("Pinjam lagi buku yang sama: " + pertama.pinjam());
        System.out.println("Pinjam " + kedua.getJudul() + ": " + kedua.pinjam());
        pertama.kembalikan();
        System.out.println("Pinjam setelah dikembalikan: " + pertama.pinjam());
    }
}
