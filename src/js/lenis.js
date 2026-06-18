// Initialisation du smooth scroll (Lenis), synchronisé avec GSAP ScrollTrigger.

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './utils.js';

let lenisInstance = null;

export function initLenis() {
  // Si l'utilisateur préfère un mouvement réduit, on garde le scroll natif du navigateur.
  if (prefersReducedMotion()) {
    return null;
  }

  lenisInstance = new Lenis({
    duration: 1.1,
    smoothWheel: true,
  });

  lenisInstance.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenisInstance.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  return lenisInstance;
}

export function getLenis() {
  return lenisInstance;
}

// Fait défiler en douceur vers une ancre (utilisé par la nav et le bouton "scroll").
export function scrollToTarget(target) {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: -72 });
  } else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
