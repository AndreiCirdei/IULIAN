// Carrousel Swiper pour les centres d'intérêt : swipe tactile, pagination,
// autoplay doux (coupé si l'utilisateur préfère un mouvement réduit).

import Swiper from 'swiper';
import { Pagination, Autoplay, Keyboard, A11y } from 'swiper/modules';
import { prefersReducedMotion } from './utils.js';

export function initSwipers() {
  const reduced = prefersReducedMotion();

  new Swiper('.interests__swiper', {
    modules: [Pagination, Autoplay, Keyboard, A11y],
    slidesPerView: 1.3,
    spaceBetween: 20,
    loop: true,
    keyboard: { enabled: true },
    pagination: { el: '.swiper-pagination', clickable: true },
    autoplay: reduced
      ? false
      : { delay: 2800, disableOnInteraction: false, pauseOnMouseEnter: true },
    breakpoints: {
      640: { slidesPerView: 2.3 },
      1024: { slidesPerView: 3.5 },
    },
  });
}
