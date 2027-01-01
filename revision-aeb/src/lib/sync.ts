import { useSyncExternalStore } from 'react'
import type { Etat } from '../types'
import { enModification, lireEtat, remplacer, valeur } from './store'

/*
 * Sauvegarde sur le compte, disponible seulement quand l'application est ouverte comme page Claude.
 * Ailleurs (fichier local, npm start), window.claude n'existe pas et tout reste dans le navigateur.
 */
interface Copie { exists: boolean; data(): Record<string, unknown> | undefined; metadata: { fromCache: boolean; hasPendingWrites: boolean } }
interface Document { set(d: Record<string, unknown>): Promise<void>; onSnapshot(f: (c: Copie) => void, e: (x: unknown) => void): () => void }
interface Claude {
  use(n: 'db'): Promise<{ doc(chemin: string): Document } | null>
  use(n: 'user'): Promise<{ id(): Promise<string | null> } | null>
  use(n: 'downloads'): Promise<{ save(f: { filename: string; data: string }): Promise<unknown> } | null>
}
const claude = () => (globalThis as { claude?: Claude }).claude

export type Statut = 'local' | 'connexion' | 'attente' | 'compte' | 'erreur'
let statut: Statut = claude()?.use ? 'connexion' : 'local'
const abonnes = new Set<() => void>()
const dire = (s: Statut) => { if (s !== statut) { statut = s; abonnes.forEach((f) => f()) } }
export const useStatut = () => useSyncExternalStore((f) => { abonnes.add(f); return () => void abonnes.delete(f) }, () => statut)

/** Réunit deux états modifiés séparément. En cas de désaccord, l'appareil en cours l'emporte. */
export function fusionner(distant: Etat, local: Etat): Etat {
  const examens = new Map([...distant.historique, ...local.historique].map((r) => [r.date, r]))
  return {
    version: 1,
    corrections: { ...distant.corrections, ...local.corrections },
    progression: { ...distant.progression, ...local.progression },
    examen: local.examen ?? distant.examen,
    historique: [...examens.values()].sort((a, b) => a.date - b.date),
  }
}

// base : numéro de la dernière version commune avec le compte ; modifie : changements pas encore envoyés.
const CLE = 'revision-aeb-sync'
let suivi = { base: 0, modifie: false }
const noter = (s: Partial<typeof suivi>) => {
  suivi = { ...suivi, ...s }
  try { localStorage.setItem(CLE, JSON.stringify(suivi)) } catch { /* stockage indisponible : le compte suffit */ }
}

export async function demarrerSync() {
  const c = claude()
  if (!c?.use) return
  try {
    const s = JSON.parse(localStorage.getItem(CLE) ?? 'null')
    // Données présentes mais jamais envoyées : à fusionner, pas à écraser.
    suivi = typeof s?.base === 'number' ? { base: s.base, modifie: s.modifie === true } : { base: 0, modifie: localStorage.getItem('revision-aeb-v1') !== null }
  } catch { /* stockage indisponible */ }

  let doc: Document | undefined
  let pret = false // le compte a répondu : on peut écrire sans risque d'écraser
  let envoi = false
  let tour = 0
  let minuterie: ReturnType<typeof setTimeout> | undefined

  const envoyer = async () => {
    if (!doc || !pret || envoi || !suivi.modifie) return
    envoi = true
    const debut = tour
    const maj = Math.max(Date.now(), suivi.base + 1)
    try {
      const precedente = suivi.base
      noter({ base: maj })
      try { await doc.set({ maj, json: JSON.stringify(valeur()) }) } catch (e) { if (suivi.base === maj) noter({ base: precedente }); throw e }
      if (tour === debut) { noter({ modifie: false }); dire('compte') }
    } catch {
      dire('erreur')
    } finally {
      envoi = false
      if (tour !== debut) planifier()
    }
  }
  const planifier = (ms = 1200) => { clearTimeout(minuterie); minuterie = setTimeout(envoyer, ms) }

  enModification(() => {
    tour++
    noter({ modifie: true })
    if (pret) { dire('attente'); planifier() }
  })
  // Le téléphone met la page en veille sans prévenir : on envoie tout de suite, et on réessaie au retour.
  document.addEventListener('visibilitychange', () => void envoyer())
  window.addEventListener('online', () => void envoyer())

  try {
    const [db, user] = await Promise.all([c.use('db'), c.use('user')])
    const id = await user?.id()
    if (!db || !id) return dire('local')
    doc = db.doc(`data/users/${id}/etat`)
    const attente = setTimeout(() => { if (!pret) dire('erreur') }, 10_000)
    doc.onSnapshot((copie) => {
      if (copie.metadata.fromCache || copie.metadata.hasPendingWrites) return
      clearTimeout(attente)
      const d = copie.data()
      try {
        if (copie.exists && typeof d?.maj === 'number' && typeof d.json === 'string' && d.maj > suivi.base) {
          const distant = lireEtat(JSON.parse(d.json))
          remplacer(suivi.modifie ? fusionner(distant, valeur()) : distant)
          noter({ base: d.maj })
        }
      } catch {
        return dire('erreur') // copie illisible : ne rien écraser
      }
      pret = true
      if (suivi.modifie) { dire('attente'); planifier(0) } else dire('compte')
    }, () => { clearTimeout(attente); pret = false; dire('erreur') })
  } catch {
    dire('erreur')
  }
}

/** Enregistre un fichier. Renvoie false si l'utilisateur refuse ou si c'est impossible. */
export async function telecharger(nom: string, contenu: unknown): Promise<boolean> {
  const texte = JSON.stringify(contenu, null, 2)
  const c = claude()
  if (c?.use) {
    try {
      const d = await c.use('downloads')
      if (!d) return false
      await d.save({ filename: nom, data: texte })
      return true
    } catch {
      return false
    }
  }
  const url = URL.createObjectURL(new Blob([texte], { type: 'application/json' }))
  const a = document.createElement('a')
  a.href = url
  a.download = nom
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  return true
}
