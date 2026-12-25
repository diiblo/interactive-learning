# TP 05 — Vérifier un JSON inconnu

**Chapitre 13 · Niveau Autonomie**

## Contexte

Dans ReactLab, tu veux ajouter cette fonctionnalité de manière compréhensible et testable. Travaille dans une copie de ton projet, ou dans un composant isolé si tu débutes.

## Mission

Écrire `estProjet(valeur: unknown): valeur is Projet` pour rejeter les objets incomplets et les statuts invalides. Tester quatre valeurs, y compris `null`.

## Point de départ

```tsx
// Type guard : ne jamais utiliser `as Projet` comme validation de JSON.
```

## Étapes

1. Identifie les données d'entrée et de sortie.
2. Écris le code sans regarder la correction.
3. Exécute ou simule le cas nominal.
4. Provoque volontairement une erreur ou un cas limite et observe le résultat.
5. Compare aux critères de validation ci-dessous.

## Critères de validation

- [ ] Un cas accepté et trois cas rejetés.
- [ ] Le code ne contient pas de `any` introduit pour masquer une erreur.
- [ ] L’utilisateur dispose d’un retour clair en cas de donnée absente ou invalide, lorsque pertinent.
- [ ] Je sais expliquer la solution en quelques phrases.

## Indice

Relis la section correspondante du [[03 - Donnees et API/13 - TypeScript et React/01 - Cours|cours]] puis la démonstration, mais garde le corrigé pour la fin.

## Correction

[[03 - Donnees et API/13 - TypeScript et React/Corriges/Corrige 05 - Vérifier un JSON inconnu|Ouvrir le corrigé seulement après ta tentative]].
