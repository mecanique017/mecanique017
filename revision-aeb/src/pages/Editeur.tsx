import { useState } from 'react'
import { demander } from '../components/Confirmation'
import SchemaViewer from '../components/SchemaViewer'
import { urlImage } from '../lib/questions'
import { corriger, useEtat } from '../lib/store'
import { telecharger } from '../lib/sync'
import type { Hotspot, Question } from '../types'

export default function Editeur({ q, origine }: { q: Question; origine: Question }) {
  const [actif, setActif] = useState<string>()
  const [ajout, setAjout] = useState(false)
  const perso = useEtat().corrections[q.id]
  const liste = q.hotspots ?? []
  const enregistrer = (hotspots: Hotspot[]) => corriger(q.id, { hotspots })
  const changer = (id: string, c: Partial<Hotspot>) => enregistrer(liste.map((h) => (h.id === id ? { ...h, ...c } : h)))
  const h = liste.find((x) => x.id === actif)

  const placer = (x: number, y: number) => {
    let n = liste.length + 1
    while (liste.some((k) => k.id === String(n))) n++
    enregistrer([...liste, { id: String(n), x, y, label: '', alias: [], demande: true }])
    setActif(String(n))
    setAjout(false)
  }

  return (
    <div className="panneau space-y-5">
      <p className="max-w-prose text-sm text-sourd">Glissez un repère pour le déplacer, touchez-le pour modifier son nom. Chaque changement est enregistré.</p>
      {q.verification_requise && <p className="avis max-w-prose"><strong>À vérifier.</strong> {q.note_verification}</p>}
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
        <div>
          <SchemaViewer src={urlImage(q.image_path!)} alt="Schéma en cours d’édition" hotspots={liste} actif={actif} onSelect={setActif}
            onPlacer={ajout ? placer : undefined} onDeplacer={(id, x, y) => { setActif(id); changer(id, { x, y }) }} />
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={`btn ${ajout ? 'btn-1' : ''}`} aria-pressed={ajout} onClick={() => setAjout(!ajout)}>{ajout ? 'Touchez le schéma…' : 'Ajouter un repère'}</button>
            {q.verification_requise
              ? <button type="button" className="btn" onClick={() => corriger(q.id, { verifie: true })}>Marquer comme vérifié</button>
              : perso?.verifie && <button type="button" className="btn" onClick={() => corriger(q.id, { verifie: undefined })}>Vérifié : annuler</button>}
            <button type="button" className="btn" onClick={() => void telecharger(`reperes-${q.id}.json`, { id: q.id, image_path: q.image_path, hotspots: liste })}>Exporter ces repères</button>
            <button type="button" className="btn" disabled={!perso?.hotspots} onClick={async () => {
              if (await demander('Supprimer vos modifications de repères sur ce schéma ?', 'Supprimer')) { corriger(q.id, { hotspots: undefined }); setActif(undefined) }
            }}>Rétablir l’original</button>
          </div>
        </div>
        <div className="space-y-4">
          {h ? <Formulaire key={h.id} h={h} ids={liste.map((x) => x.id)} changer={(c) => { changer(h.id, c); if (c.id) setActif(c.id) }}
            supprimer={() => { enregistrer(liste.filter((x) => x.id !== h.id)); setActif(undefined) }} /> : <p className="text-sm">Sélectionnez un repère sur le schéma ou dans la liste.</p>}
          <ul className="divide-y divide-trait border-y border-trait">
            {liste.map((x) => (
              <li key={x.id}><button type="button" onClick={() => setActif(x.id)} className={`flex min-h-11 w-full items-center gap-3 px-2 text-left text-sm ${x.id === actif ? 'bg-bleu-pale' : ''}`}>
                <strong className="w-7">{x.id}</strong><span className="flex-1">{x.label || <em className="text-rouge">Nom à saisir</em>}</span>
                {x.verification_requise && <span className="text-ambre">à vérifier</span>}
              </button></li>
            ))}
          </ul>
          {origine.hotspots && perso?.hotspots && <p className="text-sm text-sourd">Repères modifiés par vous.</p>}
        </div>
      </div>
    </div>
  )
}

function Formulaire({ h, ids, changer, supprimer }: { h: Hotspot; ids: string[]; changer: (c: Partial<Hotspot>) => void; supprimer: () => void }) {
  const [id, setId] = useState(h.id)
  const [alias, setAlias] = useState(h.alias.join(', '))
  const pris = id !== h.id && ids.includes(id.trim())
  return (
    <fieldset className="space-y-3 rounded-md bg-fond p-4">
      <legend className="sr-only">Repère {h.id}</legend>
      <div className="grid grid-cols-[5rem_1fr] gap-3">
        <label className="text-sm">Repère<input className="champ mt-1" maxLength={4} value={id} aria-invalid={pris} onChange={(e) => setId(e.target.value)}
          onBlur={() => { const v = id.trim(); if (v && !ids.includes(v)) changer({ id: v }); else setId(h.id) }} /></label>
        <label className="text-sm">Nom de la pièce<input className="champ mt-1" value={h.label} onChange={(e) => changer({ label: e.target.value })} /></label>
      </div>
      {pris && <p className="text-sm text-rouge">Le repère {id} existe déjà.</p>}
      <label className="block text-sm">Autres noms acceptés, séparés par des virgules
        <input className="champ mt-1" value={alias} onChange={(e) => { setAlias(e.target.value); changer({ alias: e.target.value.split(',').map((a) => a.trim()).filter(Boolean) }) }} /></label>
      <div className="grid grid-cols-2 gap-3">
        {(['x', 'y'] as const).map((axe) => (
          <label key={axe} className="text-sm">{axe === 'x' ? 'Horizontal' : 'Vertical'} (%)
            <input type="number" min={0} max={100} step={0.5} className="champ mt-1" value={h[axe]} onChange={(e) => changer({ [axe]: Math.min(100, Math.max(0, Number(e.target.value))) })} /></label>
        ))}
      </div>
      <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" className="size-4 accent-bleu" checked={h.demande} onChange={(e) => changer({ demande: e.target.checked })} />Demandé par le sujet</label>
      <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" className="size-4 accent-bleu" checked={!!h.verification_requise} onChange={(e) => changer({ verification_requise: e.target.checked || undefined })} />À vérifier</label>
      <button type="button" className="btn text-rouge" onClick={supprimer}>Supprimer ce repère</button>
    </fieldset>
  )
}
