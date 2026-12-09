import { useCallback } from 'react'
import * as api from './api.js'
import { useChargement, versSerie } from './donnees.js'
import { libelleStatut } from './libelles.js'
import { Barres, BadgeStatut, BoiteChiffre, Carte, Colonnes, Donut, couleurStatut } from './ui.jsx'

const COULEURS = { info: '#17a2b8', alerte: '#e0a800', succes: '#28a745', violet: '#6f42c1', danger: '#dc3545', defaut: '#6c757d' }

export default function Tableau({ onErreur, aller }) {
  const chargeur = useCallback(async () => {
    const [stats, liste] = await Promise.all([api.statistiques(), api.doctorants()])
    return { stats, liste }
  }, [])
  const [donnees] = useChargement(chargeur, onErreur)

  if (!donnees) return <p className="chargement">Chargement…</p>
  const { stats, liste } = donnees
  const parStatut = Object.entries(stats.parStatut).map(([cle, valeur]) => ({
    libelle: libelleStatut(cle),
    valeur,
    couleur: COULEURS[couleurStatut(cle)],
  }))
  const recents = [...liste].sort((a, b) => b.id - a.id).slice(0, 5)

  return (
    <section>
      <div className="chiffres">
        <BoiteChiffre valeur={stats.totalDoctorants} libelle="Doctorants" couleur="info" icone="groupe" lien="Voir la liste ›" onLien={() => aller('doctorants')} />
        <BoiteChiffre valeur={stats.parStatut.INSCRIT || 0} libelle="Inscrits" couleur="succes" icone="calendrier" lien="Inscriptions ›" onLien={() => aller('inscriptions')} />
        <BoiteChiffre valeur={stats.parStatut.SOUTENU || 0} libelle="Soutenus" couleur="alerte" icone="parcours" lien="Parcours ›" onLien={() => aller('parcours')} />
        <BoiteChiffre valeur={stats.totalPublications} libelle="Publications" couleur="danger" icone="livre" lien="Publications ›" onLien={() => aller('publications')} />
      </div>
      <div className="grille">
        <Carte titre="Répartition par statut" couleur="primaire">
          <Donut donnees={parStatut} />
        </Carte>
        <Carte titre="Première inscription par année" couleur="succes">
          <Colonnes donnees={versSerie(stats.parAnneeInscription)} couleur="#28a745" />
        </Carte>
        <Carte titre="Doctorants par équipe" couleur="info">
          <Barres donnees={versSerie(stats.parEquipe)} couleur="#17a2b8" />
        </Carte>
        <Carte titre="Publications par année" couleur="violet">
          <Colonnes donnees={versSerie(stats.publicationsParAnnee)} couleur="#6f42c1" />
        </Carte>
      </div>
      <Carte
        titre="Derniers doctorants"
        couleur="info"
        outils={
          <button className="petit" onClick={() => aller('doctorants')}>
            Tout voir
          </button>
        }
      >
        <div className="defile">
          <table>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Sujet</th>
                <th>Équipe</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {recents.map((d) => (
                <tr key={d.id}>
                  <td>
                    {d.prenom} {d.nom}
                  </td>
                  <td>{d.sujet}</td>
                  <td>{d.equipe}</td>
                  <td>
                    <BadgeStatut statut={d.statut} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Carte>
    </section>
  )
}
