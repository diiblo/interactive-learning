# TP 03 — Observer une portée de module

> **Chapitre 11 · Atelier 3/6 · 25 à 65 min · Travail individuel**

## Mission

Comprendre la confidentialité d’un état interne.

## Préparation

1. Relire [[02 - Navigateur et DOM/11 - Modules ES/01 - Cours|le cours]].
2. Ouvrir [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP03-index.html|la page de départ]] avec le serveur local (`node Ressources/Tests/serveur-local.cjs`).
3. Modifier [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP03-depart.js|le script à compléter]]. Ne pas consulter la solution avant d'essayer.

## Consignes

1. Importer `incrementer` et `lire` du module de compteur fourni.
2. Mettre à jour le nombre à chaque clic.
3. Afficher la valeur après trois clics.
4. Vérifier que `window.compteur` n’existe pas.

## Critères d'acceptation

- [ ] Le compteur vaut 3 après trois clics.
- [ ] Aucune variable globale `compteur` créée.

## Vérifications supplémentaires

- Essayer une entrée limite ou invalide ; observer console F12.
- Recharger la page lorsqu'une sauvegarde est prévue.
- Expliquer en deux phrases la différence entre **état**, **rendu** et **validation**.

> [!tip]- Indice
> Repère les fichiers `export` : le fichier principal ne doit pas réimplémenter leurs fonctions.

## Travail rendu

- Un script de départ complété, une capture si nécessaire et trois cas de test notés.
- Une phrase expliquant ce que tu as corrigé après le premier essai.

**Après l'essai :** [[02 - Navigateur et DOM/11 - Modules ES/Corriges/Corrige 03 - Observer une portée de module|voir le corrigé]].
