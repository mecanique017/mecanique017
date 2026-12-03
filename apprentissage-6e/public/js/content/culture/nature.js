// Culture générale – Nature, animaux et corps humain.
import { bankGenerators } from '../bank.js';

export default {
  id: 'cg-nature', subject: 'culture', subjectName: 'Culture générale', domain: 'Nature et vivant', grade: '6e',
  title: 'Animaux, nature et corps humain', emoji: '🐾', color: '#6ab04c',
  summary: 'Records du monde animal, classement des animaux, plantes et grands repères sur le corps humain.',
  lesson: {
    intro: 'Le monde vivant est plein de **records** et de surprises. Connaître quelques repères aide à mieux le respecter.',
    rules: [
      { title: 'Records animaux', text: 'La **baleine bleue** est le plus grand animal ayant jamais existé (jusqu’à 30 m). Le **guépard** est l’animal terrestre le plus rapide (plus de 100 km/h en pointe). La **girafe** est l’animal le plus haut.', examples: ['Le faucon pèlerin est l’oiseau le plus rapide en piqué.'] },
      { title: 'Classer les animaux', text: 'Les **mammifères** allaitent leurs petits : la baleine, le dauphin et la chauve-souris sont des mammifères. Les **oiseaux** ont des plumes ; les **insectes** ont **6 pattes** ; les **araignées** en ont **8** (ce ne sont pas des insectes).', examples: ['Le pingouin et le manchot sont des oiseaux.'] },
      { title: 'Le corps humain', text: 'Le corps d’un adulte compte **206 os**. Le **cœur** pompe le sang ; les **poumons** permettent de respirer ; la **peau** est le plus grand organe. Le sang transporte l’**oxygène**.', examples: ['Le fémur, dans la cuisse, est l’os le plus long.'] },
    ],
    pitfalls: [
      'La baleine et le dauphin ne sont pas des poissons : ce sont des mammifères marins.',
      'L’araignée n’est pas un insecte : elle a 8 pattes.',
    ],
    tip: 'Pour classer un animal, demande-toi : poils ? plumes ? écailles ? combien de pattes ?',
  },
  generators: bankGenerators({
    notion: 'Monde vivant',
    hint: 'Pense aux caractéristiques : poils, plumes, nombre de pattes, taille, vitesse.',
    qcm: [
      { q: 'Quel est le plus grand animal du monde ?', a: 'la baleine bleue', d: ['l’éléphant d’Afrique', 'le requin baleine', 'la girafe'], e: 'Elle peut mesurer jusqu’à 30 m et peser plus de 150 tonnes.' },
      { q: 'Quel est l’animal terrestre le plus rapide ?', a: 'le guépard', d: ['le lion', 'le cheval', 'l’antilope'], e: 'Il dépasse 100 km/h sur de courtes distances.' },
      { q: 'Quel est l’animal le plus haut ?', a: 'la girafe', d: ['l’éléphant', 'l’autruche', 'le chameau'], e: 'Une girafe peut dépasser 5 m de haut.' },
      { q: 'Combien de pattes a un insecte ?', a: '6', d: ['4', '8', '10'], e: 'Tous les insectes ont 6 pattes.' },
      { q: 'Combien de pattes a une araignée ?', a: '8', d: ['6', '4', '10'], e: 'Avec 8 pattes, l’araignée n’est pas un insecte (c’est un arachnide).' },
      { q: 'À quelle famille appartient le dauphin ?', a: 'aux mammifères', d: ['aux poissons', 'aux reptiles', 'aux amphibiens'], e: 'Le dauphin respire de l’air et allaite ses petits.' },
      { q: 'Combien d’os compte le squelette d’un adulte ?', a: '206', d: ['106', '306', '1 000'], e: 'Un bébé en a davantage : certains os se soudent en grandissant.', l: 2 },
      { q: 'Quel est le plus grand organe du corps humain ?', a: 'la peau', d: ['le foie', 'le cœur', 'les poumons'], e: 'La peau protège tout le corps.', l: 2 },
      { q: 'Quel organe pompe le sang dans le corps ?', a: 'le cœur', d: ['les poumons', 'l’estomac', 'le cerveau'], e: 'Le cœur bat environ 70 fois par minute au repos chez un adulte.' },
      { q: 'Quel est l’os le plus long du corps humain ?', a: 'le fémur', d: ['le tibia', 'l’humérus', 'la colonne vertébrale'], e: 'Le fémur est l’os de la cuisse.', l: 2 },
      { q: 'Quel mammifère est capable de voler ?', a: 'la chauve-souris', d: ['l’écureuil', 'le pingouin', 'le hibou'], e: 'La chauve-souris est le seul mammifère capable d’un vrai vol.', l: 2 },
      { q: 'De quoi se nourrit principalement le panda géant ?', a: 'de bambou', d: ['de poisson', 'de viande', 'de fruits'], e: 'Il passe une grande partie de la journée à manger du bambou.' },
      { q: 'Grâce à quoi les plantes vertes fabriquent-elles leur nourriture ?', a: 'la lumière du soleil (photosynthèse)', d: ['la nuit', 'le vent', 'les animaux'], e: 'Avec la lumière, l’eau et le dioxyde de carbone, elles produisent leur matière et rejettent de l’oxygène.', l: 2 },
      { q: 'Comment appelle-t-on un animal qui mange de tout ?', a: 'omnivore', d: ['herbivore', 'carnivore', 'insectivore'], e: 'L’être humain et l’ours sont omnivores.' },
    ],
    vf: [
      { s: 'La baleine est un poisson.', v: false, e: 'La baleine est un mammifère : elle respire de l’air et allaite ses petits.' },
      { s: 'Le manchot est un oiseau.', v: true, e: 'Il a des plumes et pond des œufs, même s’il ne vole pas.' },
      { s: 'L’araignée est un insecte.', v: false, e: 'Elle a 8 pattes : c’est un arachnide.' },
      { s: 'Les poumons servent à respirer.', v: true, e: 'Ils font entrer l’oxygène dans le sang.' },
      { s: 'Le guépard est plus rapide que le lion.', v: true, e: 'Le guépard dépasse 100 km/h, le lion environ 80 km/h.' },
    ],
    ordre: [
      { q: 'Classe ces animaux du plus petit au plus grand.', items: ['fourmi', 'chat', 'cheval', 'éléphant', 'baleine bleue'], e: 'De quelques millimètres à environ 30 mètres.', n: 'Records animaux' },
    ],
    cat: [
      { label: 'les MAMMIFÈRES', members: ['la baleine', 'le dauphin', 'la chauve-souris', 'le chat', 'l’éléphant'], others: ['le requin', 'le manchot', 'le crocodile', 'la grenouille', 'l’aigle'], e: 'Les mammifères allaitent leurs petits.', n: 'Classer les animaux' },
    ],
  }),
};
