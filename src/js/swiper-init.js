// Carrousels Swiper (centres d'intérêt + galerie photos) : swipe tactile,
// pagination, autoplay doux (coupé si l'utilisateur préfère un mouvement réduit).

import Swiper from 'swiper';
import { Pagination, Autoplay, Keyboard, A11y } from 'swiper/modules';
import { prefersReducedMotion } from './utils.js';

export function initSwipers() {
  const reduced = prefersReducedMotion();

  if (document.querySelector('.interests__swiper')) {
    new Swiper('.interests__swiper', {
      modules: [Pagination, Autoplay, Keyboard, A11y],
      slidesPerView: 1.3,
      spaceBetween: 20,
      loop: true,
      keyboard: { enabled: true },
      pagination: { el: '.interests__swiper .swiper-pagination', clickable: true },
      autoplay: reduced
        ? false
        : { delay: 2800, disableOnInteraction: false, pauseOnMouseEnter: true },
      breakpoints: {
        640: { slidesPerView: 2.3 },
        1024: { slidesPerView: 3.5 },
      },
    });
  }

  if (document.querySelector('.gallery__swiper')) {
    new Swiper('.gallery__swiper', {
      modules: [Pagination, Autoplay, Keyboard, A11y],
      slidesPerView: 1.1,
      spaceBetween: 20,
      loop: true,
      keyboard: { enabled: true },
      pagination: { el: '.gallery__swiper .swiper-pagination', clickable: true },
      autoplay: reduced
        ? false
        : { delay: 3400, disableOnInteraction: false, pauseOnMouseEnter: true },
      breakpoints: {
        640: { slidesPerView: 1.8 },
        1024: { slidesPerView: 2.6 },
      },
    });
  }
}
