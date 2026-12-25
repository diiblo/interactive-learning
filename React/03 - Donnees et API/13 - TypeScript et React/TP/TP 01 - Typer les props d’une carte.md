# TP 01 — Typer les props d’une carte

**Chapitre 13 · Niveau Découverte**

## Contexte

Dans ReactLab, tu veux ajouter cette fonctionnalité de manière compréhensible et testable. Travaille dans une copie de ton projet, ou dans un composant isolé si tu débutes.

## Mission

Créer un composant `ProjetBadge` qui exige `nom: string`, `statut: Statut` et accepte `categorie?: string` (défaut `Divers`). Afficher les trois valeurs. Interdire une prop `statut="inconnu"`.

## Point de départ

```tsx
type Statut = 'idee' | 'en-cours' | 'termine';
// Définir les props, puis créer ProjetBadge.
```

## Étapes

1. Identifie les données d'entrée et de sortie.
2. Écris le code sans regarder la correction.
3. Exécute ou simule le cas nominal.
4. Provoque volontairement une erreur ou un cas limite et observe le résultat.
5. Compare aux critères de validation ci-dessous.

## Critères de validation

- [ ] Le composant fonctionne sans catégorie ; TypeScript refuse le statut inconnu.
- [ ] Le code ne contient pas de `any` introduit pour masquer une erreur.
- [ ] L’utilisateur dispose d’un retour clair en cas de donnée absente ou invalide, lorsque pertinent.
- [ ] Je sais expliquer la solution en quelques phrases.

## Indice

Relis la section correspondante du [[03 - Donnees et API/13 - TypeScript et React/01 - Cours|cours]] puis la démonstration, mais garde le corrigé pour la fin.

## Correction

[[03 - Donnees et API/13 - TypeScript et React/Corriges/Corrige 01 - Typer les props d’une carte|Ouvrir le corrigé seulement après ta tentative]].
