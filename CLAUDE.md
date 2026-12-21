# CLAUDE.md

Page personnelle statique de Lucas AMBS, publiée sur GitHub Pages (`https://meetch9.github.io`).
Lucas est débutant en développement : explique les changements simplement.

## Conventions

- **HTML, CSS et JavaScript natifs uniquement** : pas de framework, pas de npm, pas d'étape de build.
- **Aucune ressource externe** : pas de CDN, pas de Google Fonts, pas d'images hébergées ailleurs.
  Polices système uniquement (variables `--font-sans` et `--font-mono` dans `style.css`).
- Fichiers : `index.html`, `style.css`, `script.js` (facultatif : le site doit rester lisible sans JS).
- **Commentaires en français**, nombreux et pédagogiques.
- Couleurs via les variables CSS de `:root` : blanc en principal, accent indigo `#4F46E5`.
  Monospace pour les détails « terminal » (étiquettes, traceroute, dates).
- Responsive *mobile first* : style mobile d'abord, puis `@media (min-width: 640px)` et `900px`.
- **Accessibilité** : balises sémantiques, un seul `h1`, `alt` sur les images, contraste AA minimum,
  focus clavier visible, respect de `prefers-reduced-motion`.
- Le parcours est une liste ordonnée `<ol class="traceroute">` : une étape = un `<li class="hop">`,
  la dernière porte `hop--destination`.
- **Ne jamais afficher d'email ni de numéro de téléphone** sur la page.
