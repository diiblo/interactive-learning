# TP 05 — Éprouver le clavier et la largeur mobile

**Chapitre :** 26 · **Difficulté :** Avancé · **Durée indicative :** 40 à 60 minutes

## Situation

Le bouton fonctionne à la souris, mais un site professionnel doit rester utilisable autrement.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/26 - Tests integration et Playwright/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/26 - Tests integration et Playwright/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Ouvre la page, presse `Tab` et vérifie le focus sur « Aller au contenu ».
2. Presse `Enter` et vérifie le fragment d’URL `#contenu`.
3. Passe le viewport à `390 × 844`.
4. Vérifie la visibilité du formulaire et du titre du tableau.

## Critères de réussite

- [ ] Le lien d’évitement reçoit le focus et fonctionne.
- [ ] Le formulaire demeure visible sur mobile.
- [ ] Aucun sélecteur basé sur la disposition CSS.

## Indice (à lire après une première tentative)

Utilise `toBeFocused()` pour le clavier ; pour la largeur, `page.setViewportSize`.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/26 - Tests integration et Playwright/Corriges/Corrige 05 - Éprouver le clavier et la largeur mobile|Ouvrir le corrigé du TP 05]]
