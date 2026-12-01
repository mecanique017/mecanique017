// Terminale (spécialité physique-chimie) – Lois de Newton et chute libre.
import { bankGenerators } from '../../bank.js';
import { pick, randInt, fmt, round } from '../../../core/utils.js';
import { calcul } from '../outils.js';

function genNewton2(rng, level) {
  const m = pick(rng, level === 1 ? [2, 5, 10] : [0.5, 2, 5, 10, 1200]);
  const a = pick(rng, [0.5, 1, 2, 3, 4]);
  if (level >= 2 && rng() < 0.5) {
    return calcul({ notion: 'Deuxième loi de Newton', question: `Une force résultante de ${fmt(round(m * a))} N s’exerce sur un objet de masse ${fmt(m)} kg. Calcule son accélération.`, label: 'a', value: a, unit: 'm/s²',
      hint: 'ΣF = m × a, donc a = ΣF / m.', explanation: `a = ${fmt(round(m * a))} / ${fmt(m)} = ${fmt(a)} m/s².` });
  }
  return calcul({ notion: 'Deuxième loi de Newton', question: `Quelle force résultante faut-il pour donner une accélération de ${fmt(a)} m/s² à un objet de ${fmt(m)} kg ?`, label: 'ΣF', value: m * a, unit: 'N',
    hint: 'Deuxième loi de Newton : ΣF = m × a.', explanation: `ΣF = ${fmt(m)} × ${fmt(a)} = ${fmt(round(m * a))} N.` });
}
function genChute(rng, level) {
  const t = pick(rng, [1, 2, 3, 4]);
  if (level >= 2 && rng() < 0.5) {
    return calcul({ notion: 'Chute libre', question: `Un objet est lâché sans vitesse initiale (chute libre, g = 9,8 m/s²). Quelle distance a-t-il parcourue au bout de ${t} s ?`, label: 'd', value: 0.5 * 9.8 * t * t, unit: 'm',
      hint: 'En chute libre sans vitesse initiale : d = ½ g t².', explanation: `d = ½ × 9,8 × ${t}² = ${fmt(round(0.5 * 9.8 * t * t))} m.` });
  }
  return calcul({ notion: 'Chute libre', question: `Un objet est lâché sans vitesse initiale (chute libre, g = 9,8 m/s²). Quelle est sa vitesse au bout de ${t} s ?`, label: 'v', value: 9.8 * t, unit: 'm/s',
    hint: 'En chute libre sans vitesse initiale : v = g × t.', explanation: `v = 9,8 × ${t} = ${fmt(round(9.8 * t))} m/s.` });
}

export default {
  id: 'pc-newton', subject: 'physique-chimie', subjectName: 'Physique-chimie', grade: 'Tle', track: 'specialite', prerequisites: ['pc-mouvement', 'pc-energie'],
  domain: 'Mouvement et interactions', title: 'Lois de Newton et chute libre', emoji: '🍎', color: '#c0392b',
  summary: 'Vecteurs vitesse et accélération, les trois lois de Newton, deuxième loi (ΣF = m·a), chute libre (a = g, v = gt, d = ½gt²).',
  lesson: {
    intro: 'Les **trois lois de Newton** relient les forces au mouvement. Elles permettent de **prévoir** une trajectoire.',
    rules: [
      { title: '1re loi : principe d’inertie', text: 'Dans un référentiel galiléen, si $\\sum \\vec F = \\vec 0$, le centre de masse est immobile ou en mouvement rectiligne uniforme.', examples: [] },
      { title: '2e loi : principe fondamental de la dynamique', text: '$\\sum \\vec F = m \\vec a$. L’**accélération** a la même direction et le même sens que la résultante des forces. Elle s’exprime en m/s².', examples: ['Une force de 10 N sur 2 kg donne a = 5 m/s².'] },
      { title: '3e loi : actions réciproques', text: 'Si A exerce une force sur B, B exerce sur A une force **opposée**, de même valeur.', examples: [] },
      { title: 'La chute libre', text: 'Un objet soumis à son **seul poids** est en chute libre : $\\vec a = \\vec g$. Lâché sans vitesse initiale : $v = g t$ et $d = \\dfrac{1}{2} g t^2$.', examples: ['Au bout de 2 s : v = 19,6 m/s ; d = 19,6 m.'] },
    ],
    pitfalls: ['En chute libre, l’accélération ne dépend pas de la masse.', 'L’accélération n’a pas forcément le sens de la vitesse (freinage).', 'Ne pas confondre la vitesse (m/s) et l’accélération (m/s²).'],
    tip: 'Méthode : système → référentiel → bilan des forces → 2e loi de Newton → projection sur les axes.',
  },
  generators: [genNewton2, genChute, ...bankGenerators({
    notion: 'Lois de Newton',
    qcm: [
      { q: 'Que dit la deuxième loi de Newton ?', a: 'la somme des forces est égale à m × a', d: ['la force est égale à la vitesse', 'l’accélération est toujours nulle', 'la masse dépend de la vitesse'], e: 'ΣF = m·a (principe fondamental de la dynamique).' },
      { q: 'En chute libre, l’accélération d’un objet…', a: 'vaut g, quelle que soit sa masse', d: ['est proportionnelle à sa masse', 'est nulle', 'diminue avec le temps'], e: 'Seul le poids agit : a = g ≈ 9,8 m/s².' },
      { q: 'Quelle est l’unité de l’accélération ?', a: 'm/s²', d: ['m/s', 'N', 'kg'], e: 'L’accélération mesure la variation de la vitesse par seconde.' },
      { q: 'Un objet en chute libre est soumis…', a: 'uniquement à son poids', d: ['à son poids et aux frottements de l’air', 'à aucune force', 'à une force vers le haut'], e: 'Par définition, la chute libre néglige les frottements.' },
    ],
    vf: [
      { s: 'Dans le vide, une plume et une bille lâchées ensemble tombent à la même vitesse.', v: true, e: 'Sans air, l’accélération vaut g pour tous les objets.' },
      { s: 'Si la somme des forces est nulle, l’objet est forcément immobile.', v: false, e: 'Il peut aussi être en mouvement rectiligne uniforme.' },
      { s: 'L’accélération a le même sens que la somme des forces.', v: true, e: 'C’est la deuxième loi de Newton : ΣF = m·a.' },
      { s: 'Une voiture qui freine a une accélération nulle.', v: false, e: 'Elle a une accélération de sens opposé à la vitesse.' },
    ],
  })],
};
