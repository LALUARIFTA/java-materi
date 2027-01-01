package OOP;

public class Polimorfisme {
    public static void main(String[] args) {
        BangunDatar[] daftar = {
            new PersegiPanjang(4, 3), new Persegi(4), new Segitiga(4, 3)
        };
        for (BangunDatar bangun : daftar) {
            // Java memilih implementasi luas() sesuai objek saat program berjalan.
            System.out.println("Luas: " + bangun.luas() + " cm persegi");
        }
    }
}

interface BangunDatar {
    double luas();
}

class PersegiPanjang implements BangunDatar {
    private final double panjang;
    private final double lebar;

    PersegiPanjang(double panjang, double lebar) {
        this.panjang = panjang;
        this.lebar = lebar;
    }

    @Override
    public double luas() {
        return panjang * lebar;
    }
}

// Persegi mewarisi luas() dan memastikan kedua sisinya sama.
class Persegi extends PersegiPanjang {
    Persegi(double sisi) {
        super(sisi, sisi);
    }
}

class Segitiga implements BangunDatar {
    private final double alas;
    private final double tinggi;

    Segitiga(double alas, double tinggi) {
        this.alas = alas;
        this.tinggi = tinggi;
    }

    @Override
    public double luas() {
        return alas * tinggi / 2;
    }
}
