# TP 01 — Compteur avec addEventListener

> **Chapitre 09 · Atelier 1/6 · Durée indicative : 30 min · Apprentissage par la pratique**

## Mission

Réagir à un clic en mettant à jour une valeur affichée.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/09 - Evenements et formulaires/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP01-index.html|la page de départ]] dans le navigateur. Elle charge automatiquement le script [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP01-depart.js|à compléter]]. Recharge la page après chaque modification (F12 pour la console).
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Sélectionne le bouton `#ajouter` et l’affichage `#compteur`.
2. Crée la variable `compte = 0`.
3. Installe un écouteur `click` qui incrémente le compteur et met à jour `textContent`.

## Critères de réussite

- [ ] Après trois clics, la page affiche 3.
- [ ] Un clic ne provoque qu’une incrémentation.

## Cas à vérifier

- Le compteur démarre à 0.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> Passe une fonction à `addEventListener` : ne l’appelle pas immédiatement.

## Défi facultatif

Ajoute un bouton de remise à zéro.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/09 - Evenements et formulaires/Corriges/Corrige 01 - Compteur avec addEventListener|ouvrir le corrigé]].
