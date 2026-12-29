import { ReglesCopie } from '../components/Question'
import { QUESTIONS, SUJETS, THEMES, duSujet, nombre, origine } from '../lib/questions'
import { useEtat } from '../lib/store'
import type { Sujet, Theme } from '../types'

export default function Accueil() {
  const { progression, corrections, historique, examen } = useEtat()
  const acquis = (l: typeof QUESTIONS) => l.filter((q) => progression[q.id] === 'acquis').length
  const aVerifier = QUESTIONS.filter((q) => q.verification_requise && !corrections[q.id]?.verifie)
  const dernier = historique.at(-1)
  return (
    <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
      <div className="space-y-8">
        <div>
          <h1>Mise en situation professionnelle, auto-engins blindés</h1>
          <p className="mt-2 max-w-prose text-sourd">Les quatre sujets de février et septembre 2026, corrigés et découpés en fiches, schémas et examens blancs. Épreuve : 2 heures, coefficient 2.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a className="btn btn-1" href="#/fiches">Réviser les fiches</a>
            <a className="btn" href="#/schemas">Travailler les schémas</a>
            <a className="btn" href="#/examen">{examen ? 'Reprendre l’examen blanc' : 'Passer un examen blanc'}</a>
          </div>
        </div>
        <section>
          <h2 className="mb-3">Fiches acquises</h2>
          <table className="w-full max-w-xl text-sm">
            <thead className="sr-only"><tr><th>Lot</th><th>Avancement</th><th>Acquises</th></tr></thead>
            <tbody>
              {[...(Object.keys(SUJETS) as Sujet[]).filter((s) => s !== 'mixte').map((s) => [SUJETS[s], duSujet(s)] as const),
                ['Bonus', QUESTIONS.filter((q) => q.zone === 'bonus')] as const,
                ...(Object.keys(THEMES) as Theme[]).map((t) => [THEMES[t], QUESTIONS.filter((q) => q.theme === t)] as const)].map(([nom, l], i) => (
                <tr key={nom} className={i === 5 ? 'border-t border-trait' : ''}>
                  <th scope="row" className="py-1.5 pr-3 text-left font-normal">{nom}</th>
                  <td className="w-2/5"><div className="h-2 rounded bg-trait"><div className="h-2 rounded bg-vert" style={{ width: `${(100 * acquis(l)) / l.length}%` }} /></div></td>
                  <td className="w-16 text-right tabular-nums">{acquis(l)} / {l.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        {dernier && <p>Dernier examen blanc : <strong>{nombre(dernier.note20)} / 20</strong> ({SUJETS[dernier.sujet]}).</p>}
      </div>
      <div className="space-y-4">
        <ReglesCopie />
        <aside className="rounded-md border border-trait bg-white p-4 text-sm">
          <h2 className="mb-2 text-base font-semibold">Origine des corrigés</h2>
          <p>Les PDF ne contiennent que les questions. Les réponses sont des propositions de formateur, pas le corrigé officiel : chacune est modifiable.</p>
          {aVerifier.length > 0 && (
            <details className="mt-2">
              <summary className="py-1 font-medium text-bleu">{aVerifier.length} réponses à vérifier</summary>
              <ul className="mt-1 space-y-2">{aVerifier.map((q) => <li key={q.id}><strong>{origine(q)} n° {q.numero}.</strong> {q.note_verification}</li>)}</ul>
            </details>
          )}
        </aside>
      </div>
    </div>
  )
}
