// Culture générale – Sciences, inventions et espace.
import { bankGenerators } from '../bank.js';

export default {
  id: 'cg-sciences', subject: 'culture', subjectName: 'Culture générale', domain: 'Sciences et découvertes', grade: '6e',
  title: 'Inventions et découvertes', emoji: '💡', color: '#00a8a8',
  summary: 'Grands scientifiques, inventions qui ont changé le monde, système solaire et conquête spatiale.',
  lesson: {
    intro: 'Les **découvertes scientifiques** et les **inventions** ont transformé notre façon de vivre : se soigner, communiquer, se déplacer, explorer l’espace.',
    rules: [
      { title: 'De grands scientifiques', text: '**Marie Curie** a reçu deux prix Nobel (physique et chimie) pour ses travaux sur la radioactivité. **Louis Pasteur** a mis au point le **vaccin contre la rage** (1885) et la **pasteurisation**. **Isaac Newton** a décrit la **gravitation**. **Albert Einstein** a formulé la **relativité**.', examples: ['Galilée a observé les lunes de Jupiter avec une lunette astronomique.'] },
      { title: 'Des inventions', text: '**Gutenberg** a mis au point l’**imprimerie** à caractères mobiles (vers 1450). Les **frères Lumière** ont inventé le **cinématographe** (1895). **Graham Bell** a déposé le brevet du **téléphone** (1876). **Louis Braille** a inventé l’écriture pour les aveugles.', examples: ['Alexander Fleming a découvert la pénicilline, le premier antibiotique, en 1928.'] },
      { title: 'L’espace', text: 'Le Système solaire compte **8 planètes**. **Jupiter** est la plus grande ; **Mercure** la plus proche du Soleil. **Youri Gagarine** est le premier humain dans l’espace (1961) ; **Neil Armstrong** le premier à marcher sur la Lune (1969).', examples: ['Thomas Pesquet est un astronaute français qui a séjourné dans la Station spatiale internationale.'] },
    ],
    pitfalls: [
      'Pluton n’est plus considérée comme une planète depuis 2006 (c’est une planète naine).',
      'Gagarine est le premier homme dans l’espace ; Armstrong le premier sur la Lune.',
    ],
    tip: 'Un inventeur = une invention : relie-les deux par deux.',
  },
  generators: bankGenerators({
    notion: 'Sciences et inventions',
    hint: 'Qui a fait quoi ? Pense à l’inventeur et à son époque.',
    qcm: [
      { q: 'Qui a mis au point le vaccin contre la rage ?', a: 'Louis Pasteur', d: ['Marie Curie', 'Isaac Newton', 'Albert Einstein'], e: 'Pasteur a vacciné pour la première fois un enfant contre la rage en 1885.' },
      { q: 'Quelle scientifique a reçu deux prix Nobel ?', a: 'Marie Curie', d: ['Rosalind Franklin', 'Ada Lovelace', 'Simone Veil'], e: 'Prix Nobel de physique (1903) et de chimie (1911).' },
      { q: 'Qui a inventé l’imprimerie à caractères mobiles en Europe ?', a: 'Gutenberg', d: ['Léonard de Vinci', 'Graham Bell', 'Thomas Edison'], e: 'Vers 1450, à Mayence ; le livre devient moins cher et se diffuse.' },
      { q: 'Qui a inventé le cinématographe ?', a: 'les frères Lumière', d: ['les frères Wright', 'Thomas Edison', 'Louis Braille'], e: 'Première projection publique payante à Paris en 1895.' },
      { q: 'Qui a inventé l’écriture en relief pour les personnes aveugles ?', a: 'Louis Braille', d: ['Louis Pasteur', 'Gutenberg', 'Jules Verne'], e: 'Louis Braille, lui-même aveugle, l’a inventée adolescent.' },
      { q: 'Quelle est la plus grande planète du Système solaire ?', a: 'Jupiter', d: ['Saturne', 'la Terre', 'Neptune'], e: 'Jupiter est une géante gazeuse.' },
      { q: 'Quelle planète est la plus proche du Soleil ?', a: 'Mercure', d: ['Vénus', 'Mars', 'la Terre'], e: 'Mercure est la plus petite et la plus proche du Soleil.' },
      { q: 'Combien de planètes compte le Système solaire ?', a: '8', d: ['7', '9', '10'], e: 'Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.' },
      { q: 'Qui est le premier humain à avoir marché sur la Lune ?', a: 'Neil Armstrong', d: ['Youri Gagarine', 'Thomas Pesquet', 'Buzz Aldrin'], e: 'Le 21 juillet 1969 (heure française), lors de la mission Apollo 11 ; Buzz Aldrin l’a suivi.' },
      { q: 'Qui est le premier humain à être allé dans l’espace ?', a: 'Youri Gagarine', d: ['Neil Armstrong', 'Thomas Pesquet', 'Galilée'], e: 'Le cosmonaute soviétique a fait le tour de la Terre le 12 avril 1961.', l: 2 },
      { q: 'Qui a découvert la pénicilline, le premier antibiotique ?', a: 'Alexander Fleming', d: ['Louis Pasteur', 'Marie Curie', 'Charles Darwin'], e: 'Fleming l’a découverte par hasard en 1928.', l: 2 },
      { q: 'Quel savant a expliqué la gravitation (l’attraction des corps) ?', a: 'Isaac Newton', d: ['Albert Einstein', 'Galilée', 'Pasteur'], e: 'Selon la légende, la chute d’une pomme l’y aurait fait réfléchir.', l: 2 },
      { q: 'Quelle planète est surnommée « la planète rouge » ?', a: 'Mars', d: ['Vénus', 'Jupiter', 'Saturne'], e: 'Sa couleur vient de l’oxyde de fer (la rouille) présent sur son sol.' },
      { q: 'Quel scientifique a proposé la théorie de l’évolution des espèces ?', a: 'Charles Darwin', d: ['Isaac Newton', 'Louis Pasteur', 'Galilée'], e: 'Darwin publie « L’Origine des espèces » en 1859.', l: 3 },
    ],
    vf: [
      { s: 'Pluton est toujours considérée comme une planète.', v: false, e: 'Depuis 2006, Pluton est classée planète naine.' },
      { s: 'Saturne est entourée d’anneaux.', v: true, e: 'Ses anneaux sont faits de glace et de roches.' },
      { s: 'Les frères Lumière ont inventé l’avion.', v: false, e: 'Ils ont inventé le cinématographe ; le premier vol motorisé est celui des frères Wright (1903).' },
      { s: 'La Lune est un satellite naturel de la Terre.', v: true, e: 'Elle tourne autour de la Terre en environ 27 jours.' },
      { s: 'Thomas Pesquet est un astronaute français.', v: true, e: 'Il a séjourné à bord de la Station spatiale internationale.' },
      { s: 'Le Soleil est une planète.', v: false, e: 'Le Soleil est une étoile.' },
    ],
    ordre: [
      { q: 'Classe ces planètes de la plus proche à la plus éloignée du Soleil.', items: ['Mercure', 'Vénus', 'Terre', 'Mars', 'Jupiter'], e: 'Mercure, Vénus, Terre, Mars, puis Jupiter, Saturne, Uranus, Neptune.', n: 'Système solaire' },
      { q: 'Classe ces inventions de la plus ancienne à la plus récente.', items: ['imprimerie', 'téléphone', 'cinéma', 'internet'], e: 'Vers 1450 → 1876 → 1895 → fin du XXe siècle.', n: 'Inventions', l: 2 },
    ],
    cat: [
      { label: 'les PLANÈTES du Système solaire', members: ['Mercure', 'Vénus', 'Mars', 'Jupiter', 'Saturne', 'Neptune'], others: ['le Soleil', 'la Lune', 'Pluton', 'la Voie lactée', 'Sirius'], e: 'Le Soleil et Sirius sont des étoiles, la Lune un satellite, Pluton une planète naine, la Voie lactée notre galaxie.', n: 'Système solaire' },
    ],
  }),
};
