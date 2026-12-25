# TP 04 — Séparer logique et affichage

> **Chapitre 11 · Atelier 4/6 · 25 à 65 min · Travail individuel**

## Mission

Composer des modules de calcul et de rendu.

## Préparation

1. Relire [[02 - Navigateur et DOM/11 - Modules ES/01 - Cours|le cours]].
2. Ouvrir [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP04-index.html|la page de départ]] avec le serveur local (`node Ressources/Tests/serveur-local.cjs`).
3. Modifier [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP04-depart.js|le script à compléter]]. Ne pas consulter la solution avant d'essayer.

## Consignes

1. Importer `calculerTotal` depuis `CH11-TP04-calcul.mjs`.
2. Importer `rendreMontant` depuis `CH11-TP04-vue.mjs`.
3. Sur soumission, lire prix et quantité, refuser les valeurs invalides.
4. Afficher le total calculé avec le module de vue.

## Critères d'acceptation

- [ ] Le total 12 × 3 vaut 36 €.
- [ ] Un prix négatif est refusé.
- [ ] Le rendu n’exécute aucun HTML utilisateur.

## Vérifications supplémentaires

- Essayer une entrée limite ou invalide ; observer console F12.
- Recharger la page lorsqu'une sauvegarde est prévue.
- Expliquer en deux phrases la différence entre **état**, **rendu** et **validation**.

> [!tip]- Indice
> Repère les fichiers `export` : le fichier principal ne doit pas réimplémenter leurs fonctions.

## Travail rendu

- Un script de départ complété, une capture si nécessaire et trois cas de test notés.
- Une phrase expliquant ce que tu as corrigé après le premier essai.

**Après l'essai :** [[02 - Navigateur et DOM/11 - Modules ES/Corriges/Corrige 04 - Séparer logique et affichage|voir le corrigé]].
