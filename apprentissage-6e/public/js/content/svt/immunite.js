// SVT 3e – Microbes et système immunitaire.
import { bankGenerators } from '../bank.js';

export default {
  id: 'svt3-immunite', subject: 'svt', subjectName: 'SVT', domain: 'Le corps humain et la santé', grade: '3e',
  title: 'Microbes et immunité', emoji: '🦠', color: '#27ae60',
  summary: 'Bactéries et virus, contamination et infection, barrières naturelles, phagocytose, anticorps, vaccination et antibiotiques.',
  lesson: {
    intro: 'Nous vivons entourés de **micro-organismes**. La plupart sont **inoffensifs** ou même **utiles**, mais certains sont **pathogènes** (ils provoquent des maladies).',
    rules: [
      { title: 'Contamination et infection', text: 'La **contamination** est l’entrée des microbes dans l’organisme (par une plaie, la respiration, l’alimentation). L’**infection** est leur **multiplication** dans le corps.', examples: ['Se laver les mains limite la contamination.'] },
      { title: 'Les défenses du corps', text: 'La **peau** et les **muqueuses** forment des **barrières**. Si les microbes entrent, des **globules blancs** interviennent : la **phagocytose** (les phagocytes « mangent » les microbes) est rapide ; les **lymphocytes** produisent des **anticorps** spécifiques et gardent une **mémoire**.', examples: ['Une plaie infectée devient rouge, chaude et gonflée : c’est l’inflammation.'] },
      { title: 'Vaccins et antibiotiques', text: 'Un **vaccin** prépare le système immunitaire en créant une **mémoire** sans provoquer la maladie : il **prévient**. Les **antibiotiques** tuent les **bactéries** mais sont **inefficaces contre les virus**.', examples: ['La grippe et le rhume sont dus à des virus : les antibiotiques n’y font rien.'] },
    ],
    pitfalls: [
      '« Les antibiotiques, c’est pas automatique » : inutiles contre les virus, et leur abus rend les bactéries résistantes.',
      'Tous les microbes ne sont pas dangereux : des bactéries de notre intestin nous aident à digérer.',
    ],
    tip: 'Vaccin = prévenir (avant). Antibiotique = soigner une infection bactérienne (après).',
  },
  generators: bankGenerators({
    notion: 'Immunité',
    hint: 'Bactérie ou virus ? Prévenir ou soigner ?',
    qcm: [
      { q: 'Contre quels microbes les antibiotiques sont-ils efficaces ?', a: 'les bactéries', d: ['les virus', 'tous les microbes', 'aucun'], e: 'Les antibiotiques n’ont aucun effet sur les virus.' },
      { q: 'À quoi sert un vaccin ?', a: 'à préparer le système immunitaire avant une infection', d: ['à guérir une maladie déclarée', 'à tuer les virus dans l’air', 'à remplacer les globules blancs'], e: 'Le vaccin crée une mémoire immunitaire.' },
      { q: 'Comment appelle-t-on l’entrée des microbes dans l’organisme ?', a: 'la contamination', d: ['l’infection', 'la vaccination', 'la digestion'], e: 'L’infection est la multiplication des microbes ensuite.' },
      { q: 'Quelles cellules défendent l’organisme contre les microbes ?', a: 'les globules blancs', d: ['les globules rouges', 'les neurones', 'les cellules de la peau morte'], e: 'Phagocytes et lymphocytes sont des globules blancs.' },
      { q: 'Comment s’appelle le mécanisme par lequel une cellule englobe et digère un microbe ?', a: 'la phagocytose', d: ['la photosynthèse', 'la digestion', 'la respiration'], e: 'C’est une défense rapide et non spécifique.', l: 2 },
      { q: 'Que produisent les lymphocytes B ?', a: 'des anticorps', d: ['des antibiotiques', 'des vaccins', 'des hormones de croissance'], e: 'Les anticorps neutralisent un microbe précis.', l: 2 },
      { q: 'La grippe est due à…', a: 'un virus', d: ['une bactérie', 'un champignon', 'un manque de vitamines'], e: 'Les antibiotiques sont donc inutiles contre la grippe.', l: 2 },
      { q: 'Quel geste simple limite la contamination ?', a: 'se laver les mains', d: ['prendre des antibiotiques', 'dormir moins', 'ne pas boire'], e: 'Le lavage des mains élimine de nombreux microbes.' },
    ],
    vf: [
      { s: 'Tous les microbes sont dangereux.', v: false, e: 'Beaucoup sont inoffensifs, voire utiles (flore intestinale, yaourt).' },
      { s: 'Les antibiotiques soignent le rhume.', v: false, e: 'Le rhume est viral : les antibiotiques sont inefficaces.' },
      { s: 'La peau est une barrière contre les microbes.', v: true, e: 'Une plaie ouvre une porte d’entrée.' },
      { s: 'Après un vaccin, le corps garde une mémoire immunitaire.', v: true, e: 'Il réagit alors plus vite et plus fort en cas de contact.' },
      { s: 'Utiliser trop d’antibiotiques favorise des bactéries résistantes.', v: true, e: 'C’est l’antibiorésistance, un enjeu de santé mondial.' },
    ],
    ordre: [
      { q: 'Remets dans l’ordre les étapes après une coupure au doigt.', items: ['contamination par la plaie', 'multiplication des bactéries (infection)', 'inflammation et phagocytose', 'production d’anticorps si nécessaire'], e: 'Barrière franchie → infection → défense rapide → défense spécifique.', n: 'Réaction immunitaire' },
    ],
    cat: [
      { label: 'les maladies dues à des VIRUS', members: ['la grippe', 'le rhume', 'la rougeole', 'la varicelle', 'le Covid-19'], others: ['l’angine bactérienne', 'la tuberculose', 'le tétanos', 'la salmonellose', 'la scarlatine'], e: 'Les antibiotiques ne soignent pas les maladies virales.', n: 'Microbes' },
    ],
  }),
};
