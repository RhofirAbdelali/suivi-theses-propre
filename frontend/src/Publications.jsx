import { useMemo, useState } from 'react'
import { chargerDossiers, compter, nomComplet, useChargement, versSerie } from './donnees.js'
import { TYPES_PUBLICATION } from './libelles.js'
import { Badge, BoiteChiffre, Carte, Colonnes, Donut, TableauDonnees } from './ui.jsx'

const COULEUR_TYPE = { ARTICLE: 'primaire', COMMUNICATION: 'info', BREVET: 'violet' }

export default function Publications({ onErreur }) {
  const [dossiers] = useChargement(chargerDossiers, onErreur)
  const [type, setType] = useState('')
  const lignes = useMemo(
    () => (dossiers || []).flatMap((d) => d.publications.map((p) => ({ id: `${d.id}-${p.id}`, auteur: nomComplet(d), titre: p.titre, type: p.type, support: p.support || '', annee: p.annee }))),
    [dossiers],
  )
  if (!dossiers) return <p className="chargement">Chargement…</p>
  const parType = compter(lignes.map((l) => l.type))
  const filtrees = type ? lignes.filter((l) => l.type === type) : lignes
  const colonnes = [
    { cle: 'titre', titre: 'Titre', rendu: (l) => <strong>{l.titre}</strong> },
    { cle: 'type', titre: 'Type', texte: (l) => TYPES_PUBLICATION[l.type], rendu: (l) => <Badge couleur={COULEUR_TYPE[l.type]}>{TYPES_PUBLICATION[l.type]}</Badge> },
    { cle: 'support', titre: 'Revue ou conférence' },
    { cle: 'auteur', titre: 'Doctorant' },
    { cle: 'annee', titre: 'Année' },
  ]
  return (
    <section>
      <div className="chiffres">
        <BoiteChiffre valeur={lignes.length} libelle="Publications" couleur="danger" icone="livre" />
        <BoiteChiffre valeur={parType.ARTICLE || 0} libelle="Articles" couleur="primaire" icone="fichier" />
        <BoiteChiffre valeur={parType.COMMUNICATION || 0} libelle="Communications" couleur="info" icone="groupe" />
        <BoiteChiffre valeur={parType.BREVET || 0} libelle="Brevets" couleur="violet" icone="shield" />
      </div>
      <div className="grille">
        <Carte titre="Par type" couleur="primaire">
          <Donut donnees={Object.entries(parType).map(([k, v]) => ({ libelle: TYPES_PUBLICATION[k], valeur: v }))} />
        </Carte>
        <Carte titre="Par année" couleur="violet">
          <Colonnes donnees={versSerie(compter(lignes.map((l) => String(l.annee)))).sort((a, b) => a.libelle.localeCompare(b.libelle))} couleur="#6f42c1" />
        </Carte>
      </div>
      <Carte titre="Production scientifique" couleur="danger">
        <TableauDonnees
          colonnes={colonnes}
          lignes={filtrees}
          vide="Aucune publication."
          outils={
            <select aria-label="Filtrer par type" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">Tous les types</option>
              {Object.entries(TYPES_PUBLICATION).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          }
        />
      </Carte>
    </section>
  )
}
