# TP 02 — Isoler les stocks faibles

> **Chapitre 07 · Atelier 2/6 · Durée indicative : 30 min · Apprentissage par la pratique**

## Mission

Filtrer un inventaire sans supprimer ses autres éléments.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/07 - Methodes de tableaux/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/07 - Methodes de tableaux/Code/CH07-TP02-depart.js|le fichier de départ]], copie-le et complète-le. Lance `node CH07-TP02-depart.js` depuis le dossier de travail.
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Déclare les produits fournis (Stylo 8, Cahier 2, Gomme 0, Classeur 4).
2. Avec `filter`, conserve les produits dont `stock <= 2`.
3. Affiche leurs noms et vérifie que l’inventaire contient encore 4 objets.

## Critères de réussite

- [ ] Seuls Cahier et Gomme apparaissent.
- [ ] L’inventaire d’origine conserve ses quatre produits.

## Cas à vérifier

- Avec seuil `0`, seule Gomme est retenue.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> La callback de `filter` doit renvoyer un booléen.

## Défi facultatif

Crée une fonction réutilisable `stocksFaibles(produits, seuil)`.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/07 - Methodes de tableaux/Corriges/Corrige 02 - Isoler les stocks faibles|ouvrir le corrigé]].
