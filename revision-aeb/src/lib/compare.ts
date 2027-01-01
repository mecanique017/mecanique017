import type { Hotspot } from '../types'

export type Verdict = 'juste' | 'proche' | 'faux' | 'vide'

const MOTS_VIDES = new Set(['le', 'la', 'les', 'l', 'un', 'une', 'de', 'du', 'des', 'd', 'a', 'au', 'aux', 'en', 'et', 'ou', 'sens', 'cote'])

export function mots(texte: string): string[] {
  return texte
    .replace(/œ/gi, 'oe')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9+]+/g, ' ')
    .split(' ')
    .filter((m) => m && !MOTS_VIDES.has(m))
    .map((m) => (m.length > 3 ? m.replace(/[sx]$/, '') : m))
}

/** Vrai si a et b sont égaux, à une faute de frappe près sur les mots longs. */
function motProche(a: string, b: string): boolean {
  if (a === b) return true
  if (Math.min(a.length, b.length) < 6 || Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  const [ra, rb] = [a.slice(i), b.slice(i)]
  return (
    ra.slice(1) === rb.slice(1) || // lettre remplacée
    ra.slice(1) === rb || // lettre en trop
    ra === rb.slice(1) || // lettre manquante
    (ra[0] === rb[1] && ra[1] === rb[0] && ra.slice(2) === rb.slice(2)) // lettres inversées
  )
}

const contient = (reponse: string[], attendu: string[]) =>
  attendu.length > 0 && attendu.every((m) => reponse.some((r) => motProche(r, m)))

const formes = (h: Hotspot) => [h.label, ...h.alias].map(mots).filter((f) => f.length)

/**
 * Compare une saisie au nom attendu.
 * `autres` : repères du même schéma. Si la saisie correspond plus précisément
 * à l'un d'eux (« support d'amortisseur » pour « amortisseur »), elle est refusée.
 */
export function comparer(saisie: string, attendu: Hotspot, autres: Hotspot[] = []): Verdict {
  const r = mots(saisie)
  if (!r.length) return 'vide'
  const precision = (h: Hotspot) => Math.max(0, ...formes(h).filter((f) => contient(r, f)).map((f) => f.length))
  const score = precision(attendu)
  const rival = Math.max(0, ...autres.filter((h) => h.id !== attendu.id && h.label !== attendu.label).map(precision))
  if (score > 0 && score >= rival) return 'juste'
  if (rival > 0) return 'faux'
  const partiel = formes(attendu).some((f) => f.some((m) => m.length > 3 && r.some((x) => motProche(x, m))))
  return partiel ? 'proche' : 'faux'
}
