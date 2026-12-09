package fr.rhofir.theses.repository;

import fr.rhofir.theses.domain.Inscription;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InscriptionRepository extends JpaRepository<Inscription, Long> {
    List<Inscription> findByDoctorantIdOrderByAnneeUniversitaire(Long doctorantId);

    Optional<Inscription> findByDoctorantIdAndAnneeUniversitaire(Long doctorantId, String annee);
}
