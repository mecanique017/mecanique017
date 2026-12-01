// Mise en situation (Civisme) : un court scénario réaliste suivi d'une question à choix.
// Produit une entrée de banque QCM (voir content/bank.js) ; la notion « Mise en situation » est comptée
// à part pour les distinctions civiques.
/** @param {{ c: string, q: string, a: string, d: string[], e: string, l?: number }} s */
export const situation = ({ c, q, a, d, e, l }) => ({ q: `🎭 **Mise en situation.** ${c} ${q}`, a, d, e, l, n: 'Mise en situation' });
