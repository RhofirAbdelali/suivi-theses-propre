package fr.rhofir.theses.domain;

import java.time.LocalDate;

public final class AnneeUniversitaire {

    private AnneeUniversitaire() {
    }

    /** De septembre à août : 2026-09-01 donne "2026-2027", 2027-03-01 donne aussi "2026-2027". */
    public static String courante(LocalDate date) {
        int debut = date.getMonthValue() >= 9 ? date.getYear() : date.getYear() - 1;
        return debut + "-" + (debut + 1);
    }

    public static int anneeDebut(String annee) {
        return Integer.parseInt(annee.substring(0, 4));
    }

    public static boolean valide(String annee) {
        return annee != null && annee.matches("\\d{4}-\\d{4}")
                && anneeDebut(annee) + 1 == Integer.parseInt(annee.substring(5));
    }
}
