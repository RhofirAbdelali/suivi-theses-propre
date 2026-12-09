package fr.rhofir.theses.service;

import fr.rhofir.theses.domain.*;
import fr.rhofir.theses.repository.*;
import fr.rhofir.theses.web.Dtos.*;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

/** Laboratoires, équipes et enseignants. */
@Service
@Transactional
public class StructureService {

    private final LaboratoireRepository laboratoires;
    private final EquipeRepository equipes;
    private final EnseignantRepository enseignants;

    public StructureService(LaboratoireRepository laboratoires, EquipeRepository equipes, EnseignantRepository enseignants) {
        this.laboratoires = laboratoires;
        this.equipes = equipes;
        this.enseignants = enseignants;
    }

    @Transactional(readOnly = true)
    public List<LaboratoireReponse> laboratoires() {
        return laboratoires.findAllByOrderByCode().stream()
                .map(l -> new LaboratoireReponse(l, equipes.countByLaboratoireId(l.getId())))
                .collect(Collectors.toList());
    }

    public LaboratoireReponse creerLaboratoire(LaboratoireRequest req) {
        String code = req.code.trim().toUpperCase();
        if (laboratoires.existsByCode(code)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ce code de laboratoire existe déjà");
        }
        return new LaboratoireReponse(laboratoires.save(new Laboratoire(code, req.nom)), 0);
    }

    @Transactional(readOnly = true)
    public List<EquipeReponse> equipes() {
        return equipes.findAllByOrderByNom().stream()
                .map(e -> new EquipeReponse(e, enseignants.countByEquipeId(e.getId())))
                .collect(Collectors.toList());
    }

    public EquipeReponse creerEquipe(EquipeRequest req) {
        Laboratoire labo = laboratoires.findById(req.laboratoireId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Laboratoire introuvable"));
        return new EquipeReponse(equipes.save(new Equipe(req.nom, labo)), 0);
    }

    @Transactional(readOnly = true)
    public List<EnseignantReponse> enseignants() {
        return enseignants.findAllByOrderByNom().stream().map(EnseignantReponse::new).collect(Collectors.toList());
    }

    public EnseignantReponse creerEnseignant(EnseignantRequest req) {
        if (enseignants.existsByEmail(req.email.trim().toLowerCase())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Cet email d'enseignant existe déjà");
        }
        Equipe equipe = req.equipeId == null ? null : equipes.findById(req.equipeId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Équipe introuvable"));
        Enseignant e = new Enseignant(req.nom, req.prenom, req.email.trim().toLowerCase(), req.grade, equipe);
        return new EnseignantReponse(enseignants.save(e));
    }
}
