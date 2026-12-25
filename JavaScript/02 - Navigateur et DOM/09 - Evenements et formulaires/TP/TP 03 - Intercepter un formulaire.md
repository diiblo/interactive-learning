# TP 03 — Intercepter un formulaire

> **Chapitre 09 · Atelier 3/6 · Durée indicative : 30 min · Apprentissage par la pratique**

## Mission

Lire les champs à l’envoi sans recharger la page.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/09 - Evenements et formulaires/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP03-index.html|la page de départ]] dans le navigateur. Elle charge automatiquement le script [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP03-depart.js|à compléter]]. Recharge la page après chaque modification (F12 pour la console).
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Sélectionne `#formulaire`, `#titre` et `#message`.
2. Écoute `submit`, puis appelle `event.preventDefault()`.
3. Lis le titre avec `.value.trim()`.
4. Refuse une chaîne vide en affichant « Titre requis », sinon affiche « Créé : X ».

## Critères de réussite

- [ ] La page ne se recharge pas.
- [ ] Un titre vide ne produit aucune création.
- [ ] Une entrée correcte affiche la confirmation.

## Cas à vérifier

- Essaie une entrée ne contenant que des espaces.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> L’événement `submit` appartient au **formulaire**, pas au bouton.

## Défi facultatif

Vide le champ après une création réussie.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/09 - Evenements et formulaires/Corriges/Corrige 03 - Intercepter un formulaire|ouvrir le corrigé]].
