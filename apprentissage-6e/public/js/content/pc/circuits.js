// Physique-chimie 5e – Circuits électriques.
import { bankGenerators } from '../bank.js';

export default {
  id: 'pc5-circuits', subject: 'physique-chimie', subjectName: 'Physique-chimie', domain: 'Électricité', grade: '5e',
  prerequisites: ['sci-techno'],
  title: 'Circuits électriques', emoji: '🔌', color: '#8e44ad',
  summary: 'Générateur, récepteurs, circuit fermé, schémas normalisés, circuits en série et en dérivation, court-circuit.',
  lesson: {
    intro: 'Un **circuit électrique** relie un **générateur** (pile) à des **récepteurs** (lampe, moteur) par des fils. Le courant ne circule que si le circuit est **fermé**.',
    rules: [
      { title: 'Circuit ouvert ou fermé', text: 'Un **interrupteur fermé** laisse passer le courant ; **ouvert**, il l’empêche. Le courant sort par la **borne +** du générateur et revient par la **borne −**.', examples: ['Une lampe grillée ouvre le circuit : le courant ne passe plus.'] },
      { title: 'Série ou dérivation', text: 'En **série**, les dipôles forment **une seule boucle** : si une lampe grille, toutes s’éteignent. En **dérivation**, il y a **plusieurs boucles** : chaque lampe fonctionne indépendamment.', examples: ['Les prises d’une maison sont branchées en dérivation.'] },
      { title: 'Conducteurs et isolants', text: 'Les **métaux** (cuivre, fer, aluminium) sont **conducteurs**. Le **plastique**, le **verre**, le **bois sec** sont **isolants**.', examples: ['Les fils électriques ont un cœur en cuivre entouré de plastique.'] },
      { title: 'Le court-circuit', text: 'Un **court-circuit** se produit quand un fil relie directement les deux bornes d’un générateur ou d’un dipôle : le courant devient très intense, ce qui peut **chauffer et provoquer un incendie**.', examples: ['Ne jamais relier les deux bornes d’une pile avec un fil ou un objet métallique.'] },
    ],
    pitfalls: [
      'Une pile n’a de « courant » que dans un circuit fermé.',
      'Le courant du secteur (230 V) est dangereux : les expériences se font uniquement avec des piles.',
    ],
    tip: 'Suis le courant avec ton doigt : peut-il faire le tour sans être arrêté ?',
  },
  generators: bankGenerators({
    notion: 'Circuits électriques',
    hint: 'Le courant peut-il faire le tour complet du circuit, de la borne + à la borne − ?',
    qcm: [
      { q: 'Dans un circuit, quel dipôle fournit l’énergie électrique ?', a: 'le générateur (la pile)', d: ['la lampe', 'l’interrupteur', 'le moteur'], e: 'La pile est le générateur ; lampe et moteur sont des récepteurs.' },
      { q: 'Quand l’interrupteur est ouvert, le circuit est…', a: 'ouvert : le courant ne passe pas', d: ['fermé : le courant passe', 'en court-circuit', 'en dérivation'], e: 'Un interrupteur ouvert coupe la boucle.' },
      { q: 'Deux lampes en série : l’une grille. Que se passe-t-il ?', a: 'l’autre s’éteint aussi', d: ['l’autre brille plus fort', 'rien ne change', 'la pile explose'], e: 'En série, il n’y a qu’une boucle : elle est coupée.' },
      { q: 'Deux lampes en dérivation : l’une grille. Que se passe-t-il ?', a: 'l’autre reste allumée', d: ['l’autre s’éteint', 'les deux s’éteignent', 'le circuit est en court-circuit'], e: 'En dérivation, chaque lampe a sa propre boucle.' },
      { q: 'Lequel de ces matériaux est conducteur ?', a: 'le cuivre', d: ['le plastique', 'le verre', 'le bois sec'], e: 'Les métaux sont conducteurs ; le cuivre est utilisé dans les fils.' },
      { q: 'Lequel de ces matériaux est isolant ?', a: 'le plastique', d: ['le fer', 'l’aluminium', 'le cuivre'], e: 'Le plastique entoure les fils pour éviter les contacts.' },
      { q: 'Qu’est-ce qu’un court-circuit ?', a: 'un fil qui relie directement les bornes d’un dipôle', d: ['un circuit très court', 'un circuit ouvert', 'une lampe qui brille fort'], e: 'Le courant contourne les récepteurs : il devient très intense et dangereux.', l: 2 },
      { q: 'Pourquoi les prises d’une maison sont-elles branchées en dérivation ?', a: 'pour que chaque appareil fonctionne indépendamment', d: ['pour économiser du fil', 'pour que tout s’éteigne en même temps', 'parce que c’est plus joli'], e: 'Éteindre un appareil n’éteint pas les autres.', l: 2 },
      { q: 'Par quelle borne le courant sort-il de la pile (sens conventionnel) ?', a: 'la borne +', d: ['la borne −', 'les deux en même temps', 'aucune'], e: 'Le courant va de la borne + vers la borne − à l’extérieur de la pile.', l: 2 },
      { q: 'Dans un schéma électrique, comment représente-t-on une lampe ?', a: 'un cercle avec une croix', d: ['un carré vide', 'un trait barré', 'un M dans un cercle'], e: 'Le M dans un cercle représente un moteur.', l: 3 },
    ],
    vf: [
      { s: 'Le courant du secteur (230 V) peut être dangereux pour le corps humain.', v: true, e: 'Il peut provoquer une électrisation grave : on expérimente avec des piles.' },
      { s: 'Une lampe s’allume même si le circuit est ouvert.', v: false, e: 'Le courant ne circule que dans un circuit fermé.' },
      { s: 'En dérivation, il y a plusieurs boucles.', v: true, e: 'Chaque branche forme une boucle avec le générateur.' },
      { s: 'Le verre est un bon conducteur électrique.', v: false, e: 'Le verre est isolant.' },
      { s: 'Un court-circuit peut provoquer un échauffement et un incendie.', v: true, e: 'Le courant devient très intense et chauffe les fils.' },
    ],
    ordre: [
      { q: 'Remets dans l’ordre le trajet du courant dans un circuit simple.', items: ['borne + de la pile', 'fil', 'lampe', 'fil', 'borne − de la pile'], e: 'Le courant sort par la borne +, traverse les récepteurs et revient par la borne −.', n: 'Sens du courant' },
    ],
    cat: [
      { label: 'les matériaux CONDUCTEURS', members: ['cuivre', 'fer', 'aluminium', 'or', 'graphite'], others: ['plastique', 'verre', 'bois sec', 'caoutchouc', 'papier'], e: 'Les métaux (et le graphite) conduisent le courant.', n: 'Conducteurs et isolants' },
    ],
  }),
};
