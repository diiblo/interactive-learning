# TP 04 — Supprimer une ligne par délégation

> **Chapitre 09 · Atelier 4/6 · Durée indicative : 30 min · Apprentissage par la pratique**

## Mission

Utiliser un écouteur parent pour gérer les boutons d’une liste.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/09 - Evenements et formulaires/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP04-index.html|la page de départ]] dans le navigateur. Elle charge automatiquement le script [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP04-depart.js|à compléter]]. Recharge la page après chaque modification (F12 pour la console).
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. La liste HTML contient trois articles et leur bouton « Retirer ».
2. Écoute les clics sur `#liste`, pas sur chacun des boutons.
3. Identifie le bouton avec `event.target.closest("button[data-action=retirer]")`.
4. Supprime uniquement le `li` qui contient ce bouton.

## Critères de réussite

- [ ] Le bouton retire sa ligne uniquement.
- [ ] Un clic sur le texte ne retire rien.
- [ ] La technique continue de marcher pour de nouveaux éléments.

## Cas à vérifier

- La liste peut devenir vide.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> Utilise `closest` avec un sélecteur précis et vérifie qu’un bouton a été trouvé.

## Défi facultatif

Affiche le nombre de lignes restantes.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/09 - Evenements et formulaires/Corriges/Corrige 04 - Supprimer une ligne par délégation|ouvrir le corrigé]].
