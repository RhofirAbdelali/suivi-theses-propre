package fr.rhofir.theses.domain;

import javax.persistence.*;

@Entity
@Table(name = "equipes")
public class Equipe {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nom;

    @ManyToOne(optional = false)
    @JoinColumn(name = "laboratoire_id")
    private Laboratoire laboratoire;

    protected Equipe() {
    }

    public Equipe(String nom, Laboratoire laboratoire) {
        this.nom = nom;
        this.laboratoire = laboratoire;
    }

    public Long getId() { return id; }
    public String getNom() { return nom; }
    public Laboratoire getLaboratoire() { return laboratoire; }
}
