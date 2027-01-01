package Operator;

public class Assignment {
    public static void main(String[] args) {
        int poin = 10;
        System.out.println("Poin awal: " + poin);

        // Setiap baris memakai hasil dari baris sebelumnya.
        poin += 5; // Untuk dua int, setara dengan poin = poin + 5.
        System.out.println("Setelah += 5: " + poin);
        poin -= 3;
        System.out.println("Setelah -= 3: " + poin);
        poin *= 2;
        System.out.println("Setelah *= 2: " + poin);
        poin /= 3;
        System.out.println("Setelah /= 3: " + poin);
        poin %= 5;
        System.out.println("Setelah %= 5: " + poin);
    }
}
