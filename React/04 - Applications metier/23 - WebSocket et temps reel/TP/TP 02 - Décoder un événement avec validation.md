# TP 23.02 — Décoder un événement avec validation

**Niveau :** Application · **Durée indicative :** 30 à 55 minutes.

## Objectif

Refuser les messages non conformes au protocole.

## Point de départ

Utilise une branche ou copie du projet **`Projets/03 - TeamSpace/Code`**, ou un module isolé `src/atelier23_02.ts(x)` si l'exercice ne réclame pas le serveur. Ne modifie pas les solutions des TP précédents sans sauvegarde.

## Mission

Écris une fonction `parseProjectEvent` qui accepte uniquement `file:added` accompagné d’un `projectId` entier positif. Les erreurs JSON ne doivent pas casser l’écran.

## Travail demandé

1. Lis le cours puis formule ton approche en deux lignes avant de coder.
2. Implémente la fonctionnalité **sans ouvrir le corrigé**.
3. Teste un fonctionnement normal, puis un cas limite / interdit.
4. Vérifie qu'aucune erreur n'est cachée derrière un message de succès.
5. Note ce qui bloque et comment tu as vérifié le résultat.

## Critères de réussite

- [ ] La fonctionnalité réalise exactement l'objectif décrit.
- [ ] Le comportement est correct sur : `{"type":"file:added","projectId":1,"at":"2026-01-01"}` accepté ; `[]` rejeté.
- [ ] Les entrées invalides ne corrompent pas les données et ne révèlent pas de secrets.
- [ ] Je peux expliquer la frontière entre React et le serveur pour ce cas.

## Aide graduelle

Relis [[04 - Applications metier/23 - WebSocket et temps reel/01 - Cours|le cours]] ; inspecte la démonstration puis les fonctions nommées dans le code de référence TeamSpace. N'ouvre la solution qu'après une tentative réelle.

## Corrigé

[[04 - Applications metier/23 - WebSocket et temps reel/Corriges/Corrige 02 - Décoder un événement avec validation|Consulter après ma tentative]].
