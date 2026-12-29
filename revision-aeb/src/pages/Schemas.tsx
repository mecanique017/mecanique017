import { useRef, useState } from 'react'
import { Corrige, Entete } from '../components/Question'
import SchemaViewer from '../components/SchemaViewer'
import { comparer, type Verdict } from '../lib/compare'
import { QUESTIONS, appliquer, origine, urlImage } from '../lib/questions'
import { useEtat } from '../lib/store'
import type { Question } from '../types'
import Editeur from './Editeur'

const FIGURES = QUESTIONS.filter((q) => q.image_path && q.hotspots)
const TITRES: Record<string, string> = {
  'pac-03': 'Usures de pneus', 'pac-09': 'Train avant éclaté', 'pac-19': 'Train d’engrenages', 'pac-20': 'Pincement / ouverture',
  'cla-08': 'Pivot et moyeu', 'cla-10': 'Cycle à 4 temps', 'cla-11': 'Relais', 'cla-19': 'Embrayage à câble',
  'fpac-11': 'Bielle, piston, vilebrequin', 'fpac-17': 'Trois organes à identifier', 'fcla-04': 'Multimètre', 'fcla-09': 'Schéma électrique (annexe 1)',
  'fcla-11': 'Chaîne cinématique', 'fcla-12': 'Angles de train', 'fcla-13': 'Étrier et couples (annexe 2)', 'fcla-17': 'Moteur éclaté', 'fcla-18': 'Embrayage hydraulique',
}

export default function Schemas({ id }: { id?: string }) {
  const { corrections } = useEtat()
  const [edition, setEdition] = useState(false)
  const base = FIGURES.find((q) => q.id === id) ?? FIGURES[0]
  const q = appliquer(base, corrections[base.id])
  return (
    <div className="space-y-5">
      <h1>Schémas interactifs</h1>
      <label className="block max-w-lg text-sm">Schéma
        <select className="champ mt-1" value={base.id} onChange={(e) => { location.hash = `#/schemas/${e.target.value}` }}>
          {[...new Set(FIGURES.map(origine))].map((o) => (
            <optgroup key={o} label={o}>
              {FIGURES.filter((f) => origine(f) === o).map((f) => (
                <option key={f.id} value={f.id}>{TITRES[f.id] ?? f.id}{f.verification_requise && !corrections[f.id]?.verifie ? ' (à vérifier)' : ''}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <div role="group" aria-label="Mode" className="flex gap-2">
        <button type="button" className={`btn ${edition ? '' : 'btn-1'}`} aria-pressed={!edition} onClick={() => setEdition(false)}>S’entraîner</button>
        <button type="button" className={`btn ${edition ? 'btn-1' : ''}`} aria-pressed={edition} onClick={() => setEdition(true)}>Éditer les repères</button>
      </div>
      {edition ? <Editeur key={base.id} q={q} origine={base} /> : <Entrainement key={base.id} q={q} />}
    </div>
  )
}

const TEXTES: Record<Verdict, [string, string]> = {
  juste: ['Juste', 'text-vert'], proche: ['Proche : à préciser', 'text-ambre'], faux: ['Faux', 'text-rouge'], vide: ['Sans réponse', 'text-sourd'],
}

function Entrainement({ q }: { q: Question }) {
  const tous = q.hotspots ?? []
  const demandes = tous.filter((h) => h.demande)
  const [complet, setComplet] = useState(!demandes.length)
  const liste = complet ? tous : demandes
  const [reperes, setReperes] = useState(true)
  const [actif, setActif] = useState<string>()
  const [saisies, setSaisies] = useState<Record<string, string>>({})
  const [corrige, setCorrige] = useState(false)
  const [forces, setForces] = useState<Record<string, boolean>>({})
  const champs = useRef<Record<string, HTMLInputElement | null>>({})

  const verdict = (id: string): Verdict => forces[id] ? 'juste' : comparer(saisies[id] ?? '', tous.find((h) => h.id === id)!, tous)
  const verdicts = corrige ? Object.fromEntries(liste.map((h) => [h.id, verdict(h.id)])) : undefined
  const justes = verdicts ? Object.values(verdicts).filter((v) => v === 'juste').length : 0

  return (
    <div className="panneau space-y-5">
      <Entete q={q} />
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
        <div className="lg:sticky lg:top-4 lg:self-start">
          <SchemaViewer src={urlImage(q.image_path!)} alt={TITRES[q.id]} hotspots={liste} reperes={reperes} noms={corrige} actif={actif} verdicts={verdicts}
            onSelect={(id) => { setActif(id); champs.current[id]?.focus() }} />
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="btn" aria-pressed={reperes} onClick={() => setReperes(!reperes)}>{reperes ? 'Masquer' : 'Afficher'} les repères</button>
            {demandes.length > 0 && demandes.length < tous.length && (
              <button type="button" className="btn" aria-pressed={complet} onClick={() => { setComplet(!complet); setCorrige(false) }}>
                {complet ? `Repères du sujet (${demandes.length})` : `Tous les repères (${tous.length})`}
              </button>
            )}
          </div>
        </div>
        <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); setCorrige(true) }}>
          {!liste.length && <p>Aucun repère sur ce schéma. Ajoutez-en avec « Éditer les repères ».</p>}
          {liste.map((h) => {
            const v = verdicts?.[h.id]
            return (
              <div key={h.id}>
                <div className="flex items-center gap-3">
                  <label htmlFor={`r-${h.id}`} className="w-8 shrink-0 text-right font-bold">{h.id}</label>
                  <input id={`r-${h.id}`} ref={(el) => { champs.current[h.id] = el }} className="champ" autoComplete="off" readOnly={corrige} value={saisies[h.id] ?? ''}
                    onFocus={() => setActif(h.id)} onChange={(e) => setSaisies({ ...saisies, [h.id]: e.target.value })} />
                </div>
                {v && (
                  <p className="mt-1 ml-11 text-sm">
                    <strong className={TEXTES[v][1]}>{TEXTES[v][0]}</strong> — attendu : {h.label}
                    {(v === 'faux' || v === 'proche') && <button type="button" className="ml-2 text-bleu underline" onClick={() => setForces({ ...forces, [h.id]: true })}>Compter juste</button>}
                    {h.verification_requise && q.verification_requise && <span className="mt-1 block text-ambre">À vérifier. {h.note}</span>}
                  </p>
                )}
              </div>
            )
          })}
          {liste.length > 0 && (corrige ? (
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-lg font-semibold" role="status">{justes} / {liste.length} justes</p>
              <button type="button" className="btn" onClick={() => { setSaisies({}); setForces({}); setCorrige(false) }}>Recommencer</button>
            </div>
          ) : <button className="btn btn-1">Corriger</button>)}
        </form>
      </div>
      {corrige && <Corrige q={q} />}
    </div>
  )
}
