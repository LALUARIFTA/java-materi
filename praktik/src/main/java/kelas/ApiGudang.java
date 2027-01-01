package kelas;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.sql.SQLException;
import java.util.NoSuchElementException;

public class ApiGudang {
    static HttpServer mulai(Gudang gudang) throws IOException {
        var server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/pindah", request -> {
            try (request) {
                tangani(request, gudang);
            }
        });
        server.start();
        return server;
    }

    private static void tangani(HttpExchange request, Gudang gudang) throws IOException {
        if (!request.getRequestURI().getPath().equals("/pindah")) {
            balas(request, 404, "Rute tidak ditemukan");
            return;
        }
        if (!request.getRequestMethod().equals("POST")) {
            request.getResponseHeaders().set("Allow", "POST");
            balas(request, 405, "Gunakan POST");
            return;
        }
        String isi = new String(request.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
        String[] bagian = isi.strip().split("\\s+");
        if (bagian.length != 3) {
            balas(request, 400, "Format: asal tujuan jumlah");
            return;
        }
        try {
            gudang.pindah(bagian[0], bagian[1], Integer.parseInt(bagian[2]));
            balas(request, 200, "Berhasil");
        } catch (IllegalArgumentException e) {
            balas(request, 400, "Periksa jumlah dan lokasi");
        } catch (NoSuchElementException e) {
            balas(request, 404, "Lokasi tidak ada");
        } catch (IllegalStateException e) {
            balas(request, 409, "Stok tidak cukup");
        } catch (SQLException e) {
            balas(request, 500, "Transaksi gagal");
        }
    }

    private static void balas(HttpExchange request, int status, String pesan) throws IOException {
        byte[] isi = pesan.getBytes(StandardCharsets.UTF_8);
        request.getResponseHeaders().set("Content-Type", "text/plain; charset=utf-8");
        request.sendResponseHeaders(status, isi.length);
        request.getResponseBody().write(isi);
    }

    public static void main(String[] args) throws Exception {
        try (Gudang gudang = new Gudang(); HttpClient klien = HttpClient.newHttpClient()) {
            gudang.siapkan();
            var server = mulai(gudang);
            try {
                URI uri = URI.create("http://127.0.0.1:" + server.getAddress().getPort() + "/pindah");
                for (String isi : new String[]{"A B 4", "A B 7", "A C 1"}) {
                    var permintaan = HttpRequest.newBuilder(uri)
                            .POST(HttpRequest.BodyPublishers.ofString(isi)).build();
                    var respons = klien.send(permintaan, HttpResponse.BodyHandlers.ofString());
                    System.out.println(respons.statusCode() + " " + respons.body());
                }
                System.out.println("A: " + gudang.stok("A") + ", B: " + gudang.stok("B"));
            } finally {
                server.stop(0);
            }
        }
    }
}
