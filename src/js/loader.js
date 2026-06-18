// Écran de chargement : affiché pendant l'initialisation de la scène 3D,
// puis masqué en fondu une fois la première image rendue (avec un délai de sécurité).

export function initLoader(readyPromise) {
  const loader = document.getElementById('loader');
  if (!loader) return;

  const minDisplay = new Promise((resolve) => setTimeout(resolve, 350));
  const timeout = new Promise((resolve) => setTimeout(resolve, 2500));
  const ready = Promise.race([Promise.all([readyPromise, minDisplay]), timeout]);

  ready.then(() => {
    loader.classList.add('loader--hidden');
    setTimeout(() => loader.remove(), 600);
  });
}
