package fr.rhofir.theses;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.JsonNode;
import fr.rhofir.theses.domain.AnneeUniversitaire;
import fr.rhofir.theses.domain.Role;
import java.time.LocalDate;
import java.util.Map;
import java.util.UUID;
import org.junit.jupiter.api.Test;

class DoctorantWorkflowTest extends BaseApiTest {

    private String email() {
        return "doc-" + UUID.randomUUID() + "@test.local";
    }

    @Test
    void inscriptionExigeUnEncadrant() throws Exception {
        String admin = jeton(Role.ADMIN);
        long id = creerDoctorant(admin, email());
        envoyer("POST", "/api/doctorants/" + id + "/statut", admin, Map.of("statut", "INSCRIT")).andExpect(status().isConflict());
    }

    @Test
    void parcoursCompletDuCandidatALaSoutenance() throws Exception {
        String admin = jeton(Role.ADMIN);
        String email = email();
        long encadrant = creerEncadrant(admin);
        String r = envoyer("POST", "/api/doctorants", admin,
                Map.of("nom", "Test", "prenom", "Camille", "email", email, "sujet", "Sujet A", "encadrantId", encadrant))
                .andReturn().getResponse().getContentAsString();
        long id = json.readTree(r).get("id").asLong();

        JsonNode inscrit = lire(envoyer("POST", "/api/doctorants/" + id + "/statut", admin, Map.of("statut", "INSCRIT"))
                .andExpect(status().isOk()));
        String annee = AnneeUniversitaire.courante(LocalDate.now());
        assertEquals("INSCRIT", inscrit.get("statut").asText());
        assertEquals(annee, inscrit.get("inscriptions").get(0).get("anneeUniversitaire").asText());

        envoyer("POST", "/api/doctorants/" + id + "/inscriptions", admin, Map.of()).andExpect(status().isConflict());
        envoyer("POST", "/api/doctorants/" + id + "/inscriptions", admin, Map.of("anneeUniversitaire", "2099-2100"))
                .andExpect(status().isCreated());
        envoyer("POST", "/api/doctorants/" + id + "/inscriptions", admin, Map.of("anneeUniversitaire", "2099-2101"))
                .andExpect(status().isBadRequest());

        JsonNode sujet = lire(envoyer("POST", "/api/doctorants/" + id + "/changement-sujet", admin,
                Map.of("nouveauSujet", "Sujet B", "motif", "Évolution du projet")).andExpect(status().isOk()));
        assertEquals("Sujet B", sujet.get("sujet").asText());
        assertEquals("Sujet A", sujet.get("changementsSujet").get(0).get("ancienSujet").asText());

        envoyer("POST", "/api/doctorants/" + id + "/statut", admin, Map.of("statut", "SOUTENU")).andExpect(status().isOk());
        envoyer("POST", "/api/doctorants/" + id + "/statut", admin, Map.of("statut", "INSCRIT")).andExpect(status().isConflict());
    }

    @Test
    void retraitProvisoirePuisRetourPossible() throws Exception {
        String admin = jeton(Role.ADMIN);
        long encadrant = creerEncadrant(admin);
        String r = envoyer("POST", "/api/doctorants", admin,
                Map.of("nom", "Test", "prenom", "Sam", "email", email(), "encadrantId", encadrant))
                .andReturn().getResponse().getContentAsString();
        long id = json.readTree(r).get("id").asLong();
        envoyer("POST", "/api/doctorants/" + id + "/statut", admin, Map.of("statut", "INSCRIT")).andExpect(status().isOk());
        envoyer("POST", "/api/doctorants/" + id + "/statut", admin, Map.of("statut", "RETRAIT_PROVISOIRE")).andExpect(status().isOk());
        envoyer("POST", "/api/doctorants/" + id + "/statut", admin, Map.of("statut", "INSCRIT")).andExpect(status().isOk());
        envoyer("POST", "/api/doctorants/" + id + "/statut", admin, Map.of("statut", "RETRAIT_DEFINITIF")).andExpect(status().isOk());
        envoyer("POST", "/api/doctorants/" + id + "/statut", admin, Map.of("statut", "INSCRIT")).andExpect(status().isConflict());
    }

    @Test
    void attestationPdfDisponibleApresInscription() throws Exception {
        String admin = jeton(Role.ADMIN);
        long encadrant = creerEncadrant(admin);
        String r = envoyer("POST", "/api/doctorants", admin,
                Map.of("nom", "Test", "prenom", "Léa", "email", email(), "encadrantId", encadrant))
                .andReturn().getResponse().getContentAsString();
        long id = json.readTree(r).get("id").asLong();
        String annee = AnneeUniversitaire.courante(LocalDate.now());
        mvc.perform(get("/api/doctorants/" + id + "/attestation").param("annee", annee).header("Authorization", "Bearer " + admin))
                .andExpect(status().isNotFound());
        envoyer("POST", "/api/doctorants/" + id + "/statut", admin, Map.of("statut", "INSCRIT")).andExpect(status().isOk());
        byte[] pdf = mvc.perform(get("/api/doctorants/" + id + "/attestation").param("annee", annee)
                        .header("Authorization", "Bearer " + admin))
                .andExpect(status().isOk()).andExpect(content().contentType("application/pdf"))
                .andReturn().getResponse().getContentAsByteArray();
        assertEquals("%PDF", new String(pdf, 0, 4));
    }

    @Test
    void importEtExportCsv() throws Exception {
        String admin = jeton(Role.ADMIN);
        String a = email();
        String csv = "nom;prenom;email;sujet\nImport;Un;" + a + ";Sujet importé\nImport;Deux;pas-un-email;x\n";
        String corps = mvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post("/api/doctorants/import")
                        .header("Authorization", "Bearer " + admin).contentType("text/plain").content(csv))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
        JsonNode bilan = json.readTree(corps);
        assertEquals(1, bilan.get("importes").asInt());
        assertEquals(1, bilan.get("ignores").asInt());
        String export = mvc.perform(get("/api/doctorants/export").header("Authorization", "Bearer " + admin))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
        assertTrue(export.startsWith("nom;prenom;email;sujet;statut"));
        assertTrue(export.contains(a));
    }

    @Test
    void doctorantVoitSonDossierEtAjouteUnePublication() throws Exception {
        String admin = jeton(Role.ADMIN);
        String email = email();
        creerDoctorant(admin, email);
        utilisateurs.save(new fr.rhofir.theses.domain.Utilisateur(email, encodeur.encode("motdepasse1"), "Doc", Role.DOCTORANT));
        String doctorant = jeton(email, "motdepasse1");
        assertEquals(email, lire(envoyer("GET", "/api/moi", doctorant, null).andExpect(status().isOk())).get("email").asText());
        envoyer("POST", "/api/moi/publications", doctorant,
                Map.of("titre", "Mon article", "type", "ARTICLE", "support", "Revue", "annee", 2026)).andExpect(status().isCreated());
        assertEquals(1, lire(envoyer("GET", "/api/moi", doctorant, null)).get("publications").size());
    }

    @Test
    void statistiquesCompteLesDossiers() throws Exception {
        String admin = jeton(Role.ADMIN);
        creerDoctorant(admin, email());
        JsonNode s = lire(envoyer("GET", "/api/statistiques", admin, null).andExpect(status().isOk()));
        assertTrue(s.get("totalDoctorants").asInt() >= 1);
        assertTrue(s.get("parStatut").has("CANDIDAT"));
    }
}
