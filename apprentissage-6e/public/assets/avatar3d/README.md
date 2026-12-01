# Emplacements des modèles 3D d'avatar

Ce dossier accueillera les **modèles 3D** (`.glb`) des avatars. Aujourd'hui, aucun modèle n'est fourni : l'appli dessine les avatars en SVG (`js/ui/avatar-render.js`), ce qui la garde légère et utilisable hors ligne.

Pour brancher de vrais modèles :
1. Déposer les fichiers selon `manifest.json` : un fichier par option, par exemple `hair/afro.glb` ou `outfit/jean.glb`. Les identifiants sont ceux de `js/content/avatar-builder.js`.
2. Écrire un moteur, par exemple `js/ui/avatar-gltf.js`, qui appelle `registerAvatarRenderer('gltf', { supports, mount })` (voir `js/ui/avatar3d.js`). `mount` reçoit la même configuration que le SVG.
3. Importer ce module au démarrage. `avatar3D()` choisira le moteur glTF quand `supports()` renvoie `true`, par exemple quand WebGL est disponible et que les modèles sont présents.

Les données enregistrées (configuration, achats, pièces) ne changent pas quand on change de moteur.
