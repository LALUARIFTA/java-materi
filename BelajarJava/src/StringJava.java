public class StringJava {
    public static void main(String[] args) {
        String judul = "Belajar Java";
        System.out.println("Panjang: " + judul.length());
        System.out.println("Karakter pertama: " + judul.charAt(0));
        System.out.println("Kata pertama: " + judul.substring(0, 7)); // Indeks 7 tidak ikut.
        System.out.println("Mengandung Java: " + judul.contains("Java"));

        // String tidak dapat diubah. replace mengembalikan hasil tanpa mengubah judul.
        String hasil = judul.replace("Java", "algoritma");
        System.out.println("Judul asli: " + judul);
        System.out.println("Judul baru: " + hasil);

        char[] huruf = {'J', 'a', 'v', 'a'};
        String bahasa = new String(huruf);
        System.out.println("Isi sama: " + bahasa.equals("Java"));
        System.out.println("Objek yang sama: " + (bahasa == "Java"));
    }
}
