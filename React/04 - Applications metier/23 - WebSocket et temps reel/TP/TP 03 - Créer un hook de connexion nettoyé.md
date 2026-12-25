# TP 23.03 — Créer un hook de connexion nettoyé

**Niveau :** Application · **Durée indicative :** 35 à 65 minutes.

## Objectif

Encapsuler WebSocket avec `useEffect` et `useCallback`.

## Point de départ

Utilise une branche ou copie du projet **`Projets/03 - TeamSpace/Code`**, ou un module isolé `src/atelier23_03.ts(x)` si l'exercice ne réclame pas le serveur. Ne modifie pas les solutions des TP précédents sans sauvegarde.

## Mission

Crée `useProjectSocket(projectId,enabled,onEvent)` puis gère le nettoyage du socket et des handlers. Évite les boucles de reconnexion dues aux fonctions instables.

## Travail demandé

1. Lis le cours puis formule ton approche en deux lignes avant de coder.
2. Implémente la fonctionnalité **sans ouvrir le corrigé**.
3. Teste un fonctionnement normal, puis un cas limite / interdit.
4. Vérifie qu'aucune erreur n'est cachée derrière un message de succès.
5. Note ce qui bloque et comment tu as vérifié le résultat.

## Critères de réussite

- [ ] La fonctionnalité réalise exactement l'objectif décrit.
- [ ] Le comportement est correct sur : Changer de projet ferme le socket précédent ; la liste suit le nouvel identifiant.
- [ ] Les entrées invalides ne corrompent pas les données et ne révèlent pas de secrets.
- [ ] Je peux expliquer la frontière entre React et le serveur pour ce cas.

## Aide graduelle

Relis [[04 - Applications metier/23 - WebSocket et temps reel/01 - Cours|le cours]] ; inspecte la démonstration puis les fonctions nommées dans le code de référence TeamSpace. N'ouvre la solution qu'après une tentative réelle.

## Corrigé

[[04 - Applications metier/23 - WebSocket et temps reel/Corriges/Corrige 03 - Créer un hook de connexion nettoyé|Consulter après ma tentative]].
