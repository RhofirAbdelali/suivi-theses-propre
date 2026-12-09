package fr.rhofir.theses.repository;

import fr.rhofir.theses.domain.Equipe;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EquipeRepository extends JpaRepository<Equipe, Long> {
    List<Equipe> findAllByOrderByNom();

    long countByLaboratoireId(Long laboratoireId);
}
