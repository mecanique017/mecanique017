// Physique-chimie 4e – Lumière et son.
import { bankGenerators } from '../bank.js';

export default {
  id: 'pc4-lumiere-son', subject: 'physique-chimie', subjectName: 'Physique-chimie', domain: 'Des signaux pour observer et communiquer', grade: '4e',
  title: 'Lumière et son', emoji: '🔦', color: '#8e44ad',
  summary: 'Propagation rectiligne de la lumière, vitesse de la lumière et du son, milieux de propagation, fréquence et sons audibles.',
  lesson: {
    intro: 'La **lumière** et le **son** sont des **signaux** qui transportent de l’information. Ils ne se propagent pas de la même façon.',
    rules: [
      { title: 'La lumière', text: 'Dans un milieu homogène, la lumière se propage **en ligne droite** (on la représente par un **rayon**). Elle se propage **dans le vide** à environ **300 000 km/s**. On voit un objet quand la lumière qu’il émet ou diffuse **entre dans notre œil**.', examples: ['La lumière du Soleil met environ 8 minutes pour atteindre la Terre.'] },
      { title: 'Le son', text: 'Le son est une **vibration** qui a besoin d’un **milieu matériel** (air, eau, solide) : il **ne se propage pas dans le vide**. Dans l’air, sa vitesse est d’environ **340 m/s** ; il va plus vite dans l’eau (environ 1 500 m/s) et dans les solides.', examples: ['Pendant un orage, on voit l’éclair avant d’entendre le tonnerre.'] },
      { title: 'Fréquence et audition', text: 'La **fréquence** (en **hertz**, Hz) est le nombre de vibrations par seconde. L’oreille humaine entend environ de **20 Hz à 20 000 Hz**. En dessous : **infrasons** ; au-dessus : **ultrasons** (entendus par les chauves-souris et les dauphins). Plus la fréquence est grande, plus le son est **aigu**.', examples: ['Un son trop fort (plus de 85 dB longtemps) peut abîmer l’audition.'] },
    ],
    pitfalls: [
      'L’œil n’envoie pas de lumière : c’est l’objet qui envoie (ou renvoie) de la lumière vers l’œil.',
      'Dans l’espace (vide), il n’y a pas de son.',
    ],
    tip: 'Orage : compte les secondes entre l’éclair et le tonnerre, divise par 3 → distance en km.',
  },
  generators: bankGenerators({
    notion: 'Lumière et son',
    hint: 'Le son a besoin de matière pour se propager ; la lumière non.',
    qcm: [
      { q: 'Comment se propage la lumière dans un milieu homogène ?', a: 'en ligne droite', d: ['en zigzag', 'en cercle', 'au hasard'], e: 'C’est la propagation rectiligne de la lumière.' },
      { q: 'Quelle est environ la vitesse de la lumière dans le vide ?', a: '300 000 km/s', d: ['340 m/s', '1 500 m/s', '300 km/h'], e: 'C’est la vitesse la plus grande qui existe.' },
      { q: 'Quelle est environ la vitesse du son dans l’air ?', a: '340 m/s', d: ['300 000 km/s', '3 m/s', '34 km/s'], e: 'Environ 1 km en 3 secondes.' },
      { q: 'Le son peut-il se propager dans le vide ?', a: 'non, il a besoin d’un milieu matériel', d: ['oui, comme la lumière', 'oui, mais lentement', 'seulement la nuit'], e: 'Le son est une vibration de la matière.' },
      { q: 'Pourquoi voit-on l’éclair avant d’entendre le tonnerre ?', a: 'la lumière va beaucoup plus vite que le son', d: ['l’éclair a lieu avant le tonnerre', 'les yeux sont plus rapides que les oreilles', 'le son se perd en route'], e: 'Les deux sont produits en même temps, mais la lumière arrive presque instantanément.' },
      { q: 'Dans quelle unité mesure-t-on la fréquence d’un son ?', a: 'le hertz (Hz)', d: ['le décibel (dB)', 'le mètre par seconde', 'le volt'], e: 'Le décibel mesure le niveau sonore, pas la fréquence.' },
      { q: 'Un son de 30 000 Hz est…', a: 'un ultrason, inaudible pour l’humain', d: ['un son grave', 'un infrason', 'un son audible très fort'], e: 'L’oreille humaine perçoit environ de 20 à 20 000 Hz.', l: 2 },
      { q: 'Plus la fréquence d’un son est grande, plus le son est…', a: 'aigu', d: ['grave', 'fort', 'lent'], e: 'Fréquence élevée = son aigu ; basse = son grave.', l: 2 },
      { q: 'Un orage : 6 secondes séparent l’éclair et le tonnerre. À quelle distance est-il environ ?', a: '2 km', d: ['6 km', '18 km', '600 m'], e: '340 m/s × 6 s ≈ 2 040 m, soit environ 2 km.', l: 2 },
      { q: 'Pourquoi voit-on un livre posé sur une table ?', a: 'il diffuse vers l’œil la lumière qu’il reçoit', d: ['l’œil émet de la lumière sur le livre', 'il produit sa propre lumière', 'la lumière contourne le livre'], e: 'Un objet éclairé diffuse la lumière dans toutes les directions.', l: 2 },
    ],
    vf: [
      { s: 'Dans l’espace, deux astronautes sans radio peuvent se parler à distance.', v: false, e: 'Dans le vide, le son ne se propage pas : ils ont besoin d’une radio.' },
      { s: 'Le son va plus vite dans l’eau que dans l’air.', v: true, e: 'Environ 1 500 m/s dans l’eau contre 340 m/s dans l’air.' },
      { s: 'La chauve-souris peut percevoir des ultrasons.', v: true, e: 'Elle s’en sert pour se repérer (écholocalisation).' },
      { s: 'L’œil émet des rayons qui vont vers les objets.', v: false, e: 'C’est la lumière venant de l’objet qui entre dans l’œil.' },
      { s: 'Écouter longtemps un son très fort peut abîmer l’oreille de façon définitive.', v: true, e: 'Au-delà d’environ 85 dB, l’exposition prolongée est dangereuse.' },
    ],
    ordre: [
      { q: 'Classe ces milieux selon la vitesse du son, du plus lent au plus rapide.', items: ['air', 'eau', 'acier'], e: 'Environ 340 m/s, 1 500 m/s, 5 000 m/s : le son va plus vite dans les milieux denses et rigides.', n: 'Vitesse du son', l: 2 },
    ],
    cat: [
      { label: 'les SOURCES PRIMAIRES de lumière (elles produisent leur lumière)', members: ['le Soleil', 'une lampe allumée', 'une flamme', 'un écran allumé'], others: ['la Lune', 'un miroir', 'une feuille blanche', 'un livre'], e: 'Une source primaire produit sa propre lumière ; un objet diffusant (comme la Lune) renvoie celle qu’il reçoit.', n: 'Sources de lumière' },
    ],
  }),
};
