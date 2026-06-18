// Affiche la vraie photo si /photo.jpg existe (hero + à propos), sinon garde le placeholder.
// Le chargement de l'image démarre dès le parsing du HTML, avant l'exécution de ce
// script : on vérifie donc aussi `img.complete` au cas où l'évènement aurait déjà eu lieu.

function showPhoto(img, placeholder) {
  img.style.display = 'block';
  placeholder.style.display = 'none';
}

function showPlaceholder(img, placeholder) {
  img.style.display = 'none';
  placeholder.style.display = 'flex';
}

export function initProfilePhoto() {
  document.querySelectorAll('.photo-frame').forEach((frame) => {
    const img = frame.querySelector('.js-photo');
    const placeholder = frame.querySelector('.js-photo-placeholder');
    if (!img || !placeholder) return;

    img.style.display = 'none';
    img.addEventListener('load', () => showPhoto(img, placeholder));
    img.addEventListener('error', () => showPlaceholder(img, placeholder));

    if (img.complete) {
      if (img.naturalWidth > 0) showPhoto(img, placeholder);
      else showPlaceholder(img, placeholder);
    }
  });
}
