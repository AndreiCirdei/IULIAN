// Navigation : menu mobile, lien actif selon la section visible (scrollspy),
// barre de progression de scroll et habillage de la barre au scroll.

import { scrollToTarget } from './lenis.js';

export function initNav() {
  const header = document.querySelector('.site-header');
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const progressBar = document.getElementById('scrollProgressBar');
  const links = Array.from(document.querySelectorAll('.nav__links a'));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  // --- Menu mobile ---
  toggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      navLinks.classList.remove('is-open');
      toggle?.setAttribute('aria-expanded', 'false');
      scrollToTarget(link.getAttribute('href'));
    });
  });

  document.querySelector('.nav__brand')?.addEventListener('click', (event) => {
    event.preventDefault();
    scrollToTarget('#hero');
  });

  // --- Barre de progression + habillage du header ---
  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;

    header?.classList.toggle('is-scrolled', scrollTop > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Scrollspy : met en évidence le lien de la section visible ---
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        links.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === id);
        });
      });
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
  );
  sections.forEach((section) => observer.observe(section));
}
