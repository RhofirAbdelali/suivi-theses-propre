import { useState } from 'react'
import * as api from './api.js'
import { peutModifier } from './libelles.js'
import { Carte } from './ui.jsx'

const MODELE = 'nom;prenom;email;sujet\nMartin;Lea;lea.martin@exemple.test;Analyse de données de capteurs'

export default function Outils({ role, onErreur }) {
  const [bilan, setBilan] = useState('')
  const admin = peutModifier(role)

  async function importer(e) {
    const fichier = e.target.files[0]
    if (!fichier) return
    try {
      const r = await api.importerCsv(await fichier.text())
      setBilan(`${r.importes} candidat(s) importé(s), ${r.ignores} ligne(s) ignorée(s).`)
    } catch (err) {
      onErreur(err.message)
    }
  }

  return (
    <section>
      <div className="grille">
        <Carte titre="Export CSV" couleur="succes">
          <p>Télécharge la liste des doctorants visibles avec votre rôle, au format CSV (séparateur point-virgule).</p>
          <button className="succes" onClick={() => api.exporterCsv().catch((e) => onErreur(e.message))}>
            Télécharger doctorants.csv
          </button>
        </Carte>
        <Carte titre="Import CSV" couleur="primaire">
          {admin ? (
            <>
              <p>Importe des candidats. Les emails déjà connus sont ignorés. Format attendu :</p>
              <pre className="aide" style={{ background: '#f8f9fa', padding: '.6rem', borderRadius: 4, overflowX: 'auto' }}>{MODELE}</pre>
              <label className="bouton-fichier" style={{ display: 'inline-flex', flexDirection: 'row', width: 'auto', fontWeight: 400 }}>
                Choisir un fichier CSV
                <input type="file" accept=".csv,text/csv,text/plain" onChange={importer} hidden />
              </label>
              {bilan && <div className="info-boite" style={{ marginTop: '1rem' }}>{bilan}</div>}
            </>
          ) : (
            <p className="aide">L'import est réservé à l'administrateur.</p>
          )}
        </Carte>
      </div>
    </section>
  )
}
