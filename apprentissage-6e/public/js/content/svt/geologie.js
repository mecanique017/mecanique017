// SVT 4e – Séismes, volcans et tectonique des plaques.
import { bankGenerators } from '../bank.js';

export default {
  id: 'svt4-geologie', subject: 'svt', subjectName: 'SVT', domain: 'La planète Terre', grade: '4e',
  prerequisites: ['sci-terre'],
  title: 'Séismes, volcans et plaques', emoji: '🌋', color: '#27ae60',
  summary: 'Plaques lithosphériques, séismes (foyer, épicentre, magnitude), volcans effusifs et explosifs, prévention des risques.',
  lesson: {
    intro: 'La surface de la Terre est découpée en **plaques lithosphériques** qui **bougent** de quelques centimètres par an. Les **séismes** et les **volcans** se concentrent surtout à leurs **frontières**.',
    rules: [
      { title: 'Les séismes', text: 'Un séisme est une **rupture brutale des roches** en profondeur, au **foyer**. Le point de la surface situé à la verticale du foyer est l’**épicentre**. La **magnitude** (échelle de Richter) mesure l’**énergie libérée**.', examples: ['Les ondes sismiques sont enregistrées par des sismographes.'] },
      { title: 'Les volcans', text: 'Un volcan émet du **magma** venu des profondeurs. Éruption **effusive** : coulées de **lave fluide** (Hawaï, La Réunion). Éruption **explosive** : lave **visqueuse**, explosions, nuées ardentes (Montagne Pelée en Martinique).', examples: ['Le Piton de la Fournaise, à La Réunion, a surtout des éruptions effusives.'] },
      { title: 'Prévenir les risques', text: 'On ne sait pas **prévoir** un séisme, mais on peut **prévenir** : **constructions parasismiques**, **surveillance** des volcans, plans d’évacuation, bons gestes.', examples: ['Pendant un séisme : s’abriter sous une table solide, loin des fenêtres.'] },
    ],
    pitfalls: [
      'Foyer = en profondeur ; épicentre = en surface.',
      'Les plaques bougent très lentement (quelques cm/an, comme la pousse des ongles).',
    ],
    tip: 'Lave fluide → effusif (coule). Lave visqueuse → explosif (explose).',
  },
  generators: bankGenerators({
    notion: 'Géologie',
    hint: 'Pense aux plaques qui bougent et au type de lave.',
    qcm: [
      { q: 'Comment appelle-t-on le point en profondeur où les roches se cassent lors d’un séisme ?', a: 'le foyer', d: ['l’épicentre', 'le cratère', 'la faille'], e: 'L’épicentre est à la surface, au-dessus du foyer.' },
      { q: 'Comment appelle-t-on le point de la surface situé au-dessus du foyer ?', a: 'l’épicentre', d: ['le foyer', 'la cheminée', 'le magma'], e: 'C’est là que le séisme est généralement le plus ressenti.' },
      { q: 'Que mesure la magnitude d’un séisme ?', a: 'l’énergie libérée', d: ['le nombre de victimes', 'la durée', 'la profondeur'], e: 'Elle est souvent donnée sur l’échelle de Richter.', l: 2 },
      { q: 'Une éruption avec des coulées de lave fluide est…', a: 'effusive', d: ['explosive', 'sismique', 'glaciaire'], e: 'La lave fluide s’écoule sans grandes explosions.' },
      { q: 'Une éruption avec une lave visqueuse et des explosions est…', a: 'explosive', d: ['effusive', 'calme', 'souterraine'], e: 'Les gaz bloqués par la lave visqueuse provoquent des explosions.' },
      { q: 'À quelle vitesse se déplacent les plaques lithosphériques ?', a: 'quelques centimètres par an', d: ['quelques kilomètres par an', 'quelques mètres par jour', 'elles ne bougent pas'], e: 'Un mouvement lent mais permanent.', l: 2 },
      { q: 'Où se concentrent la plupart des séismes et des volcans ?', a: 'aux frontières des plaques', d: ['au centre des océans uniquement', 'au pôle Nord', 'au hasard'], e: 'C’est là que les plaques s’écartent, se rapprochent ou coulissent.', l: 2 },
      { q: 'Comment limiter les dégâts d’un séisme ?', a: 'construire des bâtiments parasismiques', d: ['le prévoir au jour près', 'arrêter le mouvement des plaques', 'interdire les volcans'], e: 'On ne peut pas empêcher un séisme, mais on peut s’y préparer.' },
      { q: 'Quel volcan français a connu une éruption explosive meurtrière en 1902 ?', a: 'la Montagne Pelée (Martinique)', d: ['le Piton de la Fournaise', 'le Puy de Dôme', 'l’Etna'], e: 'Elle a détruit la ville de Saint-Pierre.', l: 3 },
    ],
    vf: [
      { s: 'On sait prévoir précisément la date des séismes.', v: false, e: 'On ne sait pas les prévoir ; on surveille et on construit parasismique.' },
      { s: 'Les plaques lithosphériques sont immobiles.', v: false, e: 'Elles se déplacent de quelques centimètres par an.' },
      { s: 'Le Piton de la Fournaise a surtout des éruptions effusives.', v: true, e: 'Sa lave est fluide.' },
      { s: 'Pendant un séisme, il faut s’abriter sous un meuble solide.', v: true, e: 'Et s’éloigner des fenêtres.' },
    ],
    ordre: [
      { q: 'Remets dans l’ordre ce qui se passe lors d’un séisme.', items: ['les roches accumulent des contraintes', 'elles se cassent brutalement au foyer', 'des ondes sismiques se propagent', 'le sol tremble en surface'], e: 'La rupture libère l’énergie sous forme d’ondes.', n: 'Séismes' },
    ],
    cat: [
      { label: 'les caractéristiques d’une éruption EXPLOSIVE', members: ['lave visqueuse', 'nuées ardentes', 'explosions', 'panache de cendres'], others: ['lave fluide', 'coulées longues', 'fontaines de lave calmes', 'lave qui s’écoule vite'], e: 'Lave visqueuse + gaz piégés = explosions.', n: 'Volcans' },
    ],
  }),
};
