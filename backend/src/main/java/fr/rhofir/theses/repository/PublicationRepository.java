package fr.rhofir.theses.repository;

import fr.rhofir.theses.domain.Publication;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PublicationRepository extends JpaRepository<Publication, Long> {
    List<Publication> findByDoctorantIdOrderByAnneeDesc(Long doctorantId);
}
