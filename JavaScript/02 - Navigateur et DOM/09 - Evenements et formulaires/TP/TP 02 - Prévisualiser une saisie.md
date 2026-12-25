# TP 02 — Prévisualiser une saisie

> **Chapitre 09 · Atelier 2/6 · Durée indicative : 30 min · Apprentissage par la pratique**

## Mission

Actualiser immédiatement une prévisualisation sur l’événement `input`.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/09 - Evenements et formulaires/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP02-index.html|la page de départ]] dans le navigateur. Elle charge automatiquement le script [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP02-depart.js|à compléter]]. Recharge la page après chaque modification (F12 pour la console).
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Sélectionne `#nom` et `#apercu`.
2. Écoute l’événement `input` de la zone texte.
3. Affiche « Bonjour, X » avec la valeur saisie, ou « Bonjour ! » si le champ est vide.

## Critères de réussite

- [ ] La prévisualisation change à chaque caractère.
- [ ] Effacer le champ rétablit « Bonjour ! ».

## Cas à vérifier

- Les espaces seuls sont considérés comme une saisie vide.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> Utilise `nom.value.trim()`.

## Défi facultatif

Ajoute un compteur de caractères.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/09 - Evenements et formulaires/Corriges/Corrige 02 - Prévisualiser une saisie|ouvrir le corrigé]].
