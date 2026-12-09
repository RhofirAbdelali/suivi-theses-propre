package fr.rhofir.theses;

import static org.junit.jupiter.api.Assertions.*;

import fr.rhofir.theses.domain.AnneeUniversitaire;
import fr.rhofir.theses.domain.Role;
import fr.rhofir.theses.domain.StatutDoctorant;
import fr.rhofir.theses.security.JwtService;
import io.jsonwebtoken.JwtException;
import java.time.LocalDate;
import org.junit.jupiter.api.Test;

class RegleMetierTest {

    @Test
    void anneeUniversitaireBasculeEnSeptembre() {
        assertEquals("2026-2027", AnneeUniversitaire.courante(LocalDate.of(2026, 9, 1)));
        assertEquals("2026-2027", AnneeUniversitaire.courante(LocalDate.of(2027, 6, 30)));
        assertEquals("2025-2026", AnneeUniversitaire.courante(LocalDate.of(2026, 8, 31)));
    }

    @Test
    void validationDuFormatDeLAnnee() {
        assertTrue(AnneeUniversitaire.valide("2026-2027"));
        assertFalse(AnneeUniversitaire.valide("2026-2028"));
        assertFalse(AnneeUniversitaire.valide("26-27"));
        assertFalse(AnneeUniversitaire.valide(null));
    }

    @Test
    void transitionsDeStatut() {
        assertTrue(StatutDoctorant.CANDIDAT.peutPasserA(StatutDoctorant.INSCRIT));
        assertFalse(StatutDoctorant.CANDIDAT.peutPasserA(StatutDoctorant.SOUTENU));
        assertTrue(StatutDoctorant.RETRAIT_PROVISOIRE.peutPasserA(StatutDoctorant.INSCRIT));
        assertTrue(StatutDoctorant.SOUTENU.suivants().isEmpty());
    }

    @Test
    void jetonSigneEtVerifie() {
        JwtService jwt = new JwtService("un-secret-de-test-un-secret-de-test-0123456789", 1);
        String jeton = jwt.generer("a@test.local", Role.ADMIN);
        assertEquals("a@test.local", jwt.lire(jeton).getSubject());
        assertEquals("ADMIN", jwt.lire(jeton).get("role", String.class));
        assertThrows(JwtException.class, () -> jwt.lire(jeton + "x"));
        JwtService autre = new JwtService("un-autre-secret-un-autre-secret-9876543210", 1);
        assertThrows(JwtException.class, () -> autre.lire(jeton));
    }
}
