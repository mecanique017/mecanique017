// Matière Culture générale : repères sur le monde, la France, les arts, les sciences, le sport et la nature.
import monde from './monde.js';
import france from './france.js';
import arts from './arts.js';
import sciences from './sciences.js';
import sport from './sport.js';
import nature from './nature.js';

export const CULTURE_CHAPTERS = [monde, france, arts, sciences, sport, nature];

export const CULTURE_SUBJECT = {
  id: 'culture',
  name: 'Culture générale',
  emoji: '🧠',
  color: '#f39c12',
  domains: ['Géographie du monde', 'La France', 'Arts et lettres', 'Sciences et découvertes', 'Sport', 'Nature et vivant'],
  chapters: CULTURE_CHAPTERS,
};
