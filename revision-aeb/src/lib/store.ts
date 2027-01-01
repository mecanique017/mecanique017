import { useSyncExternalStore } from 'react'
import type { Etat, Hotspot } from '../types'

const CLE = 'revision-aeb-v1'
const vide = (): Etat => ({ version: 1, corrections: {}, progression: {}, examen: null, historique: [] })

const objet = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const nb = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)

function lireHotspots(v: unknown): Hotspot[] | undefined {
  if (!Array.isArray(v)) return undefined
  return v.map((h) => {
    if (!objet(h) || typeof h.id !== 'string' || typeof h.label !== 'string' || !nb(h.x) || !nb(h.y))
      throw new Error('Un repère du fichier est incomplet (id, label, x ou y).')
    return {
      id: h.id,
      label: h.label,
      x: Math.min(100, Math.max(0, h.x)),
      y: Math.min(100, Math.max(0, h.y)),
      alias: Array.isArray(h.alias) ? h.alias.filter((a): a is string => typeof a === 'string') : [],
      demande: h.demande !== false,
      ...(h.verification_requise === true && { verification_requise: true }),
      ...(typeof h.note === 'string' && { note: h.note }),
    }
  })
}

/** Valide un fichier importé. Lève une erreur lisible si le format n'est pas le bon. */
export function lireEtat(brut: unknown): Etat {
  if (!objet(brut) || brut.version !== 1 || !objet(brut.corrections))
    throw new Error('Ce fichier n’est pas une sauvegarde de Révision AEB.')
  const etat = vide()
  for (const [id, c] of Object.entries(brut.corrections)) {
    if (!objet(c)) continue
    const hotspots = lireHotspots(c.hotspots)
    etat.corrections[id] = {
      ...(typeof c.reponse_attendue === 'string' && { reponse_attendue: c.reponse_attendue }),
      ...(hotspots && { hotspots }),
      ...(c.verifie === true && { verifie: true }),
    }
  }
  if (objet(brut.progression))
    for (const [id, v] of Object.entries(brut.progression)) if (v === 'acquis' || v === 'a_revoir') etat.progression[id] = v
  if (Array.isArray(brut.historique))
    etat.historique = brut.historique.filter(
      (r) => objet(r) && nb(r.date) && nb(r.points) && nb(r.total) && nb(r.note20) && nb(r.dureeMin) && objet(r.parTheme),
    ) as Etat['historique']
  const e = brut.examen
  if (objet(e) && Array.isArray(e.questionIds) && nb(e.debut) && objet(e.reponses) && objet(e.points)) etat.examen = e as unknown as Etat['examen']
  return etat
}

function charger(): Etat {
  try {
    const texte = localStorage.getItem(CLE)
    return texte ? lireEtat(JSON.parse(texte)) : vide()
  } catch {
    return vide()
  }
}

let etat = charger()
let erreur = false
const abonnes = new Set<() => void>()
const prevenir = () => abonnes.forEach((f) => f())

let surModification: (() => void) | undefined
/** Prévient la sauvegarde sur le compte à chaque changement fait par l'utilisateur. */
export const enModification = (f: () => void) => { surModification = f }
export const valeur = () => etat

export function modifier(f: (e: Etat) => Etat) {
  remplacer(f(etat))
  surModification?.()
}

export function remplacer(nouveau: Etat) {
  etat = nouveau
  try {
    localStorage.setItem(CLE, JSON.stringify(etat))
    erreur = false
  } catch {
    erreur = true
  }
  prevenir()
}

const abonner = (f: () => void) => {
  abonnes.add(f)
  return () => void abonnes.delete(f)
}
// Un autre onglet a modifié les données : on recharge pour ne pas les écraser.
if (typeof window !== 'undefined')
  window.addEventListener('storage', (ev) => {
    if (ev.key === CLE || ev.key === null) {
      etat = charger()
      prevenir()
    }
  })

export const useEtat = () => useSyncExternalStore(abonner, () => etat)
export const useErreurSauvegarde = () => useSyncExternalStore(abonner, () => erreur)
export const etatVide = vide

export function corriger(id: string, c: Partial<Etat['corrections'][string]>) {
  modifier((e) => {
    const suite = { ...e.corrections[id], ...c }
    for (const k of Object.keys(suite) as (keyof typeof suite)[]) if (suite[k] === undefined) delete suite[k]
    const corrections = { ...e.corrections, [id]: suite }
    if (!Object.keys(suite).length) delete corrections[id]
    return { ...e, corrections }
  })
}
