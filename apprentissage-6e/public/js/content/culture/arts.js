// Culture générale – Arts et lettres : peinture, musique, littérature, cinéma.
import { bankGenerators } from '../bank.js';

export default {
  id: 'cg-arts', subject: 'culture', subjectName: 'Culture générale', domain: 'Arts et lettres', grade: '6e',
  title: 'Arts, livres et musique', emoji: '🎨', color: '#e84393',
  summary: 'Grands peintres, compositeurs, écrivains et œuvres célèbres à reconnaître.',
  lesson: {
    intro: 'Certaines œuvres font partie d’une **culture commune** : on les cite, on les parodie, on les retrouve partout. Les connaître aide à mieux comprendre le monde.',
    rules: [
      { title: 'La peinture', text: '**Léonard de Vinci** a peint **La Joconde** (au Louvre). **Van Gogh** a peint **La Nuit étoilée** et **Les Tournesols**. **Monet** est le chef de file de l’**impressionnisme** (Impression, soleil levant). **Picasso** a peint **Guernica**.', examples: ['Le « Penseur » est une sculpture de Rodin.'] },
      { title: 'La musique', text: '**Mozart** (Autriche, XVIIIe siècle) a composé plus de 600 œuvres. **Beethoven** a composé sa **9e symphonie** alors qu’il était devenu sourd. **Vivaldi** a écrit **Les Quatre Saisons**.', examples: ['Un orchestre symphonique est dirigé par un chef d’orchestre.'] },
      { title: 'La littérature', text: '**Victor Hugo** a écrit **Les Misérables** ; **Jules Verne** **Vingt Mille Lieues sous les mers** ; **Antoine de Saint-Exupéry** **Le Petit Prince** ; **Molière** des comédies comme **L’Avare** ; **Jean de La Fontaine** des **Fables**.', examples: ['« Le Corbeau et le Renard » est une fable de La Fontaine.'] },
    ],
    pitfalls: [
      'La Joconde est exposée au Louvre, à Paris, et non en Italie.',
      'Molière est un auteur de théâtre ; La Fontaine écrit des fables en vers.',
    ],
    tip: 'Associe chaque artiste à UNE œuvre phare : c’est le meilleur point de départ.',
  },
  generators: bankGenerators({
    notion: 'Œuvres et artistes',
    hint: 'Associe l’œuvre à son auteur : peintre, musicien ou écrivain ?',
    qcm: [
      { q: 'Qui a peint La Joconde ?', a: 'Léonard de Vinci', d: ['Michel-Ange', 'Picasso', 'Van Gogh'], e: 'Léonard de Vinci l’a peinte au début du XVIe siècle ; elle est au Louvre.' },
      { q: 'Qui a peint La Nuit étoilée ?', a: 'Vincent Van Gogh', d: ['Claude Monet', 'Pablo Picasso', 'Salvador Dalí'], e: 'Van Gogh l’a peinte en 1889.' },
      { q: 'Quel peintre est le chef de file de l’impressionnisme ?', a: 'Claude Monet', d: ['Picasso', 'Léonard de Vinci', 'Rembrandt'], e: 'Son tableau « Impression, soleil levant » a donné son nom au mouvement.', l: 2 },
      { q: 'Qui a écrit Les Misérables ?', a: 'Victor Hugo', d: ['Jules Verne', 'Émile Zola', 'Molière'], e: 'Victor Hugo a publié Les Misérables en 1862.' },
      { q: 'Qui a écrit Le Petit Prince ?', a: 'Antoine de Saint-Exupéry', d: ['Victor Hugo', 'Jules Verne', 'Jean de La Fontaine'], e: 'Saint-Exupéry était aussi aviateur.' },
      { q: 'Qui a écrit Vingt Mille Lieues sous les mers ?', a: 'Jules Verne', d: ['Victor Hugo', 'Alexandre Dumas', 'Molière'], e: 'Jules Verne a imaginé le sous-marin Nautilus du capitaine Nemo.' },
      { q: 'Qui a écrit « Le Corbeau et le Renard » ?', a: 'Jean de La Fontaine', d: ['Molière', 'Charles Perrault', 'Victor Hugo'], e: 'C’est l’une des Fables de La Fontaine (XVIIe siècle).' },
      { q: 'Quel écrivain a écrit des comédies comme L’Avare ?', a: 'Molière', d: ['Jean de La Fontaine', 'Jules Verne', 'Victor Hugo'], e: 'Molière était auteur, acteur et chef de troupe au XVIIe siècle.' },
      { q: 'Quel compositeur a écrit Les Quatre Saisons ?', a: 'Vivaldi', d: ['Mozart', 'Beethoven', 'Bach'], e: 'Antonio Vivaldi, compositeur italien du XVIIIe siècle.', l: 2 },
      { q: 'Quel compositeur a continué à composer en étant devenu sourd ?', a: 'Beethoven', d: ['Mozart', 'Vivaldi', 'Chopin'], e: 'Beethoven a composé sa 9e symphonie alors qu’il était sourd.', l: 2 },
      { q: 'Qui a sculpté Le Penseur ?', a: 'Auguste Rodin', d: ['Michel-Ange', 'Claude Monet', 'Pablo Picasso'], e: 'Le Penseur de Rodin est l’une des sculptures les plus célèbres au monde.', l: 2 },
      { q: 'Qui a peint Guernica ?', a: 'Pablo Picasso', d: ['Salvador Dalí', 'Claude Monet', 'Van Gogh'], e: 'Picasso a peint Guernica en 1937 pour dénoncer un bombardement pendant la guerre d’Espagne.', l: 3 },
      { q: 'Où est exposée La Joconde ?', a: 'au musée du Louvre, à Paris', d: ['à Rome', 'à Florence', 'à Londres'], e: 'La Joconde est au Louvre depuis la Révolution.' },
      { q: 'Quel personnage a créé Hergé ?', a: 'Tintin', d: ['Astérix', 'Spirou', 'Gaston Lagaffe'], e: 'Hergé, auteur belge, a créé Tintin en 1929. Astérix est de Goscinny et Uderzo.' },
    ],
    vf: [
      { s: 'Mozart était un compositeur autrichien.', v: true, e: 'Il est né à Salzbourg en 1756.' },
      { s: 'Jules Verne a écrit Les Misérables.', v: false, e: 'Les Misérables sont de Victor Hugo.' },
      { s: 'Monet est un peintre impressionniste.', v: true, e: 'Il a donné son nom au mouvement avec « Impression, soleil levant ».' },
      { s: 'Les Fables de La Fontaine sont écrites en vers.', v: true, e: 'Elles mettent souvent en scène des animaux et finissent par une morale.' },
      { s: 'Astérix a été créé par Hergé.', v: false, e: 'Astérix est de Goscinny et Uderzo ; Hergé a créé Tintin.' },
    ],
    ordre: [
      { q: 'Classe ces artistes du plus ancien au plus récent.', items: ['Léonard de Vinci', 'Molière', 'Mozart', 'Picasso'], e: 'XVe-XVIe s. → XVIIe s. → XVIIIe s. → XXe s.', n: 'Repères', l: 2 },
    ],
    cat: [
      { label: 'les PEINTRES', members: ['Van Gogh', 'Monet', 'Picasso', 'Léonard de Vinci'], others: ['Mozart', 'Victor Hugo', 'Molière', 'Beethoven'], e: 'Van Gogh, Monet, Picasso et Léonard de Vinci sont des peintres.', n: 'Artistes' },
      { label: 'les ÉCRIVAINS', members: ['Victor Hugo', 'Jules Verne', 'Molière', 'Jean de La Fontaine'], others: ['Mozart', 'Monet', 'Vivaldi', 'Rodin'], e: 'Ces auteurs ont écrit romans, pièces de théâtre ou fables.', n: 'Artistes' },
    ],
  }),
};
