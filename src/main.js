// Point d'entrée de l'application : importe les styles et initialise chaque module.

import '@fontsource/sora/600.css';
import '@fontsource/sora/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import 'swiper/css';
import 'swiper/css/pagination';
import './style.css';

import { initI18n } from './js/i18n.js';
import { initLenis } from './js/lenis.js';
import { initNav } from './js/nav.js';
import { initProfilePhoto } from './js/photo.js';
import { initLoader } from './js/loader.js';
import { initScrollAnimations } from './js/reveal.js';

function initFooterYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = String(new Date().getFullYear());
}

initI18n();
initLenis();
initNav();
initProfilePhoto();
initFooterYear();

// Three.js et Swiper sont chargés à la demande (import dynamique) pour garder
// le bundle initial léger : ils ne sont pas nécessaires au premier rendu.
const heroReady = import('./three/heroScene.js').then(({ initHeroScene }) => initHeroScene());
initLoader(heroReady);

import('./js/swiper-init.js').then(({ initSwipers }) => initSwipers());

// Les ScrollTrigger ont besoin que la mise en page soit prête : on lance
// les animations après le premier rendu pour éviter tout décalage.
requestAnimationFrame(() => {
  initScrollAnimations();
});
