import { useCallback, useState } from 'react'
import * as api from './api.js'
import Aide from './Aide.jsx'
import Connexion from './Connexion.jsx'
import Coque from './Coque.jsx'
import Doctorants from './Doctorants.jsx'
import Inscriptions from './Inscriptions.jsx'
import MonDossier from './MonDossier.jsx'
import Outils from './Outils.jsx'
import Parcours from './Parcours.jsx'
import Profil from './Profil.jsx'
import Publications from './Publications.jsx'
import Sujets from './Sujets.jsx'
import { Enseignants, Equipes, Laboratoires } from './Structure.jsx'
import Tableau from './Tableau.jsx'

export default function App() {
  const [session, setSession] = useState(null)
  const [vue, setVue] = useState('tableau')
  const [erreur, setErreur] = useState('')
  const [menuOuvert, setMenuOuvert] = useState(true)
  const signaler = useCallback((message) => setErreur(message), [])

  function connecter(s) {
    api.definirJeton(s.token)
    setSession(s)
    setErreur('')
    setVue(s.role === 'DOCTORANT' ? 'dossier' : 'tableau')
  }

  function deconnecter() {
    api.definirJeton(null)
    setSession(null)
  }

  function aller(cle) {
    setVue(cle)
    setErreur('')
    if (window.innerWidth < 800) setMenuOuvert(false)
  }

  if (!session) return <Connexion onConnecte={connecter} />

  const role = session.role
  const commun = { role, onErreur: signaler }
  return (
    <Coque session={session} vue={vue} onVue={aller} ouvert={menuOuvert} onBasculer={() => setMenuOuvert(!menuOuvert)} onDeconnexion={deconnecter}>
      {erreur && (
        <div className="alerte" role="alert">
          <span>{erreur}</span>
          <button className="icone" onClick={() => setErreur('')} aria-label="Fermer le message">
            ×
          </button>
        </div>
      )}
      {vue === 'tableau' && <Tableau {...commun} aller={aller} />}
      {vue === 'doctorants' && <Doctorants {...commun} />}
      {vue === 'inscriptions' && <Inscriptions {...commun} />}
      {vue === 'parcours' && <Parcours {...commun} />}
      {vue === 'sujets' && <Sujets {...commun} />}
      {vue === 'publications' && <Publications {...commun} />}
      {vue === 'laboratoires' && <Laboratoires {...commun} />}
      {vue === 'equipes' && <Equipes {...commun} />}
      {vue === 'enseignants' && <Enseignants {...commun} />}
      {vue === 'outils' && <Outils {...commun} />}
      {vue === 'aide' && <Aide {...commun} />}
      {vue === 'profil' && <Profil {...commun} session={session} />}
      {vue === 'dossier' && <MonDossier {...commun} />}
      {vue === 'mespublications' && <MonDossier {...commun} publicationsSeulement />}
    </Coque>
  )
}
