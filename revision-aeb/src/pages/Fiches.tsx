import { useEffect, useMemo, useState } from 'react'
import { Choix, Corrige, Entete, Figure, Pieges, ReglesCopie } from '../components/Question'
import { melanger } from '../lib/examen'
import { QUESTIONS, SESSIONS, THEMES, ZONES, appliquer } from '../lib/questions'
import { modifier, useEtat } from '../lib/store'
import type { Question } from '../types'

export default function Fiches() {
  const etat = useEtat()
  const [zone, setZone] = useState('')
  const [session, setSession] = useState('')
  const [theme, setTheme] = useState('')
  const [statut, setStatut] = useState('')
  const [melange, setMelange] = useState(0)
  const [index, setIndex] = useState(0)

  // La pile est figée au changement de filtre : noter une fiche ne la fait pas disparaître sous les yeux.
  const pile = useMemo(() => {
    const l = QUESTIONS.filter((q) => (!zone || q.zone === zone) && (!session || q.session === session) && (!theme || q.theme === theme)
      && (!statut || (statut === 'nouveau' ? !etat.progression[q.id] : etat.progression[q.id] === statut)))
    return melange ? melanger(l) : l
  }, [zone, session, theme, statut, melange])

  const filtrer = (f: (v: string) => void) => (e: React.ChangeEvent<HTMLSelectElement>) => { f(e.target.value); setIndex(0) }
  const suivre = (d: number) => setIndex((i) => Math.min(pile.length - 1, Math.max(0, i + d)))
  const q = pile[index]

  return (
    <div className="space-y-5">
      <h1>Fiches de révision</h1>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <label className="text-sm">Sujet<select className="champ mt-1" value={zone} onChange={filtrer(setZone)}><option value="">Tous</option>{Object.entries(ZONES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label className="text-sm">Session<select className="champ mt-1" value={session} onChange={filtrer(setSession)}><option value="">Toutes</option>{Object.entries(SESSIONS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label className="text-sm">Thème<select className="champ mt-1" value={theme} onChange={filtrer(setTheme)}><option value="">Tous</option>{Object.entries(THEMES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label className="text-sm">Statut<select className="champ mt-1" value={statut} onChange={filtrer(setStatut)}><option value="">Toutes</option><option value="nouveau">Jamais notées</option><option value="a_revoir">À revoir</option><option value="acquis">Acquises</option></select></label>
        <div className="col-span-2 flex items-end md:col-span-1"><button type="button" className="btn w-full" aria-pressed={melange > 0} onClick={() => { setMelange(melange ? 0 : 1); setIndex(0) }}>{melange ? 'Remettre dans l’ordre' : 'Mélanger'}</button></div>
      </div>
      {q ? (
        <Fiche key={q.id} q={appliquer(q, etat.corrections[q.id])} statut={etat.progression[q.id]} position={`${index + 1} / ${pile.length}`}
          precedent={index > 0 ? () => suivre(-1) : undefined} suivant={index < pile.length - 1 ? () => suivre(1) : undefined} />
      ) : <p className="panneau">Aucune fiche ne correspond à ces filtres. Élargissez la session, le thème ou le statut.</p>}
      <ReglesCopie />
    </div>
  )
}

function Fiche({ q, statut, position, precedent, suivant }: { q: Question; statut?: string; position: string; precedent?: () => void; suivant?: () => void }) {
  // 0 : question seule ; 1..n : points clés dévoilés un par un ; n + 1 : corrigé complet.
  const [etape, setEtape] = useState(0)
  const [choix, setChoix] = useState<number[]>([])
  const n = q.points_cles.length
  const fini = etape > n
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea, select, button, a, summary') || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === ' ') { e.preventDefault(); setEtape((x) => Math.min(n + 1, x + 1)) }
      if (e.key === 'ArrowRight') suivant?.()
      if (e.key === 'ArrowLeft') precedent?.()
    }
    window.addEventListener('keydown', touche)
    return () => window.removeEventListener('keydown', touche)
  })
  const noter = (v: 'acquis' | 'a_revoir') => {
    modifier((e) => ({ ...e, progression: { ...e.progression, [q.id]: v } }))
    suivant?.()
  }
  return (
    <article className="panneau space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div><Entete q={q} /></div>
        <p className="shrink-0 text-right text-sm text-sourd tabular-nums">{position}{statut && <><br />{statut === 'acquis' ? 'Acquise' : 'À revoir'}</>}</p>
      </div>
      <Figure q={q} noms={fini} />
      {q.type === 'qcm' && <Choix q={q} valeur={choix} onChange={setChoix} corrige={fini} />}
      <div aria-live="polite" className="space-y-5">
        {etape > 0 && !fini && (
          <section className="max-w-prose">
            <h3 className="mb-1 font-semibold">Points clés ({etape} / {n})</h3>
            <ul className="list-disc space-y-1 pl-5">{q.points_cles.slice(0, etape).map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
        )}
        {fini && <>
          <Corrige q={q} />
          <section className="max-w-prose"><h3 className="mb-1 font-semibold">Points clés</h3><ul className="list-disc space-y-1 pl-5">{q.points_cles.map((p) => <li key={p}>{p}</li>)}</ul></section>
          <Pieges q={q} />
        </>}
      </div>
      {!fini ? (
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn" onClick={() => setEtape(etape + 1)}>{etape === 0 ? 'Donner un indice' : etape < n ? 'Indice suivant' : 'Terminer'}</button>
          <button type="button" className="btn btn-1" onClick={() => setEtape(n + 1)}>Voir le corrigé</button>
        </div>
      ) : (
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn" onClick={() => noter('a_revoir')}>À revoir</button>
          <button type="button" className="btn btn-1" onClick={() => noter('acquis')}>Acquise</button>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-trait pt-4">
        <button type="button" className="btn" disabled={!precedent} onClick={precedent}>Précédente</button>
        <span className="hidden text-xs text-sourd sm:inline">Espace : dévoiler · flèches : changer de fiche</span>
        <button type="button" className="btn" disabled={!suivant} onClick={suivant}>Suivante</button>
      </div>
    </article>
  )
}
