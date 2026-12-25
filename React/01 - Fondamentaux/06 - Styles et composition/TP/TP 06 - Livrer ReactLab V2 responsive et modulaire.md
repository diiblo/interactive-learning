# TP 06 — Livrer ReactLab V2 responsive et modulaire

**Chapitre 06 · Niveau : Défi · Mode : apprentissage par la pratique**

## Compétence visée

Intégrer JSX, props, listes, conditions, composition, CSS Modules et responsive.

## Mission

Construis une version finale du portfolio comprenant un en-tête avec navigation vers `#projets` et `#contact`, un profil Alex, une section compétences, une galerie de **deux projets publiés** issue d’un tableau de **trois projets**, un état vide testable, un lien `mailto:`, un pied de page, et un rendu mobile satisfaisant. Organise les données dans `src/data/portfolio.js`, réutilise `Section`, `ProfileCard`, `ProjectGallery` et les CSS Modules.

## Point de départ et contraintes

Prends les exemples dans `Ressources/Code/ReactLab-Lot02` **uniquement après avoir essayé**. N’ajoute pas de Hooks ni de router : nous introduirons ces notions plus tard.

## Travail à réaliser

1. Lis le contexte et repère les fichiers concernés.
2. Écris ta solution sans regarder le corrigé.
3. Exécute le projet avec `npm run dev` et observe le résultat.
4. Compare le résultat aux critères de réussite et corrige ton code.

## Critères de réussite

- [ ] `npm run build` réussit dans un projet Vite React.
- [ ] Le brouillon n’apparaît pas dans la galerie publique ; l’état vide existe.
- [ ] Tous les éléments du tableau ont une key stable.
- [ ] Aucun débordement horizontal à 375 px.
- [ ] Liens internes et `mailto:` fonctionnent.
- [ ] Navigation au clavier et titres structurés.

## Indice (à lire seulement si bloqué)

Compose `App` avec `SiteHeader`, `Section`, `ProfileCard`, `ProjectGallery`, `SiteFooter`. Pour tester l’état vide, passe temporairement `projets={[]}`.

## Avant d'ouvrir la correction

- [ ] J'ai écrit ma propre solution.
- [ ] J'ai testé mon code et répondu aux critères.
- [ ] Je peux expliquer ce que j'ai compris.

**Corrigé :** [[01 - Fondamentaux/06 - Styles et composition/Corriges/Corrige 06 - Livrer ReactLab V2 responsive et modulaire|ouvrir après avoir essayé]] · **Parcours :** [[01 - Fondamentaux/06 - Styles et composition/00 - Parcours|retour]]
