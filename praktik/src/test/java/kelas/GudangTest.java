package kelas;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.NoSuchElementException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class GudangTest {
    @Test
    void tujuanTidakAdaMembatalkanPengurangan() throws Exception {
        try (Gudang db = new Gudang()) {
            db.siapkan();
            assertThrows(NoSuchElementException.class, () -> db.pindah("A", "C", 4));
            assertEquals(10, db.stok("A"));
            db.pindah("A", "B", 10);
            assertEquals(0, db.stok("A"));
            assertEquals(12, db.stok("B"));
        }
    }

    @Test
    void transferTidakSahTidakMengubahStok() throws Exception {
        try (Gudang db = new Gudang()) {
            db.siapkan();
            assertThrows(IllegalArgumentException.class, () -> db.pindah("A", "A", 1));
            assertThrows(IllegalArgumentException.class, () -> db.pindah("A", "B", -1));
            assertThrows(IllegalStateException.class, () -> db.pindah("A", "B", 11));
            assertEquals(10, db.stok("A"));
            assertEquals(2, db.stok("B"));
        }
    }

    @Test
    void apiMembedakanDataSalahDanStokTidakCukup() throws Exception {
        try (Gudang db = new Gudang(); HttpClient client = HttpClient.newHttpClient()) {
            db.siapkan();
            var server = ApiGudang.mulai(db);
            try {
                URI uri = URI.create("http://127.0.0.1:" + server.getAddress().getPort() + "/pindah");
                assertEquals(400, kirim(client, uri, "A B abc"));
                assertEquals(400, kirim(client, uri, "A B 0"));
                assertEquals(404, kirim(client, uri, "A C 1"));
                assertEquals(200, kirim(client, uri, "A B 4"));
                assertEquals(409, kirim(client, uri, "A B 7"));
                assertEquals(6, db.stok("A"));
                assertEquals(6, db.stok("B"));
            } finally {
                server.stop(0);
            }
        }
    }

    private static int kirim(HttpClient client, URI uri, String isi) throws Exception {
        var request = HttpRequest.newBuilder(uri).POST(HttpRequest.BodyPublishers.ofString(isi)).build();
        return client.send(request, HttpResponse.BodyHandlers.discarding()).statusCode();
    }
}
