package fr.rhofir.theses.domain;

import java.time.LocalDate;
import javax.persistence.*;

@Entity
@Table(name = "inscriptions")
public class Inscription {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "doctorant_id")
    private Doctorant doctorant;

    @Column(name = "annee_universitaire", nullable = false)
    private String anneeUniversitaire;

    @Column(name = "date_inscription", nullable = false)
    private LocalDate dateInscription = LocalDate.now();

    protected Inscription() {
    }

    public Inscription(Doctorant doctorant, String anneeUniversitaire) {
        this.doctorant = doctorant;
        this.anneeUniversitaire = anneeUniversitaire;
    }

    public Long getId() { return id; }
    public Doctorant getDoctorant() { return doctorant; }
    public String getAnneeUniversitaire() { return anneeUniversitaire; }
    public LocalDate getDateInscription() { return dateInscription; }
}
