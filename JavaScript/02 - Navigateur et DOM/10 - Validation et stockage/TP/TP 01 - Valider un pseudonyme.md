# TP 01 — Valider un pseudonyme

> **Chapitre 10 · Atelier 1/6 · 25 à 65 min · Travail individuel**

## Mission

Refuser un pseudo vide, trop court ou trop long.

## Préparation

1. Relire [[02 - Navigateur et DOM/10 - Validation et stockage/01 - Cours|le cours]].
2. Ouvrir [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP01-index.html|la page de départ]] avec le serveur local (`node Ressources/Tests/serveur-local.cjs`).
3. Modifier [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP01-depart.js|le script à compléter]]. Ne pas consulter la solution avant d'essayer.

## Consignes

1. Lire et nettoyer `#champ` à l’envoi du formulaire.
2. Autoriser entre 3 et 20 caractères.
3. Afficher le pseudo accepté dans `#message` sans `innerHTML`.

## Critères d'acceptation

- [ ] Une chaîne de 2 caractères est refusée.
- [ ] Le pseudo avec espaces autour est accepté après `trim()`.
- [ ] Le champ vide ne provoque pas d’enregistrement.

## Vérifications supplémentaires

- Essayer une entrée limite ou invalide ; observer console F12.
- Recharger la page lorsqu'une sauvegarde est prévue.
- Expliquer en deux phrases la différence entre **état**, **rendu** et **validation**.

> [!tip]- Indice
> Contrôle d’abord les données avant de changer le tableau ou le stockage.

## Travail rendu

- Un script de départ complété, une capture si nécessaire et trois cas de test notés.
- Une phrase expliquant ce que tu as corrigé après le premier essai.

**Après l'essai :** [[02 - Navigateur et DOM/10 - Validation et stockage/Corriges/Corrige 01 - Valider un pseudonyme|voir le corrigé]].
