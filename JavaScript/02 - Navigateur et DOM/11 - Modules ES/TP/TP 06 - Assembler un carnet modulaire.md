# TP 06 — Assembler un carnet modulaire

> **Chapitre 11 · Atelier 6/6 · 25 à 65 min · Travail individuel**

## Mission

Assembler logique, stockage et vue dans le fichier principal.

## Préparation

1. Relire [[02 - Navigateur et DOM/11 - Modules ES/01 - Cours|le cours]].
2. Ouvrir [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP06-index.html|la page de départ]] avec le serveur local (`node Ressources/Tests/serveur-local.cjs`).
3. Modifier [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP06-depart.js|le script à compléter]]. Ne pas consulter la solution avant d'essayer.

## Consignes

1. Importer `normaliserNom` et `ajouterFavori` de `CH11-TP06-modele.mjs`.
2. Importer `charger`, `sauver` de `CH11-TP06-stockage.mjs`.
3. Importer `rendre` de `CH11-TP06-vue.mjs`.
4. Afficher les favoris, en ajouter et en supprimer, sans copier la logique des modules.

## Critères d'acceptation

- [ ] L’ajout persiste après rechargement.
- [ ] Une donnée vide n’est pas acceptée.
- [ ] L’élément supprimé est bien retiré du stockage.

## Vérifications supplémentaires

- Essayer une entrée limite ou invalide ; observer console F12.
- Recharger la page lorsqu'une sauvegarde est prévue.
- Expliquer en deux phrases la différence entre **état**, **rendu** et **validation**.

> [!tip]- Indice
> Repère les fichiers `export` : le fichier principal ne doit pas réimplémenter leurs fonctions.

## Travail rendu

- Un script de départ complété, une capture si nécessaire et trois cas de test notés.
- Une phrase expliquant ce que tu as corrigé après le premier essai.

**Après l'essai :** [[02 - Navigateur et DOM/11 - Modules ES/Corriges/Corrige 06 - Assembler un carnet modulaire|voir le corrigé]].
