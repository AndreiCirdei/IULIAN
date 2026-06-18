# Portfolio — CIRDEI Iulian-Bernard

Site portfolio one-page (défilement vertical) construit avec Vite, Three.js, GSAP/ScrollTrigger, Lenis et Swiper.

## Lancer le projet en local

```bash
npm install   # installe les dépendances
npm run dev   # démarre le serveur de développement (avec rechargement à chaud)
```

Le site s'ouvre sur `http://localhost:5173/iulian/` (le `/iulian/` vient du `base` configuré dans `vite.config.js`, nécessaire pour GitHub Pages).

```bash
npm run build    # génère le site statique de production dans dist/
npm run preview  # sert le contenu de dist/ pour vérifier le build avant publication
```

## Mettre à jour le contenu

### Photo de profil

Dépose ton fichier à l'emplacement `public/photo.jpg`. Il apparaît automatiquement :
- en petit format circulaire dans le hero (haut de page),
- en grand format dans la section "À propos".

Tant que le fichier n'existe pas, un joli placeholder (silhouette) s'affiche à la place — aucune erreur visible pour le visiteur.

### CV (un PDF par langue)

Le bouton "Télécharger mon CV" pointe vers un fichier différent selon la langue choisie sur le site :

| Langue | Fichier attendu        |
| ------ | ----------------------- |
| FR     | `public/CV-fr.pdf`      |
| EN     | `public/CV-en.pdf`      |
| NL     | `public/CV-nl.pdf`      |

Dépose simplement les 3 PDF dans `public/` avec ces noms exacts. Si un fichier est manquant, le lien renverra une erreur 404 pour cette langue uniquement — pense à fournir les 3.

Le bouton ouvre le PDF dans un nouvel onglet (le visiteur peut le consulter directement ou le télécharger depuis la visionneuse de son navigateur).

### Galerie photos (section "Photos")

La section "Photos" (entre Formation et Compétences) affiche un carrousel de photos prises pendant tes cours. Dépose jusqu'à 5 images dans `public/` avec ces noms exacts :

| Fichier            |
| ------------------ |
| `public/ecole-1.jpg` |
| `public/ecole-2.jpg` |
| `public/ecole-3.jpg` |
| `public/ecole-4.jpg` |
| `public/ecole-5.jpg` |

Tant qu'une image n'existe pas, un placeholder discret s'affiche à sa place (comme pour la photo de profil) — aucune erreur visible pour le visiteur.

### Textes / traductions

Tout le texte visible (FR par défaut) est écrit directement dans `index.html`. Les traductions EN et NL sont dans `src/data/i18n.js` (un dictionnaire `{ clé: texte }` par langue). Pour changer un texte :
1. Modifie le texte français directement dans `index.html`.
2. Mets à jour la même clé dans `src/data/i18n.js` pour `fr`, `en` et `nl`.

### Réseaux sociaux

Aucun lien de réseau social n'a été ajouté (pour éviter d'inventer des comptes). Si tu veux en ajouter, le plus simple est de compléter la section `#contact` dans `index.html` avec tes propres liens.

## Structure du projet

```
index.html                 Structure HTML unique (toutes les sections)
src/
  main.js                  Point d'entrée : initialise tous les modules
  style.css                Agrégateur des fichiers de styles
  styles/                  variables, base, layout, composants, animations, responsive
  three/heroScene.js       Scène 3D du hero (icosaèdre, particules, parallaxe, scroll)
  js/
    i18n.js, lenis.js, nav.js, reveal.js, swiper-init.js, loader.js, photo.js, utils.js
  data/i18n.js              Dictionnaire de traductions FR / EN / NL
public/                    Fichiers statiques servis tels quels (photo, CV, favicon...)
```

## Déploiement (GitHub Pages)

Le dépôt contient un workflow GitHub Actions (`.github/workflows/deploy.yml`) qui build et publie automatiquement le site sur GitHub Pages à chaque push.

**Étape unique à faire une fois, manuellement :**
1. Sur GitHub, ouvrir l'onglet **Settings** du dépôt.
2. Aller dans **Pages** (menu de gauche).
3. Sous "Build and deployment" → **Source**, choisir **GitHub Actions**.

Ensuite, chaque push déclenche automatiquement un déploiement. L'URL du site sera :

```
https://andreicirdei.github.io/iulian/
```

### Mettre le site à jour plus tard

```bash
git add .
git commit -m "Mise à jour du contenu"
git push
```

Le workflow GitHub Actions reconstruit et republie automatiquement le site après chaque push sur la branche par défaut.

### Nom de domaine personnalisé (optionnel)

Dans **Settings → Pages**, un champ "Custom domain" permet de brancher un domaine que tu possèdes (ex. `iulian-cirdei.be`). Il faut alors créer un enregistrement DNS chez ton registrar :
- un enregistrement `CNAME` pointant vers `andreicirdei.github.io` (pour un sous-domaine comme `www.tonsite.be`), ou
- des enregistrements `A` pointant vers les IP de GitHub Pages (pour un domaine racine), listées dans la [documentation GitHub](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).
