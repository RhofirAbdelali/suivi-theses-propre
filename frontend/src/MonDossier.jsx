import { useCallback } from 'react'
import * as api from './api.js'
import Detail from './Detail.jsx'
import { useChargement } from './donnees.js'
import { Carte, TableauDonnees, Badge } from './ui.jsx'
import { TYPES_PUBLICATION } from './libelles.js'

export default function MonDossier({ role, onErreur, publicationsSeulement = false }) {
  const chargeur = useCallback(() => api.monDossier(), [])
  const [dossier, recharger] = useChargement(chargeur, onErreur)
  if (!dossier) return <p className="chargement">Chargement…</p>

  if (publicationsSeulement) {
    const colonnes = [
      { cle: 'titre', titre: 'Titre', rendu: (p) => <strong>{p.titre}</strong> },
      { cle: 'type', titre: 'Type', texte: (p) => TYPES_PUBLICATION[p.type], rendu: (p) => <Badge couleur="primaire">{TYPES_PUBLICATION[p.type]}</Badge> },
      { cle: 'support', titre: 'Revue ou conférence' },
      { cle: 'annee', titre: 'Année' },
    ]
    return (
      <Carte titre="Mes publications" couleur="danger">
        <TableauDonnees colonnes={colonnes} lignes={dossier.publications} vide="Aucune publication. Ajoutez-en depuis « Mon dossier »." />
      </Carte>
    )
  }

  return (
    <Carte titre="Mon dossier" couleur="primaire">
      <Detail dossier={dossier} role={role} lectureSeule onChange={recharger} onErreur={onErreur} />
    </Carte>
  )
}
