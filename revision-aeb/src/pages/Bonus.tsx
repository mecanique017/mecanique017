import { useState } from 'react'
import { Choix, Corrige, Entete, Pieges } from '../components/Question'
import { CATEGORIES, QUESTIONS, appliquer } from '../lib/questions'
import { useEtat } from '../lib/store'
import type { Question } from '../types'

const BONUS = QUESTIONS.filter((q) => q.zone === 'bonus')

export default function Bonus() {
  const { corrections } = useEtat()
  const [cat, setCat] = useState('')
  return (
    <div className="space-y-5">
      <div>
        <h1>Banque de questions bonus</h1>
        <p className="mt-2 max-w-prose text-sourd">{BONUS.length} questions hors PDF, sur des sujets proches de l’épreuve. Elles sont aussi dans les fiches, avec le filtre « Bonus ».</p>
      </div>
      <label className="block max-w-sm text-sm">Catégorie
        <select className="champ mt-1" value={cat} onChange={(e) => setCat(e.target.value)}><option value="">Toutes</option>{Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
      </label>
      {Object.entries(CATEGORIES).filter(([k]) => !cat || k === cat).map(([k, nom]) => (
        <section key={k}>
          <h2 className="mb-2">{nom}</h2>
          <div className="space-y-3">{BONUS.filter((q) => q.categorie === k).map((q) => <Item key={q.id} q={appliquer(q, corrections[q.id])} />)}</div>
        </section>
      ))}
    </div>
  )
}

function Item({ q }: { q: Question }) {
  const [vu, setVu] = useState(false)
  const [choix, setChoix] = useState<number[]>([])
  return (
    <article className="panneau space-y-4">
      <div><Entete q={q} titre="h3" /></div>
      {q.type === 'qcm' && <Choix q={q} valeur={choix} onChange={setChoix} corrige={vu} />}
      {vu && <><Corrige q={q} /><Pieges q={q} /></>}
      <button type="button" className="btn" aria-expanded={vu} onClick={() => { setVu(!vu); if (vu) setChoix([]) }}>{vu ? 'Masquer le corrigé' : q.type === 'qcm' ? 'Valider' : 'Voir le corrigé'}</button>
    </article>
  )
}
