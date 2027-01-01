import donnees from '../data/questions.json'
import type { Correction, Question, Session, Sujet, Theme, Zone } from '../types'

export const QUESTIONS = donnees as Question[]

export const ZONES: Record<Zone, string> = { pacifique: 'Pacifique', classique: 'Classique', bonus: 'Bonus' }
export const SESSIONS: Record<Session, string> = { sep2026: 'septembre 2026', fev2026: 'février 2026' }
export const SUJETS: Record<Sujet, string> = {
  'pacifique:sep2026': 'Pacifique, septembre 2026',
  'classique:sep2026': 'Classique, septembre 2026',
  'pacifique:fev2026': 'Pacifique, février 2026',
  'classique:fev2026': 'Classique, février 2026',
  mixte: 'Mixte',
}
export const duSujet = (s: Sujet) => QUESTIONS.filter((q) => `${q.zone}:${q.session}` === s)
export const origine = (q: Question) => ZONES[q.zone] + (q.session ? ` ${SESSIONS[q.session]}` : '')

/** Questions qui portent sur la même notion, d'un sujet à l'autre. */
const RECURRENCES = [
  ['pac-11', 'cla-04'],
  ['pac-18', 'fpac-10'],
  ['cla-20', 'fpac-18'],
  ['cla-01', 'fpac-03'],
  ['cla-11', 'fcla-10'],
  ['cla-15', 'fcla-14'],
  ['cla-19', 'fcla-18'],
  ['fcla-05', 'fpac-12'],
  ['pac-20', 'fcla-12'],
]
export const memeNotion = (id: string) => RECURRENCES.filter((g) => g.includes(id)).flat().filter((x) => x !== id)
export const THEMES: Record<Theme, string> = {
  moteur_depollution: 'Moteur / dépollution',
  trains_roulants: 'Trains roulants',
  elec_ve: 'Élec / VE',
  freinage_transmission: 'Freinage / transmission',
  securite_atelier: 'Sécurité atelier',
}
export const CATEGORIES: Record<string, string> = {
  huiles: 'Huiles, normes ACEA / API',
  fusibles: 'Fusibles',
  pneus: 'DOT pneu, Loi Montagne',
  abs: 'ABS',
  stoechiometrie: 'Stœchiométrie, dépollution',
  cinematique: 'Chaîne cinématique',
  fluides_habilitation: 'F-Gas, habilitation',
}
export const REGLES_COPIE = [
  'Tout écrire sur la feuille de composition : ce qui est noté sur le sujet n’est pas corrigé.',
  'Aucun signe distinctif ni signature sur la copie, sous peine d’exclusion.',
  'Recopier le numéro de la question et les repères (1, 2… ou A, B…) devant chaque réponse.',
]

const images = import.meta.glob<string>('../assets/schemas/*.png', { eager: true, import: 'default', query: '?inline' })
export const urlImage = (chemin: string) => images[`../assets/${chemin}`]

/** Applique les corrections personnelles par-dessus les données d'origine. */
export function appliquer(q: Question, c?: Correction): Question {
  if (!c) return q
  return {
    ...q,
    reponse_attendue: c.reponse_attendue ?? q.reponse_attendue,
    hotspots: c.hotspots ?? q.hotspots,
    verification_requise: q.verification_requise && !c.verifie,
  }
}

export const points = (n: number) => `${n.toLocaleString('fr-FR')} pt${n >= 2 ? 's' : ''}`
export const nombre = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 2 })
