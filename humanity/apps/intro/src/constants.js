/**
 * constants.js
 * Toutes les constantes de design : timings, textes des chapitres, icônes UI.
 */

/** Timings du flux (en secondes) */
export const FLOW = {
  camCalib:               1.7,
  stepMove:               6,
  stepSwipe:              2,
  step7Hold:              5,
  step5Lock:              2,
  step5MoveBeforeTargets: 5,
  step6DeckHold:          1,
  step3MoveBeforeSwipe:   7.5,
  step3SwipeWindow:       2.2,
  step3IndexGrace:        6.0,
};

/** Textes des chapitres indexés par état (1–7) */
export const CHAPTER_TEXTS = [
  {},   // index 0 – inutilisé
  {
    sub:  'CHAPITRE 1',
    main: 'LE VIDE',
    desc: 'Rien de construit encore. Tout est possible.',
  },
  {
    sub:  'CHAPITRE 2',
    main: "L'ESPACE",
    desc: 'Une toile infinie, en attente d\'être façonnée.',
  },
  {
    sub:  'CHAPITRE 3',
    main: 'LE CODE',
    desc: 'Une pulsation de logique. Un souffle de créativité.',
  },
  {
    sub:  'CHAPITRE 4',
    main: 'LE CRAFT',
    desc: 'Chaque commit compte. Chaque pixel, intentionnel.',
  },
  {
    sub:  'CHAPITRE 5',
    main: 'LE SIGNAL',
    desc: 'Votre travail, amplifié. Entendu à travers tout le réseau.',
  },
  {
    sub:  'CHAPITRE 6',
    main: 'LA FUSION',
    desc: 'Push. Pull. Fork. La tension de la vraie collaboration.',
  },
  {
    sub:  'CHAPITRE 7',
    main: 'THE FORGE',
    desc: 'Construite par des bâtisseurs, pour des bâtisseurs.',
  },
];

/** Nombre de particules */
export const PARTICLE_COUNT = 14000;

/** Nombre de bins FFT pour le visualiseur EQ à l'étape 5 */
export const FFT_BINS = 128;