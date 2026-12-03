// SVT 1re – La dynamique de la lithosphère.
import { bankGenerators } from '../bank.js';

export default {
  id: 'svt1-lithosphere', subject: 'svt', subjectName: 'SVT', domain: 'La Terre, la vie et l’organisation du vivant', grade: '1re',
  prerequisites: ['svt4-geologie'],
  title: 'Dynamique de la lithosphère', emoji: '🗻', color: '#27ae60',
  summary: 'Structure du globe, croûtes océanique et continentale, dorsales, subduction, collision et datation des fonds océaniques.',
  lesson: {
    intro: 'La Terre est formée de **couches** : **croûte**, **manteau**, **noyau**. La **lithosphère** (croûte + manteau supérieur rigide) est découpée en **plaques** qui se déplacent sur l’**asthénosphère**, plus ductile.',
    rules: [
      { title: 'Deux croûtes', text: 'La **croûte océanique** est **basaltique** (basalte, gabbro), fine (environ 7 km) et dense. La **croûte continentale** est surtout **granitique**, plus épaisse (30 km en moyenne) et moins dense.', examples: ['Les plus vieux fonds océaniques n’ont qu’environ 180 millions d’années.'] },
      { title: 'Divergence : les dorsales', text: 'Au niveau des **dorsales océaniques**, les plaques **s’écartent** : du magma remonte et crée de la **nouvelle lithosphère océanique**. Plus on s’éloigne de la dorsale, plus le fond océanique est **âgé** et plus les sédiments sont épais.', examples: ['Les anomalies magnétiques sont symétriques de part et d’autre de la dorsale.'] },
      { title: 'Convergence', text: 'En **subduction**, la lithosphère océanique, devenue **plus dense** en vieillissant, **plonge** sous une autre plaque : volcanisme explosif, séismes profonds. En **collision**, deux continents se rencontrent et forment des **chaînes de montagnes**.', examples: ['Les Andes (subduction), l’Himalaya (collision Inde-Asie).'] },
    ],
    pitfalls: [
      'Les plaques ne « flottent » pas sur du magma liquide : le manteau est solide, mais ductile.',
      'C’est la lithosphère océanique qui plonge, jamais la continentale (trop peu dense).',
    ],
    tip: 'Dorsale = création ; subduction = disparition ; collision = montagnes.',
  },
  generators: bankGenerators({
    notion: 'Tectonique des plaques',
    hint: 'Les plaques s’écartent-elles ou se rapprochent-elles ?',
    qcm: [
      { q: 'Que se passe-t-il au niveau d’une dorsale océanique ?', a: 'les plaques s’écartent et de la lithosphère se forme', d: ['une plaque plonge sous l’autre', 'deux continents entrent en collision', 'rien'], e: 'Le magma qui remonte crée de la nouvelle lithosphère océanique.' },
      { q: 'Quelle roche compose principalement la croûte océanique ?', a: 'le basalte (et le gabbro)', d: ['le granite', 'le calcaire', 'le grès'], e: 'La croûte continentale est surtout granitique.' },
      { q: 'Qu’appelle-t-on subduction ?', a: 'le plongement d’une lithosphère océanique sous une autre plaque', d: ['l’écartement de deux plaques', 'la formation d’une dorsale', 'l’érosion d’une montagne'], e: 'Elle s’accompagne de séismes et de volcans explosifs.' },
      { q: 'Quelle chaîne de montagnes est née d’une collision continentale ?', a: 'l’Himalaya', d: ['la dorsale atlantique', 'les Andes', 'les îles d’Hawaï'], e: 'L’Inde est entrée en collision avec l’Asie.', l: 2 },
      { q: 'Plus on s’éloigne d’une dorsale, le fond océanique est…', a: 'plus âgé', d: ['plus jeune', 'du même âge', 'plus chaud'], e: 'La lithosphère se forme à la dorsale puis s’en éloigne.', l: 2 },
      { q: 'Pourquoi la lithosphère océanique plonge-t-elle en subduction ?', a: 'en vieillissant, elle se refroidit et devient plus dense', d: ['elle est plus légère', 'elle fond en surface', 'le vent la pousse'], e: 'Elle devient plus dense que l’asthénosphère sous-jacente.', l: 3 },
      { q: 'Quel est l’âge maximal approximatif des fonds océaniques actuels ?', a: 'environ 180 millions d’années', d: ['4,5 milliards d’années', '10 000 ans', '1 milliard d’années'], e: 'Les fonds plus anciens ont disparu par subduction.', l: 3 },
    ],
    vf: [
      { s: 'Le manteau terrestre est entièrement liquide.', v: false, e: 'Il est solide, mais l’asthénosphère est ductile (elle peut se déformer lentement).' },
      { s: 'La croûte continentale est moins dense que la croûte océanique.', v: true, e: 'C’est pourquoi elle ne plonge pas en subduction.' },
      { s: 'Les Andes sont liées à une subduction.', v: true, e: 'La plaque Nazca plonge sous l’Amérique du Sud.' },
      { s: 'Les anomalies magnétiques sont symétriques de part et d’autre d’une dorsale.', v: true, e: 'Elles enregistrent les inversions du champ magnétique terrestre.' },
    ],
    cat: [
      { label: 'les phénomènes de CONVERGENCE', members: ['subduction', 'collision', 'formation de l’Himalaya', 'volcanisme explosif andin'], others: ['dorsale', 'rift', 'écartement des plaques', 'création de croûte océanique'], e: 'En convergence, les plaques se rapprochent.', n: 'Mouvements des plaques' },
    ],
  }),
};
