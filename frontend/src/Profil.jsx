import { Badge, Carte } from './ui.jsx'
import { ROLES } from './Coque.jsx'

const PERMISSIONS = {
  ADMIN: ['Gestion complète des doctorants', 'Import et export CSV', 'Gestion de la structure', 'Statistiques'],
  ENCADRANT: ['Consultation des doctorants', 'Ajout de publications', 'Attestations PDF', 'Statistiques'],
  DOCTORANT: ['Consultation de son dossier', 'Ajout de ses publications'],
}

export default function Profil({ session }) {
  return (
    <section>
      <div className="grille">
        <Carte titre="Informations du compte" couleur="primaire">
          <dl className="detail" style={{ margin: 0 }}>
            <dl>
              <dt>Nom</dt>
              <dd>{session.nom}</dd>
              <dt>Email</dt>
              <dd>{session.email}</dd>
              <dt>Rôle</dt>
              <dd>
                <Badge couleur="primaire">{ROLES[session.role]}</Badge>
              </dd>
            </dl>
          </dl>
        </Carte>
        <Carte titre="Autorisations" couleur="succes">
          <ul className="liste-simple">
            {PERMISSIONS[session.role].map((p) => (
              <li key={p}>
                <span>{p}</span>
                <Badge couleur="succes">Autorisé</Badge>
              </li>
            ))}
          </ul>
        </Carte>
      </div>
    </section>
  )
}
