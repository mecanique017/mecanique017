// 1re – Physique-chimie : énergie mécanique (cinétique, potentielle de pesanteur, conservation, puissance).
import { bankGenerators } from '../../bank.js';
import { pick, randInt, fmt, round } from '../../../core/utils.js';
import { calcul } from '../outils.js';

function genEc(rng, level) {
  const m = pick(rng, level === 1 ? [2, 4, 10] : [2, 4, 10, 50, 80, 1000]);
  const v = pick(rng, level === 1 ? [2, 3, 4, 5] : [2, 3, 4, 5, 10, 20]);
  return calcul({ notion: 'Énergie cinétique', question: `Calcule l’énergie cinétique d’un objet de masse m = ${m} kg qui se déplace à v = ${v} m/s.`, label: 'Ec', value: 0.5 * m * v * v, unit: 'J',
    hint: 'Ec = ½ × m × v² (m en kg, v en m/s, Ec en joules).', explanation: `Ec = ½ × ${m} × ${v}² = ${fmt(0.5 * m * v * v)} J.` });
}
function genEpp(rng, level) {
  const m = randInt(rng, 1, level === 1 ? 5 : 60), h = pick(rng, [1, 2, 3, 5, 10]);
  return calcul({ notion: 'Énergie potentielle', question: `Un objet de masse ${m} kg est à ${h} m au-dessus du sol (origine). Calcule son énergie potentielle de pesanteur (g = 9,8 N/kg).`, label: 'Epp', value: m * 9.8 * h, unit: 'J',
    hint: 'Epp = m × g × h.', explanation: `Epp = ${m} × 9,8 × ${h} = ${fmt(round(m * 9.8 * h))} J.` });
}
function genEm(rng, level) {
  const ec = randInt(rng, 5, 60) * 10, epp = randInt(rng, 5, 60) * 10;
  if (level >= 2 && rng() < 0.6) {
    const em = ec + epp;
    return calcul({ notion: 'Conservation de l’énergie', question: `Sans frottements, l’énergie mécanique d’une bille se conserve. En haut : Em = ${em} J. Plus bas, Epp = ${epp} J. Que vaut alors Ec ?`, label: 'Ec', value: ec, unit: 'J',
      hint: 'Em = Ec + Epp et Em reste constante sans frottements.', explanation: `Ec = Em − Epp = ${em} − ${epp} = ${ec} J.` });
  }
  return calcul({ notion: 'Énergie mécanique', question: `Un skieur a Ec = ${ec} J et Epp = ${epp} J. Calcule son énergie mécanique.`, label: 'Em', value: ec + epp, unit: 'J',
    hint: 'Em = Ec + Epp.', explanation: `Em = ${ec} + ${epp} = ${ec + epp} J.` });
}
function genPuissance(rng) {
  const p = pick(rng, [20, 60, 100, 500, 1000, 2000]), t = pick(rng, [10, 30, 60, 120]);
  return calcul({ notion: 'Puissance', question: `Un appareil reçoit une énergie de ${p * t} J en ${t} s. Calcule sa puissance.`, label: 'P', value: p, unit: 'W',
    hint: 'P = E / t (E en J, t en s, P en watts).', explanation: `P = ${p * t} / ${t} = ${p} W.` });
}

export default {
  id: 'pc-energie', subject: 'physique-chimie', subjectName: 'Physique-chimie', grade: '1re', track: 'tronc-commun', prerequisites: ['pc-mouvement'],
  domain: 'Énergie', title: 'L’énergie mécanique', emoji: '🎢', color: '#e67e22',
  summary: 'Énergie cinétique (½mv²), énergie potentielle de pesanteur (mgh), énergie mécanique et sa conservation, frottements, puissance (P = E/t).',
  lesson: {
    intro: 'Un objet en mouvement ou en hauteur possède de l’**énergie**. Sans frottements, l’énergie se **transforme** sans se perdre.',
    rules: [
      { title: 'Énergie cinétique', text: 'Liée à la vitesse : $E_c = \\dfrac{1}{2} m v^2$ (J, kg, m/s). Si la vitesse **double**, l’énergie cinétique est multipliée par **4**.', examples: ['m = 4 kg, v = 3 m/s : Ec = ½ × 4 × 9 = 18 J.'] },
      { title: 'Énergie potentielle de pesanteur', text: 'Liée à l’altitude : $E_{pp} = m g h$ (h mesurée depuis une origine choisie).', examples: ['m = 2 kg à 5 m : Epp = 2 × 9,8 × 5 = 98 J.'] },
      { title: 'Énergie mécanique', text: '$E_m = E_c + E_{pp}$. **Sans frottements**, elle se **conserve** : ce que perd Epp, Ec le gagne. **Avec frottements**, Em diminue : une partie est transférée sous forme thermique.', examples: ['Un wagon de montagnes russes accélère en descendant.'] },
      { title: 'Puissance', text: 'La **puissance** est l’énergie transférée par seconde : $P = \\dfrac{E}{t}$ (watts).', examples: [] },
    ],
    pitfalls: ['Dans ½mv², seule la vitesse est au carré.', 'L’énergie ne disparaît jamais : les frottements la transforment en chaleur.', 'Le joule (J) mesure une énergie, le watt (W) une puissance.'],
    tip: 'Descendre = Epp ↓ et Ec ↑ ; monter = l’inverse.',
  },
  generators: [genEc, genEpp, genEm, genPuissance, ...bankGenerators({
    notion: 'Énergie mécanique',
    qcm: [
      { q: 'Si la vitesse d’une voiture double, son énergie cinétique est…', a: 'multipliée par 4', d: ['multipliée par 2', 'inchangée', 'divisée par 2'], e: 'Ec dépend du carré de la vitesse : 2² = 4.' },
      { q: 'Quelle est l’unité de l’énergie ?', a: 'le joule (J)', d: ['le watt (W)', 'le newton (N)', 'le mètre par seconde (m/s)'], e: 'Les énergies s’expriment en joules.' },
      { q: 'Sans frottements, quand une bille descend une pente…', a: 'son Epp diminue et son Ec augmente', d: ['les deux diminuent', 'les deux augmentent', 'son Ec diminue'], e: 'L’énergie mécanique se conserve : Epp se transforme en Ec.' },
      { q: 'Que deviennent les pertes d’énergie mécanique dues aux frottements ?', a: 'un transfert thermique (échauffement)', d: ['elles disparaissent', 'de la masse', 'de la lumière uniquement'], e: 'Les frottements chauffent les surfaces en contact.' },
    ],
    vf: [
      { s: 'L’énergie mécanique est la somme de l’énergie cinétique et de l’énergie potentielle.', v: true, e: 'Em = Ec + Epp.' },
      { s: 'Avec des frottements, l’énergie mécanique se conserve.', v: false, e: 'Elle diminue : une partie est dissipée sous forme thermique.' },
      { s: 'Un objet immobile a une énergie cinétique nulle.', v: true, e: 'v = 0 donc Ec = 0.' },
      { s: 'La puissance s’exprime en joules.', v: false, e: 'En watts : 1 W = 1 J/s.' },
    ],
  })],
};
