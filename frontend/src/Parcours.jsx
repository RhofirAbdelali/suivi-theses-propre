import { useState } from 'react'
import * as api from './api.js'
import Detail from './Detail.jsx'
import { nomComplet, useChargement } from './donnees.js'
import { chargerDossiers } from './donnees.js'
import { libelleStatut } from './libelles.js'
import { Badge, Modale, couleurStatut } from './ui.jsx'

const ETAPES = [
  ['CANDIDAT', 'Candidatures'],
  ['INSCRIT', 'En thèse'],
  ['RETRAIT_PROVISOIRE', 'Retrait provisoire'],
  ['SOUTENU', 'Soutenus'],
  ['RETRAIT_DEFINITIF', 'Retraits définitifs'],
  ['REFUSE', 'Refusés'],
]

export default function Parcours({ role, onErreur }) {
  const [dossiers, recharger] = useChargement(chargerDossiers, onErreur)
  const [ouvert, setOuvert] = useState(null)
  if (!dossiers) return <p className="chargement">Chargement…</p>

  async function ouvrir(id) {
    try {
      setOuvert(await api.doctorant(id))
    } catch (e) {
      onErreur(e.message)
    }
  }

  return (
    <section>
      <div className="info-boite">Chaque colonne est une étape du parcours. Cliquez sur une fiche pour ouvrir le dossier et changer le statut.</div>
      <div className="parcours">
        {ETAPES.map(([cle, titre]) => {
          const fiches = dossiers.filter((d) => d.statut === cle)
          return (
            <div className="etape" key={cle}>
              <h4>
                {titre} <Badge couleur={couleurStatut(cle)}>{fiches.length}</Badge>
              </h4>
              {fiches.length === 0 && <p className="aide">Aucun dossier.</p>}
              {fiches.map((d) => (
                <div className="fiche" key={d.id} onClick={() => ouvrir(d.id)}>
                  <strong>{nomComplet(d)}</strong>
                  <small>{d.sujet || 'Sujet non renseigné'}</small>
                  <small>
                    {d.equipe || 'Sans équipe'} · {libelleStatut(d.statut)}
                  </small>
                </div>
              ))}
            </div>
          )
        })}
      </div>
      {ouvert && (
        <Modale titre="Dossier du doctorant" large onFermer={() => setOuvert(null)}>
          <Detail
            dossier={ouvert}
            role={role}
            onErreur={onErreur}
            onChange={async () => {
              await recharger()
              await ouvrir(ouvert.id)
            }}
          />
        </Modale>
      )}
    </section>
  )
}
