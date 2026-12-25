# TP 03 — Observer la fraîcheur et le rafraîchissement

**Chapitre 15 · Niveau Application**

## Contexte

Dans ReactLab, tu veux ajouter cette fonctionnalité de manière compréhensible et testable. Travaille dans une copie de ton projet, ou dans un composant isolé si tu débutes.

## Mission

Configurer `staleTime: 30_000`, afficher `isFetching`, puis comparer le comportement lors de changements de filtre et retours sur l’onglet. Ne pas confondre `staleTime` et `gcTime`.

## Point de départ

```tsx
// QueryClient({ defaultOptions: { queries: { staleTime: ... } } })
```

## Étapes

1. Identifie les données d'entrée et de sortie.
2. Écris le code sans regarder la correction.
3. Exécute ou simule le cas nominal.
4. Provoque volontairement une erreur ou un cas limite et observe le résultat.
5. Compare aux critères de validation ci-dessous.

## Critères de validation

- [ ] Observer les requêtes dans DevTools avec et sans staleTime.
- [ ] Le code ne contient pas de `any` introduit pour masquer une erreur.
- [ ] L’utilisateur dispose d’un retour clair en cas de donnée absente ou invalide, lorsque pertinent.
- [ ] Je sais expliquer la solution en quelques phrases.

## Indice

Relis la section correspondante du [[03 - Donnees et API/15 - TanStack Query/01 - Cours|cours]] puis la démonstration, mais garde le corrigé pour la fin.

## Correction

[[03 - Donnees et API/15 - TanStack Query/Corriges/Corrige 03 - Observer la fraîcheur et le rafraîchissement|Ouvrir le corrigé seulement après ta tentative]].
