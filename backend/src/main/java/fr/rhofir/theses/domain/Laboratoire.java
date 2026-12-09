package fr.rhofir.theses.domain;

import javax.persistence.*;

@Entity
@Table(name = "laboratoires")
public class Laboratoire {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String code;

    @Column(nullable = false)
    private String nom;

    protected Laboratoire() {
    }

    public Laboratoire(String code, String nom) {
        this.code = code;
        this.nom = nom;
    }

    public Long getId() { return id; }
    public String getCode() { return code; }
    public String getNom() { return nom; }
}
