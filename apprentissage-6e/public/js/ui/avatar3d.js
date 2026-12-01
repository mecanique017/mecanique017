// Composant d'avatar 3D : point d'entrée UNIQUE pour afficher un avatar personnalisé en grand.
//
// Architecture « moteurs de rendu » :
//   • 'svg'  (actuel)  : portrait vectoriel 2,5D (ui/avatar-render.js) + effet de relief interactif ;
//   • 'gltf' (à venir) : vrais modèles 3D. Un module pourra s'enregistrer avec registerAvatarRenderer('gltf', …)
//     et charger les pièces décrites dans assets/avatar3d/manifest.json (un fichier .glb par option :
//     tête, coiffure, tenue, accessoires…). Tant qu'aucun moteur 3D n'est enregistré, on garde le SVG :
//     rien n'est téléchargé en plus, l'appli reste légère et fonctionne hors ligne.
// La configuration (content/avatar-builder.js) est la même pour tous les moteurs : changer de moteur
// ne change ni les données enregistrées ni les achats.
import { renderAvatar } from './avatar-render.js';

/** @typedef {{ supports: () => boolean, mount: (el: HTMLElement, config: Record<string, string>, opts: object) => (() => void) | void }} AvatarRenderer */
/** @type {Map<string, AvatarRenderer>} */
const renderers = new Map();
const ORDER = ['gltf', 'svg'];

/** Enregistre un moteur de rendu (ex. un moteur glTF/WebGL pour de futurs modèles 3D). */
export function registerAvatarRenderer(name, renderer) { renderers.set(name, renderer); }

// Moteur par défaut : SVG avec relief (inclinaison qui suit le doigt ou la souris, reflet brillant).
registerAvatarRenderer('svg', {
  supports: () => true,
  mount(el, config, { size = 220, title = 'Avatar', interactive = true } = {}) {
    const svg = renderAvatar(config, { size, title });
    const card = document.createElement('div');
    card.className = 'av3d-card';
    const glare = document.createElement('div');
    glare.className = 'av3d-glare';
    card.append(svg, glare);
    el.replaceChildren(card);
    const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!interactive || still) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      const y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      card.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
      glare.style.background = `radial-gradient(circle at ${50 + x * 35}% ${40 + y * 35}%, rgb(255 255 255 / .35), transparent 55%)`;
    };
    const reset = () => { card.style.transform = ''; glare.style.background = ''; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', reset);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', reset); };
  },
});

/**
 * Affiche un avatar avec le meilleur moteur disponible.
 * @param {Record<string, string>} config
 * @param {{ size?: number, title?: string, interactive?: boolean }} [opts]
 * @returns {HTMLElement} conteneur (classe .av3d)
 */
export function avatar3D(config, opts = {}) {
  const el = document.createElement('div');
  el.className = 'av3d';
  const name = ORDER.find((n) => renderers.get(n)?.supports());
  renderers.get(name || 'svg').mount(el, config, opts);
  el.dataset.renderer = name || 'svg';
  return el;
}
