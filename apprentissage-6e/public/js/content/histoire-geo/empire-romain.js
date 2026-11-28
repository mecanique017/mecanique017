// Histoire – Thème 3 : l'Empire romain dans le monde antique.
import { bankGenerators } from '../bank.js';

export default {
  id: 'hg-empire-romain',
  subject: 'histoire-geo',
  subjectName: 'Histoire-Géographie',
  domain: 'Histoire',
  title: 'L’Empire romain',
  emoji: '🛡️',
  color: '#c0392b',
  summary: 'Conquêtes romaines (Jules César, Gaule, Alésia, Vercingétorix), Auguste premier empereur, paix romaine, romanisation (villes, forum, amphithéâtre, thermes, aqueducs, routes, latin), citoyenneté (édit de 212), chrétiens dans l’Empire (persécutions, Constantin 313, Théodose), relations avec la Chine des Han.',
  lesson: {
    intro: 'Partie d’une petite cité, Rome conquiert un immense **empire** tout autour de la **Méditerranée**, que les Romains appellent « notre mer ».',
    rules: [
      { title: 'Conquêtes et empereurs', text: '**Jules César** conquiert la **Gaule** (victoire d’**Alésia** sur **Vercingétorix**, 52 av. J.-C.). En **27 av. J.-C.**, **Auguste** devient le **premier empereur**.', examples: [] },
      { title: 'La paix romaine', text: 'Aux Ier et IIe siècles, l’Empire connaît une longue période de paix : la **pax romana**. Les peuples adoptent le mode de vie romain : c’est la **romanisation**.', examples: ['Forum, temples, thermes, amphithéâtres, aqueducs, routes, langue latine'] },
      { title: 'Citoyens de l’Empire', text: 'En **212**, l’empereur Caracalla accorde la **citoyenneté romaine** à tous les hommes libres de l’Empire.', examples: [] },
      { title: 'Les chrétiens dans l’Empire', text: 'Les chrétiens suivent l’enseignement de **Jésus**. D’abord **persécutés**, ils sont autorisés par **Constantin** en **313**. À la fin du IVe siècle, **Théodose** fait du christianisme la **religion officielle**.', examples: [] },
    ],
    pitfalls: [
      'Jules César n’a jamais été empereur : le premier empereur est Auguste.',
      'L’agora est la place publique grecque ; chez les Romains, c’est le forum.',
    ],
    tip: 'Pour situer : César (Ier siècle av. J.-C.) → Auguste (premier empereur) → Constantin (313) → Théodose (fin du IVe siècle).',
  },
  generators: bankGenerators({
    notion: 'L’Empire romain',
    hint: 'Pense aux grands personnages : César (conquête de la Gaule), Auguste (1er empereur), Constantin (313).',
    qcm: [
      { q: 'Qui est le premier empereur romain ?', a: 'Auguste', d: ['Jules César', 'Romulus', 'Vercingétorix'], e: 'Auguste devient empereur en 27 av. J.-C. ; Jules César, lui, n’a jamais porté ce titre.' },
      { q: 'Quel général romain conquiert la Gaule ?', a: 'Jules César', d: ['Auguste', 'Constantin', 'Vercingétorix'], e: 'Jules César conquiert la Gaule entre 58 et 51 av. J.-C.' },
      { q: 'Quel chef gaulois est vaincu à Alésia en 52 av. J.-C. ?', a: 'Vercingétorix', d: ['Clovis', 'Charlemagne', 'Jules César'], e: 'Vercingétorix se rend à Jules César après le siège d’Alésia.' },
      { q: 'Comment appelle-t-on la longue période de paix dans l’Empire aux Ier et IIe siècles ?', a: 'la paix romaine', d: ['la guerre de Cent Ans', 'la Renaissance', 'la Révolution'], e: 'C’est la pax romana.' },
      { q: 'Quelle langue parle-t-on dans la partie occidentale de l’Empire romain ?', a: 'le latin', d: ['le français', 'l’anglais', 'l’égyptien'], e: 'Le latin est la langue des Romains (le grec est très parlé à l’est).' },
      { q: 'Où se déroulent les combats de gladiateurs ?', a: 'dans l’amphithéâtre', d: ['dans les thermes', 'dans le temple', 'dans l’aqueduc'], e: 'Comme le Colisée à Rome ou les arènes de Nîmes.' },
      { q: 'Comment s’appelle la place publique au centre d’une ville romaine ?', a: 'le forum', d: ['l’agora', 'l’amphithéâtre', 'l’aqueduc'], e: 'Le forum est le cœur politique, religieux et commercial de la ville romaine.' },
      { q: 'À quoi sert un aqueduc ?', a: 'à amener l’eau jusqu’à la ville', d: ['à organiser des combats', 'à prier les dieux', 'à rendre la justice'], e: 'Le pont du Gard faisait partie d’un aqueduc qui alimentait Nîmes en eau.' },
      { q: 'Quel empereur autorise le christianisme en 313 ?', a: 'Constantin', d: ['Auguste', 'Néron', 'Jules César'], e: 'Par l’édit de Milan (313), Constantin autorise le christianisme.', l: 2 },
      { q: 'Quel empereur fait du christianisme la religion officielle de l’Empire ?', a: 'Théodose', d: ['Constantin', 'Auguste', 'Caracalla'], e: 'À la fin du IVe siècle, Théodose fait du christianisme la seule religion autorisée.', l: 3 },
      { q: 'Avec quel grand empire d’Asie Rome échange-t-elle des marchandises comme la soie ?', a: 'la Chine des Han', d: ['l’Empire aztèque', 'l’Égypte des pharaons', 'le royaume des Francs'], e: 'La soie venait de Chine, par les « routes de la soie ».', l: 2 },
      { q: 'Comment appelle-t-on la religion fondée sur l’enseignement de Jésus ?', a: 'le christianisme', d: ['le judaïsme', 'l’islam', 'le polythéisme'], e: 'Les chrétiens croient que Jésus est le fils de Dieu.' },
    ],
    vf: [
      { s: 'Jules César a été le premier empereur romain.', v: false, e: 'Jules César a gouverné seul, mais c’est Auguste qui devient le premier empereur en 27 av. J.-C.' },
      { s: 'Les Romains ont construit des routes, des aqueducs et des thermes dans tout l’Empire.', v: true, e: 'Ces constructions diffusent le mode de vie romain : c’est la romanisation.' },
      { s: 'Au début, les chrétiens ont été persécutés car ils refusaient de rendre un culte à l’empereur.', v: true, e: 'Les chrétiens refusaient d’honorer l’empereur comme un dieu, ce qui leur valut des persécutions.', l: 2 },
      { s: 'En 212, tous les hommes libres de l’Empire deviennent citoyens romains.', v: true, e: 'C’est l’édit de l’empereur Caracalla.', l: 2 },
      { s: 'L’Empire romain entourait la mer Méditerranée.', v: true, e: 'Les Romains l’appelaient « mare nostrum », notre mer.' },
    ],
    ordre: [
      { q: 'Remets ces événements dans l’ordre chronologique.', items: ['Jules César conquiert la Gaule', 'Auguste devient le premier empereur', 'Constantin autorise le christianisme', 'Théodose fait du christianisme la religion officielle'], e: '58-51 av. J.-C. → 27 av. J.-C. → 313 → fin du IVe siècle.', n: 'Frise chronologique' },
    ],
    cat: [
      { label: 'tous les monuments typiques d’une ville romaine', members: ['le forum', 'l’amphithéâtre', 'les thermes', 'l’aqueduc', 'le temple'], others: ['le château fort', 'la pyramide', 'la cathédrale gothique', 'la tour Eiffel'], e: 'Ces monuments se retrouvent dans toutes les villes de l’Empire.', n: 'Romanisation' },
    ],
  }),
};
