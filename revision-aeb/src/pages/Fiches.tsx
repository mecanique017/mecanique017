import { useEffect, useMemo, useRef, useState } from 'react'
import { ReglesCopie } from '../components/Question'
import SerieQcm from '../components/SerieQcm'
import { melanger } from '../lib/examen'
import { QUESTIONS, SESSIONS, THEMES, ZONES, appliquer } from '../lib/questions'
import { useEtat } from '../lib/store'
import type { Question } from '../types'

export default function Fiches() {
  const etat = useEtat()
  const [zone, setZone] = useState('')
  const [session, setSession] = useState('')
  const [theme, setTheme] = useState('')
  const [statut, setStatut] = useState('')
  const [melange, setMelange] = useState(0)
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState({ justes: 0, total: 0 })

  // La pile est figée au changement de filtre : noter une fiche ne la fait pas disparaître sous les yeux.
  const pile = useMemo(() => {
    const l = QUESTIONS.filter((q) => (!zone || q.zone === zone) && (!session || q.session === session) && (!theme || q.theme === theme)
      && (!statut || (statut === 'nouveau' ? !etat.progression[q.id] : etat.progression[q.id] === statut)))
    return melange ? melanger(l) : l
  }, [zone, session, theme, statut, melange])

  const filtrer = (f: (v: string) => void) => (e: React.ChangeEvent<HTMLSelectElement>) => { f(e.target.value); setIndex(0) }
  const suivre = (d: number) => setIndex((i) => Math.min(pile.length - 1, Math.max(0, i + d)))
  const compter = (juste: boolean) => setScore((s) => ({ justes: s.justes + Number(juste), total: s.total + 1 }))
  const q = pile[index]

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h1>Révision en QCM</h1>
        {score.total > 0 && <p className="tabular-nums">Cette séance : <strong>{score.justes} / {score.total}</strong> justes</p>}
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <label className="text-sm">Sujet<select className="champ mt-1" value={zone} onChange={filtrer(setZone)}><option value="">Tous</option>{Object.entries(ZONES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label className="text-sm">Session<select className="champ mt-1" value={session} onChange={filtrer(setSession)}><option value="">Toutes</option>{Object.entries(SESSIONS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label className="text-sm">Thème<select className="champ mt-1" value={theme} onChange={filtrer(setTheme)}><option value="">Tous</option>{Object.entries(THEMES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label className="text-sm">Statut<select className="champ mt-1" value={statut} onChange={filtrer(setStatut)}><option value="">Toutes</option><option value="nouveau">Jamais notées</option><option value="a_revoir">À revoir</option><option value="acquis">Acquises</option></select></label>
        <div className="col-span-2 flex items-end md:col-span-1"><button type="button" className="btn w-full" aria-pressed={melange > 0} onClick={() => { setMelange(melange ? 0 : 1); setIndex(0) }}>{melange ? 'Remettre dans l’ordre' : 'Mélanger'}</button></div>
      </div>
      {q ? (
        <Fiche key={q.id} q={appliquer(q, etat.corrections[q.id])} statut={etat.progression[q.id]} position={`${index + 1} / ${pile.length}`} onReponse={compter}
          precedent={index > 0 ? () => suivre(-1) : undefined} suivant={index < pile.length - 1 ? () => suivre(1) : undefined} />
      ) : <p className="panneau">Aucune fiche ne correspond à ces filtres. Élargissez la session, le thème ou le statut.</p>}
      <ReglesCopie />
    </div>
  )
}

function Fiche({ q, statut, position, onReponse, precedent, suivant }: { q: Question; statut?: string; position: string; onReponse: (juste: boolean) => void; precedent?: () => void; suivant?: () => void }) {
  const ref = useRef<HTMLElement>(null)
  // Fiche suivante : revenir à l'énoncé s'il est au-dessus de l'écran.
  useEffect(() => { if (ref.current!.getBoundingClientRect().top < 0) ref.current!.scrollIntoView() }, [])
  return (
    <article ref={ref} className="panneau scroll-mt-3 space-y-5">
      <p className="flex justify-between gap-4 text-sm text-sourd tabular-nums"><span>Fiche {position}</span>{statut && <span>{statut === 'acquis' ? 'Acquise' : 'À revoir'}</span>}</p>
      <SerieQcm q={q} onReponse={onReponse} suivant={suivant} />
      <div className="flex justify-between gap-3 border-t border-trait pt-4">
        <button type="button" className="btn" disabled={!precedent} onClick={precedent}>Précédente</button>
        <button type="button" className="btn" disabled={!suivant} onClick={suivant}>Passer</button>
      </div>
    </article>
  )
}
