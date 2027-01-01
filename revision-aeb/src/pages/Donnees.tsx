import { useState } from 'react'
import { demander } from '../components/Confirmation'
import { etatVide, lireEtat, modifier, useEtat } from '../lib/store'
import { telecharger, useStatut, type Statut } from '../lib/sync'

const LIEU: Record<Statut, string> = {
  local: 'Corrections, repères, progression et scores restent dans ce navigateur. Exportez-les pour les sauvegarder ou changer d’appareil.',
  connexion: 'Connexion à votre compte…',
  attente: 'Enregistrement sur votre compte…',
  compte: 'Enregistré sur votre compte : vous retrouvez la même progression sur votre téléphone et votre ordinateur.',
  erreur: 'Votre compte ne répond pas. La progression reste sur cet appareil et sera envoyée dès que possible.',
}

export default function Donnees() {
  const etat = useEtat()
  const statut = useStatut()
  const [message, setMessage] = useState<{ ok: boolean; texte: string }>()
  const importer = async (fichier?: File) => {
    if (!fichier) return
    try {
      const nouveau = lireEtat(JSON.parse(await fichier.text()))
      if (!(await demander('Remplacer toutes vos données par celles du fichier ?', 'Remplacer'))) return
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
        <p className="mt-2 text-sourd">{LIEU[statut]}</p>
      </div>
      <dl className="grid grid-cols-[1fr_auto] gap-y-2 border-y border-trait py-4">
        <dt>Questions ou schémas corrigés</dt><dd className="font-semibold tabular-nums">{Object.keys(etat.corrections).length}</dd>
        <dt>Fiches notées</dt><dd className="font-semibold tabular-nums">{Object.keys(etat.progression).length}</dd>
        <dt>Examens blancs</dt><dd className="font-semibold tabular-nums">{etat.historique.length}</dd>
      </dl>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn btn-1" onClick={async () => { if (!(await telecharger(`revision-aeb-${new Date().toLocaleDateString('sv')}.json`, etat))) setMessage({ ok: false, texte: 'Fichier non enregistré.' }) }}>Exporter en JSON</button>
        <label className="btn cursor-pointer focus-within:outline-2 focus-within:outline-bleu">Importer un JSON
          <input type="file" accept="application/json,.json" className="sr-only" onChange={(e) => { void importer(e.target.files?.[0]); e.target.value = '' }} />
        </label>
        <button type="button" className="btn text-rouge" onClick={async () => {
          if (await demander('Effacer définitivement corrections, progression et scores ?', 'Effacer')) { modifier(etatVide); setMessage({ ok: true, texte: 'Données effacées.' }) }
        }}>Tout effacer</button>
      </div>
      {message && <p role="status" className={`rounded-md px-3 py-2 ${message.ok ? 'bg-vert-pale text-vert' : 'bg-rouge-pale text-rouge'}`}>{message.texte}</p>}
    </div>
  )
}
