/* ==========================================================================
   script.js — Petits bonus de la page (amélioration progressive)
   Le site fonctionne entièrement sans ce fichier : il ajoute seulement
     1. une solution de secours si la photo est absente,
     2. l'apparition des étapes du traceroute une par une,
     3. l'année à jour dans le pied de page.
   « defer » dans index.html garantit que le HTML est déjà chargé ici.
   ========================================================================== */


/* ---------- 1. Photo absente : on affiche le monogramme « LA » ---------- */
const photo = document.querySelector('.avatar__photo');

if (photo) {
  // Retire la photo pour laisser voir les initiales placées en dessous
  const cacherPhoto = () => photo.remove();

  // Cas 1 : l'image a déjà fini de charger... mais en échec (largeur 0)
  if (photo.complete && photo.naturalWidth === 0) {
    cacherPhoto();
  } else {
    // Cas 2 : le chargement est encore en cours, on écoute une éventuelle erreur
    photo.addEventListener('error', cacherPhoto);
  }
}


/* ---------- 2. Apparition des étapes du traceroute ---------- */
const traceroute = document.querySelector('.traceroute');

// L'utilisateur a-t-il demandé moins d'animations dans son système ?
const moinsAnimations = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// On anime seulement si le navigateur connaît IntersectionObserver
// et si l'utilisateur n'a pas demandé moins d'animations.
if (traceroute && 'IntersectionObserver' in window && !moinsAnimations) {
  const hops = traceroute.querySelectorAll('.hop');

  // Cette classe active le style « caché » défini dans style.css (section 12)
  traceroute.classList.add('js-anim');

  // L'observateur prévient quand le traceroute entre dans l'écran
  const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;

      // Chaque étape apparaît 250 ms après la précédente, comme une commande qui s'exécute
      hops.forEach((hop, index) => {
        setTimeout(() => hop.classList.add('is-visible'), index * 250);
      });

      // L'animation ne se joue qu'une fois : on arrête d'observer
      observateur.disconnect();
    });
  }, { threshold: 0.15 }); // déclenche quand 15 % du traceroute est visible

  observateur.observe(traceroute);
}


/* ---------- 3. Année du pied de page ---------- */
const annee = document.getElementById('annee');

if (annee) {
  annee.textContent = new Date().getFullYear();
}
