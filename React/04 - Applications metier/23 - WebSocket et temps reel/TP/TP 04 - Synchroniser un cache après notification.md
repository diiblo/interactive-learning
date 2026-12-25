# TP 23.04 — Synchroniser un cache après notification

**Niveau :** Approfondissement · **Durée indicative :** 40 à 75 minutes.

## Objectif

Utiliser WebSocket comme signal, HTTP comme source de vérité.

## Point de départ

Utilise une branche ou copie du projet **`Projets/03 - TeamSpace/Code`**, ou un module isolé `src/atelier23_04.ts(x)` si l'exercice ne réclame pas le serveur. Ne modifie pas les solutions des TP précédents sans sauvegarde.

## Mission

À la réception de `file:added`, invalide uniquement les requêtes du projet concerné dans TanStack Query. Aucun document privé ne doit être diffusé sur le socket.

## Travail demandé

1. Lis le cours puis formule ton approche en deux lignes avant de coder.
2. Implémente la fonctionnalité **sans ouvrir le corrigé**.
3. Teste un fonctionnement normal, puis un cas limite / interdit.
4. Vérifie qu'aucune erreur n'est cachée derrière un message de succès.
5. Note ce qui bloque et comment tu as vérifié le résultat.

## Critères de réussite

- [ ] La fonctionnalité réalise exactement l'objectif décrit.
- [ ] Le comportement est correct sur : Un upload depuis l’onglet A actualise automatiquement la liste dans B.
- [ ] Les entrées invalides ne corrompent pas les données et ne révèlent pas de secrets.
- [ ] Je peux expliquer la frontière entre React et le serveur pour ce cas.

## Aide graduelle

Relis [[04 - Applications metier/23 - WebSocket et temps reel/01 - Cours|le cours]] ; inspecte la démonstration puis les fonctions nommées dans le code de référence TeamSpace. N'ouvre la solution qu'après une tentative réelle.

## Corrigé

[[04 - Applications metier/23 - WebSocket et temps reel/Corriges/Corrige 04 - Synchroniser un cache après notification|Consulter après ma tentative]].
