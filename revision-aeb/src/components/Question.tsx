import { useState } from 'react'
import { corriger, useEtat } from '../lib/store'
import { CATEGORIES, REGLES_COPIE, QUESTIONS, THEMES, memeNotion, origine, points, urlImage } from '../lib/questions'
import type { Question } from '../types'
import SchemaViewer from './SchemaViewer'

export function Entete({ q, titre = 'h2' }: { q: Question; titre?: 'h2' | 'h3' }) {
  const H = titre
  const memes = QUESTIONS.filter((x) => memeNotion(q.id).includes(x.id))
  return (
    <>
      <p className="mb-1 text-sm text-sourd">
        {origine(q)} n° {q.numero} · {q.categorie ? CATEGORIES[q.categorie] : THEMES[q.theme]}
        {q.zone !== 'bonus' && <> · <strong className="text-encre">{points(q.bareme)}</strong></>}
      </p>
      <H className="max-w-prose text-lg leading-snug font-semibold whitespace-pre-line">{q.question}</H>
      {memes.length > 0 && <p className="mt-1 text-sm text-sourd">Même notion : {memes.map((m) => `${origine(m)} n° ${m.numero}`).join(' ; ')}</p>}
    </>
  )
}

export function Figure({ q, noms = false }: { q: Question; noms?: boolean }) {
  const [actif, setActif] = useState<string>()
  if (!q.image_path) return null
  return <div className="max-w-3xl"><SchemaViewer src={urlImage(q.image_path)} alt={`Schéma de la question ${q.numero}, sujet ${origine(q)}`} hotspots={q.hotspots} reperes={noms} noms={noms} actif={actif} onSelect={setActif} /></div>
}

export function Choix({ q, valeur, onChange, corrige = false }: { q: Question; valeur: number[]; onChange?: (v: number[]) => void; corrige?: boolean }) {
  const multiple = (q.bonnes_reponses?.length ?? 0) > 1
  return (
    <fieldset className="grid max-w-prose gap-2" disabled={corrige || !onChange}>
      <legend className="mb-2 text-sm text-sourd">{multiple ? `${q.bonnes_reponses!.length} réponses attendues` : 'Une seule réponse'}</legend>
      {q.choix?.map((texte, i) => {
        const coche = valeur.includes(i)
        const bon = q.bonnes_reponses?.includes(i)
        const etat = !corrige ? (coche ? 'border-bleu bg-bleu-pale' : 'border-trait') : bon ? 'border-vert bg-vert-pale' : coche ? 'border-rouge bg-rouge-pale' : 'border-trait'
        return (
          <label key={i} className={`flex min-h-11 items-center gap-3 rounded-md border px-3 py-2 ${etat}`}>
            <input type={multiple ? 'checkbox' : 'radio'} name={`choix-${q.id}`} checked={coche} className="size-4 accent-bleu"
              onChange={() => onChange?.(!multiple ? [i] : coche ? valeur.filter((v) => v !== i) : [...valeur, i])} />
            <span>{texte}</span>
            {corrige && (bon || coche) && <span className={`ml-auto text-sm font-medium ${bon ? 'text-vert' : 'text-rouge'}`}>{bon ? 'Bonne réponse' : 'Faux'}</span>}
          </label>
        )
      })}
    </fieldset>
  )
}

export function Corrige({ q }: { q: Question }) {
  const [edition, setEdition] = useState<string | null>(null)
  const perso = useEtat().corrections[q.id]?.reponse_attendue !== undefined
  return (
    <section aria-label="Corrigé" className="max-w-prose space-y-3">
      <div>
        <h3 className="mb-1 font-semibold text-vert">Réponse attendue{perso && ' (corrigée par vous)'}</h3>
        {edition === null ? (
          <p className="whitespace-pre-line">{q.reponse_attendue}</p>
        ) : (
          <textarea aria-label="Modifier la réponse attendue" className="champ min-h-48" value={edition} onChange={(e) => setEdition(e.target.value)} />
        )}
      </div>
      {q.verification_requise && <p className="avis"><strong>À vérifier.</strong> {q.note_verification}</p>}
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {edition === null ? (
          <>
            <button type="button" className="py-1 text-bleu underline" onClick={() => setEdition(q.reponse_attendue)}>Modifier ce corrigé</button>
            {perso && <button type="button" className="py-1 text-bleu underline" onClick={() => corriger(q.id, { reponse_attendue: undefined })}>Rétablir l’original</button>}
            {q.verification_requise && <button type="button" className="py-1 text-bleu underline" onClick={() => corriger(q.id, { verifie: true })}>Marquer comme vérifié</button>}
          </>
        ) : (
          <>
            <button type="button" className="btn btn-1" disabled={!edition.trim()} onClick={() => { corriger(q.id, { reponse_attendue: edition.trim() }); setEdition(null) }}>Enregistrer</button>
            <button type="button" className="btn" onClick={() => setEdition(null)}>Annuler</button>
          </>
        )}
      </div>
    </section>
  )
}

export function Pieges({ q }: { q: Question }) {
  return (
    <section className="max-w-prose">
      <h3 className="mb-1 font-semibold">Pièges sur la copie</h3>
      <ul className="list-disc space-y-1 pl-5">{q.pieges_copie.map((p) => <li key={p}>{p}</li>)}</ul>
    </section>
  )
}

export function ReglesCopie() {
  return (
    <aside className="rounded-md border border-trait bg-white p-4">
      <h2 className="mb-2 text-base font-semibold">Règles de copie</h2>
      <ul className="list-disc space-y-1 pl-5 text-sm">{REGLES_COPIE.map((r) => <li key={r}>{r}</li>)}</ul>
    </aside>
  )
}
