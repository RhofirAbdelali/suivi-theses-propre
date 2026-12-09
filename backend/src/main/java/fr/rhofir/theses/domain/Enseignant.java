package fr.rhofir.theses.domain;

import javax.persistence.*;

@Entity
@Table(name = "enseignants")
public class Enseignant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nom;

    @Column(nullable = false)
    private String prenom;

    @Column(nullable = false, unique = true)
    private String email;

    private String grade;

    @ManyToOne
    @JoinColumn(name = "equipe_id")
    private Equipe equipe;

    protected Enseignant() {
    }

    public Enseignant(String nom, String prenom, String email, String grade, Equipe equipe) {
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
        this.grade = grade;
        this.equipe = equipe;
    }

    public String nomComplet() {
        return prenom + " " + nom;
    }

    public Long getId() { return id; }
    public String getNom() { return nom; }
    public String getPrenom() { return prenom; }
    public String getEmail() { return email; }
    public String getGrade() { return grade; }
    public Equipe getEquipe() { return equipe; }
}
