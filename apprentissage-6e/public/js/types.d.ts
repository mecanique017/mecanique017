/**
 * Modèle de données de CAP Études (collège → lycée), vérifié par TypeScript (`npm run typecheck`)
 * sur les modules marqués `// @ts-check`. L'application reste du JavaScript sans compilation.
 */

// ─── Scolarité ──────────────────────────────────────────────────────────────
export type Cycle = 'college' | 'lycee';
export type Grade = '6e' | '5e' | '4e' | '3e' | '2nde' | '1re' | 'Tle';
/** Lycée : enseignement commun ou de spécialité. */
export type Track = 'tronc-commun' | 'specialite';
export type SubjectId = 'francais' | 'maths' | 'sciences' | 'histoire-geo' | 'anglais' | 'physique-chimie' | 'svt' | 'civisme' | 'perso';

export interface GradeInfo { id: Grade; cycle: Cycle; label: string; order: number }

// ─── Contenu ────────────────────────────────────────────────────────────────
/** Texte enrichi : **gras** + formules LaTeX entre $…$ (en ligne) ou $$…$$ (bloc). */
export type RichText = string;

export interface LessonRule { title: string; text: RichText; examples: RichText[] }
export interface Lesson { intro: RichText; rules: LessonRule[]; pitfalls: RichText[]; tip?: RichText }

interface ExerciseBase {
  notion?: string;
  question: RichText;
  hint: RichText;
  explanation: RichText;
  /** Correction détaillée étape par étape (affichée et lue à voix haute). */
  steps?: RichText[];
}
export interface QcmExercise extends ExerciseBase { type: 'qcm'; choices: RichText[]; answer: number }
export interface TrousExercise extends ExerciseBase { type: 'trous'; text: RichText; answers: string[][]; choices?: string[] }
export interface VraiFauxExercise extends ExerciseBase { type: 'vraifaux'; statement: RichText; answer: boolean; justifications?: RichText[]; justificationAnswer?: number }
export interface OrdreExercise extends ExerciseBase { type: 'ordre'; items: string[] }
export interface IdentificationExercise extends ExerciseBase { type: 'identification'; tokens: string[]; targets: number[] }
export interface DicteeExercise extends ExerciseBase { type: 'dictee'; text: string }
export type Exercise = QcmExercise | TrousExercise | VraiFauxExercise | OrdreExercise | IdentificationExercise | DicteeExercise;

/** Un chapitre = un nœud du graphe de connaissances. */
export interface Chapter {
  id: string;
  subject: SubjectId;
  subjectName?: string;
  grade?: Grade;
  track?: Track;
  /** Notions à maîtriser avant (arêtes du graphe). */
  prerequisites?: string[];
  domain?: string;
  title: string;
  emoji?: string;
  color?: string;
  summary?: string;
  lesson?: Lesson;
  generators?: Array<(rng: () => number, level: 1 | 2 | 3) => Exercise>;
}

// ─── Graphe ─────────────────────────────────────────────────────────────────
export type NodeStatus = 'verrouille' | 'disponible' | 'en-cours' | 'maitrise';
export interface GraphLayout {
  nodes: Array<{ id: string; x: number; y: number; w: number; h: number; grade: string }>;
  edges: Array<{ from: string; to: string }>;
  bands: Array<{ grade: string; x: number; w: number }>;
  width: number;
  height: number;
}

// ─── Progression de l'élève ─────────────────────────────────────────────────
export interface NotionProgress {
  attempts: number;
  correct: number;
  /** 0–100, moyenne glissante. */
  mastery: number;
  lastSeen: string | null;
  errors: Record<string, number>;
  srs?: { step: number; due: string };
}

export interface StreakState {
  count: number;
  best: number;
  /** Dernier jour d'activité (AAAA-MM-JJ). */
  last: string | null;
  /** Boucliers « gel de série » disponibles (max 3). */
  freezes: number;
  /** Jours sauvés par un gel. */
  frozen: string[];
}

export type QuestKind = 'bonnes-reponses' | 'sans-faute' | 'ecoutes' | 'xp' | 'series' | 'defi';
export interface Quest {
  id: string;
  period: 'jour' | 'semaine';
  kind: QuestKind;
  title: string;
  emoji: string;
  target: number;
  progress: number;
  /** Matière ciblée (ex. « 3 exercices de maths sans erreur »). */
  subject?: SubjectId;
  reward: { xp: number; coins: number; freezes?: number };
  claimed: boolean;
}
export interface QuestBoard { day: string; week: string; daily: Quest[]; weekly: Quest[] }

export type ItemCategory = 'accessoire' | 'tenue' | 'badge' | 'titre' | 'theme' | 'avatar';
export interface ShopItem {
  id: string;
  category: ItemCategory;
  name: string;
  /** emoji (accessoire, badge, avatar), couleur CSS (tenue), texte (titre), identifiant de thème. */
  visual: string;
  price: number;
  /** Niveau minimal requis. */
  level: number;
  rarity: 'commun' | 'rare' | 'epique' | 'legendaire';
}
export interface AvatarState {
  base: string;
  equipped: Partial<Record<'accessoire' | 'tenue' | 'badge' | 'titre' | 'theme', string>>;
}

export type LeagueTier = 'Bronze' | 'Argent' | 'Or' | 'Saphir' | 'Rubis' | 'Diamant';
export interface LeagueEntry { id: string; name: string; avatar: string; xp: number; me: boolean }
export interface LeagueState { tier: number; week: string; lastResult?: 'promu' | 'maintenu' | 'relegue' }

export interface Profile { name: string; avatar: string; grade: Grade; specialities: string[]; createdAt: string; jersey: string; club: string }

/** État complet enregistré sur l'appareil (local-first). */
export interface AppState {
  version: number;
  profile: Profile;
  xp: number;
  coins: number;
  streak: StreakState;
  daily: { date: string; xp: number; goalReached: boolean };
  notions: Record<string, NotionProgress>;
  badges: string[];
  inventory: string[];
  avatar: AvatarState;
  quests: QuestBoard | null;
  league: LeagueState;
  weeklyXp: Record<string, number>;
  stats: Record<string, number>;
  [key: string]: unknown;
}

// ─── Avatars (public/assets/avatars/<catégorie>/<id>.webp) ─────────────────
export type AccountRole = 'eleve' | 'parent';
export type AvatarCategory = 'portraits' | 'animaux' | 'super-heros' | 'football' | 'histoire-sciences' | 'concepts' | 'pop-culture';
export interface Avatar {
  /** Identifiant unique (nom du fichier sans extension) ; enregistré dans le profil sous la forme « p:<id> ». */
  id: string;
  label: string;
  category: AvatarCategory;
  /** Chemin relatif à public/ (ex. « assets/avatars/animaux/renard.webp »). */
  src: string;
  /** Types de compte pour lesquels l'avatar est mis en avant (tous restent sélectionnables). */
  roles: AccountRole[];
}
