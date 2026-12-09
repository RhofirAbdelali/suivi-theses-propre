import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import App from './App.jsx'

const stats = {
  totalDoctorants: 4,
  totalPublications: 2,
  parStatut: { INSCRIT: 3, SOUTENU: 1 },
  parEquipe: { 'Équipe A': 4 },
  parAnneeInscription: { 2025: 4 },
  publicationsParAnnee: { 2026: 2 },
}

function fauxFetch(url) {
  if (url.endsWith('/auth/connexion')) {
    return Promise.resolve({ ok: true, status: 200, json: async () => ({ token: 't', nom: 'Admin', role: 'ADMIN', email: 'a@test' }) })
  }
  if (url.endsWith('/statistiques')) return Promise.resolve({ ok: true, status: 200, json: async () => stats })
  return Promise.resolve({ ok: true, status: 200, json: async () => [] })
}

describe('App', () => {
  beforeEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it('affiche le formulaire de connexion', () => {
    vi.stubGlobal('fetch', vi.fn(fauxFetch))
    render(<App />)
    expect(screen.getByRole('button', { name: 'Se connecter' })).toBeInTheDocument()
  })

  it('connecte un administrateur et affiche le tableau de bord', async () => {
    vi.stubGlobal('fetch', vi.fn(fauxFetch))
    render(<App />)
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'a@test' } })
    fireEvent.change(screen.getByLabelText('Mot de passe'), { target: { value: 'secret123' } })
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }))
    expect(await screen.findByText('Tableau de bord', { selector: 'h2' })).toBeInTheDocument()
    expect(await screen.findByText('Inscrits')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Laboratoires' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Import / export' })).toBeInTheDocument()
  })

  it('valide les champs avant envoi', () => {
    vi.stubGlobal('fetch', vi.fn(fauxFetch))
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }))
    expect(screen.getByText('Saisissez votre email.')).toBeInTheDocument()
    expect(screen.getByText('Saisissez votre mot de passe.')).toBeInTheDocument()
    expect(fetch).not.toHaveBeenCalled()
  })

  it('affiche et masque le mot de passe', () => {
    vi.stubGlobal('fetch', vi.fn(fauxFetch))
    render(<App />)
    const champ = screen.getByLabelText('Mot de passe')
    expect(champ).toHaveAttribute('type', 'password')
    fireEvent.click(screen.getByRole('button', { name: 'Afficher le mot de passe' }))
    expect(champ).toHaveAttribute('type', 'text')
  })

  it('remplit le formulaire avec un compte de démonstration', () => {
    vi.stubGlobal('fetch', vi.fn(fauxFetch))
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Encadrant · encadrant@demo.test/ }))
    expect(screen.getByLabelText('Email')).toHaveValue('encadrant@demo.test')
  })

  it('affiche le message de refus', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 401, json: async () => ({ message: 'Email ou mot de passe incorrect' }) }),
    )
    render(<App />)
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'a@test' } })
    fireEvent.change(screen.getByLabelText('Mot de passe'), { target: { value: 'mauvais' } })
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }))
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Email ou mot de passe incorrect'))
  })
})
