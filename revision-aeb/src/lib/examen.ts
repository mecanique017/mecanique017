import type { ExamenEnCours, Question, Resultat, Sujet, Theme } from '../types'
import { comparer } from './compare'
import { SUJETS, duSujet, memeNotion } from './questions'

export const DUREE_MS = 2 * 60 * 60 * 1000
export const COEFFICIENT = 2

export function melanger<T>(liste: T[]): T[] {
  const t = [...liste]
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[t[i], t[j]] = [t[j], t[i]]
  }
  return t
}

/** Sujet complet dans l'ordre, ou mixte : 5 questions de chacun des 4 sujets, sans deux fois la même notion. */
export function tirer(sujet: Sujet): string[] {
  if (sujet !== 'mixte') return duSujet(sujet).map((q) => q.id)
  const tirage: string[] = []
  for (const s of (Object.keys(SUJETS) as Sujet[]).filter((x) => x !== 'mixte')) {
    const libres = melanger(duSujet(s).map((q) => q.id)).filter((id) => !memeNotion(id).some((x) => tirage.includes(x)))
    tirage.push(...libres.slice(0, 5))
  }
  return melanger(tirage)
}

const quart = (n: number) => Math.round(n * 4) / 4

/** Points proposés automatiquement (QCM et schémas) ; null si l'auto-évaluation est manuelle. */
export function proposer(q: Question, examen: ExamenEnCours): number | null {
  const r = examen.reponses[q.id]
  if (q.type === 'qcm') {
    const ok = q.bonnes_reponses ?? []
    const choisis = r?.choix ?? []
    const justes = choisis.filter((c) => ok.includes(c)).length
    const erreurs = choisis.length - justes
    return quart((Math.max(0, justes - erreurs) / ok.length) * q.bareme)
  }
  if (q.type === 'schema_hotspots') {
    const demandes = (q.hotspots ?? []).filter((h) => h.demande)
    if (!demandes.length) return null
    const justes = demandes.filter((h) => comparer(r?.reperes?.[h.id] ?? '', h, q.hotspots) === 'juste').length
    return quart((justes / demandes.length) * q.bareme)
  }
  return null
}

export function noter(examen: ExamenEnCours, questions: Question[]): Resultat {
  const parTheme: Resultat['parTheme'] = {}
  let obtenus = 0
  let total = 0
  for (const q of questions) {
    const p = Math.min(q.bareme, Math.max(0, examen.points[q.id] ?? 0))
    obtenus += p
    total += q.bareme
    const t = (parTheme[q.theme as Theme] ??= { points: 0, total: 0 })
    t.points += p
    t.total += q.bareme
  }
  const fin = examen.fin ?? Date.now()
  return {
    date: fin,
    sujet: examen.sujet,
    points: obtenus,
    total,
    note20: total ? Math.round((obtenus / total) * 2000) / 100 : 0,
    dureeMin: Math.round((fin - examen.debut) / 60000),
    parTheme,
  }
}
