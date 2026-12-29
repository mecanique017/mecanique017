import { useState } from 'react'
import { etatVide, lireEtat, modifier, telecharger, useEtat } from '../lib/store'

export default function Donnees() {
  const etat = useEtat()
  const [message, setMessage] = useState<{ ok: boolean; texte: string }>()
  const importer = async (fichier?: File) => {
    if (!fichier) return
    try {
      const nouveau = lireEtat(JSON.parse(await fichier.text()))
      if (!confirm('Remplacer toutes les données de ce navigateur par celles du fichier ?')) return
      modifier(() => nouveau)
      setMessage({ ok: true, texte: `Import terminé : ${Object.keys(nouveau.corrections).length} correction(s), ${nouveau.historique.length} examen(s).` })
    } catch (e) {
      setMessage({ ok: false, texte: e instanceof SyntaxError ? 'Ce fichier n’est pas un JSON valide.' : (e as Error).message })
    }
  }
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1>Mes données</h1>
        <p className="mt-2 text-sourd">Corrections, repères, progression et scores restent dans ce navigateur. Exportez-les pour les sauvegarder ou changer d’appareil.</p>
      </div>
      <dl className="grid grid-cols-[1fr_auto] gap-y-2 border-y border-trait py-4">
        <dt>Questions ou schémas corrigés</dt><dd className="font-semibold tabular-nums">{Object.keys(etat.corrections).length}</dd>
        <dt>Fiches notées</dt><dd className="font-semibold tabular-nums">{Object.keys(etat.progression).length}</dd>
        <dt>Examens blancs</dt><dd className="font-semibold tabular-nums">{etat.historique.length}</dd>
      </dl>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn btn-1" onClick={() => telecharger(`revision-aeb-${new Date().toLocaleDateString('sv')}.json`, etat)}>Exporter en JSON</button>
        <label className="btn cursor-pointer focus-within:outline-2 focus-within:outline-bleu">Importer un JSON
          <input type="file" accept="application/json,.json" className="sr-only" onChange={(e) => { void importer(e.target.files?.[0]); e.target.value = '' }} />
        </label>
        <button type="button" className="btn text-rouge" onClick={() => {
          if (confirm('Effacer définitivement corrections, progression et scores ?')) { modifier(etatVide); setMessage({ ok: true, texte: 'Données effacées.' }) }
        }}>Tout effacer</button>
      </div>
      {message && <p role="status" className={`rounded-md px-3 py-2 ${message.ok ? 'bg-vert-pale text-vert' : 'bg-rouge-pale text-rouge'}`}>{message.texte}</p>}
    </div>
  )
}
