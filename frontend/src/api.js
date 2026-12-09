export const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

let jeton = null
export const definirJeton = (j) => {
  jeton = j
}

async function appeler(chemin, { methode = 'GET', corps, texte } = {}) {
  const entetes = {}
  if (jeton) entetes.Authorization = `Bearer ${jeton}`
  let body
  if (texte !== undefined) {
    entetes['Content-Type'] = 'text/plain'
    body = texte
  } else if (corps !== undefined) {
    entetes['Content-Type'] = 'application/json'
    body = JSON.stringify(corps)
  }
  const reponse = await fetch(`${BASE}${chemin}`, { method: methode, headers: entetes, body })
  if (!reponse.ok) {
    let message = `Erreur ${reponse.status}`
    try {
      const donnees = await reponse.json()
      if (donnees.message) message = donnees.message
    } catch {
      /* corps vide */
    }
    throw new Error(message)
  }
  return reponse
}

const json = async (chemin, options) => {
  const r = await appeler(chemin, options)
  return r.status === 204 ? null : r.json()
}

export const connexion = (email, motDePasse) => json('/auth/connexion', { methode: 'POST', corps: { email, motDePasse } })
export const statistiques = () => json('/statistiques')
export const doctorants = (filtres = {}) => {
  const p = new URLSearchParams()
  Object.entries(filtres).forEach(([k, v]) => v && p.set(k, v))
  const q = p.toString()
  return json(`/doctorants${q ? `?${q}` : ''}`)
}
export const doctorant = (id) => json(`/doctorants/${id}`)
export const creerDoctorant = (corps) => json('/doctorants', { methode: 'POST', corps })
export const changerStatut = (id, statut) => json(`/doctorants/${id}/statut`, { methode: 'POST', corps: { statut } })
export const inscrire = (id) => json(`/doctorants/${id}/inscriptions`, { methode: 'POST', corps: {} })
export const changerSujet = (id, nouveauSujet, motif) =>
  json(`/doctorants/${id}/changement-sujet`, { methode: 'POST', corps: { nouveauSujet, motif } })
export const publier = (id, corps) => json(`/doctorants/${id}/publications`, { methode: 'POST', corps })
export const supprimerPublication = (id, pid) => json(`/doctorants/${id}/publications/${pid}`, { methode: 'DELETE' })
export const importerCsv = (texte) => json('/doctorants/import', { methode: 'POST', texte })
export const laboratoires = () => json('/laboratoires')
export const equipes = () => json('/equipes')
export const enseignants = () => json('/enseignants')
export const creerLaboratoire = (corps) => json('/laboratoires', { methode: 'POST', corps })
export const creerEquipe = (corps) => json('/equipes', { methode: 'POST', corps })
export const creerEnseignant = (corps) => json('/enseignants', { methode: 'POST', corps })
export const monDossier = () => json('/moi')
export const publierMoi = (corps) => json('/moi/publications', { methode: 'POST', corps })

async function ouvrirFichier(chemin, nom, telecharger) {
  const r = await appeler(chemin)
  const url = URL.createObjectURL(await r.blob())
  if (telecharger) {
    const a = document.createElement('a')
    a.href = url
    a.download = nom
    a.click()
  } else {
    window.open(url, '_blank')
  }
}
export const ouvrirAttestation = (id, annee) => ouvrirFichier(`/doctorants/${id}/attestation?annee=${annee}`, `attestation-${annee}.pdf`)
export const exporterCsv = () => ouvrirFichier('/doctorants/export', 'doctorants.csv', true)
