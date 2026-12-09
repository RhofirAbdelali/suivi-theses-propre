import { Chemin, Icone, Logo } from './ui.jsx'

export const MENU_GESTION = [
  { groupe: 'Principal', items: [['tableau', 'Tableau de bord', 'accueil']] },
  {
    groupe: 'Doctorants',
    items: [
      ['doctorants', 'Liste des doctorants', 'groupe'],
      ['inscriptions', 'Inscriptions', 'calendrier'],
      ['parcours', 'Parcours', 'parcours'],
      ['sujets', 'Changements de sujet', 'edition'],
    ],
  },
  { groupe: 'Recherche', items: [['publications', 'Publications', 'livre']] },
  {
    groupe: 'Structure',
    items: [
      ['laboratoires', 'Laboratoires', 'batiment'],
      ['equipes', 'Équipes', 'reseau'],
      ['enseignants', 'Enseignants', 'prof'],
    ],
  },
  {
    groupe: 'Outils',
    items: [
      ['outils', 'Import / export', 'telecharger'],
      ['aide', 'Aide et rôles', 'aide'],
    ],
  },
]

export const MENU_DOCTORANT = [
  {
    groupe: 'Mon espace',
    items: [
      ['dossier', 'Mon dossier', 'fichier'],
      ['mespublications', 'Mes publications', 'livre'],
    ],
  },
  { groupe: 'Compte', items: [['aide', 'Aide et rôles', 'aide']] },
]

export const TITRES = {
  tableau: ['Tableau de bord', 'Tableau de bord'],
  doctorants: ['Doctorants', 'Doctorants / Liste'],
  inscriptions: ['Inscriptions', 'Doctorants / Inscriptions'],
  parcours: ['Parcours', 'Doctorants / Parcours'],
  sujets: ['Changements de sujet', 'Doctorants / Changements de sujet'],
  publications: ['Publications', 'Recherche / Publications'],
  laboratoires: ['Laboratoires', 'Structure / Laboratoires'],
  equipes: ['Équipes', 'Structure / Équipes'],
  enseignants: ['Enseignants', 'Structure / Enseignants'],
  outils: ['Import / export', 'Outils / Import et export'],
  aide: ['Aide et rôles', 'Outils / Aide'],
  profil: ['Mon profil', 'Compte / Profil'],
  dossier: ['Mon dossier', 'Mon espace / Dossier'],
  mespublications: ['Mes publications', 'Mon espace / Publications'],
}

export const ROLES = { ADMIN: 'Administrateur', ENCADRANT: 'Encadrant', DOCTORANT: 'Doctorant' }

const initiales = (nom) =>
  (nom || '?')
    .split(/\s+/)
    .filter((m) => /^\p{L}/u.test(m))
    .map((m) => m[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

export default function Coque({ session, vue, onVue, ouvert, onBasculer, onDeconnexion, children }) {
  const menu = session.role === 'DOCTORANT' ? MENU_DOCTORANT : MENU_GESTION
  const [titre, chemin] = TITRES[vue] || ['', '']
  return (
    <div className="coque">
      <aside className={`lateral${ouvert ? '' : ' ferme'}`} aria-label="Navigation principale">
        <div className="marque">
          <Logo taille={32} />
          <span>Suivi des thèses</span>
        </div>
        <div className="profil-lateral">
          <div className="avatar">{initiales(session.nom)}</div>
          <div>
            {session.nom}
            <small>{ROLES[session.role]}</small>
          </div>
        </div>
        <nav className="menu">
          {menu.map((g) => (
            <div key={g.groupe}>
              <h5>{g.groupe}</h5>
              {g.items.map(([cle, libelle, icone]) => (
                <button key={cle} className={vue === cle ? 'actif' : ''} onClick={() => onVue(cle)} aria-current={vue === cle ? 'page' : undefined}>
                  <Icone nom={icone} />
                  {libelle}
                </button>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <div className="principal">
        <header className="barre-haut">
          <button className="icone" onClick={onBasculer} aria-label="Afficher ou masquer le menu">
            <Icone nom="menu" taille={22} />
          </button>
          <span className="espace" />
          <div className="utilisateur">
            <button className="secondaire petit" onClick={() => onVue('profil')}>
              <Icone nom="utilisateur" taille={14} /> {session.nom}
            </button>
            <button className="secondaire petit" onClick={onDeconnexion}>
              <Icone nom="sortie" taille={14} /> Déconnexion
            </button>
          </div>
        </header>
        <div className="entete-page">
          <h2>{titre}</h2>
          <Chemin elements={['Accueil', ...chemin.split(' / ')]} />
        </div>
        <main className="contenu">{children}</main>
        <footer className="pied">Suivi des thèses · projet de démonstration, données fictives</footer>
      </div>
    </div>
  )
}
