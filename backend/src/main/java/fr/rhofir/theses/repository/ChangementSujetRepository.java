package fr.rhofir.theses.repository;

import fr.rhofir.theses.domain.ChangementSujet;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ChangementSujetRepository extends JpaRepository<ChangementSujet, Long> {
    List<ChangementSujet> findByDoctorantIdOrderByDateChangementDesc(Long doctorantId);
}
