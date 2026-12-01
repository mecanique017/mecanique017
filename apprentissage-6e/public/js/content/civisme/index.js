// Matière Civisme : modules, et règles de validation qui rapportent des pièces et des distinctions.
import regles from './regles-ecole.js';
import valeurs from './valeurs-republique.js';
import diversite from './diversite.js';
import harcelement from './harcelement.js';
import relations from './relations.js';
import numerique from './numerique.js';

export const CIVISME_CHAPTERS = [regles, valeurs, diversite, harcelement, relations, numerique];
export const CIVISME_IDS = CIVISME_CHAPTERS.map((c) => c.id);

export const CIVISME_SUBJECT = {
  id: 'civisme',
  name: 'Civisme',
  emoji: '🤝',
  color: '#16a085',
  domains: ['Vivre ensemble', 'Valeurs de la République', 'Respect et diversité', 'Relations et communication', 'Citoyenneté numérique'],
  chapters: CIVISME_CHAPTERS,
};
