# Révision AEB (CSTAGN, auto-engins blindés)

Application locale de révision construite sur les quatre sujets « AEB » de 2026 : zones Pacifique et Classique, sessions de février et de septembre. Aucun serveur, aucune donnée envoyée.

## Lancer

```bash
npm --prefix revision-aeb start     # depuis la racine du dépôt (Node 20.19+ ou 22.12+)
```

La commande installe les dépendances et ouvre l'application (http://localhost:5173).

Version sans Node : `npm run build` produit `dist/index.html`, un seul fichier autonome (images comprises) à ouvrir d'un double-clic, y compris hors connexion. Les données enregistrées sont propres à chaque adresse : passez par l'export JSON pour les transférer d'une version à l'autre.

## Contenu

| Page | Rôle |
|---|---|
| Révision QCM | Chaque question en un ou plusieurs QCM (`src/data/qcm.json`), choix mélangés, classement automatique, puis corrigé à rédiger |
| Schémas | Zoom, repères masquables, saisie des noms et correction, éditeur de repères |
| Examen blanc | 2 h, sujet complet ou mixte, auto-évaluation au barème, historique |
| Bonus | 31 questions hors PDF |
| Mes données | Export / import JSON |

## Structure

```
src/data/questions.json    79 questions des sujets + 31 bonus (source unique)
src/assets/schemas/        figures recadrées, 300 dpi
src/lib/                   comparaison des réponses, examen, stockage local
src/pages/, components/    interface React
sources/pages/             pages illustrées complètes, 300 dpi
tools/extraire_schemas.py  régénère les PNG depuis les PDF (poppler + Pillow)
tests/                     npm test
```

Les PDF d'origine ne sont pas versionnés, car le dépôt est public. Pour régénérer les figures, déposez-les dans `sources/` sous les noms indiqués dans le script, puis lancez `npm run schemas`.

## Limites

- Les PDF ne contiennent que les questions. Les corrigés sont des propositions, pas le corrigé officiel ; ils sont modifiables dans l'application.
- `verification_requise: true` signale une réponse ou un repère à confirmer ; `note_verification` dit pourquoi.
- Les coordonnées des repères sont en % de l'image.
- Modifier un corrigé dans l'application ne change pas le QCM correspondant : il s'édite dans `src/data/qcm.json`.
