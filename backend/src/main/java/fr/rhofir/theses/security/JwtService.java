package fr.rhofir.theses.security;

import fr.rhofir.theses.domain.Role;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.time.Duration;
import java.util.Date;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class JwtService {

    private final Key cle;
    private final long dureeMs;

    public JwtService(@Value("${app.jwt.secret}") String secret, @Value("${app.jwt.heures}") long heures) {
        this.cle = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.dureeMs = Duration.ofHours(heures).toMillis();
    }

    public String generer(String email, Role role) {
        Date maintenant = new Date();
        return Jwts.builder()
                .setSubject(email)
                .claim("role", role.name())
                .setIssuedAt(maintenant)
                .setExpiration(new Date(maintenant.getTime() + dureeMs))
                .signWith(cle, SignatureAlgorithm.HS256)
                .compact();
    }

    /** Lève une JwtException si le jeton est invalide ou expiré. */
    public Claims lire(String jeton) {
        return Jwts.parserBuilder().setSigningKey(cle).build().parseClaimsJws(jeton).getBody();
    }
}
