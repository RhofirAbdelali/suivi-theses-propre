package fr.rhofir.theses.service;

import com.lowagie.text.Document;
import com.lowagie.text.DocumentException;
import com.lowagie.text.Element;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.Paragraph;
import fr.rhofir.theses.domain.Doctorant;
import fr.rhofir.theses.domain.Inscription;
import java.io.ByteArrayOutputStream;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

public final class AttestationPdf {

    private AttestationPdf() {
    }

    public static byte[] generer(Doctorant d, Inscription inscription) {
        ByteArrayOutputStream sortie = new ByteArrayOutputStream();
        Document doc = new Document();
        try {
            com.lowagie.text.pdf.PdfWriter.getInstance(doc, sortie);
            doc.open();
            Font titre = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 20);
            Font texte = FontFactory.getFont(FontFactory.HELVETICA, 12);
            Paragraph p = new Paragraph("Attestation d'inscription en doctorat", titre);
            p.setAlignment(Element.ALIGN_CENTER);
            p.setSpacingAfter(30);
            doc.add(p);
            doc.add(new Paragraph("École doctorale (données de démonstration)", texte));
            doc.add(new Paragraph(" "));
            doc.add(new Paragraph("Il est certifié que " + d.getPrenom() + " " + d.getNom()
                    + " est inscrit(e) en doctorat pour l'année universitaire " + inscription.getAnneeUniversitaire() + ".", texte));
            doc.add(new Paragraph(" "));
            doc.add(new Paragraph("Sujet de thèse : " + (d.getSujet() == null ? "non renseigné" : d.getSujet()), texte));
            doc.add(new Paragraph("Encadrant : " + (d.getEncadrant() == null ? "non affecté" : d.getEncadrant().nomComplet()), texte));
            doc.add(new Paragraph("Équipe : " + (d.getEquipe() == null ? "non affectée" : d.getEquipe().getNom()), texte));
            doc.add(new Paragraph(" "));
            String date = LocalDate.now().format(DateTimeFormatter.ofPattern("d MMMM yyyy", Locale.FRENCH));
            doc.add(new Paragraph("Délivrée le " + date + ".", texte));
        } catch (DocumentException e) {
            throw new IllegalStateException("Génération du PDF impossible", e);
        } finally {
            doc.close();
        }
        return sortie.toByteArray();
    }
}
