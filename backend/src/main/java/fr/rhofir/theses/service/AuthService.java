package fr.rhofir.theses.service;

import fr.rhofir.theses.domain.Utilisateur;
import fr.rhofir.theses.repository.UtilisateurRepository;
import fr.rhofir.theses.security.JwtService;
import fr.rhofir.theses.web.Dtos.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final UtilisateurRepository utilisateurs;
    private final PasswordEncoder encodeur;
    private final JwtService jwt;

    public AuthService(UtilisateurRepository utilisateurs, PasswordEncoder encodeur, JwtService jwt) {
        this.utilisateurs = utilisateurs;
        this.encodeur = encodeur;
        this.jwt = jwt;
    }

    public AuthReponse connexion(ConnexionRequest req) {
        Utilisateur u = utilisateurs.findByEmail(req.email.trim().toLowerCase())
                .filter(x -> encodeur.matches(req.motDePasse, x.getMotDePasse()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Email ou mot de passe incorrect"));
        return new AuthReponse(jwt.generer(u.getEmail(), u.getRole()), u);
    }

    public UtilisateurReponse creer(UtilisateurRequest req) {
        String email = req.email.trim().toLowerCase();
        if (utilisateurs.existsByEmail(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Cet email est déjà utilisé");
        }
        Utilisateur u = utilisateurs.save(new Utilisateur(email, encodeur.encode(req.motDePasse), req.nom, req.role));
        return new UtilisateurReponse(u);
    }
}
