// Paquets de flashcards (recto → verso). Des paquets « leçon » sont aussi créés automatiquement à partir des chapitres.
export const PAQUETS = [
  {
    id: 'dates', emoji: '📅', title: 'Dates d’histoire', s: 'histoire-geo',
    cards: [
      ['Début du Néolithique au Proche-Orient', 'vers −10 000 ans (il y a environ 12 000 ans)'],
      ['Invention de l’écriture (fin de la Préhistoire)', 'vers 3300 av. J.-C.'],
      ['Fondation légendaire de Rome', '753 av. J.-C.'],
      ['Naissance de la République romaine', '509 av. J.-C.'],
      ['Démocratie à Athènes', 'Ve siècle av. J.-C.'],
      ['Victoire de César à Alésia', '52 av. J.-C.'],
      ['Auguste, premier empereur romain', '27 av. J.-C.'],
      ['Citoyenneté romaine pour tous les hommes libres (Caracalla)', '212'],
      ['Constantin autorise le christianisme', '313'],
      ['Première Coupe du monde de football', '1930, en Uruguay'],
    ],
  },
  {
    id: 'irreg-en', emoji: '🇬🇧', title: 'Verbes irréguliers anglais', s: 'anglais', backLang: 'en-GB',
    cards: [
      ['go (aller)', 'went'], ['eat (manger)', 'ate'], ['see (voir)', 'saw'], ['have (avoir)', 'had'], ['be (être)', 'was / were'],
      ['do (faire)', 'did'], ['make (fabriquer)', 'made'], ['take (prendre)', 'took'], ['come (venir)', 'came'], ['buy (acheter)', 'bought'],
      ['win (gagner)', 'won'], ['swim (nager)', 'swam'], ['drink (boire)', 'drank'], ['write (écrire)', 'wrote'], ['run (courir)', 'ran'],
    ],
  },
  {
    id: 'conj-fr', emoji: '🇫🇷', title: 'Verbes irréguliers en français', s: 'francais',
    cards: [
      ['être au présent', 'je suis, tu es, il est, nous sommes, vous êtes, ils sont'],
      ['avoir au présent', 'j’ai, tu as, il a, nous avons, vous avez, ils ont'],
      ['aller au présent', 'je vais, tu vas, il va, nous allons, vous allez, ils vont'],
      ['faire au présent', 'je fais, tu fais, il fait, nous faisons, vous faites, ils font'],
      ['dire au présent', 'je dis, tu dis, il dit, nous disons, vous dites, ils disent'],
      ['prendre au présent', 'je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent'],
      ['être au passé simple', 'je fus, tu fus, il fut, nous fûmes, vous fûtes, ils furent'],
      ['avoir au passé simple', 'j’eus, tu eus, il eut, nous eûmes, vous eûtes, ils eurent'],
      ['être au futur', 'je serai, tu seras, il sera, nous serons, vous serez, ils seront'],
      ['aller au futur', 'j’irai, tu iras, il ira, nous irons, vous irez, ils iront'],
    ],
  },
  {
    id: 'formules', emoji: '📐', title: 'Formules de maths', s: 'maths',
    cards: [
      ['Périmètre du rectangle', '2 × (longueur + largeur)'], ['Périmètre du carré', '4 × côté'],
      ['Aire du rectangle', 'longueur × largeur'], ['Aire du carré', 'côté × côté'],
      ['Aire du triangle rectangle', '(côté 1 × côté 2) ÷ 2'], ['Diamètre du cercle', '2 × rayon'],
      ['Division euclidienne', 'dividende = diviseur × quotient + reste (reste < diviseur)'],
      ['Divisible par 3', 'La somme des chiffres est un multiple de 3'], ['Divisible par 9', 'La somme des chiffres est un multiple de 9'],
      ['1 km = ? m', '1 000 m'], ['1 h = ? min', '60 min'], ['1 L = ? cL', '100 cL'],
      ['10 % d’un nombre', 'on divise par 10'], ['50 % d’un nombre', 'la moitié'], ['Fraction a/b', 'a ÷ b (ex. 3/4 = 0,75)'],
    ],
  },
];

/** Paquet créé à partir d'une leçon de chapitre : titre de règle → règle + exemples. */
export function deckFromChapter(ch) {
  const clean = (t) => String(t || '').replace(/\*\*/g, '');
  const rules = ch.lesson?.rules || [];
  return {
    id: 'ch-' + ch.id, emoji: ch.emoji, title: ch.title, s: ch.subject,
    cards: rules.map((r) => [clean(r.title), clean(r.text) + ((r.examples || []).length ? ' — Ex. : ' + r.examples.map(clean).join(' ; ') : '')])
      .concat((ch.lesson?.pitfalls || []).slice(0, 2).map((p, i) => [`Piège n° ${i + 1} : ${ch.title}`, clean(p)])),
  };
}
