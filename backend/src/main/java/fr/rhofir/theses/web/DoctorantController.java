package fr.rhofir.theses.web;

import fr.rhofir.theses.domain.StatutDoctorant;
import fr.rhofir.theses.service.DoctorantService;
import fr.rhofir.theses.web.Dtos.*;
import java.nio.charset.StandardCharsets;
import java.util.List;
import javax.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class DoctorantController {

    private final DoctorantService service;

    public DoctorantController(DoctorantService service) {
        this.service = service;
    }

    @GetMapping("/doctorants")
    public List<DoctorantResume> lister(@RequestParam(required = false) String q,
                                        @RequestParam(required = false) StatutDoctorant statut,
                                        @RequestParam(required = false) Long equipeId) {
        return service.lister(q, statut, equipeId);
    }

    @GetMapping("/doctorants/{id}")
    public DoctorantDetail detail(@PathVariable Long id) {
        return service.detail(id);
    }

    @PostMapping("/doctorants")
    @ResponseStatus(HttpStatus.CREATED)
    public DoctorantDetail creer(@Valid @RequestBody DoctorantRequest req) {
        return service.creer(req);
    }

    @PutMapping("/doctorants/{id}")
    public DoctorantDetail modifier(@PathVariable Long id, @Valid @RequestBody DoctorantRequest req) {
        return service.modifier(id, req);
    }

    @PostMapping("/doctorants/{id}/statut")
    public DoctorantDetail statut(@PathVariable Long id, @Valid @RequestBody StatutRequest req) {
        return service.changerStatut(id, req.statut);
    }

    @PostMapping("/doctorants/{id}/inscriptions")
    @ResponseStatus(HttpStatus.CREATED)
    public DoctorantDetail inscrire(@PathVariable Long id, @RequestBody(required = false) InscriptionRequest req) {
        return service.inscrire(id, req == null ? null : req.anneeUniversitaire);
    }

    @PostMapping("/doctorants/{id}/changement-sujet")
    public DoctorantDetail changerSujet(@PathVariable Long id, @Valid @RequestBody ChangementSujetRequest req) {
        return service.changerSujet(id, req);
    }

    @PostMapping("/doctorants/{id}/publications")
    @ResponseStatus(HttpStatus.CREATED)
    public PublicationReponse publier(@PathVariable Long id, @Valid @RequestBody PublicationRequest req) {
        return service.ajouterPublication(id, req);
    }

    @DeleteMapping("/doctorants/{id}/publications/{publicationId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimerPublication(@PathVariable Long id, @PathVariable Long publicationId) {
        service.supprimerPublication(id, publicationId);
    }

    @GetMapping("/doctorants/{id}/attestation")
    public ResponseEntity<byte[]> attestation(@PathVariable Long id, @RequestParam String annee) {
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=attestation-" + annee + ".pdf")
                .body(service.attestation(id, annee));
    }

    @GetMapping(value = "/doctorants/export", produces = "text/csv")
    public ResponseEntity<byte[]> exporter() {
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=doctorants.csv")
                .body(service.exporterCsv().getBytes(StandardCharsets.UTF_8));
    }

    @PostMapping(value = "/doctorants/import", consumes = MediaType.TEXT_PLAIN_VALUE)
    public ImportReponse importer(@RequestBody String csv) {
        return service.importerCsv(csv);
    }

    @GetMapping("/statistiques")
    public Statistiques statistiques() {
        return service.statistiques();
    }

    /** Espace du doctorant connecté : son propre dossier uniquement. */
    @GetMapping("/moi")
    public DoctorantDetail moi(Authentication auth) {
        return service.moi(auth.getName());
    }

    @PostMapping("/moi/publications")
    @ResponseStatus(HttpStatus.CREATED)
    public PublicationReponse publierMoi(Authentication auth, @Valid @RequestBody PublicationRequest req) {
        return service.ajouterPublicationPour(auth.getName(), req);
    }
}
