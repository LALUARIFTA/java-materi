package kelas;

import com.sun.net.httpserver.HttpServer;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;

public class Kabar {
    public static void main(String[] args) throws Exception {
        // Port 0 meminta sistem memilih port kosong. Hanya komputer ini yang bisa mengaksesnya.
        var server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/", exchange -> {
            try (exchange) {
                String path = exchange.getRequestURI().getPath();
                int status = path.equals("/kabar") ? 200 : 404;
                byte[] isi = (status == 200 ? "Siap" : "Tidak ditemukan").getBytes(StandardCharsets.UTF_8);
                exchange.getResponseHeaders().set("Content-Type", "text/plain; charset=utf-8");
                exchange.sendResponseHeaders(status, isi.length);
                exchange.getResponseBody().write(isi);
            }
        });
        server.start();
        try (HttpClient klien = HttpClient.newHttpClient()) {
            for (String path : new String[]{"/kabar", "/lain"}) {
                URI uri = URI.create("http://127.0.0.1:" + server.getAddress().getPort() + path);
                var permintaan = HttpRequest.newBuilder(uri).GET().build();
                var respons = klien.send(permintaan, HttpResponse.BodyHandlers.ofString());
                System.out.println(respons.statusCode() + " " + respons.body());
            }
        } finally {
            server.stop(0);
        }
    }
}
