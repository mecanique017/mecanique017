import { useEffect, useState } from 'react'
import { demander } from '../components/Confirmation'
import { Choix, Corrige, Entete, Figure, Pieges, ReglesCopie } from '../components/Question'
import { comparer } from '../lib/compare'
import { COEFFICIENT, DUREE_MS, noter, proposer, tirer } from '../lib/examen'
import { QUESTIONS, SUJETS, THEMES, appliquer, duSujet, nombre } from '../lib/questions'
import { modifier, useEtat } from '../lib/store'
import type { ExamenEnCours, Question, Reponse, Resultat, Sujet, Theme } from '../types'

const majExamen = (f: (x: ExamenEnCours) => ExamenEnCours) => modifier((e) => (e.examen ? { ...e, examen: f(e.examen) } : e))
const repondu = (r?: Reponse) => !!(r?.texte?.trim() || r?.choix?.length || Object.values(r?.reperes ?? {}).some((v) => v.trim()))
const haut = () => window.scrollTo(0, 0)

export default function Examen() {
  const { examen, corrections, historique } = useEtat()
  const [resultat, setResultat] = useState<Resultat>()
  if (!examen) return resultat ? <Bilan r={resultat} fermer={() => setResultat(undefined)} /> : <Depart historique={historique} />
  const questions = examen.questionIds.flatMap((id) => {
    const q = QUESTIONS.find((x) => x.id === id)
    return q ? [appliquer(q, corrections[id])] : []
  })
  if (!examen.fin) return <Epreuve examen={examen} questions={questions} />
  return <Correction examen={examen} questions={questions} terminer={(r) => {
    modifier((e) => ({ ...e, examen: null, historique: [...e.historique, r] }))
    setResultat(r)
    haut()
  }} />
}

function Depart({ historique }: { historique: Resultat[] }) {
  const demarrer = (sujet: Sujet) => {
    modifier((e) => ({ ...e, examen: { sujet, questionIds: tirer(sujet), debut: Date.now(), reponses: {}, points: {} } }))
    haut()
  }
  const sujets = (Object.keys(SUJETS) as Sujet[]).map((s) => {
    if (s === 'mixte') return [s, '5 questions tirées de chacun des quatre sujets, note ramenée sur 20.'] as const
    const l = duSujet(s)
    const total = l.reduce((t, q) => t + q.bareme, 0)
    return [s, `${l.length} questions, barème sur ${total} points${total === 20 ? '' : ', ramené sur 20'}.`] as const
  })
  return (
    <div className="space-y-8">
      <div>
        <h1>Examen blanc</h1>
        <p className="mt-2 max-w-prose text-sourd">2 heures, coefficient {COEFFICIENT}. Le chrono démarre dès le choix du sujet et continue si vous fermez la page. Vous vous notez ensuite au barème.</p>
      </div>
      <ul className="divide-y divide-trait border-y border-trait">
        {sujets.map(([s, texte]) => (
          <li key={s} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div><h2>{SUJETS[s]}</h2><p className="text-sm text-sourd">{texte}</p></div>
            <button type="button" className="btn btn-1" onClick={() => demarrer(s)} aria-label={`Démarrer : ${SUJETS[s]}`}>Démarrer</button>
          </li>
        ))}
      </ul>
      <ReglesCopie />
      <section>
        <h2 className="mb-2">Historique</h2>
        {!historique.length ? <p className="text-sourd">Vos notes apparaîtront ici après votre premier examen.</p> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-md text-left text-sm tabular-nums">
              <thead><tr className="border-b border-trait"><th className="py-2">Date</th><th>Sujet</th><th>Durée</th><th className="text-right">Points</th><th className="text-right">Note / 20</th></tr></thead>
              <tbody>{[...historique].reverse().map((r) => (
                <tr key={r.date} className="border-b border-trait"><td className="py-2">{new Date(r.date).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</td><td>{SUJETS[r.sujet]}</td><td>{r.dureeMin} min</td><td className="text-right">{nombre(r.points)} / {nombre(r.total)}</td><td className="text-right font-semibold">{nombre(r.note20)}</td></tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

function Chrono({ debut }: { debut: number }) {
  const [t, setT] = useState(Date.now)
  const reste = Math.max(0, debut + DUREE_MS - t)
  useEffect(() => {
    const i = setInterval(() => setT(Date.now()), 500)
    return () => clearInterval(i)
  }, [])
  useEffect(() => {
    if (reste === 0) { majExamen((x) => ({ ...x, fin: x.fin ?? x.debut + DUREE_MS })); haut() }
  }, [reste])
  const s = Math.ceil(reste / 1000)
  const p = (n: number) => String(n).padStart(2, '0')
  return <span role="timer" className={`text-xl font-bold tabular-nums ${s <= 600 ? 'text-rouge' : ''}`}>{Math.floor(s / 3600)}:{p(Math.floor(s / 60) % 60)}:{p(s % 60)}</span>
}

function Epreuve({ examen, questions }: { examen: ExamenEnCours; questions: Question[] }) {
  const faits = questions.filter((q) => repondu(examen.reponses[q.id])).length
  const repondre = (id: string, r: Reponse) => majExamen((x) => ({ ...x, reponses: { ...x.reponses, [id]: { ...x.reponses[id], ...r } } }))
  const rendre = async () => {
    if (!(await demander(`Rendre la copie ? ${faits} question(s) traitée(s) sur ${questions.length}.`, 'Rendre'))) return
    majExamen((x) => ({ ...x, fin: x.fin ?? Math.min(Date.now(), x.debut + DUREE_MS) }))
    haut()
  }
  return (
    <div className="space-y-5">
      <h1>{SUJETS[examen.sujet]}</h1>
      <div className="sticky top-0 z-20 -mx-4 flex flex-wrap items-center justify-between gap-3 border-b border-trait bg-fond px-4 py-3">
        <Chrono debut={examen.debut} />
        <span className="text-sm">{faits} / {questions.length} traitées</span>
        <div className="flex gap-2">
          <button type="button" className="btn" onClick={async () => { if (await demander('Abandonner cet examen ? Vos réponses seront perdues.', 'Abandonner l’examen')) modifier((e) => ({ ...e, examen: null })) }}>Abandonner</button>
          <button type="button" className="btn btn-1" onClick={rendre}>Rendre la copie</button>
        </div>
      </div>
      <nav aria-label="Questions" className="flex flex-wrap gap-1.5">
        {questions.map((q, i) => (
          <button key={q.id} type="button" aria-label={`Question ${i + 1}${repondu(examen.reponses[q.id]) ? ', traitée' : ''}`} onClick={() => document.getElementById(q.id)?.scrollIntoView()}
            className={`size-10 rounded border text-sm tabular-nums ${repondu(examen.reponses[q.id]) ? 'border-bleu bg-bleu text-white' : 'border-trait bg-white'}`}>{i + 1}</button>
        ))}
      </nav>
      {questions.map((q, i) => {
        const r = examen.reponses[q.id]
        const reperes = q.type === 'schema_hotspots' ? (q.hotspots ?? []).filter((h) => h.demande) : []
        return (
          <article key={q.id} id={q.id} className="panneau scroll-mt-32 space-y-4">
            <div><p className="text-sm font-semibold text-bleu">Question {i + 1}</p><Entete q={q} /></div>
            <Figure q={q} />
            {q.type === 'qcm' ? <Choix q={q} valeur={r?.choix ?? []} onChange={(choix) => repondre(q.id, { choix })} />
              : reperes.length ? (
                <div className="grid gap-3 sm:grid-cols-2">{reperes.map((h) => (
                  <label key={h.id} className="flex items-center gap-3"><span className="w-6 text-right font-bold">{h.id}</span>
                    <input className="champ" autoComplete="off" value={r?.reperes?.[h.id] ?? ''} onChange={(e) => repondre(q.id, { reperes: { ...r?.reperes, [h.id]: e.target.value } })} /></label>
                ))}</div>
              ) : <textarea aria-label={`Réponse à la question ${i + 1}`} className="champ min-h-28" value={r?.texte ?? ''} onChange={(e) => repondre(q.id, { texte: e.target.value })} />}
          </article>
        )
      })}
      <button type="button" className="btn btn-1" onClick={rendre}>Rendre la copie</button>
    </div>
  )
}

function Correction({ examen, questions, terminer }: { examen: ExamenEnCours; questions: Question[]; terminer: (r: Resultat) => void }) {
  // Points proposés par la correction automatique, tant que l'utilisateur n'a rien saisi.
  const pts = Object.fromEntries(questions.flatMap((q) => {
    const p = examen.points[q.id] ?? (repondu(examen.reponses[q.id]) ? proposer(q, examen) : 0)
    return p === null ? [] : [[q.id, p]]
  }))
  const r = noter({ ...examen, points: pts }, questions)
  const manquantes = questions.filter((q) => pts[q.id] === undefined)
  const donner = (id: string, p?: number) => majExamen((x) => {
    const points = { ...x.points }
    if (p === undefined) delete points[id]
    else points[id] = p
    return { ...x, points }
  })
  const valider = () => {
    if (manquantes.length) return document.getElementById(`c-${manquantes[0].id}`)?.scrollIntoView()
    terminer(r)
  }
  return (
    <div className="space-y-5">
      <div><h1>Auto-évaluation : {SUJETS[examen.sujet]}</h1>
        <p className="mt-2 max-w-prose text-sourd">Comparez chaque réponse au corrigé et attribuez vos points. QCM et schémas sont pré-notés : ajustez si besoin.</p></div>
      <div className="sticky top-0 z-20 -mx-4 flex flex-wrap items-center justify-between gap-3 border-b border-trait bg-fond px-4 py-3">
        <p><strong className="text-xl tabular-nums">{nombre(r.points)} / {nombre(r.total)}</strong>{r.total !== 20 && <span className="text-sourd"> soit {nombre(r.note20)} / 20</span>}</p>
        <button type="button" className="btn btn-1" onClick={valider}>{manquantes.length ? `Encore ${manquantes.length} à noter` : 'Enregistrer la note'}</button>
      </div>
      {questions.map((q, i) => {
        const rep = examen.reponses[q.id]
        const reperes = q.type === 'schema_hotspots' ? (q.hotspots ?? []).filter((h) => h.demande) : []
        return (
          <article key={q.id} id={`c-${q.id}`} className="panneau scroll-mt-24 space-y-4">
            <div><p className="text-sm font-semibold text-bleu">Question {i + 1}</p><Entete q={q} /></div>
            <Figure q={q} noms />
            {q.type === 'qcm' ? <Choix q={q} valeur={rep?.choix ?? []} corrige /> : (
              <section className="max-w-prose rounded-md bg-fond p-3"><h3 className="mb-1 font-semibold">Votre réponse</h3>
                {!repondu(rep) ? <p className="text-sourd">Sans réponse</p> : reperes.length ? (
                  <ul>{reperes.map((h) => {
                    const v = comparer(rep?.reperes?.[h.id] ?? '', h, q.hotspots)
                    return <li key={h.id}><strong>{h.id}</strong> – {rep?.reperes?.[h.id] || '…'} <span className={v === 'juste' ? 'text-vert' : 'text-rouge'}>({v === 'juste' ? 'juste' : `attendu : ${h.label}`})</span></li>
                  })}</ul>
                ) : <p className="whitespace-pre-line">{rep?.texte}</p>}
              </section>
            )}
            <Corrige q={q} />
            <Pieges q={q} />
            <div className="flex flex-wrap items-center gap-2 border-t border-trait pt-4">
              <label className="flex items-center gap-2 font-semibold">Points
                <input type="number" inputMode="decimal" min={0} max={q.bareme} step={0.25} className="champ w-24" value={pts[q.id] ?? ''}
                  onChange={(e) => donner(q.id, e.target.value === '' ? undefined : Math.min(q.bareme, Math.max(0, Number(e.target.value))))} />
              </label>
              <span>/ {nombre(q.bareme)}</span>
              {[['0', 0], ['Moitié', q.bareme / 2], ['Tout', q.bareme]].map(([nom, v]) => <button key={nom} type="button" className="btn" onClick={() => donner(q.id, v as number)}>{nom}</button>)}
            </div>
          </article>
        )
      })}
      <button type="button" className="btn btn-1" onClick={valider}>{manquantes.length ? `Encore ${manquantes.length} à noter` : 'Enregistrer la note'}</button>
    </div>
  )
}

function Bilan({ r, fermer }: { r: Resultat; fermer: () => void }) {
  return (
    <div className="max-w-xl space-y-6">
      <h1>Résultat : {SUJETS[r.sujet]}</h1>
      <p><strong className="text-5xl tabular-nums">{nombre(r.note20)}</strong><span className="text-xl"> / 20</span><br />
        <span className="text-sourd">{nombre(r.points)} points sur {nombre(r.total)} en {r.dureeMin} min. Avec le coefficient {COEFFICIENT} : {nombre(r.note20 * COEFFICIENT)} / {20 * COEFFICIENT}.</span></p>
      <table className="w-full text-sm">
        <caption className="mb-2 text-left text-base font-semibold">Par thème, du plus faible au plus solide</caption>
        <tbody>{(Object.entries(r.parTheme) as [Theme, { points: number; total: number }][]).sort((a, b) => a[1].points / a[1].total - b[1].points / b[1].total).map(([t, v]) => (
          <tr key={t}><th scope="row" className="py-1.5 text-left font-normal">{THEMES[t]}</th>
            <td className="w-2/5"><div className="h-2 rounded bg-trait"><div className="h-2 rounded bg-bleu" style={{ width: `${(100 * v.points) / v.total}%` }} /></div></td>
            <td className="w-24 text-right tabular-nums">{nombre(v.points)} / {nombre(v.total)}</td></tr>
        ))}</tbody>
      </table>
      <div className="flex gap-3"><a className="btn" href="#fiches">Revoir les fiches</a><button type="button" className="btn btn-1" onClick={fermer}>Retour aux examens</button></div>
    </div>
  )
}
