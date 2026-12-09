package fr.rhofir.theses.service;

import fr.rhofir.theses.domain.*;
import fr.rhofir.theses.repository.*;
import fr.rhofir.theses.web.Dtos.*;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional
public class DoctorantService {

    private final DoctorantRepository doctorants;
    private final EnseignantRepository enseignants;
    private final EquipeRepository equipes;
    private final InscriptionRepository inscriptions;
    private final ChangementSujetRepository changements;
    private final PublicationRepository publications;

    public DoctorantService(DoctorantRepository doctorants, EnseignantRepository enseignants, EquipeRepository equipes,
                            InscriptionRepository inscriptions, ChangementSujetRepository changements,
                            PublicationRepository publications) {
        this.doctorants = doctorants;
        this.enseignants = enseignants;
        this.equipes = equipes;
        this.inscriptions = inscriptions;
        this.changements = changements;
        this.publications = publications;
    }

    private ResponseStatusException introuvable(String quoi) {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, quoi + " introuvable");
    }

    private Doctorant trouver(Long id) {
        return doctorants.findById(id).orElseThrow(() -> introuvable("Doctorant"));
    }

    @Transactional(readOnly = true)
    public List<DoctorantResume> lister(String q, StatutDoctorant statut, Long equipeId) {
        String recherche = q == null ? "" : q.trim().toLowerCase();
        return doctorants.findAllByOrderByNomAscPrenomAsc().stream()
                .filter(d -> statut == null || d.getStatut() == statut)
                .filter(d -> equipeId == null || (d.getEquipe() != null && d.getEquipe().getId().equals(equipeId)))
                .filter(d -> recherche.isEmpty()
                        || (d.getNom() + " " + d.getPrenom() + " " + d.getEmail() + " " + (d.getSujet() == null ? "" : d.getSujet()))
                        .toLowerCase().contains(recherche))
                .map(DoctorantResume::new)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public DoctorantDetail detail(Long id) {
        return versDetail(trouver(id));
    }

    @Transactional(readOnly = true)
    public DoctorantDetail moi(String email) {
        return versDetail(doctorants.findByEmail(email).orElseThrow(() -> introuvable("Dossier doctorant")));
    }

    private DoctorantDetail versDetail(Doctorant d) {
        return new DoctorantDetail(d,
                inscriptions.findByDoctorantIdOrderByAnneeUniversitaire(d.getId()).stream()
                        .map(InscriptionReponse::new).collect(Collectors.toList()),
                changements.findByDoctorantIdOrderByDateChangementDesc(d.getId()).stream()
                        .map(ChangementSujetReponse::new).collect(Collectors.toList()),
                publications.findByDoctorantIdOrderByAnneeDesc(d.getId()).stream()
                        .map(PublicationReponse::new).collect(Collectors.toList()));
    }

    public DoctorantDetail creer(DoctorantRequest req) {
        String email = req.email.trim().toLowerCase();
        if (doctorants.existsByEmail(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Un doctorant avec cet email existe déjà");
        }
        Doctorant d = new Doctorant(req.nom, req.prenom, email, req.sujet);
        d.modifier(req.nom, req.prenom, email, req.sujet, encadrant(req.encadrantId), equipe(req.equipeId));
        return versDetail(doctorants.save(d));
    }

    public DoctorantDetail modifier(Long id, DoctorantRequest req) {
        Doctorant d = trouver(id);
        d.modifier(req.nom, req.prenom, req.email.trim().toLowerCase(), req.sujet, encadrant(req.encadrantId), equipe(req.equipeId));
        return versDetail(d);
    }

    private Enseignant encadrant(Long id) {
        return id == null ? null : enseignants.findById(id).orElseThrow(() -> introuvable("Encadrant"));
    }

    private Equipe equipe(Long id) {
        return id == null ? null : equipes.findById(id).orElseThrow(() -> introuvable("Équipe"));
    }

    public DoctorantDetail changerStatut(Long id, StatutDoctorant cible) {
        Doctorant d = trouver(id);
        if (!d.getStatut().peutPasserA(cible)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Passage impossible de " + d.getStatut() + " à " + cible);
        }
        if (d.getStatut() == StatutDoctorant.CANDIDAT && cible == StatutDoctorant.INSCRIT) {
            if (d.getEncadrant() == null) {
                throw new ResponseStatusException(HttpStatus.CONFLICT, "Un encadrant est nécessaire pour inscrire le candidat");
            }
            String annee = AnneeUniversitaire.courante(LocalDate.now());
            d.setAnneePremiereInscription(AnneeUniversitaire.anneeDebut(annee));
            inscriptions.save(new Inscription(d, annee));
        }
        d.changerStatut(cible);
        return versDetail(d);
    }

    public DoctorantDetail inscrire(Long id, String anneeDemandee) {
        Doctorant d = trouver(id);
        if (d.getStatut() != StatutDoctorant.INSCRIT) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Seul un doctorant inscrit peut se réinscrire");
        }
        String annee = anneeDemandee == null || anneeDemandee.isBlank()
                ? AnneeUniversitaire.courante(LocalDate.now()) : anneeDemandee.trim();
        if (!AnneeUniversitaire.valide(annee)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Année universitaire invalide (exemple : 2026-2027)");
        }
        if (inscriptions.findByDoctorantIdAndAnneeUniversitaire(id, annee).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Déjà inscrit pour " + annee);
        }
        inscriptions.save(new Inscription(d, annee));
        return versDetail(d);
    }

    public DoctorantDetail changerSujet(Long id, ChangementSujetRequest req) {
        Doctorant d = trouver(id);
        if (d.getStatut() != StatutDoctorant.INSCRIT) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Le sujet ne se change que pour un doctorant inscrit");
        }
        changements.save(new ChangementSujet(d, d.getSujet(), req.nouveauSujet, req.motif));
        d.setSujet(req.nouveauSujet);
        return versDetail(d);
    }

    public PublicationReponse ajouterPublication(Long id, PublicationRequest req) {
        Doctorant d = trouver(id);
        return new PublicationReponse(publications.save(new Publication(d, req.titre, req.type, req.support, req.annee)));
    }

    public PublicationReponse ajouterPublicationPour(String email, PublicationRequest req) {
        Doctorant d = doctorants.findByEmail(email).orElseThrow(() -> introuvable("Dossier doctorant"));
        return new PublicationReponse(publications.save(new Publication(d, req.titre, req.type, req.support, req.annee)));
    }

    public void supprimerPublication(Long doctorantId, Long publicationId) {
        Publication p = publications.findById(publicationId).orElseThrow(() -> introuvable("Publication"));
        if (!p.getDoctorant().getId().equals(doctorantId)) {
            throw introuvable("Publication");
        }
        publications.delete(p);
    }

    @Transactional(readOnly = true)
    public byte[] attestation(Long id, String annee) {
        Doctorant d = trouver(id);
        Inscription inscription = inscriptions.findByDoctorantIdAndAnneeUniversitaire(id, annee)
                .orElseThrow(() -> introuvable("Inscription " + annee));
        return AttestationPdf.generer(d, inscription);
    }

    @Transactional(readOnly = true)
    public String exporterCsv() {
        StringBuilder sb = new StringBuilder("nom;prenom;email;sujet;statut;equipe;encadrant\n");
        for (Doctorant d : doctorants.findAllByOrderByNomAscPrenomAsc()) {
            sb.append(String.join(";",
                    champ(d.getNom()), champ(d.getPrenom()), champ(d.getEmail()), champ(d.getSujet()),
                    d.getStatut().name(),
                    champ(d.getEquipe() == null ? "" : d.getEquipe().getNom()),
                    champ(d.getEncadrant() == null ? "" : d.getEncadrant().nomComplet()))).append('\n');
        }
        return sb.toString();
    }

    private static String champ(String valeur) {
        return valeur == null ? "" : valeur.replace(";", ",").replace("\n", " ");
    }

    /** Importe des candidats depuis un CSV "nom;prenom;email;sujet". Les emails déjà connus sont ignorés. */
    public ImportReponse importerCsv(String csv) {
        int importes = 0;
        int ignores = 0;
        String[] lignes = csv.split("\\r?\\n");
        for (int i = 0; i < lignes.length; i++) {
            String ligne = lignes[i].trim();
            if (ligne.isEmpty() || (i == 0 && ligne.toLowerCase().startsWith("nom;"))) {
                continue;
            }
            String[] c = ligne.split(";", -1);
            if (c.length < 3 || c[0].isBlank() || c[1].isBlank() || !c[2].contains("@")
                    || doctorants.existsByEmail(c[2].trim().toLowerCase())) {
                ignores++;
                continue;
            }
            doctorants.save(new Doctorant(c[0].trim(), c[1].trim(), c[2].trim().toLowerCase(), c.length > 3 ? c[3].trim() : null));
            importes++;
        }
        return new ImportReponse(importes, ignores);
    }

    @Transactional(readOnly = true)
    public Statistiques statistiques() {
        List<Doctorant> tous = doctorants.findAll();
        List<Publication> pubs = publications.findAll();
        Statistiques s = new Statistiques();
        s.totalDoctorants = tous.size();
        s.totalPublications = pubs.size();
        s.parStatut = new TreeMap<>(tous.stream().collect(Collectors.groupingBy(d -> d.getStatut().name(), Collectors.counting())));
        s.parEquipe = new TreeMap<>(tous.stream().filter(d -> d.getEquipe() != null)
                .collect(Collectors.groupingBy(d -> d.getEquipe().getNom(), Collectors.counting())));
        s.parAnneeInscription = new TreeMap<>(tous.stream().filter(d -> d.getAnneePremiereInscription() != null)
                .collect(Collectors.groupingBy(d -> String.valueOf(d.getAnneePremiereInscription()), Collectors.counting())));
        s.publicationsParAnnee = new TreeMap<>(pubs.stream()
                .collect(Collectors.groupingBy(p -> String.valueOf(p.getAnnee()), Collectors.counting())));
        return s;
    }
}
