# TP 03 — Construire une liste avec createElement

> **Chapitre 08 · Atelier 3/6 · Durée indicative : 30 min · Apprentissage par la pratique**

## Mission

Créer trois lignes dans une liste HTML.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/08 - Manipuler le DOM/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP03-index.html|la page de départ]] dans le navigateur. Elle charge automatiquement le script [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP03-depart.js|à compléter]]. Recharge la page après chaque modification (F12 pour la console).
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Sélectionne `#liste`.
2. Parcours `articles` avec `forEach`.
3. Pour chaque article, crée un `li`, affecte son texte avec `textContent`, puis utilise `append`.

## Critères de réussite

- [ ] Trois `<li>` s’affichent dans le même ordre.
- [ ] Aucun code HTML externe n’est interpolé.

## Cas à vérifier

- Teste un tableau vide : la liste reste vide.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> `document.createElement("li")` fabrique un nœud.

## Défi facultatif

Ajoute une information de prix avec un `span`.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/08 - Manipuler le DOM/Corriges/Corrige 03 - Construire une liste avec createElement|ouvrir le corrigé]].
