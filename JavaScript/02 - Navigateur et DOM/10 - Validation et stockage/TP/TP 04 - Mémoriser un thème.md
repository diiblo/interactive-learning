# TP 04 — Mémoriser un thème

> **Chapitre 10 · Atelier 4/6 · 25 à 65 min · Travail individuel**

## Mission

Utiliser les clés de `localStorage` pour conserver un thème.

## Préparation

1. Relire [[02 - Navigateur et DOM/10 - Validation et stockage/01 - Cours|le cours]].
2. Ouvrir [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP04-index.html|la page de départ]] avec le serveur local (`node Ressources/Tests/serveur-local.cjs`).
3. Modifier [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP04-depart.js|le script à compléter]]. Ne pas consulter la solution avant d'essayer.

## Consignes

1. Créer un bouton `#theme` qui alterne clair/sombre.
2. Sauvegarder la préférence sous `js-lot04-theme`.
3. Restaurer la préférence au chargement ; ignorer toute autre valeur.
4. Afficher le thème actif dans `#message`.

## Critères d'acceptation

- [ ] Le bouton change l’apparence.
- [ ] Un rechargement restaure le thème.
- [ ] Une valeur inattendue est remplacée par clair.

## Vérifications supplémentaires

- Essayer une entrée limite ou invalide ; observer console F12.
- Recharger la page lorsqu'une sauvegarde est prévue.
- Expliquer en deux phrases la différence entre **état**, **rendu** et **validation**.

> [!tip]- Indice
> Contrôle d’abord les données avant de changer le tableau ou le stockage.

## Travail rendu

- Un script de départ complété, une capture si nécessaire et trois cas de test notés.
- Une phrase expliquant ce que tu as corrigé après le premier essai.

**Après l'essai :** [[02 - Navigateur et DOM/10 - Validation et stockage/Corriges/Corrige 04 - Mémoriser un thème|voir le corrigé]].
