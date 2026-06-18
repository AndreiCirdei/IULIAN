// Petites fonctions utilitaires partagées entre les modules.

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Heuristique simple pour détecter un appareil peu puissant
// (peu de cœurs CPU ou faible largeur d'écran) afin d'alléger la scène 3D.
export function isLowPowerDevice() {
  const cores = navigator.hardwareConcurrency ?? 4;
  const isNarrowScreen = window.innerWidth < 768;
  return cores <= 4 && isNarrowScreen;
}

export function debounce(fn, delay = 150) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}
