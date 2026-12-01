// 1re – Histoire : la Révolution française et l'Empire (1789-1815).
import { bankGenerators } from '../../bank.js';
import { dateGenerators } from '../outils.js';

const DATES = [
  { y: 1789, e: 'la prise de la Bastille' },
  { y: 1791, e: 'la première Constitution écrite (monarchie constitutionnelle)' },
  { y: 1792, e: 'l’abolition de la monarchie et la proclamation de la République' },
  { y: 1793, e: 'l’exécution de Louis XVI' },
  { y: 1799, e: 'le coup d’État de Bonaparte (18 brumaire)' },
  { y: 1804, e: 'le sacre de Napoléon Ier et le Code civil' },
  { y: 1815, e: 'la défaite de Waterloo' },
];

export default {
  id: 'hg-revolution', subject: 'histoire-geo', subjectName: 'Histoire-Géographie', grade: '1re', track: 'tronc-commun', prerequisites: ['hg-renaissance'],
  domain: 'Histoire', title: 'La Révolution française et l’Empire', emoji: '🇫🇷', color: '#2c5fd6',
  summary: '1789-1815 : fin de l’Ancien Régime, Déclaration des droits de l’homme et du citoyen, monarchie constitutionnelle, Ire République et Terreur, Consulat et Empire, héritages en France et en Europe.',
  lesson: {
    intro: 'En quelques années, la France passe de la **monarchie absolue** à la **République**, puis à l’**Empire**. Ces bouleversements transforment durablement la France et l’Europe.',
    rules: [
      { title: '1789, la fin de l’Ancien Régime', text: 'Les **états généraux** s’ouvrent le 5 mai 1789 ; les députés du tiers état se proclament **Assemblée nationale** (17 juin) et prêtent le **serment du Jeu de paume** (20 juin). Le **14 juillet**, le peuple prend la **Bastille**. Le **4 août**, les privilèges sont abolis ; le **26 août**, l’Assemblée adopte la **Déclaration des droits de l’homme et du citoyen**.', examples: ['« Les hommes naissent et demeurent libres et égaux en droits » (article 1er).'] },
      { title: 'De la monarchie constitutionnelle à la République', text: '**1791** : première Constitution, le roi partage le pouvoir. La guerre et la fuite du roi (Varennes, 1791) radicalisent la Révolution. **Septembre 1792** : la monarchie est abolie, la **République** proclamée. **21 janvier 1793** : exécution de Louis XVI. **1793-1794** : la **Terreur**.', examples: [] },
      { title: 'Le Consulat et l’Empire', text: '**1799** : coup d’État de **Napoléon Bonaparte**. En **1804**, il est sacré **empereur** et promulgue le **Code civil**. Il conquiert une grande partie de l’Europe, diffusant certains principes révolutionnaires. Défait à **Waterloo** en **1815**, il est exilé.', examples: [] },
      { title: 'Les héritages', text: 'Souveraineté nationale, égalité devant la loi, fin des privilèges, départements, Code civil, mais aussi un régime autoritaire sous l’Empire.', examples: [] },
    ],
    pitfalls: ['La République est proclamée en 1792, pas en 1789.', 'La Déclaration des droits de l’homme date du 26 août 1789.', 'Le Code civil (1804) est l’œuvre du Consulat et de l’Empire.'],
    tip: 'Fil rouge : 1789 (Révolution) → 1792 (République) → 1799 (Bonaparte) → 1804 (Empire) → 1815 (Waterloo).',
  },
  generators: [...dateGenerators(DATES, 'Repères 1789-1815'), ...bankGenerators({
    notion: 'Révolution et Empire',
    qcm: [
      { q: 'Quel texte est adopté le 26 août 1789 ?', a: 'la Déclaration des droits de l’homme et du citoyen', d: ['le Code civil', 'la Constitution de 1958', 'le Concordat'], e: 'Elle affirme la liberté, l’égalité en droits et la souveraineté nationale.' },
      { q: 'Que se passe-t-il dans la nuit du 4 août 1789 ?', a: 'l’abolition des privilèges', d: ['la prise de la Bastille', 'l’exécution du roi', 'le sacre de Napoléon'], e: 'La société d’ordres est abolie.' },
      { q: 'En quelle année la monarchie est-elle abolie et la République proclamée ?', a: '1792', d: ['1789', '1799', '1815'], e: 'Septembre 1792 : naissance de la Ire République.' },
      { q: 'Quel texte de 1804 unifie le droit français ?', a: 'le Code civil', d: ['la Déclaration des droits de l’homme', 'l’Édit de Nantes', 'la Charte de 1814'], e: 'Il consacre l’égalité devant la loi et le droit de propriété.' },
      { q: 'Quelle bataille marque la défaite définitive de Napoléon en 1815 ?', a: 'Waterloo', d: ['Austerlitz', 'Valmy', 'Verdun'], e: 'Austerlitz (1805) est au contraire une grande victoire.' },
      { q: 'Comment appelle-t-on la période de 1793-1794 marquée par la répression des opposants ?', a: 'la Terreur', d: ['le Consulat', 'la Restauration', 'les Cent-Jours'], e: 'Le Comité de salut public, avec Robespierre, l’organise.', l: 2 },
    ],
    vf: [
      { s: 'La République est proclamée dès juillet 1789.', v: false, e: 'Elle est proclamée en septembre 1792.' },
      { s: 'Napoléon Bonaparte prend le pouvoir par un coup d’État en 1799.', v: true, e: 'Le coup d’État du 18 brumaire an VIII.' },
      { s: 'Le Code civil a été promulgué sous Napoléon.', v: true, e: 'Il date de 1804.' },
      { s: 'La prise de la Bastille a eu lieu le 14 juillet 1789.', v: true, e: 'C’est un symbole de la fin de l’arbitraire royal.' },
    ],
  })],
};
