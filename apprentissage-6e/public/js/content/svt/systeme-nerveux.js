// SVT 4e – Système nerveux, réflexes et hygiène de vie.
import { bankGenerators } from '../bank.js';

export default {
  id: 'svt4-nerveux', subject: 'svt', subjectName: 'SVT', domain: 'Le corps humain et la santé', grade: '4e',
  title: 'Système nerveux et réflexes', emoji: '🧠', color: '#27ae60',
  summary: 'Organes des sens, nerfs, cerveau, moelle épinière, mouvement volontaire et réflexe, sommeil, écrans et substances.',
  lesson: {
    intro: 'Le **système nerveux** reçoit les informations de l’environnement, les **traite** et commande les **réponses** du corps.',
    rules: [
      { title: 'Le trajet de l’information', text: 'Un **organe des sens** (récepteur) capte une stimulation → un **nerf sensitif** transmet un **message nerveux** → le **cerveau** (ou la moelle épinière) l’analyse → un **nerf moteur** transmet l’ordre → le **muscle** se contracte.', examples: ['Voir un ballon arriver puis tendre les mains pour l’attraper.'] },
      { title: 'Le réflexe', text: 'Un **réflexe** est une réponse **rapide**, **automatique** et **involontaire**. Certains sont commandés par la **moelle épinière**, sans passer par le cerveau.', examples: ['Retirer sa main d’une plaque brûlante ; le réflexe rotulien (genou).'] },
      { title: 'Hygiène de vie', text: 'Le **sommeil** est indispensable à la mémoire et à la concentration (environ **9 à 11 h** par nuit à 10-13 ans). Les **écrans** avant de dormir retardent l’endormissement. L’**alcool**, le **cannabis** et d’autres drogues perturbent le fonctionnement des neurones.', examples: ['Couper les écrans au moins 1 h avant de dormir.'] },
    ],
    pitfalls: [
      'Les nerfs ne « pensent » pas : ils transportent des messages ; c’est le cerveau qui les interprète.',
      'Un réflexe ne se décide pas : il est involontaire.',
    ],
    tip: 'Récepteur → nerf sensitif → centre nerveux → nerf moteur → muscle.',
  },
  generators: bankGenerators({
    notion: 'Système nerveux',
    hint: 'Suis le message : capteur, nerf, centre nerveux, nerf, muscle.',
    qcm: [
      { q: 'Quel organe analyse les messages nerveux et commande les mouvements volontaires ?', a: 'le cerveau', d: ['le cœur', 'l’estomac', 'les poumons'], e: 'Le cerveau est le centre nerveux principal.' },
      { q: 'Qu’est-ce qu’un réflexe ?', a: 'une réponse rapide et involontaire', d: ['une réponse lente et réfléchie', 'une maladie', 'un rêve'], e: 'Par exemple, retirer sa main d’un objet brûlant.' },
      { q: 'Quel organe peut commander certains réflexes sans passer par le cerveau ?', a: 'la moelle épinière', d: ['le foie', 'l’œil', 'le cœur'], e: 'La moelle épinière, protégée par la colonne vertébrale, est un centre nerveux.', l: 2 },
      { q: 'Quel nerf transmet l’information d’un organe des sens vers le centre nerveux ?', a: 'un nerf sensitif', d: ['un nerf moteur', 'un tendon', 'une artère'], e: 'Le nerf moteur transmet l’ordre vers le muscle.', l: 2 },
      { q: 'Combien d’heures de sommeil sont conseillées vers 11-13 ans ?', a: 'environ 9 à 11 heures', d: ['4 à 5 heures', '6 heures', '15 heures'], e: 'Le sommeil aide à mémoriser et à grandir.' },
      { q: 'Pourquoi éviter les écrans juste avant de dormir ?', a: 'ils retardent l’endormissement', d: ['ils font grandir', 'ils rendent plus intelligent', 'aucune raison'], e: 'La lumière des écrans et l’excitation retardent le sommeil.' },
      { q: 'Quel organe des sens capte les sons ?', a: 'l’oreille', d: ['l’œil', 'la peau', 'la langue'], e: 'L’oreille transforme les sons en messages nerveux.' },
    ],
    vf: [
      { s: 'Un réflexe est un mouvement que l’on décide.', v: false, e: 'Il est automatique et involontaire.' },
      { s: 'L’alcool perturbe le fonctionnement du système nerveux.', v: true, e: 'Il ralentit les réflexes et altère le jugement.' },
      { s: 'Le manque de sommeil peut gêner la mémoire et la concentration.', v: true, e: 'Le cerveau consolide les apprentissages pendant le sommeil.' },
      { s: 'Les nerfs moteurs transmettent les ordres aux muscles.', v: true, e: 'Ils partent des centres nerveux vers les muscles.' },
    ],
    ordre: [
      { q: 'Remets dans l’ordre le trajet du message nerveux quand tu attrapes un ballon.', items: ['l’œil voit le ballon', 'nerf sensitif (optique)', 'le cerveau analyse et décide', 'nerf moteur', 'les muscles des bras se contractent'], e: 'Récepteur → nerf sensitif → centre nerveux → nerf moteur → effecteur.', n: 'Message nerveux' },
    ],
    cat: [
      { label: 'les ORGANES DES SENS', members: ['œil', 'oreille', 'peau', 'langue', 'nez'], others: ['cœur', 'poumon', 'foie', 'estomac', 'rein'], e: 'Les organes des sens captent les informations de l’environnement.', n: 'Organes des sens' },
    ],
  }),
};
