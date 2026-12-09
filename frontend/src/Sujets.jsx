import { useMemo } from 'react'
import { chargerDossiers, nomComplet, useChargement } from './donnees.js'
import { BoiteChiffre, Carte, TableauDonnees } from './ui.jsx'

export default function Sujets({ onErreur }) {
  const [dossiers] = useChargement(chargerDossiers, onErreur)
  const lignes = useMemo(
    () =>
      (dossiers || []).flatMap((d) =>
        d.changementsSujet.map((c, i) => ({ id: `${d.id}-${i}`, nom: nomComplet(d), date: c.dateChangement, ancien: c.ancienSujet, nouveau: c.nouveauSujet, motif: c.motif || '' })),
      ),
    [dossiers],
  )
  if (!dossiers) return <p className="chargement">Chargement…</p>
  const colonnes = [
    { cle: 'date', titre: 'Date' },
    { cle: 'nom', titre: 'Doctorant', rendu: (l) => <strong>{l.nom}</strong> },
    { cle: 'ancien', titre: 'Ancien sujet' },
    { cle: 'nouveau', titre: 'Nouveau sujet' },
    { cle: 'motif', titre: 'Motif' },
  ]
  return (
    <section>
      <div className="chiffres">
        <BoiteChiffre valeur={lignes.length} libelle="Changements de sujet" couleur="violet" icone="edition" />
        <BoiteChiffre valeur={new Set(lignes.map((l) => l.nom)).size} libelle="Doctorants concernés" couleur="info" icone="groupe" />
      </div>
      <Carte titre="Historique des changements de sujet" couleur="violet">
        <TableauDonnees colonnes={colonnes} lignes={lignes} vide="Aucun changement de sujet enregistré." />
      </Carte>
      <p className="aide">Un changement s'enregistre depuis le dossier du doctorant (statut « Inscrit »), avec son motif.</p>
    </section>
  )
}
