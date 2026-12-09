export const STATUTS = {
  CANDIDAT: 'Candidat',
  INSCRIT: 'Inscrit',
  RETRAIT_PROVISOIRE: 'Retrait provisoire',
  RETRAIT_DEFINITIF: 'Retrait définitif',
  SOUTENU: 'Soutenu',
  REFUSE: 'Refusé',
}

export const TYPES_PUBLICATION = {
  ARTICLE: 'Article',
  COMMUNICATION: 'Communication',
  BREVET: 'Brevet',
}

export const libelleStatut = (s) => STATUTS[s] || s

export function anneeCourante(date = new Date()) {
  const debut = date.getMonth() >= 8 ? date.getFullYear() : date.getFullYear() - 1
  return `${debut}-${debut + 1}`
}

export function peutModifier(role) {
  return role === 'ADMIN'
}

export function peutPublier(role) {
  return role === 'ADMIN' || role === 'ENCADRANT'
}
