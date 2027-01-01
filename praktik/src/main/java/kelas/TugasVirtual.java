package kelas;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.concurrent.Executors;

public class TugasVirtual {
    public static void main(String[] args) throws Exception {
        Path folder = Files.createTempDirectory("kelas-java-");
        Path a = folder.resolve("pagi.txt");
        Path b = folder.resolve("siang.txt");
        try {
            Files.writeString(a, "125");
            Files.writeString(b, "75");
            try (var pelaksana = Executors.newVirtualThreadPerTaskExecutor()) {
                // Ajukan kedua tugas sebelum menunggu hasil salah satunya.
                var pagi = pelaksana.submit(() -> Integer.parseInt(Files.readString(a)));
                var siang = pelaksana.submit(() -> Integer.parseInt(Files.readString(b)));
                System.out.println("Total: " + (pagi.get() + siang.get()));
            }
        } finally {
            Files.deleteIfExists(a);
            Files.deleteIfExists(b);
            Files.deleteIfExists(folder);
        }
    }
}
