// Mission de la semaine (change chaque lundi) et récompenses à débloquer (vestiaire).
// Module pur : la progression est stockée dans state.week (voir state.js).
import { isoWeek } from './utils.js';

/**
 * Chaque mission compte des « événements » envoyés par l'appli :
 *   { kind: 'series', subject, perfect } · { kind: 'answer', subject, correct } · { kind: 'challenge-win' }
 *   { kind: 'review-fix' } · { kind: 'brevet' } · { kind: 'day' } · { kind: 'redaction' }
 */
export const MISSIONS = [
  { id: 'maths-3', emoji: '📐', text: 'Termine 3 séries de maths', target: 3, match: (e) => e.kind === 'series' && e.subject === 'maths' },
  { id: 'francais-3', emoji: '🇫🇷', text: 'Termine 3 séries de français', target: 3, match: (e) => e.kind === 'series' && e.subject === 'francais' },
  { id: 'sciences-25', emoji: '🔬', text: 'Réponds juste à 20 questions de sciences', target: 20, match: (e) => e.kind === 'answer' && e.correct && e.subject === 'sciences' },
  { id: 'hg-25', emoji: '🏛️', text: 'Réponds juste à 20 questions d’histoire-géo', target: 20, match: (e) => e.kind === 'answer' && e.correct && e.subject === 'histoire-geo' },
  { id: 'anglais-25', emoji: '🇬🇧', text: 'Réponds juste à 20 questions d’anglais', target: 20, match: (e) => e.kind === 'answer' && e.correct && e.subject === 'anglais' },
  { id: 'parfait-2', emoji: '🌟', text: 'Réussis 2 séries sans aucune faute', target: 2, match: (e) => e.kind === 'series' && e.perfect },
  { id: 'defis-2', emoji: '⚡', text: 'Gagne 2 matchs de 90 s (ou fais 8 bonnes réponses dans un défi de 60 s)', target: 2, match: (e) => e.kind === 'challenge-win' },
  { id: 'revoir-5', emoji: '🔁', text: 'Corrige 5 exercices de « À revoir »', target: 5, match: (e) => e.kind === 'review-fix' },
  { id: 'brevet-1', emoji: '🎓', text: 'Obtiens un brevet (8/10 ou plus)', target: 1, match: (e) => e.kind === 'brevet' },
  { id: 'jours-4', emoji: '📅', text: 'Entraîne-toi 4 jours différents cette semaine', target: 4, match: (e) => e.kind === 'day' },
];
export const MISSION_REWARD = 60;

/** Mission de la semaine : choisie de façon stable à partir du numéro de semaine. */
export function missionOfWeek(weekId = isoWeek()) {
  let h = 0;
  for (const c of weekId) h = (Math.imul(31, h) + c.charCodeAt(0)) | 0;
  return MISSIONS[Math.abs(h) % MISSIONS.length];
}

// --- Vestiaire : avatars et maillots débloqués avec les points (XP) ---------------------
export const AVATAR_UNLOCKS = [
  { emoji: '🐉', xp: 200 }, { emoji: '🦖', xp: 350 }, { emoji: '🤖', xp: 500 }, { emoji: '🦸', xp: 750 },
  { emoji: '🧙', xp: 1000 }, { emoji: '👑', xp: 1400 }, { emoji: '🌟', xp: 2000 }, { emoji: '🐐', xp: 3000 },
];
export const JERSEYS = [
  { id: 'blanc', name: 'Blanc', css: '#ffffff', xp: 0 },
  { id: 'bleu', name: 'Bleu', css: '#1e5bd8', xp: 0 },
  { id: 'rouge', name: 'Rouge', css: '#d63031', xp: 100 },
  { id: 'vert', name: 'Vert', css: '#1e8e3e', xp: 250 },
  { id: 'jaune', name: 'Jaune', css: '#fdcb6e', xp: 400 },
  { id: 'noir', name: 'Noir', css: '#2d3436', xp: 600 },
  { id: 'raye', name: 'Rayé bleu et blanc', css: 'repeating-linear-gradient(90deg,#1e5bd8 0 6px,#fff 6px 12px)', xp: 800 },
  { id: 'damier', name: 'Damier rouge et blanc', css: 'repeating-conic-gradient(#d63031 0 25%,#fff 0 50%) 0 0/12px 12px', xp: 1000 },
  { id: 'or', name: 'Or', css: 'linear-gradient(135deg,#f6d365,#c9a227,#f6d365)', xp: 2000 },
];
export const jerseyOf = (id) => JERSEYS.find((j) => j.id === id) || JERSEYS[1];
