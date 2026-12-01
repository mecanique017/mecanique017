// 2nde – Histoire : humanisme, Renaissance, grandes découvertes et réformes (XVe-XVIe siècles).
import { bankGenerators } from '../../bank.js';
import { dateGenerators } from '../outils.js';

const DATES = [
  { y: 1455, e: 'l’impression de la Bible de Gutenberg (vers 1455)' },
  { y: 1492, e: 'l’arrivée de Christophe Colomb en Amérique' },
  { y: 1494, e: 'le traité de Tordesillas' },
  { y: 1498, e: 'l’arrivée de Vasco de Gama en Inde' },
  { y: 1517, e: 'la publication des 95 thèses de Luther' },
  { y: 1519, e: 'le départ de l’expédition de Magellan' },
  { y: 1543, e: 'la publication de la théorie héliocentrique de Copernic' },
];

export default {
  id: 'hg-renaissance', subject: 'histoire-geo', subjectName: 'Histoire-Géographie', grade: '2nde', track: 'tronc-commun', prerequisites: ['5e-moyen-age'],
  domain: 'Histoire', title: 'Renaissance et grandes découvertes', emoji: '🧭', color: '#b9770e',
  summary: 'XVe-XVIe siècles : imprimerie et humanisme, Renaissance artistique, grandes découvertes et premiers empires coloniaux, réformes protestante et catholique, révolution scientifique.',
  lesson: {
    intro: 'Aux **XVe et XVIe siècles**, l’Europe connaît de profonds changements : nouvelles idées, nouveaux horizons, nouvelles façons de croire.',
    rules: [
      { title: 'Imprimerie et humanisme', text: 'Vers **1455**, **Gutenberg** imprime la Bible avec des caractères mobiles. Les livres se diffusent. Les **humanistes** (comme **Érasme**) étudient les textes antiques et placent l’**être humain** au centre de leur réflexion.', examples: [] },
      { title: 'La Renaissance artistique', text: 'Née en **Italie**, elle s’inspire de l’Antiquité : perspective, anatomie, mécénat. **Léonard de Vinci**, **Michel-Ange**, Raphaël.', examples: [] },
      { title: 'Les grandes découvertes', text: '**1492** : **Christophe Colomb** atteint l’Amérique. **1498** : **Vasco de Gama** atteint l’Inde. **1519-1522** : l’expédition de **Magellan** (achevée par Elcano) fait le tour du monde. Les Européens conquièrent les empires **aztèque** (Cortés) et **inca** (Pizarro) : les populations amérindiennes s’effondrent (violences, épidémies). C’est le début de la traite atlantique.', examples: ['1494 : le traité de Tordesillas partage le monde entre Espagne et Portugal.'] },
      { title: 'Réformes et science', text: '**1517** : **Luther** critique l’Église catholique ; naissance du **protestantisme**. L’Église catholique répond par la **Réforme catholique** (concile de Trente). En **1543**, **Copernic** affirme que la Terre tourne autour du Soleil (héliocentrisme).', examples: [] },
    ],
    pitfalls: ['Colomb pensait avoir atteint les Indes : il ne savait pas qu’il s’agissait d’un nouveau continent.', 'Les « découvertes » le sont du point de vue européen : ces terres étaient habitées.', 'Humanisme (courant de pensée) ≠ Renaissance (mouvement artistique et culturel), même s’ils sont liés.'],
    tip: 'Repères : 1455 imprimerie, 1492 Colomb, 1517 Luther, 1543 Copernic.',
  },
  generators: [...dateGenerators(DATES, 'Repères XVe-XVIe siècles'), ...bankGenerators({
    notion: 'Renaissance et découvertes',
    qcm: [
      { q: 'Quelle invention permet la diffusion des idées humanistes ?', a: 'l’imprimerie à caractères mobiles', d: ['la boussole', 'la machine à vapeur', 'le télescope'], e: 'Gutenberg imprime la Bible vers 1455.' },
      { q: 'Dans quel pays naît la Renaissance artistique ?', a: 'en Italie', d: ['en Angleterre', 'en Espagne', 'en Russie'], e: 'Florence, Rome et Venise en sont les grands foyers.' },
      { q: 'Quel navigateur atteint l’Inde par la route maritime du cap de Bonne-Espérance en 1498 ?', a: 'Vasco de Gama', d: ['Christophe Colomb', 'Magellan', 'Jacques Cartier'], e: 'Il ouvre la route des Indes pour le Portugal.' },
      { q: 'Qui est à l’origine de la Réforme protestante en 1517 ?', a: 'Martin Luther', d: ['Érasme', 'Copernic', 'Léonard de Vinci'], e: 'Ses 95 thèses critiquent notamment la vente des indulgences.' },
      { q: 'Quel empire Hernán Cortés conquiert-il ?', a: 'l’Empire aztèque', d: ['l’Empire inca', 'l’Empire ottoman', 'l’Empire romain'], e: 'Conquête de 1519 à 1521 ; Pizarro conquiert l’Empire inca.' },
      { q: 'Que défend Copernic ?', a: 'la Terre tourne autour du Soleil', d: ['le Soleil tourne autour de la Terre', 'la Terre est plate', 'la Lune est une étoile'], e: 'C’est l’héliocentrisme (1543).', l: 2 },
    ],
    vf: [
      { s: 'Christophe Colomb savait qu’il découvrait un nouveau continent.', v: false, e: 'Il pensait avoir atteint l’Asie (les « Indes »).' },
      { s: 'L’expédition de Magellan réalise le premier tour du monde.', v: true, e: '1519-1522, achevée par Elcano après la mort de Magellan.' },
      { s: 'Les humanistes s’intéressent aux textes de l’Antiquité.', v: true, e: 'Ils relisent les auteurs grecs et latins.' },
      { s: 'La conquête de l’Amérique a été sans conséquence pour les populations amérindiennes.', v: false, e: 'Violences, travail forcé et épidémies provoquent un effondrement démographique.' },
    ],
  })],
};
