package fr.rhofir.theses.domain;

import java.time.LocalDate;
import javax.persistence.*;

@Entity
@Table(name = "changements_sujet")
public class ChangementSujet {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "doctorant_id")
    private Doctorant doctorant;

    @Column(name = "ancien_sujet")
    private String ancienSujet;

    @Column(name = "nouveau_sujet", nullable = false)
    private String nouveauSujet;

    private String motif;

    @Column(name = "date_changement", nullable = false)
    private LocalDate dateChangement = LocalDate.now();

    protected ChangementSujet() {
    }

    public ChangementSujet(Doctorant doctorant, String ancienSujet, String nouveauSujet, String motif) {
        this.doctorant = doctorant;
        this.ancienSujet = ancienSujet;
        this.nouveauSujet = nouveauSujet;
        this.motif = motif;
    }

    public Long getId() { return id; }
    public String getAncienSujet() { return ancienSujet; }
    public String getNouveauSujet() { return nouveauSujet; }
    public String getMotif() { return motif; }
    public LocalDate getDateChangement() { return dateChangement; }
}
