package fr.rhofir.theses.web;

import fr.rhofir.theses.service.StructureService;
import fr.rhofir.theses.web.Dtos.*;
import java.util.List;
import javax.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class StructureController {

    private final StructureService structure;

    public StructureController(StructureService structure) {
        this.structure = structure;
    }

    @GetMapping("/laboratoires")
    public List<LaboratoireReponse> laboratoires() {
        return structure.laboratoires();
    }

    @PostMapping("/laboratoires")
    @ResponseStatus(HttpStatus.CREATED)
    public LaboratoireReponse creerLaboratoire(@Valid @RequestBody LaboratoireRequest req) {
        return structure.creerLaboratoire(req);
    }

    @GetMapping("/equipes")
    public List<EquipeReponse> equipes() {
        return structure.equipes();
    }

    @PostMapping("/equipes")
    @ResponseStatus(HttpStatus.CREATED)
    public EquipeReponse creerEquipe(@Valid @RequestBody EquipeRequest req) {
        return structure.creerEquipe(req);
    }

    @GetMapping("/enseignants")
    public List<EnseignantReponse> enseignants() {
        return structure.enseignants();
    }

    @PostMapping("/enseignants")
    @ResponseStatus(HttpStatus.CREATED)
    public EnseignantReponse creerEnseignant(@Valid @RequestBody EnseignantRequest req) {
        return structure.creerEnseignant(req);
    }
}
