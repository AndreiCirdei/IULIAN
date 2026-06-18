// Scène 3D du hero : un "cœur d'énergie" (icosaèdre en wireframe + halo + particules)
// qui tourne en continu, réagit à la souris (parallaxe) et au scroll (échelle/rotation).
// Respecte prefers-reduced-motion et allège la scène sur les appareils peu puissants.

import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion, isLowPowerDevice } from '../js/utils.js';

gsap.registerPlugin(ScrollTrigger);

const ACCENT_COLOR = 0x2bf0ff;
const ACCENT_COLOR_2 = 0x7c5cff;

// Génère une texture de halo lumineux (dégradé radial) sans dépendre d'une image externe.
function createGlowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(43, 240, 255, 0.9)');
  gradient.addColorStop(0.4, 'rgba(43, 240, 255, 0.25)');
  gradient.addColorStop(1, 'rgba(43, 240, 255, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createParticleField(count, radius) {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    // Distribution sur une coquille sphérique (pas uniquement en surface, légère épaisseur).
    const r = radius * (0.85 + Math.random() * 0.3);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: ACCENT_COLOR,
    size: 0.025,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  return new THREE.Points(geometry, material);
}

export function initHeroScene() {
  const canvas = document.getElementById('heroCanvas');
  const heroSection = document.getElementById('hero');
  if (!canvas || !heroSection) return Promise.resolve();

  // Sur mouvement réduit, on n'initialise pas WebGL : le dégradé CSS du hero suffit.
  if (prefersReducedMotion()) {
    canvas.style.display = 'none';
    return Promise.resolve();
  }

  const lowPower = isLowPowerDevice();
  const particleCount = lowPower ? 250 : 700;
  const dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2);

  let width = heroSection.clientWidth;
  let height = heroSection.clientHeight;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(dpr);
  renderer.setSize(width, height);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
  camera.position.z = 5;

  // Groupe "cœur d'énergie" : wireframe + halo + particules.
  const core = new THREE.Group();
  scene.add(core);

  const geometry = new THREE.IcosahedronGeometry(1.5, 1);
  const edges = new THREE.EdgesGeometry(geometry);
  const lineMaterial = new THREE.LineBasicMaterial({
    color: ACCENT_COLOR,
    transparent: true,
    opacity: 0.85,
  });
  const wireframe = new THREE.LineSegments(edges, lineMaterial);
  core.add(wireframe);

  // Second icosaèdre, plus grand et plus discret, tournant dans l'autre sens (effet de profondeur).
  const outerGeometry = new THREE.IcosahedronGeometry(2.1, 0);
  const outerEdges = new THREE.EdgesGeometry(outerGeometry);
  const outerMaterial = new THREE.LineBasicMaterial({
    color: ACCENT_COLOR_2,
    transparent: true,
    opacity: 0.3,
  });
  const outerWireframe = new THREE.LineSegments(outerEdges, outerMaterial);
  core.add(outerWireframe);

  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowTexture(),
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
    }),
  );
  glow.scale.set(4.2, 4.2, 1);
  core.add(glow);

  const particles = createParticleField(particleCount, 2.6);
  core.add(particles);

  // --- Parallaxe souris (la cible est suivie en douceur, par interpolation) ---
  const targetRotation = { x: 0, y: 0 };
  const parallax = { x: 0, y: 0 };
  const baseRotation = { x: 0, y: 0 };

  function onPointerMove(event) {
    const x = (event.clientX / window.innerWidth) * 2 - 1;
    const y = (event.clientY / window.innerHeight) * 2 - 1;
    targetRotation.y = x * 0.35;
    targetRotation.x = y * 0.25;
  }
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  // --- Réaction au scroll : la scène s'éloigne et tourne légèrement quand on descend ---
  const scrollState = { progress: 0 };
  ScrollTrigger.create({
    trigger: heroSection,
    start: 'top top',
    end: 'bottom top',
    scrub: true,
    onUpdate: (self) => {
      scrollState.progress = self.progress;
    },
  });

  // --- Boucle de rendu, mise en pause si l'onglet n'est pas visible ---
  const clock = new THREE.Clock();
  let rafId = null;
  let isRunning = false;
  let firstFrameResolved = false;
  let resolveFirstFrame;
  const firstFramePromise = new Promise((resolve) => {
    resolveFirstFrame = resolve;
  });

  function animate() {
    rafId = requestAnimationFrame(animate);
    const delta = clock.getDelta();

    // Rotation continue (le "cœur d'énergie" tourne sans s'arrêter)...
    baseRotation.y += delta * 0.18;
    baseRotation.x += delta * 0.05;
    outerWireframe.rotation.y -= delta * 0.08;
    particles.rotation.y -= delta * 0.04;

    // ...à laquelle s'ajoute un léger décalage qui suit la souris (lerp doux).
    parallax.x += (targetRotation.x - parallax.x) * Math.min(delta * 3, 1);
    parallax.y += (targetRotation.y - parallax.y) * Math.min(delta * 3, 1);
    core.rotation.y = baseRotation.y + parallax.y;
    core.rotation.x = baseRotation.x + parallax.x;

    // Effet scroll : zoom arrière + légère rotation supplémentaire + fondu.
    const p = scrollState.progress;
    core.scale.setScalar(1 - p * 0.35);
    core.position.y = p * 0.6;
    renderer.domElement.style.opacity = String(1 - p * 0.8);

    renderer.render(scene, camera);

    if (!firstFrameResolved) {
      firstFrameResolved = true;
      resolveFirstFrame();
    }
  }

  function start() {
    if (isRunning) return;
    isRunning = true;
    clock.start();
    animate();
  }

  function stop() {
    isRunning = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  function handleResize() {
    width = heroSection.clientWidth;
    height = heroSection.clientHeight;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', handleResize, { passive: true });

  start();

  return firstFramePromise;
}
