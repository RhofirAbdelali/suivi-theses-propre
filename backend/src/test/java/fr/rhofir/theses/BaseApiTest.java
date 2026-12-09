package fr.rhofir.theses;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import fr.rhofir.theses.domain.Role;
import fr.rhofir.theses.domain.Utilisateur;
import fr.rhofir.theses.repository.UtilisateurRepository;
import java.util.Map;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;

@SpringBootTest
@AutoConfigureMockMvc
abstract class BaseApiTest {

    @Autowired protected MockMvc mvc;
    @Autowired protected UtilisateurRepository utilisateurs;
    @Autowired protected PasswordEncoder encodeur;
    protected final ObjectMapper json = new ObjectMapper();

    protected String jeton(Role role) throws Exception {
        String email = role.name().toLowerCase() + "-" + UUID.randomUUID() + "@test.local";
        utilisateurs.save(new Utilisateur(email, encodeur.encode("motdepasse1"), "Test " + role, role));
        return jeton(email, "motdepasse1");
    }

    protected String jeton(String email, String motDePasse) throws Exception {
        String corps = mvc.perform(post("/api/auth/connexion").contentType(MediaType.APPLICATION_JSON)
                        .content(json.writeValueAsString(Map.of("email", email, "motDePasse", motDePasse))))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();
        return json.readTree(corps).get("token").asText();
    }

    protected ResultActions envoyer(String methode, String url, String jeton, Object corps) throws Exception {
        var req = request(org.springframework.http.HttpMethod.valueOf(methode), url).contentType(MediaType.APPLICATION_JSON);
        if (jeton != null) {
            req.header("Authorization", "Bearer " + jeton);
        }
        if (corps != null) {
            req.content(json.writeValueAsString(corps));
        }
        return mvc.perform(req);
    }

    protected long creerDoctorant(String jetonAdmin, String email) throws Exception {
        String r = envoyer("POST", "/api/doctorants", jetonAdmin,
                Map.of("nom", "Test", "prenom", "Camille", "email", email, "sujet", "Sujet de test"))
                .andExpect(status().isCreated()).andReturn().getResponse().getContentAsString();
        return json.readTree(r).get("id").asLong();
    }

    protected long creerEncadrant(String jetonAdmin) throws Exception {
        String r = envoyer("POST", "/api/enseignants", jetonAdmin,
                Map.of("nom", "Prof", "prenom", "Test", "email", UUID.randomUUID() + "@prof.local"))
                .andExpect(status().isCreated()).andReturn().getResponse().getContentAsString();
        return json.readTree(r).get("id").asLong();
    }

    protected JsonNode lire(ResultActions r) throws Exception {
        return json.readTree(r.andReturn().getResponse().getContentAsString());
    }
}
