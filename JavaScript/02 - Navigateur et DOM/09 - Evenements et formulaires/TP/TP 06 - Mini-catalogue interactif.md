# TP 06 — Mini-catalogue interactif

> **Chapitre 09 · Atelier 6/6 · Durée indicative : 60 min · Apprentissage par la pratique**

## Mission

Assembler formulaire, événements, rendu, recherche et suppression sans framework.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/09 - Evenements et formulaires/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP06-index.html|la page de départ]] dans le navigateur. Elle charge automatiquement le script [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP06-depart.js|à compléter]]. Recharge la page après chaque modification (F12 pour la console).
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Partir des deux articles initialement présents (`Stylo`, `Cahier`).
2. Écrire `afficher()` qui rend le catalogue dans `#liste` avec `createElement` et des boutons `data-id`.
3. Sur `submit`, empêcher le rechargement, refuser le nom vide, puis ajouter un article avec un identifiant incrémental.
4. Sur `input` de recherche, filtrer en direct sans modifier le tableau source.
5. Sur clic dans la liste, utiliser la délégation pour supprimer l’article ciblé.
6. Mettre à jour le compteur `#compteur` et afficher les messages d’erreur dans `#message`.

## Critères de réussite

- [ ] Les deux articles sont visibles au démarrage.
- [ ] Un article ajouté apparaît, même avec recherche active s’il correspond.
- [ ] La suppression ne touche qu’au bon identifiant.
- [ ] Une entrée vide ne crée aucun article.
- [ ] Le compteur reflète le nombre total, pas seulement les résultats filtrés.

## Cas à vérifier

- La suppression fonctionne aussi après l’ajout de nouveaux éléments.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> Utilise `let articles`, des `id` distincts, un seul `render()` et `replaceChildren`.

## Défi facultatif

Ajoute la navigation au clavier et un bouton « Réinitialiser la recherche ».

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/09 - Evenements et formulaires/Corriges/Corrige 06 - Mini-catalogue interactif|ouvrir le corrigé]].
