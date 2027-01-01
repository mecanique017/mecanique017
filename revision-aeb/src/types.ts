export type Zone = 'pacifique' | 'classique' | 'bonus'
export type Session = 'fev2026' | 'sep2026'
export type Theme = 'moteur_depollution' | 'trains_roulants' | 'elec_ve' | 'freinage_transmission' | 'securite_atelier'
export type TypeQuestion = 'redaction' | 'qcm' | 'schema_hotspots' | 'flashcard'

/** Repère posé sur un schéma. x et y sont en % de l'image. */
export interface Hotspot {
  id: string
  x: number
  y: number
  label: string
  alias: string[]
  /** true si le sujet demande ce repère (les autres servent d'entraînement). */
  demande: boolean
  verification_requise?: boolean
  note?: string
}

export interface Question {
  id: string
  zone: Zone
  numero: number
  /** Absente pour les questions bonus. */
  session?: Session
  theme: Theme
  categorie?: string
  bareme: number
  type: TypeQuestion
  question: string
  reponse_attendue: string
  points_cles: string[]
  pieges_copie: string[]
  image_path?: string
  hotspots?: Hotspot[]
  choix?: string[]
  /** Index (base 0) des bonnes réponses dans `choix`. */
  bonnes_reponses?: number[]
  verification_requise?: boolean
  note_verification?: string
}

/** Correction personnelle d'un corrigé ou de repères. */
export interface Correction {
  reponse_attendue?: string
  hotspots?: Hotspot[]
  verifie?: boolean
}

export interface Reponse {
  texte?: string
  choix?: number[]
  reperes?: Record<string, string>
}

/** « zone:session » pour un sujet complet, ou tirage mixte. */
export type Sujet = `${'pacifique' | 'classique'}:${Session}` | 'mixte'

export interface ExamenEnCours {
  sujet: Sujet
  questionIds: string[]
  debut: number
  fin?: number
  reponses: Record<string, Reponse>
  points: Record<string, number>
}

export interface Resultat {
  date: number
  sujet: Sujet
  points: number
  total: number
  note20: number
  dureeMin: number
  parTheme: Partial<Record<Theme, { points: number; total: number }>>
}

export interface Etat {
  version: 1
  corrections: Record<string, Correction>
  progression: Record<string, 'acquis' | 'a_revoir'>
  examen: ExamenEnCours | null
  historique: Resultat[]
}
