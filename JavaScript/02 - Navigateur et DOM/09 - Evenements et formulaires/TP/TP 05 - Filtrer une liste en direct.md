# TP 05 — Filtrer une liste en direct

> **Chapitre 09 · Atelier 5/6 · Durée indicative : 30 min · Apprentissage par la pratique**

## Mission

Lier une recherche texte à la mise à jour des résultats.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/09 - Evenements et formulaires/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP05-index.html|la page de départ]] dans le navigateur. Elle charge automatiquement le script [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP05-depart.js|à compléter]]. Recharge la page après chaque modification (F12 pour la console).
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Utilise la liste d’articles fournie.
2. Écris `afficher(liste)` qui remplace le contenu de `#resultats` par des `li`.
3. Écoute l’événement `input` de `#recherche`.
4. Filtre sur le nom avec `includes`, sans distinction majuscules/minuscules.
5. Affiche « Aucun résultat » si la liste filtrée est vide.

## Critères de réussite

- [ ] Sans filtre, 4 articles s’affichent.
- [ ] « c » affiche Cahier et Classeur.
- [ ] Une requête absente affiche un message vide.

## Cas à vérifier

- Effacer la recherche affiche tous les articles.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> Normalise chaque texte avec `toLowerCase()`.

## Défi facultatif

Ajoute un compteur de résultats.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/09 - Evenements et formulaires/Corriges/Corrige 05 - Filtrer une liste en direct|ouvrir le corrigé]].
