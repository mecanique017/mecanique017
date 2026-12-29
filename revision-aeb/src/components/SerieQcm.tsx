import { useState } from 'react'
import { enQcm, estJuste } from '../lib/qcm'
import { urlImage } from '../lib/questions'
import { modifier } from '../lib/store'
import type { Question } from '../types'
import { Corrige, Entete, Pieges } from './Question'
import SchemaViewer from './SchemaViewer'

/**
 * Une question de l'épreuve, travaillée en QCM l'un après l'autre.
 * À la fin, la fiche est classée seule : acquise si tout est juste, sinon à revoir.
 */
export default function SerieQcm({ q, titre, onReponse, suivant }: { q: Question; titre?: 'h2' | 'h3'; onReponse?: (juste: boolean) => void; suivant?: () => void }) {
  const [serie, setSerie] = useState(() => enQcm(q))
  const [i, setI] = useState(0)
  const [choisis, setChoisis] = useState<number[]>([])
  const [valide, setValide] = useState(false)
  const [justes, setJustes] = useState(0)
  const [note, setNote] = useState<'acquis' | 'a_revoir'>()

  const c = serie[i]
  const fini = i >= serie.length
  const multiple = c && c.bonnes.length > 1
  const juste = c && estJuste(c, choisis)

  const classer = (v: 'acquis' | 'a_revoir') => {
    setNote(v)
    modifier((e) => ({ ...e, progression: { ...e.progression, [q.id]: v } }))
  }
  const valider = (rep: number[]) => {
    const ok = estJuste(c, rep)
    setChoisis(rep)
    setValide(true)
    if (ok) setJustes(justes + 1)
    onReponse?.(ok)
    // Classée dès la dernière réponse : quitter la page ensuite ne perd rien.
    if (i === serie.length - 1) classer(ok && justes === i ? 'acquis' : 'a_revoir')
  }
  const continuer = () => { setI(i + 1); setChoisis([]); setValide(false) }
  const recommencer = () => { setSerie(enQcm(q)); setI(0); setChoisis([]); setValide(false); setJustes(0); setNote(undefined) }

  const repere = q.hotspots?.filter((h) => h.id === c?.repere)
  return (
    <div className="space-y-5">
      <Entete q={q} titre={titre} />
      {q.image_path && (
        <div className="max-w-3xl">
          <SchemaViewer src={urlImage(q.image_path)} alt={`Schéma de la question ${q.numero}`} hotspots={fini ? q.hotspots : repere} actif={c?.repere} noms={fini} />
        </div>
      )}
      {c && (
        <fieldset className="max-w-prose space-y-2">
          <legend className="mb-3">
            {serie.length > 1 && <span className="block text-sm text-sourd tabular-nums">QCM {i + 1} / {serie.length}</span>}
            {c.enonce !== q.question && <span className="block text-lg font-semibold">{c.enonce}</span>}
            <span className="block text-sm text-sourd">{multiple ? `${c.bonnes.length} bonnes réponses` : 'Une seule bonne réponse'}</span>
          </legend>
          {c.choix.map((texte, n) => {
            const coche = choisis.includes(n)
            const bon = c.bonnes.includes(n)
            const etat = !valide ? (coche ? 'border-bleu bg-bleu-pale' : 'border-trait bg-white hover:border-bleu') : bon ? 'border-vert bg-vert-pale' : coche ? 'border-rouge bg-rouge-pale' : 'border-trait bg-white'
            return (
              <button key={`${i}-${n}`} type="button" disabled={valide} aria-pressed={coche}
                onClick={() => (multiple ? setChoisis(coche ? choisis.filter((x) => x !== n) : [...choisis, n]) : valider([n]))}
                className={`flex min-h-12 w-full items-center gap-3 rounded-md border px-3 py-2 text-left ${etat}`}>
                {multiple && <span aria-hidden className={`grid size-5 shrink-0 place-items-center rounded border text-sm ${coche ? 'border-bleu bg-bleu text-white' : 'border-sourd bg-white'}`}>{coche && '✓'}</span>}
                <span className="flex-1">{texte}</span>
                {valide && (bon || coche) && <span className={`shrink-0 text-sm font-medium ${bon ? 'text-vert' : 'text-rouge'}`}>{bon ? (coche ? 'Juste' : 'Bonne réponse') : 'Faux'}</span>}
              </button>
            )
          })}
        </fieldset>
      )}
      <div aria-live="polite" className="max-w-prose">
        {valide && c && <p className={`rounded-md px-3 py-2 ${juste ? 'bg-vert-pale text-vert' : 'bg-rouge-pale text-rouge'}`}><strong>{juste ? 'Juste.' : 'Faux.'}</strong> {c.explication}</p>}
        {fini && <p className="text-lg"><strong>{justes} / {serie.length}</strong> : fiche classée « {note === 'acquis' ? 'Acquise' : 'À revoir'} ».</p>}
      </div>
      {fini && (
        <details className="max-w-prose">
          <summary className="py-2 font-medium text-bleu">Réponse à rédiger le jour de l’épreuve</summary>
          <div className="mt-2 space-y-4"><Corrige q={q} /><Pieges q={q} /></div>
        </details>
      )}
      <div className="flex flex-wrap gap-3">
        {c && !valide && multiple && <button type="button" className="btn btn-1" disabled={choisis.length !== c.bonnes.length} onClick={() => valider(choisis)}>Valider ({choisis.length} / {c.bonnes.length})</button>}
        {c && valide && <button type="button" autoFocus className="btn btn-1" onClick={continuer}>{i < serie.length - 1 ? 'Continuer' : 'Voir le résultat'}</button>}
        {fini && <>
          {suivant && <button type="button" autoFocus className="btn btn-1" onClick={suivant}>Question suivante</button>}
          <button type="button" className="btn" onClick={recommencer}>Refaire</button>
          {note === 'acquis' && <button type="button" className="btn" onClick={() => classer('a_revoir')}>J’ai hésité : à revoir</button>}
        </>}
      </div>
    </div>
  )
}
