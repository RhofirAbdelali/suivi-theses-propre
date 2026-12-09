import { useState } from 'react'
import * as api from './api.js'
import { BadgeStatut } from './ui.jsx'
import { libelleStatut, TYPES_PUBLICATION, peutModifier, peutPublier, anneeCourante } from './libelles.js'

export default function Detail({ dossier, role, onChange, onErreur, lectureSeule = false }) {
  const [nouveauSujet, setNouveauSujet] = useState('')
  const [motif, setMotif] = useState('')
  const [pub, setPub] = useState({ titre: '', type: 'ARTICLE', support: '', annee: new Date().getFullYear() })
  const admin = !lectureSeule && peutModifier(role)
  const peutAjouter = lectureSeule || peutPublier(role)

  async function agir(action) {
    try {
      await action()
      onChange()
    } catch (e) {
      onErreur(e.message)
    }
  }

  const ajouterPub = (e) => {
    e.preventDefault()
    agir(async () => {
      const corps = { ...pub, annee: Number(pub.annee) }
      await (lectureSeule ? api.publierMoi(corps) : api.publier(dossier.id, corps))
      setPub({ ...pub, titre: '', support: '' })
    })
  }

  return (
    <div className="detail">
      <h3>
        {dossier.prenom} {dossier.nom} <BadgeStatut statut={dossier.statut} />
      </h3>
      <p>{dossier.email}</p>
      <dl>
        <dt>Sujet</dt>
        <dd>{dossier.sujet || 'Non renseigné'}</dd>
        <dt>Encadrant</dt>
        <dd>{dossier.encadrant || 'Non affecté'}</dd>
        <dt>Équipe</dt>
        <dd>
          {dossier.equipe || 'Non affectée'}
          {dossier.laboratoire ? ` (${dossier.laboratoire})` : ''}
        </dd>
      </dl>

      {admin && dossier.statutsPossibles.length > 0 && (
        <div className="actions">
          {dossier.statutsPossibles.map((s) => (
            <button key={s} className="secondaire" onClick={() => agir(() => api.changerStatut(dossier.id, s))}>
              Passer à : {libelleStatut(s)}
            </button>
          ))}
        </div>
      )}

      <h4>Inscriptions</h4>
      {dossier.inscriptions.length === 0 && <p className="aide">Aucune inscription.</p>}
      <ul>
        {dossier.inscriptions.map((i) => (
          <li key={i.id}>
            {i.anneeUniversitaire}
            {!lectureSeule && (
              <button className="lien" onClick={() => api.ouvrirAttestation(dossier.id, i.anneeUniversitaire).catch((e) => onErreur(e.message))}>
                Attestation PDF
              </button>
            )}
          </li>
        ))}
      </ul>
      {admin && dossier.statut === 'INSCRIT' && (
        <button className="secondaire" onClick={() => agir(() => api.inscrire(dossier.id))}>
          Inscrire pour {anneeCourante()}
        </button>
      )}

      <h4>Changements de sujet</h4>
      <ul>
        {dossier.changementsSujet.map((c, i) => (
          <li key={i}>
            {c.dateChangement} : « {c.ancienSujet} » devient « {c.nouveauSujet} »{c.motif ? ` (${c.motif})` : ''}
          </li>
        ))}
        {dossier.changementsSujet.length === 0 && <li className="aide">Aucun changement.</li>}
      </ul>
      {admin && dossier.statut === 'INSCRIT' && (
        <div className="ligne-form">
          <input aria-label="Nouveau sujet" placeholder="Nouveau sujet" value={nouveauSujet} onChange={(e) => setNouveauSujet(e.target.value)} />
          <input aria-label="Motif" placeholder="Motif" value={motif} onChange={(e) => setMotif(e.target.value)} />
          <button
            className="secondaire"
            onClick={() =>
              agir(async () => {
                await api.changerSujet(dossier.id, nouveauSujet, motif)
                setNouveauSujet('')
                setMotif('')
              })
            }
          >
            Changer le sujet
          </button>
        </div>
      )}

      <h4>Production scientifique</h4>
      <ul>
        {dossier.publications.map((p) => (
          <li key={p.id}>
            [{TYPES_PUBLICATION[p.type]}] {p.titre} ({p.support || 'sans support'}, {p.annee})
            {!lectureSeule && peutPublier(role) && (
              <button className="lien" onClick={() => agir(() => api.supprimerPublication(dossier.id, p.id))}>
                Supprimer
              </button>
            )}
          </li>
        ))}
        {dossier.publications.length === 0 && <li className="aide">Aucune publication.</li>}
      </ul>
      {peutAjouter && (
        <form className="ligne-form" onSubmit={ajouterPub}>
          <input aria-label="Titre" placeholder="Titre" value={pub.titre} onChange={(e) => setPub({ ...pub, titre: e.target.value })} required />
          <select aria-label="Type" value={pub.type} onChange={(e) => setPub({ ...pub, type: e.target.value })}>
            {Object.entries(TYPES_PUBLICATION).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
          <input aria-label="Support" placeholder="Revue ou conférence" value={pub.support} onChange={(e) => setPub({ ...pub, support: e.target.value })} />
          <input aria-label="Année" type="number" value={pub.annee} onChange={(e) => setPub({ ...pub, annee: e.target.value })} />
          <button type="submit">Ajouter</button>
        </form>
      )}
    </div>
  )
}
