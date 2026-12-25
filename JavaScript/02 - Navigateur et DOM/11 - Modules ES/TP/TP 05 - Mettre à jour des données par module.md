# TP 05 — Mettre à jour des données par module

> **Chapitre 11 · Atelier 5/6 · 25 à 65 min · Travail individuel**

## Mission

Conserver la logique métier hors du DOM.

## Préparation

1. Relire [[02 - Navigateur et DOM/11 - Modules ES/01 - Cours|le cours]].
2. Ouvrir [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP05-index.html|la page de départ]] avec le serveur local (`node Ressources/Tests/serveur-local.cjs`).
3. Modifier [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP05-depart.js|le script à compléter]]. Ne pas consulter la solution avant d'essayer.

## Consignes

1. Importer `ajouterProduit` et `produitsDisponibles` depuis `CH11-TP05-catalogue.mjs`.
2. Sur envoi, ajouter un produit non vide au tableau.
3. Afficher seulement les produits en stock via `createElement`.

## Critères d'acceptation

- [ ] Un produit ajouté en stock apparaît.
- [ ] Un produit sans stock n’apparaît pas.
- [ ] La collection source est distincte du DOM.

## Vérifications supplémentaires

- Essayer une entrée limite ou invalide ; observer console F12.
- Recharger la page lorsqu'une sauvegarde est prévue.
- Expliquer en deux phrases la différence entre **état**, **rendu** et **validation**.

> [!tip]- Indice
> Repère les fichiers `export` : le fichier principal ne doit pas réimplémenter leurs fonctions.

## Travail rendu

- Un script de départ complété, une capture si nécessaire et trois cas de test notés.
- Une phrase expliquant ce que tu as corrigé après le premier essai.

**Après l'essai :** [[02 - Navigateur et DOM/11 - Modules ES/Corriges/Corrige 05 - Mettre à jour des données par module|voir le corrigé]].
