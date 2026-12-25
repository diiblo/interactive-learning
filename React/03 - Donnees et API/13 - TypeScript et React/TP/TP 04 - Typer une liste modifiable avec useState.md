# TP 04 — Typer une liste modifiable avec useState

**Chapitre 13 · Niveau Application**

## Contexte

Dans ReactLab, tu veux ajouter cette fonctionnalité de manière compréhensible et testable. Travaille dans une copie de ton projet, ou dans un composant isolé si tu débutes.

## Mission

Initialiser `useState<Projet[]>([])`, ajouter un projet, puis le marquer `termine` sans muter les objets. Conserver les identifiants.

## Point de départ

```tsx
// const [projets, setProjets] = useState<Projet[]>([]);
```

## Étapes

1. Identifie les données d'entrée et de sortie.
2. Écris le code sans regarder la correction.
3. Exécute ou simule le cas nominal.
4. Provoque volontairement une erreur ou un cas limite et observe le résultat.
5. Compare aux critères de validation ci-dessous.

## Critères de validation

- [ ] Deux ajouts donnent deux objets ; terminer le premier n’altère pas le second.
- [ ] Le code ne contient pas de `any` introduit pour masquer une erreur.
- [ ] L’utilisateur dispose d’un retour clair en cas de donnée absente ou invalide, lorsque pertinent.
- [ ] Je sais expliquer la solution en quelques phrases.

## Indice

Relis la section correspondante du [[03 - Donnees et API/13 - TypeScript et React/01 - Cours|cours]] puis la démonstration, mais garde le corrigé pour la fin.

## Correction

[[03 - Donnees et API/13 - TypeScript et React/Corriges/Corrige 04 - Typer une liste modifiable avec useState|Ouvrir le corrigé seulement après ta tentative]].
