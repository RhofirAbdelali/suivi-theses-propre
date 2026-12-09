package fr.rhofir.theses.domain;

import java.time.LocalDate;
import javax.persistence.*;

@Entity
@Table(name = "doctorants")
public class Doctorant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nom;

    @Column(nullable = false)
    private String prenom;

    @Column(nullable = false, unique = true)
    private String email;

    private String sujet;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatutDoctorant statut = StatutDoctorant.CANDIDAT;

    @ManyToOne
    @JoinColumn(name = "encadrant_id")
    private Enseignant encadrant;

    @ManyToOne
    @JoinColumn(name = "equipe_id")
    private Equipe equipe;

    @Column(name = "date_candidature", nullable = false)
    private LocalDate dateCandidature = LocalDate.now();

    @Column(name = "annee_premiere_inscription")
    private Integer anneePremiereInscription;

    protected Doctorant() {
    }

    public Doctorant(String nom, String prenom, String email, String sujet) {
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
        this.sujet = sujet;
    }

    public void modifier(String nom, String prenom, String email, String sujet, Enseignant encadrant, Equipe equipe) {
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
        this.sujet = sujet;
        this.encadrant = encadrant;
        this.equipe = equipe;
    }

    public void changerStatut(StatutDoctorant statut) {
        this.statut = statut;
    }

    public void setSujet(String sujet) { this.sujet = sujet; }
    public void setAnneePremiereInscription(Integer annee) { this.anneePremiereInscription = annee; }
    public void setDateCandidature(LocalDate date) { this.dateCandidature = date; }

    public Long getId() { return id; }
    public String getNom() { return nom; }
    public String getPrenom() { return prenom; }
    public String getEmail() { return email; }
    public String getSujet() { return sujet; }
    public StatutDoctorant getStatut() { return statut; }
    public Enseignant getEncadrant() { return encadrant; }
    public Equipe getEquipe() { return equipe; }
    public LocalDate getDateCandidature() { return dateCandidature; }
    public Integer getAnneePremiereInscription() { return anneePremiereInscription; }
}
