# TP 02 — Construire une clé de cache par filtre

**Chapitre 15 · Niveau Découverte**

## Contexte

Dans ReactLab, tu veux ajouter cette fonctionnalité de manière compréhensible et testable. Travaille dans une copie de ton projet, ou dans un composant isolé si tu débutes.

## Mission

Créer un filtre `tous | idee | en-cours | termine`. Inclure sa valeur dans `queryKey` et passer ce même filtre au service API.

## Point de départ

```tsx
// queryKey: ['projects', statut]
```

## Étapes

1. Identifie les données d'entrée et de sortie.
2. Écris le code sans regarder la correction.
3. Exécute ou simule le cas nominal.
4. Provoque volontairement une erreur ou un cas limite et observe le résultat.
5. Compare aux critères de validation ci-dessous.

## Critères de validation

- [ ] Changer le filtre modifie le résultat et crée une clé indépendante.
- [ ] Le code ne contient pas de `any` introduit pour masquer une erreur.
- [ ] L’utilisateur dispose d’un retour clair en cas de donnée absente ou invalide, lorsque pertinent.
- [ ] Je sais expliquer la solution en quelques phrases.

## Indice

Relis la section correspondante du [[03 - Donnees et API/15 - TanStack Query/01 - Cours|cours]] puis la démonstration, mais garde le corrigé pour la fin.

## Correction

[[03 - Donnees et API/15 - TanStack Query/Corriges/Corrige 02 - Construire une clé de cache par filtre|Ouvrir le corrigé seulement après ta tentative]].
