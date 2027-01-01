import { useState } from 'react'
import SerieQcm from '../components/SerieQcm'
import { CATEGORIES, QUESTIONS, appliquer } from '../lib/questions'
import { useEtat } from '../lib/store'

const BONUS = QUESTIONS.filter((q) => q.zone === 'bonus')

export default function Bonus() {
  const { corrections } = useEtat()
  const [cat, setCat] = useState('')
  return (
    <div className="space-y-5">
      <div>
        <h1>Banque de questions bonus</h1>
        <p className="mt-2 max-w-prose text-sourd">{BONUS.length} questions hors PDF, en QCM, sur des sujets proches de l’épreuve. Elles sont aussi dans les fiches, avec le filtre « Bonus ».</p>
      </div>
      <label className="block max-w-sm text-sm">Catégorie
        <select className="champ mt-1" value={cat} onChange={(e) => setCat(e.target.value)}><option value="">Toutes</option>{Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
      </label>
      {Object.entries(CATEGORIES).filter(([k]) => !cat || k === cat).map(([k, nom]) => (
        <section key={k}>
          <h2 className="mb-2">{nom}</h2>
          <div className="space-y-3">{BONUS.filter((q) => q.categorie === k).map((q) => <article key={q.id} className="panneau"><SerieQcm q={appliquer(q, corrections[q.id])} titre="h3" /></article>)}</div>
        </section>
      ))}
    </div>
  )
}
