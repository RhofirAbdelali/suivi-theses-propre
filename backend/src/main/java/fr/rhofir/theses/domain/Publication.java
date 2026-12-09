package fr.rhofir.theses.domain;

import javax.persistence.*;

@Entity
@Table(name = "publications")
public class Publication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "doctorant_id")
    private Doctorant doctorant;

    @Column(nullable = false)
    private String titre;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TypePublication type;

    private String support;

    @Column(nullable = false)
    private int annee;

    protected Publication() {
    }

    public Publication(Doctorant doctorant, String titre, TypePublication type, String support, int annee) {
        this.doctorant = doctorant;
        this.titre = titre;
        this.type = type;
        this.support = support;
        this.annee = annee;
    }

    public Long getId() { return id; }
    public Doctorant getDoctorant() { return doctorant; }
    public String getTitre() { return titre; }
    public TypePublication getType() { return type; }
    public String getSupport() { return support; }
    public int getAnnee() { return annee; }
}
