// Culture générale – La France : symboles, institutions, territoire, monuments.
import { bankGenerators } from '../bank.js';

export default {
  id: 'cg-france', subject: 'culture', subjectName: 'Culture générale', domain: 'La France', grade: '6e',
  title: 'Connaître la France', emoji: '🇫🇷', color: '#2e86de',
  summary: 'Symboles de la République, institutions, fleuves et montagnes, régions, outre-mer et monuments célèbres.',
  lesson: {
    intro: 'La France est une **République**. Elle a des **symboles**, des **institutions** et un territoire qui s’étend sur plusieurs continents grâce à l’**outre-mer**.',
    rules: [
      { title: 'Les symboles', text: 'Le **drapeau** bleu-blanc-rouge, l’hymne **La Marseillaise**, la devise **« Liberté, Égalité, Fraternité »**, **Marianne** et la fête nationale du **14 Juillet**.', examples: ['La Marseillaise a été écrite par Rouget de Lisle en 1792.'] },
      { title: 'Les institutions', text: 'Le **président de la République** est élu pour **5 ans**. Les lois sont votées par le **Parlement** : l’**Assemblée nationale** (députés) et le **Sénat** (sénateurs). Le président vit et travaille à l’**Élysée**.', examples: ['On peut voter à partir de 18 ans.'] },
      { title: 'Le territoire', text: 'La France métropolitaine compte **13 régions**, et **5 régions d’outre-mer** : Guadeloupe, Martinique, Guyane, La Réunion et Mayotte. La **Loire** est le plus long fleuve français ; le **mont Blanc** est le point culminant.', examples: ['La Seine traverse Paris ; le Rhône passe par Lyon.'] },
      { title: 'Des monuments célèbres', text: 'La **tour Eiffel** (1889), le **Mont-Saint-Michel**, le **château de Versailles** (Louis XIV), le **pont du Gard** (romain), la **cathédrale Notre-Dame de Paris**.', examples: ['Le musée du Louvre est le musée le plus visité au monde.'] },
    ],
    pitfalls: [
      'Le 14 Juillet rappelle la prise de la Bastille (1789) et la fête de la Fédération (1790).',
      'La Guyane est en Amérique du Sud, La Réunion et Mayotte dans l’océan Indien.',
    ],
    tip: 'Devise, drapeau, hymne, Marianne, 14 Juillet : les 5 symboles de la République.',
  },
  generators: bankGenerators({
    notion: 'Connaître la France',
    hint: 'Pense aux symboles de la République et à la carte de France.',
    qcm: [
      { q: 'Quelle est la devise de la République française ?', a: 'Liberté, Égalité, Fraternité', d: ['Travail, Famille, Patrie', 'Paix, Justice, Progrès', 'Unité, Force, Courage'], e: 'Elle est inscrite sur le fronton des mairies et des écoles.' },
      { q: 'Quel est l’hymne national de la France ?', a: 'La Marseillaise', d: ['Le Chant des partisans', 'L’Internationale', 'Douce France'], e: 'Écrite par Rouget de Lisle en 1792.' },
      { q: 'Pour combien d’années le président de la République est-il élu ?', a: '5 ans', d: ['4 ans', '7 ans', '10 ans'], e: 'Depuis 2002, le mandat présidentiel dure 5 ans (le quinquennat).' },
      { q: 'Quel est le plus long fleuve de France ?', a: 'la Loire', d: ['la Seine', 'le Rhône', 'la Garonne'], e: 'La Loire mesure environ 1 000 km.' },
      { q: 'Quel fleuve traverse Paris ?', a: 'la Seine', d: ['la Loire', 'le Rhône', 'la Garonne'], e: 'La Seine traverse Paris avant de se jeter dans la Manche.' },
      { q: 'Quel est le point culminant de la France ?', a: 'le mont Blanc', d: ['le Puy de Dôme', 'le mont Ventoux', 'le pic du Midi'], e: 'Le mont Blanc, dans les Alpes, culmine à environ 4 806 m.' },
      { q: 'En quelle année a été construite la tour Eiffel ?', a: '1889', d: ['1789', '1900', '1945'], e: 'Elle a été construite pour l’Exposition universelle de 1889.', l: 2 },
      { q: 'Quel roi a fait agrandir le château de Versailles ?', a: 'Louis XIV', d: ['Louis XVI', 'François Ier', 'Henri IV'], e: 'Louis XIV, le « Roi-Soleil », y installe la cour en 1682.' },
      { q: 'Où travaille le président de la République ?', a: 'au palais de l’Élysée', d: ['au château de Versailles', 'au Sénat', 'à Matignon'], e: 'Matignon est la résidence du Premier ministre.', l: 2 },
      { q: 'Qui vote les lois en France ?', a: 'le Parlement (Assemblée nationale et Sénat)', d: ['le président seul', 'les maires', 'les juges'], e: 'Les députés et les sénateurs discutent et votent les lois.', l: 2 },
      { q: 'Quelle région d’outre-mer se trouve en Amérique du Sud ?', a: 'la Guyane', d: ['La Réunion', 'Mayotte', 'la Corse'], e: 'La Guyane est voisine du Brésil et du Suriname.', l: 2 },
      { q: 'Que célèbre-t-on le 14 Juillet ?', a: 'la fête nationale', d: ['la fin de la Seconde Guerre mondiale', 'le jour de l’an', 'la fête du travail'], e: 'Elle rappelle la prise de la Bastille (1789) et la fête de la Fédération (1790).' },
      { q: 'Quelle est la plus grande ville de France après Paris ?', a: 'Marseille', d: ['Lyon', 'Toulouse', 'Lille'], e: 'Marseille est la 2e ville de France par sa population.', l: 2 },
      { q: 'À partir de quel âge peut-on voter en France ?', a: '18 ans', d: ['16 ans', '21 ans', '25 ans'], e: 'Le droit de vote s’acquiert à la majorité, 18 ans.' },
    ],
    vf: [
      { s: 'Marianne est un symbole de la République française.', v: true, e: 'Son buste est présent dans les mairies.' },
      { s: 'La Réunion se trouve dans l’océan Indien.', v: true, e: 'Elle est à l’est de Madagascar.' },
      { s: 'Le Sénat est élu directement par tous les citoyens.', v: false, e: 'Les sénateurs sont élus par des « grands électeurs » (élus locaux) ; ce sont les députés qui sont élus directement.' },
      { s: 'Le pont du Gard a été construit par les Romains.', v: true, e: 'C’est un aqueduc romain du Ier siècle.' },
      { s: 'La France métropolitaine compte 22 régions.', v: false, e: 'Depuis 2016, elle compte 13 régions.' },
      { s: 'Le drapeau français est bleu, blanc, rouge.', v: true, e: 'Il est né pendant la Révolution française.' },
    ],
    ordre: [
      { q: 'Classe ces événements dans l’ordre chronologique.', items: ['prise de la Bastille (1789)', 'construction de la tour Eiffel (1889)', 'vote des femmes (1944)', 'mandat présidentiel de 5 ans (2002)'], e: '1789 → 1889 → 1944 → 2002.', n: 'Repères' },
    ],
    cat: [
      { label: 'les SYMBOLES de la République', members: ['La Marseillaise', 'Marianne', 'le drapeau tricolore', 'le 14 Juillet', 'la devise'], others: ['la tour Eiffel', 'le Tour de France', 'la baguette', 'le mont Blanc', 'la Loire'], e: 'Les symboles officiels sont le drapeau, l’hymne, la devise, Marianne et le 14 Juillet.', n: 'Symboles' },
    ],
  }),
};
