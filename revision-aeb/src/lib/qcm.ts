import donnees from '../data/qcm.json'
import type { Question } from '../types'
import { melanger } from './examen'

export interface Qcm {
  enonce: string
  choix: string[]
  /** Index des bonnes réponses dans `choix`. */
  bonnes: number[]
  explication?: string
  /** Repère du schéma concerné. */
  repere?: string
}
interface Texte { enonce: string; bonnes: string[]; fausses: string[]; explication?: string }

const TEXTES = donnees.textes as Record<string, Texte[]>
const SCHEMAS = donnees.schemas as Record<string, { modele?: string; leurres?: string[] }>

const monter = ({ bonnes, fausses, ...reste }: Texte & { repere?: string }): Qcm => {
  const choix = melanger([...bonnes, ...fausses])
  return { ...reste, choix, bonnes: choix.flatMap((c, i) => (bonnes.includes(c) ? [i] : [])) }
}

/**
 * Transforme une question d'examen en une série de QCM, choix mélangés :
 * – schéma : un QCM par repère demandé, les autres noms du schéma servant de mauvaises réponses ;
 * – QCM du sujet : repris tel quel ;
 * – rédaction : QCM écrits dans data/qcm.json.
 */
export function enQcm(q: Question): Qcm[] {
  if (q.type === 'schema_hotspots') {
    const { modele = 'Quel est l’élément repéré {id} ?', leurres = [] } = SCHEMAS[q.id] ?? {}
    const tous = q.hotspots ?? []
    return tous.filter((h) => h.demande && h.label).map((h) => {
      const autres = [...new Set([...tous.map((x) => x.label), ...leurres])].filter((l) => l && l !== h.label)
      return monter({ enonce: modele.replace('{id}', h.id), bonnes: [h.label], fausses: melanger(autres).slice(0, 3), repere: h.id })
    })
  }
  if (q.type === 'qcm' && q.choix && q.bonnes_reponses)
    return [monter({ enonce: q.question, bonnes: q.bonnes_reponses.map((i) => q.choix![i]), fausses: q.choix.filter((_, i) => !q.bonnes_reponses!.includes(i)) })]
  return (TEXTES[q.id] ?? []).map(monter)
}

/** Juste seulement si toutes les bonnes réponses, et elles seules, sont cochées. */
export const estJuste = (q: Qcm, choisis: number[]) => choisis.length === q.bonnes.length && q.bonnes.every((i) => choisis.includes(i))
