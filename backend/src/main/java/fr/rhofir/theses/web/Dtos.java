package fr.rhofir.theses.web;

import fr.rhofir.theses.domain.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import javax.validation.Valid;
import javax.validation.constraints.*;

/** Objets échangés avec l'API (entrées validées, sorties à plat). */
public final class Dtos {

    private Dtos() {
    }

    public static class ConnexionRequest {
        @NotBlank public String email;
        @NotBlank public String motDePasse;
    }

    public static class AuthReponse {
        public String token;
        public String email;
        public String nom;
        public Role role;

        public AuthReponse(String token, Utilisateur u) {
            this.token = token;
            this.email = u.getEmail();
            this.nom = u.getNom();
            this.role = u.getRole();
        }
    }

    public static class UtilisateurRequest {
        @NotBlank @Email public String email;
        @NotBlank @Size(min = 8, message = "Le mot de passe doit contenir au moins 8 caractères") public String motDePasse;
        @NotBlank public String nom;
        @NotNull public Role role;
    }

    public static class UtilisateurReponse {
        public Long id;
        public String email;
        public String nom;
        public Role role;

        public UtilisateurReponse(Utilisateur u) {
            this.id = u.getId();
            this.email = u.getEmail();
            this.nom = u.getNom();
            this.role = u.getRole();
        }
    }

    public static class LaboratoireRequest {
        @NotBlank public String code;
        @NotBlank public String nom;
    }

    public static class LaboratoireReponse {
        public Long id;
        public String code;
        public String nom;
        public long nbEquipes;

        public LaboratoireReponse(Laboratoire l, long nbEquipes) {
            this.id = l.getId();
            this.code = l.getCode();
            this.nom = l.getNom();
            this.nbEquipes = nbEquipes;
        }
    }

    public static class EquipeRequest {
        @NotBlank public String nom;
        @NotNull public Long laboratoireId;
    }

    public static class EquipeReponse {
        public Long id;
        public String nom;
        public Long laboratoireId;
        public String laboratoire;
        public long nbEnseignants;

        public EquipeReponse(Equipe e, long nbEnseignants) {
            this.id = e.getId();
            this.nom = e.getNom();
            this.laboratoireId = e.getLaboratoire().getId();
            this.laboratoire = e.getLaboratoire().getCode();
            this.nbEnseignants = nbEnseignants;
        }
    }

    public static class EnseignantRequest {
        @NotBlank public String nom;
        @NotBlank public String prenom;
        @NotBlank @Email public String email;
        public String grade;
        public Long equipeId;
    }

    public static class EnseignantReponse {
        public Long id;
        public String nom;
        public String prenom;
        public String email;
        public String grade;
        public Long equipeId;
        public String equipe;

        public EnseignantReponse(Enseignant e) {
            this.id = e.getId();
            this.nom = e.getNom();
            this.prenom = e.getPrenom();
            this.email = e.getEmail();
            this.grade = e.getGrade();
            this.equipeId = e.getEquipe() == null ? null : e.getEquipe().getId();
            this.equipe = e.getEquipe() == null ? null : e.getEquipe().getNom();
        }
    }

    public static class DoctorantRequest {
        @NotBlank public String nom;
        @NotBlank public String prenom;
        @NotBlank @Email public String email;
        public String sujet;
        public Long encadrantId;
        public Long equipeId;
    }

    public static class StatutRequest {
        @NotNull public StatutDoctorant statut;
    }

    public static class InscriptionRequest {
        public String anneeUniversitaire;
    }

    public static class ChangementSujetRequest {
        @NotBlank public String nouveauSujet;
        public String motif;
    }

    public static class PublicationRequest {
        @NotBlank public String titre;
        @NotNull public TypePublication type;
        public String support;
        @Min(1990) @Max(2100) public int annee;
    }

    public static class DoctorantResume {
        public Long id;
        public String nom;
        public String prenom;
        public String email;
        public String sujet;
        public StatutDoctorant statut;
        public String encadrant;
        public String equipe;
        public Integer anneePremiereInscription;

        public DoctorantResume(Doctorant d) {
            this.id = d.getId();
            this.nom = d.getNom();
            this.prenom = d.getPrenom();
            this.email = d.getEmail();
            this.sujet = d.getSujet();
            this.statut = d.getStatut();
            this.encadrant = d.getEncadrant() == null ? null : d.getEncadrant().nomComplet();
            this.equipe = d.getEquipe() == null ? null : d.getEquipe().getNom();
            this.anneePremiereInscription = d.getAnneePremiereInscription();
        }
    }

    public static class InscriptionReponse {
        public Long id;
        public String anneeUniversitaire;
        public LocalDate dateInscription;

        public InscriptionReponse(Inscription i) {
            this.id = i.getId();
            this.anneeUniversitaire = i.getAnneeUniversitaire();
            this.dateInscription = i.getDateInscription();
        }
    }

    public static class ChangementSujetReponse {
        public String ancienSujet;
        public String nouveauSujet;
        public String motif;
        public LocalDate dateChangement;

        public ChangementSujetReponse(ChangementSujet c) {
            this.ancienSujet = c.getAncienSujet();
            this.nouveauSujet = c.getNouveauSujet();
            this.motif = c.getMotif();
            this.dateChangement = c.getDateChangement();
        }
    }

    public static class PublicationReponse {
        public Long id;
        public String titre;
        public TypePublication type;
        public String support;
        public int annee;

        public PublicationReponse(Publication p) {
            this.id = p.getId();
            this.titre = p.getTitre();
            this.type = p.getType();
            this.support = p.getSupport();
            this.annee = p.getAnnee();
        }
    }

    public static class DoctorantDetail extends DoctorantResume {
        public String laboratoire;
        public LocalDate dateCandidature;
        public List<StatutDoctorant> statutsPossibles;
        public List<InscriptionReponse> inscriptions;
        public List<ChangementSujetReponse> changementsSujet;
        public List<PublicationReponse> publications;

        public DoctorantDetail(Doctorant d, List<InscriptionReponse> inscriptions,
                               List<ChangementSujetReponse> changements, List<PublicationReponse> publications) {
            super(d);
            this.laboratoire = d.getEquipe() == null ? null : d.getEquipe().getLaboratoire().getNom();
            this.dateCandidature = d.getDateCandidature();
            this.statutsPossibles = List.copyOf(d.getStatut().suivants());
            this.inscriptions = inscriptions;
            this.changementsSujet = changements;
            this.publications = publications;
        }
    }

    public static class ImportReponse {
        public int importes;
        public int ignores;

        public ImportReponse(int importes, int ignores) {
            this.importes = importes;
            this.ignores = ignores;
        }
    }

    public static class Statistiques {
        public long totalDoctorants;
        public long totalPublications;
        public Map<String, Long> parStatut;
        public Map<String, Long> parEquipe;
        public Map<String, Long> parAnneeInscription;
        public Map<String, Long> publicationsParAnnee;
    }
}
