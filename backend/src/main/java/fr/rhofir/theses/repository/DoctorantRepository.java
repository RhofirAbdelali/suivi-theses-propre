package fr.rhofir.theses.repository;

import fr.rhofir.theses.domain.Doctorant;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DoctorantRepository extends JpaRepository<Doctorant, Long> {
    List<Doctorant> findAllByOrderByNomAscPrenomAsc();

    Optional<Doctorant> findByEmail(String email);

    boolean existsByEmail(String email);
}
