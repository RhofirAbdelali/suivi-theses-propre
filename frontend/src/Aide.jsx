import { Badge, Carte } from './ui.jsx'

const DROITS = [
  ['Consulter les doctorants, statistiques et structure', true, true, false],
  ['Créer, importer, changer le statut, inscrire', true, false, false],
  ['Ajouter une publication à un doctorant', true, true, false],
  ['Télécharger une attestation PDF', true, true, false],
  ['Gérer laboratoires, équipes, enseignants', true, false, false],
  ['Consulter son propre dossier et ajouter ses publications', false, false, true],
]
const marque = (v) => (v ? <Badge couleur="succes">Oui</Badge> : <span className="aide">Non</span>)

export default function Aide() {
  return (
    <section>
      <div className="grille">
        <Carte titre="Droits par rôle" couleur="primaire">
          <div className="defile">
            <table>
              <thead>
                <tr>
                  <th>Action</th>
                  <th>Admin</th>
                  <th>Encadrant</th>
                  <th>Doctorant</th>
                </tr>
              </thead>
              <tbody>
                {DROITS.map(([a, ...r]) => (
                  <tr key={a}>
                    <td>{a}</td>
                    {r.map((v, i) => (
                      <td key={i}>{marque(v)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Carte>
        <Carte titre="Cycle de vie d'un dossier" couleur="info">
          <ol className="liste-simple" style={{ paddingLeft: '1.2rem', listStyle: 'decimal' }}>
            <li style={{ display: 'list-item' }}>Candidat : peut devenir Inscrit ou Refusé.</li>
            <li style={{ display: 'list-item' }}>Inscrit : une inscription par année universitaire, avec attestation PDF.</li>
            <li style={{ display: 'list-item' }}>Inscrit : peut passer à Soutenu, Retrait provisoire ou Retrait définitif.</li>
            <li style={{ display: 'list-item' }}>Retrait provisoire : peut revenir à Inscrit ou devenir définitif.</li>
          </ol>
          <p className="aide">Les statuts finaux (Soutenu, Refusé, Retrait définitif) ne peuvent plus changer.</p>
        </Carte>
      </div>
      <Carte titre="À propos" couleur="violet">
        <p>
          Application de démonstration : Spring Boot et React. Toutes les personnes, structures et publications affichées sont fictives.
        </p>
      </Carte>
    </section>
  )
}
