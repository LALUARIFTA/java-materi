package kelas;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class TarifTest {
    @Test
    void kilogramPertamaTermasukBatasAtas() {
        assertEquals(8_000, Tarif.ongkir(1));
        assertEquals(8_000, Tarif.ongkir(1_000));
        assertEquals(11_000, Tarif.ongkir(1_001));
    }

    @Test
    void beratHarusPositif() {
        assertThrows(IllegalArgumentException.class, () -> Tarif.ongkir(0));
        assertThrows(IllegalArgumentException.class, () -> Tarif.ongkir(-1));
    }
}
