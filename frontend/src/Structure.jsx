import { useCallback, useState } from 'react'
import * as api from './api.js'
import { useChargement } from './donnees.js'
import { peutModifier } from './libelles.js'
import { Badge, BoiteChiffre, Carte, Icone, Modale, TableauDonnees } from './ui.jsx'

const chargerStructure = async () => {
  const [labos, equipes, profs] = await Promise.all([api.laboratoires(), api.equipes(), api.enseignants()])
  return { labos, equipes, profs }
}

function Formulaire({ titre, onFermer, onValider, children }) {
  return (
    <Modale titre={titre} onFermer={onFermer}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onValider()
        }}
      >
        {children}
        <div className="modale-pied" style={{ padding: '.8rem 0 0', border: 0 }}>
          <button type="button" className="secondaire" onClick={onFermer}>
            Annuler
          </button>
          <button type="submit">Enregistrer</button>
        </div>
      </form>
    </Modale>
  )
}

function useStructure(onErreur) {
  const [donnees, recharger] = useChargement(chargerStructure, onErreur)
  const [modale, setModale] = useState(false)
  const ajouter = useCallback(
    async (action) => {
      try {
        await action()
        setModale(false)
        await recharger()
      } catch (e) {
        onErreur(e.message)
      }
    },
    [recharger, onErreur],
  )
  return { donnees, modale, setModale, ajouter }
}

const BoutonAjout = ({ libelle, onClick }) => (
  <button className="petit" onClick={onClick}>
    <Icone nom="plus" taille={13} /> {libelle}
  </button>
)

export function Laboratoires({ role, onErreur }) {
  const { donnees, modale, setModale, ajouter } = useStructure(onErreur)
  const [labo, setLabo] = useState({ code: '', nom: '' })
  if (!donnees) return <p className="chargement">Chargement…</p>
  const colonnes = [
    { cle: 'code', titre: 'Code', rendu: (l) => <Badge couleur="primaire">{l.code}</Badge> },
    { cle: 'nom', titre: 'Laboratoire', rendu: (l) => <strong>{l.nom}</strong> },
    { cle: 'nbEquipes', titre: "Nombre d'équipes" },
  ]
  return (
    <section>
      <div className="chiffres">
        <BoiteChiffre valeur={donnees.labos.length} libelle="Laboratoires" couleur="primaire" icone="batiment" />
        <BoiteChiffre valeur={donnees.equipes.length} libelle="Équipes" couleur="info" icone="reseau" />
        <BoiteChiffre valeur={donnees.profs.length} libelle="Enseignants" couleur="succes" icone="prof" />
      </div>
      <Carte titre="Laboratoires" couleur="primaire" outils={peutModifier(role) && <BoutonAjout libelle="Nouveau laboratoire" onClick={() => setModale(true)} />}>
        <TableauDonnees colonnes={colonnes} lignes={donnees.labos} vide="Aucun laboratoire." />
      </Carte>
      {modale && (
        <Formulaire titre="Nouveau laboratoire" onFermer={() => setModale(false)} onValider={() => ajouter(async () => { await api.creerLaboratoire(labo); setLabo({ code: '', nom: '' }) })}>
          <label>
            Code
            <input aria-label="Code du laboratoire" value={labo.code} onChange={(e) => setLabo({ ...labo, code: e.target.value })} required />
          </label>
          <label>
            Nom
            <input aria-label="Nom du laboratoire" value={labo.nom} onChange={(e) => setLabo({ ...labo, nom: e.target.value })} required />
          </label>
        </Formulaire>
      )}
    </section>
  )
}

export function Equipes({ role, onErreur }) {
  const { donnees, modale, setModale, ajouter } = useStructure(onErreur)
  const [equipe, setEquipe] = useState({ nom: '', laboratoireId: '' })
  if (!donnees) return <p className="chargement">Chargement…</p>
  const colonnes = [
    { cle: 'nom', titre: 'Équipe', rendu: (e) => <strong>{e.nom}</strong> },
    { cle: 'laboratoire', titre: 'Laboratoire', rendu: (e) => <Badge couleur="primaire">{e.laboratoire}</Badge> },
    { cle: 'nbEnseignants', titre: "Nombre d'enseignants" },
  ]
  return (
    <section>
      <Carte titre="Équipes de recherche" couleur="info" outils={peutModifier(role) && <BoutonAjout libelle="Nouvelle équipe" onClick={() => setModale(true)} />}>
        <TableauDonnees colonnes={colonnes} lignes={donnees.equipes} vide="Aucune équipe." />
      </Carte>
      {modale && (
        <Formulaire titre="Nouvelle équipe" onFermer={() => setModale(false)} onValider={() => ajouter(async () => { await api.creerEquipe({ ...equipe, laboratoireId: Number(equipe.laboratoireId) }); setEquipe({ nom: '', laboratoireId: '' }) })}>
          <label>
            Nom
            <input aria-label="Nom de l'équipe" value={equipe.nom} onChange={(e) => setEquipe({ ...equipe, nom: e.target.value })} required />
          </label>
          <label>
            Laboratoire
            <select aria-label="Laboratoire de l'équipe" value={equipe.laboratoireId} onChange={(e) => setEquipe({ ...equipe, laboratoireId: e.target.value })} required>
              <option value="">Choisir…</option>
              {donnees.labos.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.code} · {l.nom}
                </option>
              ))}
            </select>
          </label>
        </Formulaire>
      )}
    </section>
  )
}

export function Enseignants({ role, onErreur }) {
  const { donnees, modale, setModale, ajouter } = useStructure(onErreur)
  const [prof, setProf] = useState({ nom: '', prenom: '', email: '', grade: '', equipeId: '' })
  if (!donnees) return <p className="chargement">Chargement…</p>
  const colonnes = [
    { cle: 'nom', titre: 'Nom', texte: (p) => `${p.prenom} ${p.nom}`, rendu: (p) => <strong>{p.prenom} {p.nom}</strong> },
    { cle: 'grade', titre: 'Grade' },
    { cle: 'equipe', titre: 'Équipe' },
    { cle: 'email', titre: 'Email' },
  ]
  return (
    <section>
      <Carte titre="Enseignants et encadrants" couleur="succes" outils={peutModifier(role) && <BoutonAjout libelle="Nouvel enseignant" onClick={() => setModale(true)} />}>
        <TableauDonnees colonnes={colonnes} lignes={donnees.profs} vide="Aucun enseignant." />
      </Carte>
      {modale && (
        <Formulaire
          titre="Nouvel enseignant"
          onFermer={() => setModale(false)}
          onValider={() => ajouter(async () => { await api.creerEnseignant({ ...prof, equipeId: prof.equipeId ? Number(prof.equipeId) : null }); setProf({ nom: '', prenom: '', email: '', grade: '', equipeId: '' }) })}
        >
          <div className="grille-form">
            <label>
              Nom
              <input aria-label="Nom de l'enseignant" value={prof.nom} onChange={(e) => setProf({ ...prof, nom: e.target.value })} required />
            </label>
            <label>
              Prénom
              <input aria-label="Prénom de l'enseignant" value={prof.prenom} onChange={(e) => setProf({ ...prof, prenom: e.target.value })} required />
            </label>
          </div>
          <label>
            Email
            <input aria-label="Email de l'enseignant" type="email" value={prof.email} onChange={(e) => setProf({ ...prof, email: e.target.value })} required />
          </label>
          <div className="grille-form">
            <label>
              Grade
              <input aria-label="Grade" value={prof.grade} onChange={(e) => setProf({ ...prof, grade: e.target.value })} />
            </label>
            <label>
              Équipe
              <select aria-label="Équipe de l'enseignant" value={prof.equipeId} onChange={(e) => setProf({ ...prof, equipeId: e.target.value })}>
                <option value="">Aucune</option>
                {donnees.equipes.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.nom}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </Formulaire>
      )}
    </section>
  )
}
