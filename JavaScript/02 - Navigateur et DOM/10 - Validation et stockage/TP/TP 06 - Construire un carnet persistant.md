# TP 06 — Construire un carnet persistant

> **Chapitre 10 · Atelier 6/6 · 25 à 65 min · Travail individuel**

## Mission

Créer une liste de favoris persistante et supprimable.

## Préparation

1. Relire [[02 - Navigateur et DOM/10 - Validation et stockage/01 - Cours|le cours]].
2. Ouvrir [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP06-index.html|la page de départ]] avec le serveur local (`node Ressources/Tests/serveur-local.cjs`).
3. Modifier [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP06-depart.js|le script à compléter]]. Ne pas consulter la solution avant d'essayer.

## Consignes

1. Valider un favori de 2 à 30 caractères.
2. Gérer des objets `{ id, nom }` et un rendu DOM.
3. Sauvegarder les ajouts et suppressions ; charger et vérifier les données au démarrage.
4. Utiliser des identifiants, pas les indices visibles.
5. Afficher les échecs de sauvegarde.

## Critères d'acceptation

- [ ] Ajouter, supprimer et recharger conserve le bon résultat.
- [ ] Les chaînes vides sont rejetées.
- [ ] Les données corrompues sont ignorées sans plantage.

## Vérifications supplémentaires

- Essayer une entrée limite ou invalide ; observer console F12.
- Recharger la page lorsqu'une sauvegarde est prévue.
- Expliquer en deux phrases la différence entre **état**, **rendu** et **validation**.

> [!tip]- Indice
> Contrôle d’abord les données avant de changer le tableau ou le stockage.

## Travail rendu

- Un script de départ complété, une capture si nécessaire et trois cas de test notés.
- Une phrase expliquant ce que tu as corrigé après le premier essai.

**Après l'essai :** [[02 - Navigateur et DOM/10 - Validation et stockage/Corriges/Corrige 06 - Construire un carnet persistant|voir le corrigé]].
