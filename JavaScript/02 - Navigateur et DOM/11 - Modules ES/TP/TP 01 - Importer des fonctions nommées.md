# TP 01 — Importer des fonctions nommées

> **Chapitre 11 · Atelier 1/6 · 25 à 65 min · Travail individuel**

## Mission

Réutiliser un module de calcul sans copier son code.

## Préparation

1. Relire [[02 - Navigateur et DOM/11 - Modules ES/01 - Cours|le cours]].
2. Ouvrir [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP01-index.html|la page de départ]] avec le serveur local (`node Ressources/Tests/serveur-local.cjs`).
3. Modifier [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP01-depart.js|le script à compléter]]. Ne pas consulter la solution avant d'essayer.

## Consignes

1. Importer `prixTTC` et `formatEuro` depuis le module fourni.
2. Afficher le TTC de 50 € à 20 % dans `#message`.
3. Ne pas redéfinir les fonctions dans le fichier principal.

## Critères d'acceptation

- [ ] Le résultat est `60,00 €` en locale française.
- [ ] La page charge bien comme module via HTTP.

## Vérifications supplémentaires

- Essayer une entrée limite ou invalide ; observer console F12.
- Recharger la page lorsqu'une sauvegarde est prévue.
- Expliquer en deux phrases la différence entre **état**, **rendu** et **validation**.

> [!tip]- Indice
> Repère les fichiers `export` : le fichier principal ne doit pas réimplémenter leurs fonctions.

## Travail rendu

- Un script de départ complété, une capture si nécessaire et trois cas de test notés.
- Une phrase expliquant ce que tu as corrigé après le premier essai.

**Après l'essai :** [[02 - Navigateur et DOM/11 - Modules ES/Corriges/Corrige 01 - Importer des fonctions nommées|voir le corrigé]].
