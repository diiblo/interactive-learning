# TP 02 — Distinguer 404, 500 et panne réseau

**Chapitre 14 · Niveau Découverte**

## Contexte

Dans ReactLab, tu veux ajouter cette fonctionnalité de manière compréhensible et testable. Travaille dans une copie de ton projet, ou dans un composant isolé si tu débutes.

## Mission

Créer `getProjet(id)` et un message d’erreur comportant le statut HTTP. Tester un ID inexistant et le serveur arrêté. Éviter d’absorber l’erreur silencieusement.

## Point de départ

```ts
// GET /api/projects/999999 ; lire response.status.
```

## Étapes

1. Identifie les données d'entrée et de sortie.
2. Écris le code sans regarder la correction.
3. Exécute ou simule le cas nominal.
4. Provoque volontairement une erreur ou un cas limite et observe le résultat.
5. Compare aux critères de validation ci-dessous.

## Critères de validation

- [ ] ID absent : message 404 ; serveur arrêté : erreur réseau distincte.
- [ ] Le code ne contient pas de `any` introduit pour masquer une erreur.
- [ ] L’utilisateur dispose d’un retour clair en cas de donnée absente ou invalide, lorsque pertinent.
- [ ] Je sais expliquer la solution en quelques phrases.

## Indice

Relis la section correspondante du [[03 - Donnees et API/14 - API REST avec Fetch/01 - Cours|cours]] puis la démonstration, mais garde le corrigé pour la fin.

## Correction

[[03 - Donnees et API/14 - API REST avec Fetch/Corriges/Corrige 02 - Distinguer 404, 500 et panne réseau|Ouvrir le corrigé seulement après ta tentative]].
