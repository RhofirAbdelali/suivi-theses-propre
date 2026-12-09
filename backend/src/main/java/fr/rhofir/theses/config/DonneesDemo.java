package fr.rhofir.theses.config;

import fr.rhofir.theses.domain.*;
import fr.rhofir.theses.repository.*;
import java.time.LocalDate;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/** Jeu de données fictif, chargé uniquement avec le profil "demo". */
@Component
@Profile("demo")
public class DonneesDemo implements CommandLineRunner {

    private final UtilisateurRepository utilisateurs;
    private final LaboratoireRepository laboratoires;
    private final EquipeRepository equipes;
    private final EnseignantRepository enseignants;
    private final DoctorantRepository doctorants;
    private final InscriptionRepository inscriptions;
    private final PublicationRepository publications;
    private final PasswordEncoder encodeur;

    public DonneesDemo(UtilisateurRepository utilisateurs, LaboratoireRepository laboratoires, EquipeRepository equipes,
                       EnseignantRepository enseignants, DoctorantRepository doctorants,
                       InscriptionRepository inscriptions, PublicationRepository publications, PasswordEncoder encodeur) {
        this.utilisateurs = utilisateurs;
        this.laboratoires = laboratoires;
        this.equipes = equipes;
        this.enseignants = enseignants;
        this.doctorants = doctorants;
        this.inscriptions = inscriptions;
        this.publications = publications;
        this.encodeur = encodeur;
    }

    @Override
    public void run(String... args) {
        if (utilisateurs.count() > 0) {
            return;
        }
        utilisateurs.save(new Utilisateur("admin@demo.test", encodeur.encode("Admin123!"), "Administration (démo)", Role.ADMIN));
        utilisateurs.save(new Utilisateur("encadrant@demo.test", encodeur.encode("Encadrant123!"), "Encadrant (démo)", Role.ENCADRANT));
        utilisateurs.save(new Utilisateur("doctorant@demo.test", encodeur.encode("Doctorant123!"), "Doctorant (démo)", Role.DOCTORANT));

        Laboratoire info = laboratoires.save(new Laboratoire("LAB-INFO", "Informatique et modélisation"));
        Laboratoire env = laboratoires.save(new Laboratoire("LAB-ENV", "Environnement et énergie"));
        Laboratoire mat = laboratoires.save(new Laboratoire("LAB-MAT", "Matériaux et procédés"));

        Equipe reseaux = equipes.save(new Equipe("Réseaux et systèmes distribués", info));
        Equipe donnees = equipes.save(new Equipe("Données et aide à la décision", info));
        Equipe energie = equipes.save(new Equipe("Énergies renouvelables", env));
        Equipe eau = equipes.save(new Equipe("Eau et sols", env));
        Equipe nano = equipes.save(new Equipe("Nanomatériaux", mat));

        Enseignant e1 = enseignants.save(new Enseignant("Lambert", "Claire", "c.lambert@demo.test", "Professeur", reseaux));
        Enseignant e2 = enseignants.save(new Enseignant("Moreau", "Paul", "p.moreau@demo.test", "Professeur", donnees));
        Enseignant e3 = enseignants.save(new Enseignant("Fontaine", "Nadia", "n.fontaine@demo.test", "Maître de conférences", energie));
        Enseignant e4 = enseignants.save(new Enseignant("Girard", "Hugo", "h.girard@demo.test", "Professeur", eau));
        Enseignant e5 = enseignants.save(new Enseignant("Roche", "Léa", "l.roche@demo.test", "Maître de conférences", nano));

        int an = Integer.parseInt(AnneeUniversitaire.courante(LocalDate.now()).substring(0, 4));
        doctorant("Dupuis", "Camille", "doctorant@demo.test", "Optimisation de l'ordonnancement dans les réseaux 5G", e1, reseaux, an - 1, StatutDoctorant.INSCRIT);
        doctorant("Bernard", "Louis", "l.bernard@demo.test", "Prévision de la demande par apprentissage automatique", e2, donnees, an - 2, StatutDoctorant.INSCRIT);
        doctorant("Petit", "Sara", "s.petit@demo.test", "Stockage d'énergie pour les micro-réseaux solaires", e3, energie, an, StatutDoctorant.INSCRIT);
        doctorant("Robin", "Yanis", "y.robin@demo.test", "Dépollution des sols par des procédés biologiques", e4, eau, an - 3, StatutDoctorant.SOUTENU);
        doctorant("Fabre", "Inès", "i.fabre@demo.test", "Synthèse de nanoparticules pour la catalyse", e5, nano, an - 2, StatutDoctorant.RETRAIT_PROVISOIRE);
        doctorant("Chevalier", "Noé", "n.chevalier@demo.test", "Sécurité des objets connectés", e1, reseaux, an - 4, StatutDoctorant.RETRAIT_DEFINITIF);
        doctorant("Marchand", "Emma", "e.marchand@demo.test", "Détection d'anomalies dans les séries temporelles", e2, donnees, an - 1, StatutDoctorant.INSCRIT);
        for (String[] c : new String[][] {
                {"Colin", "Adam", "a.colin@demo.test", "Gestion de l'eau d'irrigation par capteurs"},
                {"Leroy", "Jade", "j.leroy@demo.test", "Matériaux composites biosourcés"},
                {"Vidal", "Tom", "t.vidal@demo.test", "Cache distribué pour applications web"}}) {
            Doctorant d = new Doctorant(c[0], c[1], c[2], c[3]);
            doctorants.save(d);
        }

        Doctorant camille = doctorants.findByEmail("doctorant@demo.test").orElseThrow();
        publications.save(new Publication(camille, "Ordonnancement adaptatif pour la 5G", TypePublication.ARTICLE, "Revue des réseaux (démo)", an));
        publications.save(new Publication(camille, "Résultats préliminaires sur la latence", TypePublication.COMMUNICATION, "Conférence démo", an - 1));
        Doctorant louis = doctorants.findByEmail("l.bernard@demo.test").orElseThrow();
        publications.save(new Publication(louis, "Prévision de charge par réseaux récurrents", TypePublication.ARTICLE, "Journal de l'IA (démo)", an - 1));
        publications.save(new Publication(louis, "Comparaison de modèles de prévision", TypePublication.COMMUNICATION, "Conférence démo", an));
        publications.save(new Publication(louis, "Méthode de sélection de variables", TypePublication.BREVET, "Dépôt démo", an));
        Doctorant yanis = doctorants.findByEmail("y.robin@demo.test").orElseThrow();
        publications.save(new Publication(yanis, "Bioremédiation des sols pollués", TypePublication.ARTICLE, "Revue environnement (démo)", an - 2));
    }

    private void doctorant(String nom, String prenom, String email, String sujet, Enseignant enc, Equipe eq,
                           int anneePremiere, StatutDoctorant statut) {
        Doctorant d = new Doctorant(nom, prenom, email, sujet);
        d.modifier(nom, prenom, email, sujet, enc, eq);
        d.setAnneePremiereInscription(anneePremiere);
        d.setDateCandidature(LocalDate.of(anneePremiere, 7, 1));
        d.changerStatut(statut);
        d = doctorants.save(d);
        for (int a = anneePremiere; a <= Integer.parseInt(AnneeUniversitaire.courante(LocalDate.now()).substring(0, 4)); a++) {
            if (statut == StatutDoctorant.RETRAIT_DEFINITIF && a > anneePremiere + 1) {
                break;
            }
            inscriptions.save(new Inscription(d, a + "-" + (a + 1)));
        }
    }
}
