# TP 05 — Charger un JSON sans planter

> **Chapitre 10 · Atelier 5/6 · 25 à 65 min · Travail individuel**

## Mission

Lire des notes dans `localStorage` en gérant les données corrompues.

## Préparation

1. Relire [[02 - Navigateur et DOM/10 - Validation et stockage/01 - Cours|le cours]].
2. Ouvrir [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP05-index.html|la page de départ]] avec le serveur local (`node Ressources/Tests/serveur-local.cjs`).
3. Modifier [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP05-depart.js|le script à compléter]]. Ne pas consulter la solution avant d'essayer.

## Consignes

1. Charger la clé `js-lot04-notes`.
2. Si JSON invalide, utiliser un tableau vide sans erreur bloquante.
3. Conserver seulement des chaînes non vides de moins de 60 caractères.
4. Afficher les notes dans une liste sûre et indiquer le nombre retenu.

## Critères d'acceptation

- [ ] `null` et `{}` ne cassent pas la page.
- [ ] Les entrées invalides sont ignorées.
- [ ] Aucun texte de l’utilisateur n’est interprété comme HTML.

## Vérifications supplémentaires

- Essayer une entrée limite ou invalide ; observer console F12.
- Recharger la page lorsqu'une sauvegarde est prévue.
- Expliquer en deux phrases la différence entre **état**, **rendu** et **validation**.

> [!tip]- Indice
> Contrôle d’abord les données avant de changer le tableau ou le stockage.

## Travail rendu

- Un script de départ complété, une capture si nécessaire et trois cas de test notés.
- Une phrase expliquant ce que tu as corrigé après le premier essai.

**Après l'essai :** [[02 - Navigateur et DOM/10 - Validation et stockage/Corriges/Corrige 05 - Charger un JSON sans planter|voir le corrigé]].
