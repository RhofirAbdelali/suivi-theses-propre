import { useCallback, useEffect, useState } from 'react'
import * as api from './api.js'

/** Charge des données au montage et fournit une fonction de rechargement. */
export function useChargement(chargeur, onErreur) {
  const [donnees, setDonnees] = useState(null)
  const recharger = useCallback(
    () => chargeur().then(setDonnees).catch((e) => onErreur(e.message)),
    [chargeur, onErreur],
  )
  useEffect(() => {
    recharger()
  }, [recharger])
  return [donnees, recharger]
}

/** Dossiers complets (inscriptions, publications, changements de sujet) de tous les doctorants visibles. */
export async function chargerDossiers() {
  const liste = await api.doctorants()
  return Promise.all(liste.map((d) => api.doctorant(d.id)))
}

export const nomComplet = (d) => `${d.prenom} ${d.nom}`

export function compter(valeurs) {
  const res = {}
  valeurs.forEach((v) => {
    if (v) res[v] = (res[v] || 0) + 1
  })
  return res
}

export const versSerie = (objet) => Object.entries(objet || {}).map(([libelle, valeur]) => ({ libelle, valeur }))
