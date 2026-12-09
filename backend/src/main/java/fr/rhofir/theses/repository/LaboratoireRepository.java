package fr.rhofir.theses.repository;

import fr.rhofir.theses.domain.Laboratoire;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LaboratoireRepository extends JpaRepository<Laboratoire, Long> {
    List<Laboratoire> findAllByOrderByCode();

    boolean existsByCode(String code);
}
