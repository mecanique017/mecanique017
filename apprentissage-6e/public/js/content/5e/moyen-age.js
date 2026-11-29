// 5e – Histoire : le Moyen Âge (Byzance, Empire carolingien, islam, seigneurie, Église).
import { bankGenerators } from '../bank.js';

export default {
  id: '5e-moyen-age',
  subject: '5e',
  subjectName: 'Histoire (5e)',
  domain: 'Histoire 5e',
  title: 'Le Moyen Âge',
  emoji: '🏰',
  color: '#8e44ad',
  summary: 'Programme d’histoire de 5e : Byzance et l’Empire carolingien (Charlemagne, 800), naissance de l’islam (Mahomet, 622, Coran), le monde de la seigneurie (seigneurs, vassaux, paysans), le rôle de l’Église, les croisades (1095).',
  lesson: {
    intro: 'Le **Moyen Âge** dure environ **mille ans**, de la fin de l’Empire romain d’Occident (476) jusqu’à la fin du XVe siècle. C’est l’époque des châteaux forts, des moines et des chevaliers.',
    rules: [
      { title: 'Byzance et Charlemagne', text: 'À l’est, l’Empire **byzantin** (capitale **Constantinople**) prolonge l’Empire romain. À l’ouest, **Charlemagne** est couronné **empereur en 800**.', examples: [] },
      { title: 'La naissance de l’islam', text: 'Au VIIe siècle, en Arabie, **Mahomet** prêche l’islam. En **622** a lieu l’**Hégire**. Le livre sacré des musulmans est le **Coran**.', examples: [] },
      { title: 'Seigneurs et paysans', text: 'Le **seigneur** vit dans un château fort et protège les **paysans**, qui lui doivent des taxes et des corvées. Un **vassal** prête hommage à un **suzerain** qui lui donne un **fief**.', examples: [] },
      { title: 'L’Église', text: 'L’**Église** encadre la vie des chrétiens (baptême, messe, fêtes). Elle perçoit la **dîme**. En **1095**, le pape appelle à la **première croisade**.', examples: [] },
    ],
    pitfalls: ['Charlemagne n’a pas « inventé l’école », mais il a encouragé l’enseignement dans les monastères.', 'Vassal et suzerain sont tous deux des seigneurs, liés par un serment.'],
    tip: 'Repères : 476 (fin de Rome à l’ouest) → 622 (Hégire) → 800 (Charlemagne empereur) → 1095 (croisade).',
  },
  generators: bankGenerators({
    notion: 'Le Moyen Âge',
    hint: 'Pense aux grands repères : 622, 800, 1095, et au trio seigneur / vassal / paysan.',
    qcm: [
      { q: 'En quelle année Charlemagne est-il couronné empereur ?', a: '800', d: ['622', '1095', '476'], e: 'Charlemagne est couronné empereur à Rome en 800.' },
      { q: 'Quelle était la capitale de l’Empire byzantin ?', a: 'Constantinople', d: ['Rome', 'Paris', 'Bagdad'], e: 'Constantinople (aujourd’hui Istanbul) était la capitale de l’Empire byzantin.' },
      { q: 'Qui est le prophète de l’islam ?', a: 'Mahomet', d: ['Charlemagne', 'Constantin', 'Clovis'], e: 'Au VIIe siècle, Mahomet prêche une nouvelle religion : l’islam.' },
      { q: 'Comment s’appelle le livre sacré des musulmans ?', a: 'le Coran', d: ['la Bible', 'l’Odyssée', 'le Talmud'], e: 'Le Coran rassemble les révélations reçues par Mahomet selon les musulmans.' },
      { q: 'Que se passe-t-il en 622 ?', a: 'l’Hégire, départ de Mahomet vers Médine', d: ['le couronnement de Charlemagne', 'la première croisade', 'la fin de l’Empire romain d’Occident'], e: 'L’Hégire (622) marque le début du calendrier musulman.', l: 2 },
      { q: 'Comment s’appelle la terre qu’un suzerain donne à son vassal ?', a: 'un fief', d: ['une cité', 'une province', 'une colonie'], e: 'Le vassal reçoit un fief en échange de sa fidélité et de son aide.' },
      { q: 'Quel impôt les paysans versent-ils à l’Église ?', a: 'la dîme', d: ['la corvée', 'le péage', 'la taille royale'], e: 'La dîme est une part des récoltes versée à l’Église.', l: 2 },
      { q: 'Qui appelle à la première croisade en 1095 ?', a: 'le pape', d: ['Charlemagne', 'l’empereur byzantin', 'Mahomet'], e: 'Le pape Urbain II appelle à la croisade en 1095.', l: 2 },
      { q: 'Où vit un seigneur au Moyen Âge ?', a: 'dans un château fort', d: ['dans un temple grec', 'dans une villa romaine', 'dans un immeuble'], e: 'Le château fort protège le seigneur et les paysans en cas d’attaque.' },
    ],
    vf: [
      { s: 'Les paysans doivent des corvées à leur seigneur.', v: true, e: 'Les corvées sont des journées de travail gratuit pour le seigneur.' },
      { s: 'L’Empire byzantin parlait surtout latin.', v: false, e: 'Dans l’Empire byzantin, on parlait surtout grec.' },
      { s: 'Un vassal prête hommage à son suzerain.', v: true, e: 'Lors de la cérémonie de l’hommage, le vassal jure fidélité à son suzerain.' },
      { s: 'Le Moyen Âge dure environ mille ans.', v: true, e: 'De 476 environ à la fin du XVe siècle.' },
      { s: 'Charlemagne a régné au XVe siècle.', v: false, e: 'Charlemagne est couronné en 800, au IXe siècle (début).' },
    ],
    ordre: [
      { q: 'Remets ces événements dans l’ordre chronologique.', items: ['fin de l’Empire romain d’Occident (476)', 'Hégire (622)', 'Charlemagne empereur (800)', 'première croisade (1095)'], e: '476 → 622 → 800 → 1095.' },
    ],
    cat: [
      { label: 'tous les personnages de la société seigneuriale', members: ['le seigneur', 'le vassal', 'le suzerain', 'le paysan', 'le chevalier'], others: ['le pharaon', 'le citoyen athénien', 'le gladiateur', 'le consul romain'], e: 'Ces personnages forment la société du Moyen Âge.' },
    ],
  }),
};
