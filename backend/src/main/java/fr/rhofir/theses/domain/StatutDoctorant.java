package fr.rhofir.theses.domain;

import java.util.EnumSet;
import java.util.Set;

public enum StatutDoctorant {
    CANDIDAT, INSCRIT, RETRAIT_PROVISOIRE, RETRAIT_DEFINITIF, SOUTENU, REFUSE;

    /** Transitions autorisées : le workflow du dossier d'un doctorant. */
    public Set<StatutDoctorant> suivants() {
        switch (this) {
            case CANDIDAT:
                return EnumSet.of(INSCRIT, REFUSE);
            case INSCRIT:
                return EnumSet.of(SOUTENU, RETRAIT_PROVISOIRE, RETRAIT_DEFINITIF);
            case RETRAIT_PROVISOIRE:
                return EnumSet.of(INSCRIT, RETRAIT_DEFINITIF);
            default:
                return EnumSet.noneOf(StatutDoctorant.class);
        }
    }

    public boolean peutPasserA(StatutDoctorant cible) {
        return suivants().contains(cible);
    }
}
