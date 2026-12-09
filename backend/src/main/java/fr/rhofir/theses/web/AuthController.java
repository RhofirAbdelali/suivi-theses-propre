package fr.rhofir.theses.web;

import fr.rhofir.theses.service.AuthService;
import fr.rhofir.theses.web.Dtos.*;
import javax.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class AuthController {

    private final AuthService auth;

    public AuthController(AuthService auth) {
        this.auth = auth;
    }

    @PostMapping("/auth/connexion")
    public AuthReponse connexion(@Valid @RequestBody ConnexionRequest req) {
        return auth.connexion(req);
    }

    /** Réservé à l'administrateur : création d'un compte (encadrant, doctorant, admin). */
    @PostMapping("/utilisateurs")
    @ResponseStatus(HttpStatus.CREATED)
    public UtilisateurReponse creer(@Valid @RequestBody UtilisateurRequest req) {
        return auth.creer(req);
    }
}
