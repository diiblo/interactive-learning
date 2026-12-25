# TP 06 — Créer un projet avec POST

**Chapitre 14 · Niveau Autonomie**

## Contexte

Dans ReactLab, tu veux ajouter cette fonctionnalité de manière compréhensible et testable. Travaille dans une copie de ton projet, ou dans un composant isolé si tu débutes.

## Mission

Construire `creerProjet` qui vérifie le nom (3 caractères), envoie JSON avec le bon `Content-Type`, refuse les codes HTTP d’erreur et valide la réponse.

## Point de départ

```ts
// POST /api/projects { nom, categorie, statut }
```

## Étapes

1. Identifie les données d'entrée et de sortie.
2. Écris le code sans regarder la correction.
3. Exécute ou simule le cas nominal.
4. Provoque volontairement une erreur ou un cas limite et observe le résultat.
5. Compare aux critères de validation ci-dessous.

## Critères de validation

- [ ] Nom court refusé ; nom valide créé et visible sur GET.
- [ ] Le code ne contient pas de `any` introduit pour masquer une erreur.
- [ ] L’utilisateur dispose d’un retour clair en cas de donnée absente ou invalide, lorsque pertinent.
- [ ] Je sais expliquer la solution en quelques phrases.

## Indice

Relis la section correspondante du [[03 - Donnees et API/14 - API REST avec Fetch/01 - Cours|cours]] puis la démonstration, mais garde le corrigé pour la fin.

## Correction

[[03 - Donnees et API/14 - API REST avec Fetch/Corriges/Corrige 06 - Créer un projet avec POST|Ouvrir le corrigé seulement après ta tentative]].
