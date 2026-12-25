# TP 04 — Afficher des fiches sans innerHTML

> **Chapitre 08 · Atelier 4/6 · Durée indicative : 30 min · Apprentissage par la pratique**

## Mission

Générer des cartes produit à partir de données, de façon sûre.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/08 - Manipuler le DOM/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP04-index.html|la page de départ]] dans le navigateur. Elle charge automatiquement le script [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP04-depart.js|à compléter]]. Recharge la page après chaque modification (F12 pour la console).
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Sélectionne `#catalogue`.
2. Pour chaque produit, crée un `article`, un `h2` et un `p`.
3. Utilise `textContent` pour le nom et le prix.
4. Ajoute les deux éléments à `article`, puis l’article au conteneur.

## Critères de réussite

- [ ] Deux cartes s’affichent.
- [ ] Le nom `<Promo>` reste du **texte** et ne crée pas une balise.

## Cas à vérifier

- Inspecte le DOM : chaque carte possède un `h2` et un `p`.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> Ne passe pas un nom d’utilisateur à `innerHTML`.

## Défi facultatif

Ajoute la classe `carte` sur chaque article.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/08 - Manipuler le DOM/Corriges/Corrige 04 - Afficher des fiches sans innerHTML|ouvrir le corrigé]].
