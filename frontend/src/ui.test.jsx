import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { TableauDonnees } from './ui.jsx'

const colonnes = [
  { cle: 'nom', titre: 'Nom' },
  { cle: 'ville', titre: 'Ville' },
]
const lignes = Array.from({ length: 12 }, (_, i) => ({ id: i, nom: `Personne ${String(i + 1).padStart(2, '0')}`, ville: i % 2 ? 'Paris' : 'Lyon' }))

describe('TableauDonnees', () => {
  it('pagine les résultats', () => {
    render(<TableauDonnees colonnes={colonnes} lignes={lignes} parPageInitial={5} />)
    expect(screen.getByText('Affichage de 1 à 5 sur 12')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Page 2' }))
    expect(screen.getByText('Affichage de 6 à 10 sur 12')).toBeInTheDocument()
  })

  it('filtre par recherche', () => {
    render(<TableauDonnees colonnes={colonnes} lignes={lignes} />)
    fireEvent.change(screen.getByLabelText('Rechercher dans le tableau'), { target: { value: 'lyon' } })
    expect(screen.getByText('Affichage de 1 à 6 sur 6')).toBeInTheDocument()
  })

  it('trie par colonne', () => {
    render(<TableauDonnees colonnes={colonnes} lignes={lignes} parPageInitial={5} />)
    const entete = screen.getByText('Nom')
    fireEvent.click(entete)
    fireEvent.click(entete)
    expect(screen.getAllByRole('row')[1]).toHaveTextContent('Personne 12')
  })

  it('affiche le message vide', () => {
    render(<TableauDonnees colonnes={colonnes} lignes={[]} vide="Rien ici." />)
    expect(screen.getByText('Rien ici.')).toBeInTheDocument()
  })
})
