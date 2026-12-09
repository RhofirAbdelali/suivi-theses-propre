package fr.rhofir.theses.repository;

import fr.rhofir.theses.domain.Enseignant;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnseignantRepository extends JpaRepository<Enseignant, Long> {
    List<Enseignant> findAllByOrderByNom();

    long countByEquipeId(Long equipeId);

    boolean existsByEmail(String email);
}
