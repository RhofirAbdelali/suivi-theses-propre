import { useCallback, useEffect, useState } from 'react'
import * as api from './api.js'
import Detail from './Detail.jsx'
import { STATUTS, peutModifier } from './libelles.js'
import { BadgeStatut, Carte, Icone, Modale, TableauDonnees } from './ui.jsx'

const VIDE = { nom: '', prenom: '', email: '', sujet: '', encadrantId: '', equipeId: '' }

export default function Doctorants({ role, onErreur }) {
  const [liste, setListe] = useState([])
  const [equipes, setEquipes] = useState([])
  const [enseignants, setEnseignants] = useState([])
  const [statut, setStatut] = useState('')
  const [equipeId, setEquipeId] = useState('')
  const [dossier, setDossier] = useState(null)
  const [formulaire, setFormulaire] = useState(false)
  const [nouveau, setNouveau] = useState(VIDE)
  const [bilan, setBilan] = useState('')

  const charger = useCallback(async () => {
    try {
      setListe(await api.doctorants({ statut, equipeId }))
    } catch (e) {
      onErreur(e.message)
    }
  }, [statut, equipeId, onErreur])

  useEffect(() => {
    charger()
  }, [charger])

  useEffect(() => {
    api.equipes().then(setEquipes).catch(() => {})
    api.enseignants().then(setEnseignants).catch(() => {})
  }, [])

  async function ouvrir(id) {
    try {
      setDossier(await api.doctorant(id))
    } catch (e) {
      onErreur(e.message)
    }
  }

  async function apresChangement() {
    await charger()
    if (dossier) await ouvrir(dossier.id)
  }

  async function ajouter(e) {
    e.preventDefault()
    try {
      const cree = await api.creerDoctorant({
        ...nouveau,
        encadrantId: nouveau.encadrantId ? Number(nouveau.encadrantId) : null,
        equipeId: nouveau.equipeId ? Number(nouveau.equipeId) : null,
      })
      setNouveau(VIDE)
      setFormulaire(false)
      await charger()
      setDossier(cree)
    } catch (err) {
      onErreur(err.message)
    }
  }

  async function importer(e) {
    const fichier = e.target.files[0]
    if (!fichier) return
    try {
      const r = await api.importerCsv(await fichier.text())
      setBilan(`${r.importes} importé(s), ${r.ignores} ignoré(s)`)
      charger()
    } catch (err) {
      onErreur(err.message)
    }
  }

  const admin = peutModifier(role)
  const colonnes = [
    { cle: 'nom', titre: 'Nom', texte: (d) => `${d.prenom} ${d.nom}`, rendu: (d) => <strong>{d.prenom} {d.nom}</strong> },
    { cle: 'sujet', titre: 'Sujet' },
    { cle: 'encadrant', titre: 'Encadrant' },
    { cle: 'equipe', titre: 'Équipe' },
    { cle: 'statut', titre: 'Statut', rendu: (d) => <BadgeStatut statut={d.statut} /> },
  ]

  return (
    <section>
      {bilan && <div className="info-boite">{bilan}</div>}
      <Carte
        titre="Liste des doctorants"
        couleur="primaire"
        outils={
          <div className="actions" style={{ margin: 0 }}>
            <button className="secondaire petit" onClick={() => api.exporterCsv().catch((e) => onErreur(e.message))}>
              Exporter CSV
            </button>
            {admin && (
              <label className="bouton-fichier petit" style={{ margin: 0, flexDirection: 'row', fontWeight: 400, padding: '.2rem .55rem', fontSize: '.78rem' }}>
                Importer CSV
                <input type="file" accept=".csv,text/csv,text/plain" onChange={importer} hidden />
              </label>
            )}
            {admin && (
              <button className="petit" onClick={() => setFormulaire(true)}>
                <Icone nom="plus" taille={13} /> Nouveau candidat
              </button>
            )}
          </div>
        }
      >
        <TableauDonnees
          colonnes={colonnes}
          lignes={liste}
          onLigne={(d) => ouvrir(d.id)}
          vide="Aucun doctorant."
          outils={
            <>
              <select aria-label="Filtrer par statut" value={statut} onChange={(e) => setStatut(e.target.value)}>
                <option value="">Tous les statuts</option>
                {Object.entries(STATUTS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
              <select aria-label="Filtrer par équipe" value={equipeId} onChange={(e) => setEquipeId(e.target.value)}>
                <option value="">Toutes les équipes</option>
                {equipes.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.nom}
                  </option>
                ))}
              </select>
            </>
          }
        />
      </Carte>

      {dossier && (
        <Modale titre="Dossier du doctorant" large onFermer={() => setDossier(null)}>
          <Detail dossier={dossier} role={role} onChange={apresChangement} onErreur={onErreur} />
        </Modale>
      )}

      {formulaire && (
        <Modale titre="Nouveau candidat" onFermer={() => setFormulaire(false)}>
          <form onSubmit={ajouter}>
            <div className="grille-form">
              <label>
                Nom
                <input aria-label="Nom" value={nouveau.nom} onChange={(e) => setNouveau({ ...nouveau, nom: e.target.value })} required />
              </label>
              <label>
                Prénom
                <input aria-label="Prénom" value={nouveau.prenom} onChange={(e) => setNouveau({ ...nouveau, prenom: e.target.value })} required />
              </label>
            </div>
            <label>
              Email
              <input aria-label="Email du candidat" type="email" value={nouveau.email} onChange={(e) => setNouveau({ ...nouveau, email: e.target.value })} required />
            </label>
            <label>
              Sujet de thèse
              <input aria-label="Sujet de thèse" value={nouveau.sujet} onChange={(e) => setNouveau({ ...nouveau, sujet: e.target.value })} />
            </label>
            <div className="grille-form">
              <label>
                Encadrant
                <select aria-label="Encadrant" value={nouveau.encadrantId} onChange={(e) => setNouveau({ ...nouveau, encadrantId: e.target.value })}>
                  <option value="">Non affecté</option>
                  {enseignants.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.prenom} {x.nom}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Équipe
                <select aria-label="Équipe du candidat" value={nouveau.equipeId} onChange={(e) => setNouveau({ ...nouveau, equipeId: e.target.value })}>
                  <option value="">Non affectée</option>
                  {equipes.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.nom}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="modale-pied" style={{ padding: '.8rem 0 0', border: 0 }}>
              <button type="button" className="secondaire" onClick={() => setFormulaire(false)}>
                Annuler
              </button>
              <button type="submit">Ajouter</button>
            </div>
          </form>
        </Modale>
      )}
    </section>
  )
}
