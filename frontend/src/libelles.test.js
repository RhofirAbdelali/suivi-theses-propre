import { describe, it, expect } from 'vitest'
import { anneeCourante, libelleStatut, peutModifier, peutPublier } from './libelles.js'

describe('libelles', () => {
  it("calcule l'année universitaire", () => {
    expect(anneeCourante(new Date(2026, 8, 1))).toBe('2026-2027')
    expect(anneeCourante(new Date(2027, 5, 15))).toBe('2026-2027')
    expect(anneeCourante(new Date(2026, 7, 31))).toBe('2025-2026')
  })

  it('traduit les statuts', () => {
    expect(libelleStatut('RETRAIT_PROVISOIRE')).toBe('Retrait provisoire')
    expect(libelleStatut('AUTRE')).toBe('AUTRE')
  })

  it('applique les droits par rôle', () => {
    expect(peutModifier('ADMIN')).toBe(true)
    expect(peutModifier('ENCADRANT')).toBe(false)
    expect(peutPublier('ENCADRANT')).toBe(true)
    expect(peutPublier('DOCTORANT')).toBe(false)
  })
})
