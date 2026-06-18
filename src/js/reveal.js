// Animations d'apparition au scroll (GSAP + ScrollTrigger) :
// fade/slide des sections, timelines animées, jauges de langues.

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './utils.js';

gsap.registerPlugin(ScrollTrigger);

function initRevealBatches() {
  const defaults = gsap.utils.toArray('.reveal:not([data-reveal])');
  const fromLeft = gsap.utils.toArray('.reveal[data-reveal="left"]');
  const fromRight = gsap.utils.toArray('.reveal[data-reveal="right"]');

  gsap.set(defaults, { opacity: 0, y: 36 });
  gsap.set(fromLeft, { opacity: 0, x: -48 });
  gsap.set(fromRight, { opacity: 0, x: 48 });

  ScrollTrigger.batch(defaults, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }),
  });

  ScrollTrigger.batch(fromLeft, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' }),
  });

  ScrollTrigger.batch(fromRight, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' }),
  });
}

// Trait vertical qui se remplit progressivement le long des timelines (expérience / formation).
function initTimelineProgress() {
  document.querySelectorAll('.timeline-wrap').forEach((wrap) => {
    const bar = wrap.querySelector('.timeline__progress');
    if (!bar) return;

    gsap.fromTo(
      bar,
      { height: '0%' },
      {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 70%',
          end: 'bottom 75%',
          scrub: true,
        },
      },
    );
  });
}

// Remplissage animé des jauges de niveau de langue (largeur basée sur l'échelle CECRL).
function initLanguageGauges() {
  document.querySelectorAll('.gauge__fill').forEach((fill) => {
    const level = Number(fill.dataset.level || 0);
    const proxy = { value: 0 };

    gsap.to(proxy, {
      value: level,
      duration: 1.4,
      ease: 'power3.out',
      onUpdate: () => fill.style.setProperty('--level', `${proxy.value}%`),
      scrollTrigger: {
        trigger: fill,
        start: 'top 88%',
        once: true,
      },
    });
  });
}

export function initScrollAnimations() {
  if (prefersReducedMotion()) {
    // On affiche directement le contenu final, sans animation, mais les jauges
    // gardent leur valeur réelle (pas d'effet de remplissage progressif).
    document.querySelectorAll('.reveal').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    document.querySelectorAll('.gauge__fill').forEach((fill) => {
      fill.style.setProperty('--level', `${fill.dataset.level}%`);
    });
    document.querySelectorAll('.timeline__progress').forEach((bar) => {
      bar.style.height = '100%';
    });
    return;
  }

  initRevealBatches();
  initTimelineProgress();
  initLanguageGauges();
}
