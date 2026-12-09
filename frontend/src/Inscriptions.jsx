import { useMemo, useState } from 'react'
import * as api from './api.js'
import { chargerDossiers, nomComplet, useChargement } from './donnees.js'
import { anneeCourante } from './libelles.js'
import { BadgeStatut, BoiteChiffre, Carte, TableauDonnees } from './ui.jsx'

export default function Inscriptions({ onErreur }) {
  const [dossiers] = useChargement(chargerDossiers, onErreur)
  const [annee, setAnnee] = useState('')

  const lignes = useMemo(
    () =>
      (dossiers || []).flatMap((d) =>
        d.inscriptions.map((i) => ({ id: `${d.id}-${i.id}`, doctorantId: d.id, nom: nomComplet(d), statut: d.statut, annee: i.anneeUniversitaire, date: i.dateInscription })),
      ),
    [dossiers],
  )
  if (!dossiers) return <p className="chargement">Chargement…</p>

  const annees = [...new Set(lignes.map((l) => l.annee))].sort().reverse()
  const filtrees = annee ? lignes.filter((l) => l.annee === annee) : lignes
  const courante = anneeCourante()
  const sansInscription = dossiers.filter((d) => d.statut === 'INSCRIT' && !d.inscriptions.some((i) => i.anneeUniversitaire === courante))

  const colonnes = [
    { cle: 'nom', titre: 'Doctorant', rendu: (l) => <strong>{l.nom}</strong> },
    { cle: 'annee', titre: 'Année universitaire' },
    { cle: 'date', titre: "Date d'inscription" },
    { cle: 'statut', titre: 'Statut actuel', rendu: (l) => <BadgeStatut statut={l.statut} /> },
    {
      cle: 'attestation',
      titre: 'Attestation',
      tri: false,
      texte: () => '',
      rendu: (l) => (
        <button className="secondaire petit" onClick={() => api.ouvrirAttestation(l.doctorantId, l.annee).catch((e) => onErreur(e.message))}>
          PDF
        </button>
      ),
    },
  ]

  return (
    <section>
      <div className="chiffres">
        <BoiteChiffre valeur={lignes.length} libelle="Inscriptions enregistrées" couleur="primaire" icone="calendrier" />
        <BoiteChiffre valeur={lignes.filter((l) => l.annee === courante).length} libelle={`Inscrits en ${courante}`} couleur="succes" icone="groupe" />
        <BoiteChiffre valeur={sansInscription.length} libelle={`À inscrire pour ${courante}`} couleur="alerte" icone="fichier" />
      </div>
      <Carte titre="Inscriptions annuelles" couleur="primaire">
        <TableauDonnees
          colonnes={colonnes}
          lignes={filtrees}
          vide="Aucune inscription."
          outils={
            <select aria-label="Filtrer par année" value={annee} onChange={(e) => setAnnee(e.target.value)}>
              <option value="">Toutes les années</option>
              {annees.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          }
        />
      </Carte>
      {sansInscription.length > 0 && (
        <Carte titre={`À inscrire pour ${courante}`} couleur="alerte">
          <ul className="liste-simple">
            {sansInscription.map((d) => (
              <li key={d.id}>
                <span>{nomComplet(d)}</span>
                <span className="aide">{d.equipe || 'sans équipe'}</span>
              </li>
            ))}
          </ul>
          <p className="aide">Ouvrez le dossier depuis la liste des doctorants pour enregistrer l'inscription.</p>
        </Carte>
      )}
    </section>
  )
}
