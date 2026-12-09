import { useMemo, useState } from 'react'
import { libelleStatut } from './libelles.js'

/* Icônes simples dessinées en SVG (24x24) */
const CHEMINS = {
  accueil: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  groupe: 'M16 11a3 3 0 100-6 3 3 0 000 6zM8 11a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5M14 15c3 0 8 1 8 5',
  calendrier: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  livre: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z M12 6v14',
  batiment: 'M4 21V7l8-4 8 4v14M9 21v-6h6v6M8 10h2M14 10h2',
  reseau: 'M12 5a2 2 0 100 .01M5 19a2 2 0 100 .01M19 19a2 2 0 100 .01M12 7v5M12 12l-6 5M12 12l6 5',
  prof: 'M12 11a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  fichier: 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h6M9 17h6',
  telecharger: 'M12 4v11M7 11l5 5 5-5M5 20h14',
  parcours: 'M4 6h5v5H4zM15 13h5v5h-5zM9 8h4a2 2 0 012 2v3M6.5 11v5a2 2 0 002 2H15',
  aide: 'M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.5a2.5 2.5 0 115 .5c0 1.5-2.5 2-2.5 3.5M12 17v.01',
  menu: 'M4 6h16M4 12h16M4 18h16',
  sortie: 'M10 4H5v16h5M15 8l4 4-4 4M19 12H9',
  fermer: 'M6 6l12 12M18 6L6 18',
  oeil: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z',
  oeilbarre: 'M3 3l18 18M10 6a9 9 0 0112 6 13 13 0 01-3 3.5M6 8a13 13 0 00-4 4s4 7 10 7a9 9 0 004-1M10 10a3 3 0 004 4',
  recherche: 'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5',
  plus: 'M12 5v14M5 12h14',
  utilisateur: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  edition: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
}

export function Icone({ nom, taille = 18 }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={CHEMINS[nom] || CHEMINS.fichier} />
    </svg>
  )
}

/* Logo : toque de diplômé posée sur un livre ouvert (dessin original) */
export function Logo({ taille = 32 }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 64 64" role="img" aria-label="Logo Suivi des thèses">
      <defs>
        <linearGradient id="fondLogo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1f6feb" />
          <stop offset="1" stopColor="#17a2b8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#fondLogo)" />
      <path d="M32 12 8 24l24 12 24-12z" fill="#fff" />
      <path d="M17 31v9c0 3 7 7 15 7s15-4 15-7v-9l-15 7.500z" fill="#fff" fillOpacity=".85" />
      <path d="M54 25v13" stroke="#ffd166" strokeWidth="2.500" strokeLinecap="round" />
      <circle cx="54" cy="40" r="2.800" fill="#ffd166" />
    </svg>
  )
}

/* Illustration de la page de connexion : toque, livres et courbe de progression */
export function Illustration() {
  return (
    <svg viewBox="0 0 420 260" width="100%" style={{ maxWidth: 440 }} role="img" aria-label="Illustration : études doctorales">
      <ellipse cx="210" cy="232" rx="170" ry="14" fill="#000" fillOpacity=".18" />
      <rect x="60" y="176" width="250" height="26" rx="4" fill="#0f3d91" />
      <rect x="72" y="150" width="226" height="26" rx="4" fill="#17a2b8" />
      <rect x="86" y="124" width="200" height="26" rx="4" fill="#ffd166" />
      <rect x="60" y="188" width="250" height="3" fill="#fff" fillOpacity=".5" />
      <rect x="72" y="162" width="226" height="3" fill="#fff" fillOpacity=".5" />
      <rect x="86" y="136" width="200" height="3" fill="#fff" fillOpacity=".5" />
      <path d="M186 40 92 82l94 42 94-42z" fill="#fff" />
      <path d="M122 98v28c0 10 28 22 64 22s64-12 64-22V98l-64 28z" fill="#e8eefc" />
      <path d="M280 82v46" stroke="#ffd166" strokeWidth="4" strokeLinecap="round" />
      <circle cx="280" cy="134" r="7" fill="#ffd166" />
      <g transform="translate(320 60)">
        <rect width="88" height="74" rx="8" fill="#fff" fillOpacity=".95" />
        <path d="M12 56 30 38l14 10 22-26" fill="none" stroke="#1f6feb" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="66" cy="22" r="4" fill="#28a745" />
        <rect x="12" y="10" width="26" height="5" rx="2.500" fill="#cbd5e1" />
      </g>
    </svg>
  )
}

/* Badges */
const COULEUR_STATUT = {
  CANDIDAT: 'alerte',
  INSCRIT: 'info',
  RETRAIT_PROVISOIRE: 'violet',
  RETRAIT_DEFINITIF: 'danger',
  SOUTENU: 'succes',
  REFUSE: 'danger',
}
export const couleurStatut = (s) => COULEUR_STATUT[s] || 'defaut'

export function Badge({ couleur = 'defaut', children }) {
  return <span className={`badge b-${couleur}`}>{children}</span>
}

export function BadgeStatut({ statut }) {
  return <Badge couleur={couleurStatut(statut)}>{libelleStatut(statut)}</Badge>
}

/* Cartes et boîtes */
export function Carte({ titre, couleur = 'primaire', outils, pied, children, corps = true }) {
  return (
    <div className={`carte c-${couleur}`}>
      {(titre || outils) && (
        <div className="carte-tete">
          <h3>{titre}</h3>
          <div>{outils}</div>
        </div>
      )}
      {corps ? <div className="carte-corps">{children}</div> : children}
      {pied && <div className="carte-pied">{pied}</div>}
    </div>
  )
}

export function BoiteChiffre({ valeur, libelle, couleur = 'info', icone = 'groupe', lien, onLien }) {
  return (
    <div className={`boite b-${couleur}`}>
      <div className="interieur">
        <div className="valeur">{valeur}</div>
        <div>{libelle}</div>
      </div>
      <span className="fond-icone">
        <Icone nom={icone} taille={64} />
      </span>
      {lien && (
        <a
          href="#!"
          onClick={(e) => {
            e.preventDefault()
            onLien && onLien()
          }}
        >
          {lien}
        </a>
      )}
    </div>
  )
}

export function Chemin({ elements }) {
  return (
    <ol className="chemin" aria-label="Fil d'Ariane">
      {elements.map((e) => (
        <li key={e}>{e}</li>
      ))}
    </ol>
  )
}

export function Modale({ titre, onFermer, children, pied, large = false }) {
  return (
    <div className="voile" onMouseDown={(e) => e.target === e.currentTarget && onFermer()}>
      <div className={`modale${large ? ' large' : ''}`} role="dialog" aria-modal="true" aria-label={titre}>
        <div className="modale-tete">
          <h3>{titre}</h3>
          <button className="icone" onClick={onFermer} aria-label="Fermer">
            <Icone nom="fermer" />
          </button>
        </div>
        <div className="modale-corps">{children}</div>
        {pied && <div className="modale-pied">{pied}</div>}
      </div>
    </div>
  )
}

/* Tableau avec recherche, tri et pagination.
   colonnes : [{ cle, titre, rendu?(ligne), texte?(ligne), tri? }] */
export function TableauDonnees({ colonnes, lignes, onLigne, vide = 'Aucun résultat.', parPageInitial = 8, outils, recherche = true }) {
  const [q, setQ] = useState('')
  const [tri, setTri] = useState(null)
  const [sens, setSens] = useState(1)
  const [page, setPage] = useState(1)
  const [parPage, setParPage] = useState(parPageInitial)

  const valeur = (c, l) => (c.texte ? c.texte(l) : l[c.cle]) ?? ''

  const filtrees = useMemo(() => {
    const t = q.trim().toLowerCase()
    let res = t ? lignes.filter((l) => colonnes.some((c) => String(valeur(c, l)).toLowerCase().includes(t))) : lignes
    if (tri) {
      const c = colonnes.find((x) => x.cle === tri)
      res = [...res].sort((a, b) => String(valeur(c, a)).localeCompare(String(valeur(c, b)), 'fr', { numeric: true }) * sens)
    }
    return res
  }, [lignes, colonnes, q, tri, sens])

  const pages = Math.max(1, Math.ceil(filtrees.length / parPage))
  const courante = Math.min(page, pages)
  const debut = (courante - 1) * parPage
  const visibles = filtrees.slice(debut, debut + parPage)

  function trier(c) {
    if (c.tri === false) return
    if (tri === c.cle) setSens(-sens)
    else {
      setTri(c.cle)
      setSens(1)
    }
  }

  return (
    <div>
      <div className="outils-tableau">
        <div className="groupe">
          <label style={{ margin: 0, flexDirection: 'row', alignItems: 'center', fontWeight: 400 }}>
            Afficher
            <select aria-label="Lignes par page" value={parPage} onChange={(e) => { setParPage(Number(e.target.value)); setPage(1) }}>
              {[5, 8, 10, 25, 50].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          {outils}
        </div>
        {recherche && (
          <input aria-label="Rechercher dans le tableau" placeholder="Rechercher…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1) }} />
        )}
      </div>
      <div className="defile">
        <table>
          <thead>
            <tr>
              {colonnes.map((c) => (
                <th key={c.cle} className={c.tri === false ? '' : 'triable'} onClick={() => trier(c)} aria-sort={tri === c.cle ? (sens === 1 ? 'ascending' : 'descending') : undefined}>
                  {c.titre}
                  {tri === c.cle ? (sens === 1 ? ' ▲' : ' ▼') : ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibles.map((l, i) => (
              <tr key={l.id ?? i} className={onLigne ? 'cliquable' : ''} onClick={onLigne ? () => onLigne(l) : undefined}>
                {colonnes.map((c) => (
                  <td key={c.cle}>{c.rendu ? c.rendu(l) : l[c.cle]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filtrees.length === 0 && <p className="vide">{vide}</p>}
      <div className="pagination">
        <span>
          {filtrees.length === 0 ? '0 résultat' : `Affichage de ${debut + 1} à ${debut + visibles.length} sur ${filtrees.length}`}
        </span>
        <div className="pages">
          <button className="secondaire" disabled={courante === 1} onClick={() => setPage(courante - 1)}>
            Précédent
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1)
            .filter((n) => n === 1 || n === pages || Math.abs(n - courante) <= 1)
            .map((n) => (
              <button key={n} className={n === courante ? 'actif' : ''} onClick={() => setPage(n)} aria-label={`Page ${n}`}>
                {n}
              </button>
            ))}
          <button className="secondaire" disabled={courante === pages} onClick={() => setPage(courante + 1)}>
            Suivant
          </button>
        </div>
      </div>
    </div>
  )
}

/* Graphiques */
export const PALETTE = ['#1f6feb', '#17a2b8', '#28a745', '#e0a800', '#6f42c1', '#dc3545', '#6c757d']

export function Donut({ donnees, taille = 170 }) {
  const total = donnees.reduce((s, d) => s + d.valeur, 0)
  const r = 60
  const circ = 2 * Math.PI * r
  let cumul = 0
  return (
    <div className="donut">
      <svg width={taille} height={taille} viewBox="0 0 160 160" role="img" aria-label="Répartition">
        <circle cx="80" cy="80" r={r} fill="none" stroke="#e9ecef" strokeWidth="26" />
        {total > 0 &&
          donnees.map((d, i) => {
            const part = (d.valeur / total) * circ
            const el = (
              <circle
                key={d.libelle}
                cx="80"
                cy="80"
                r={r}
                fill="none"
                stroke={d.couleur || PALETTE[i % PALETTE.length]}
                strokeWidth="26"
                strokeDasharray={`${part} ${circ - part}`}
                strokeDashoffset={-cumul}
                transform="rotate(-90 80 80)"
              />
            )
            cumul += part
            return el
          })}
        <text x="80" y="78" textAnchor="middle" fontSize="26" fontWeight="700" fill="#343a40">
          {total}
        </text>
        <text x="80" y="98" textAnchor="middle" fontSize="11" fill="#6c757d">
          au total
        </text>
      </svg>
      <ul className="legende">
        {donnees.map((d, i) => (
          <li key={d.libelle}>
            <i style={{ background: d.couleur || PALETTE[i % PALETTE.length] }} />
            {d.libelle} <strong>{d.valeur}</strong>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Colonnes({ donnees, couleur = '#1f6feb' }) {
  const max = Math.max(1, ...donnees.map((d) => d.valeur))
  if (donnees.length === 0) return <p className="vide">Aucune donnée.</p>
  return (
    <div className="colonnes" role="img" aria-label="Histogramme">
      {donnees.map((d) => (
        <div className="colonne" key={d.libelle}>
          <strong>{d.valeur}</strong>
          <div className="tige" style={{ height: `${(d.valeur / max) * 100}%`, background: couleur }} />
          <span>{d.libelle}</span>
        </div>
      ))}
    </div>
  )
}

export function Barres({ donnees, couleur }) {
  const max = Math.max(1, ...donnees.map((d) => d.valeur))
  if (donnees.length === 0) return <p className="vide">Aucune donnée.</p>
  return (
    <div>
      {donnees.map((d) => (
        <div className="barre" key={d.libelle}>
          <span>{d.libelle}</span>
          <div className="piste">
            <div className="rempli" style={{ width: `${(d.valeur / max) * 100}%`, background: couleur }} />
          </div>
          <strong>{d.valeur}</strong>
        </div>
      ))}
    </div>
  )
}
