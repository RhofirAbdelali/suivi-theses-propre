import { useState } from 'react'
import * as api from './api.js'
import { Icone, Illustration, Logo } from './ui.jsx'

const COMPTES = [
  ['Administrateur', 'admin@demo.test', 'Admin123!'],
  ['Encadrant', 'encadrant@demo.test', 'Encadrant123!'],
  ['Doctorant', 'doctorant@demo.test', 'Doctorant123!'],
]

export default function Connexion({ onConnecte }) {
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [visible, setVisible] = useState(false)
  const [erreur, setErreur] = useState('')
  const [champs, setChamps] = useState({})
  const [envoi, setEnvoi] = useState(false)

  async function envoyer(e) {
    e.preventDefault()
    const manquants = {}
    if (!email.trim()) manquants.email = 'Saisissez votre email.'
    else if (!/^\S+@\S+$/.test(email.trim())) manquants.email = "Format d'email invalide."
    if (!motDePasse) manquants.motDePasse = 'Saisissez votre mot de passe.'
    setChamps(manquants)
    if (Object.keys(manquants).length) return
    setEnvoi(true)
    try {
      onConnecte(await api.connexion(email.trim(), motDePasse))
    } catch (err) {
      setErreur(err.message)
      setEnvoi(false)
    }
  }

  return (
    <div className="connexion-page">
      <div className="connexion-visuel">
        <div className="marque">
          <Logo taille={40} />
          <span>Suivi des thèses</span>
        </div>
        <div>
          <Illustration />
          <h1>Le suivi des doctorants, de l'inscription à la soutenance</h1>
          <p>Inscriptions annuelles, dossiers, production scientifique et statistiques de l'école doctorale.</p>
          <ul>
            <li>
              <Icone nom="fichier" /> Dossier complet de chaque doctorant
            </li>
            <li>
              <Icone nom="calendrier" /> Attestations d'inscription en PDF
            </li>
            <li>
              <Icone nom="shield" /> Trois rôles : administrateur, encadrant, doctorant
            </li>
          </ul>
        </div>
        <small style={{ opacity: 0.6 }}>Projet de démonstration, données fictives</small>
      </div>
      <div className="connexion-formulaire">
        <form onSubmit={envoyer} className="connexion" noValidate>
          <h2>Connexion</h2>
          <p className="aide" style={{ marginBottom: '1.2rem' }}>
            Accédez à votre espace.
          </p>
          <label>
            Email
            <input className={champs.email ? 'invalide' : ''} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
            {champs.email && <span className="msg-champ">{champs.email}</span>}
          </label>
          <label>
            Mot de passe
            <span className="mdp">
              <input
                className={champs.motDePasse ? 'invalide' : ''}
                type={visible ? 'text' : 'password'}
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
                autoComplete="current-password"
              />
              <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}>
                <Icone nom={visible ? 'oeilbarre' : 'oeil'} />
              </button>
            </span>
            {champs.motDePasse && <span className="msg-champ">{champs.motDePasse}</span>}
          </label>
          {erreur && (
            <div className="alerte" role="alert">
              {erreur}
            </div>
          )}
          <button type="submit" className="btn-large" disabled={envoi}>
            {envoi ? 'Connexion…' : 'Se connecter'}
          </button>
          <div className="comptes-demo">
            Comptes de démonstration (fictifs) : un clic remplit le formulaire.
            {COMPTES.map(([role, mail, mdp]) => (
              <button key={mail} type="button" className="secondaire" onClick={() => { setEmail(mail); setMotDePasse(mdp); setChamps({}) }}>
                {role} · {mail}
              </button>
            ))}
          </div>
        </form>
      </div>
    </div>
  )
}
