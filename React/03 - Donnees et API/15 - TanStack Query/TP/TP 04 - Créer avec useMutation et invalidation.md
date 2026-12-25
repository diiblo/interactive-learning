# TP 04 — Créer avec useMutation et invalidation

**Chapitre 15 · Niveau Application**

## Contexte

Dans ReactLab, tu veux ajouter cette fonctionnalité de manière compréhensible et testable. Travaille dans une copie de ton projet, ou dans un composant isolé si tu débutes.

## Mission

Créer un projet avec `useMutation`, afficher un message de succès ou d’échec et invalider toutes les clés préfixées par `projects` après réussite.

## Point de départ

```tsx
// const client = useQueryClient(); // client.invalidateQueries(...)
```

## Étapes

1. Identifie les données d'entrée et de sortie.
2. Écris le code sans regarder la correction.
3. Exécute ou simule le cas nominal.
4. Provoque volontairement une erreur ou un cas limite et observe le résultat.
5. Compare aux critères de validation ci-dessous.

## Critères de validation

- [ ] Après création, la liste est actualisée sans recharger la page.
- [ ] Le code ne contient pas de `any` introduit pour masquer une erreur.
- [ ] L’utilisateur dispose d’un retour clair en cas de donnée absente ou invalide, lorsque pertinent.
- [ ] Je sais expliquer la solution en quelques phrases.

## Indice

Relis la section correspondante du [[03 - Donnees et API/15 - TanStack Query/01 - Cours|cours]] puis la démonstration, mais garde le corrigé pour la fin.

## Correction

[[03 - Donnees et API/15 - TanStack Query/Corriges/Corrige 04 - Créer avec useMutation et invalidation|Ouvrir le corrigé seulement après ta tentative]].
