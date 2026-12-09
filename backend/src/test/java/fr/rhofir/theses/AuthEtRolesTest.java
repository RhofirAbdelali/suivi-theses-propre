package fr.rhofir.theses;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import fr.rhofir.theses.domain.Role;
import java.util.Map;
import java.util.UUID;
import org.junit.jupiter.api.Test;

class AuthEtRolesTest extends BaseApiTest {

    @Test
    void connexionRefuseeAvecMauvaisMotDePasse() throws Exception {
        envoyer("POST", "/api/auth/connexion", null, Map.of("email", "inconnu@test.local", "motDePasse", "xxxxxxxx"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void sansJetonLApiEstFermee() throws Exception {
        envoyer("GET", "/api/doctorants", null, null).andExpect(status().isUnauthorized());
    }

    @Test
    void jetonInvalideEstRefuse() throws Exception {
        envoyer("GET", "/api/doctorants", "pas.un.jeton", null).andExpect(status().isUnauthorized());
    }

    @Test
    void encadrantPeutLireMaisPasCreer() throws Exception {
        String encadrant = jeton(Role.ENCADRANT);
        envoyer("GET", "/api/doctorants", encadrant, null).andExpect(status().isOk());
        envoyer("POST", "/api/doctorants", encadrant,
                Map.of("nom", "A", "prenom", "B", "email", "x@test.local")).andExpect(status().isForbidden());
    }

    @Test
    void doctorantNAccedeQuASonEspace() throws Exception {
        String doctorant = jeton(Role.DOCTORANT);
        envoyer("GET", "/api/doctorants", doctorant, null).andExpect(status().isForbidden());
        envoyer("GET", "/api/statistiques", doctorant, null).andExpect(status().isForbidden());
        envoyer("GET", "/api/moi", doctorant, null).andExpect(status().isNotFound());
    }

    @Test
    void seulLAdminCreeUnCompte() throws Exception {
        String admin = jeton(Role.ADMIN);
        String email = "nouveau-" + UUID.randomUUID() + "@test.local";
        Map<String, Object> compte = Map.of("email", email, "motDePasse", "motdepasse1", "nom", "Nouveau", "role", "ENCADRANT");
        envoyer("POST", "/api/utilisateurs", jeton(Role.ENCADRANT), compte).andExpect(status().isForbidden());
        envoyer("POST", "/api/utilisateurs", admin, compte).andExpect(status().isCreated());
        envoyer("POST", "/api/utilisateurs", admin, compte).andExpect(status().isConflict());
        assertEquals("ENCADRANT", lire(envoyer("POST", "/api/auth/connexion", null,
                Map.of("email", email, "motDePasse", "motdepasse1"))).get("role").asText());
    }

    @Test
    void validationRenvoieUneErreur400() throws Exception {
        envoyer("POST", "/api/doctorants", jeton(Role.ADMIN), Map.of("nom", "", "prenom", "B", "email", "pas-un-email"))
                .andExpect(status().isBadRequest());
    }
}
