# TP 23.06 — Gérer une coupure et une reprise explicite

**Niveau :** Défi · **Durée indicative :** 50 à 95 minutes.

## Objectif

Affichage clair des statuts et resynchronisation après reconnexion.

## Point de départ

Utilise une branche ou copie du projet **`Projets/03 - TeamSpace/Code`**, ou un module isolé `src/atelier23_06.ts(x)` si l'exercice ne réclame pas le serveur. Ne modifie pas les solutions des TP précédents sans sauvegarde.

## Mission

Ajoute un bouton « Reconnecter » qui incrémente une clé de connexion. Lors de l’ouverture du nouveau socket, recharge les données HTTP pour rattraper les événements manqués.

## Travail demandé

1. Lis le cours puis formule ton approche en deux lignes avant de coder.
2. Implémente la fonctionnalité **sans ouvrir le corrigé**.
3. Teste un fonctionnement normal, puis un cas limite / interdit.
4. Vérifie qu'aucune erreur n'est cachée derrière un message de succès.
5. Note ce qui bloque et comment tu as vérifié le résultat.

## Critères de réussite

- [ ] La fonctionnalité réalise exactement l'objectif décrit.
- [ ] Le comportement est correct sur : Après arrêt et redémarrage de l’API, l’action Reconnecter ne crée pas plusieurs sockets.
- [ ] Les entrées invalides ne corrompent pas les données et ne révèlent pas de secrets.
- [ ] Je peux expliquer la frontière entre React et le serveur pour ce cas.

## Aide graduelle

Relis [[04 - Applications metier/23 - WebSocket et temps reel/01 - Cours|le cours]] ; inspecte la démonstration puis les fonctions nommées dans le code de référence TeamSpace. N'ouvre la solution qu'après une tentative réelle.

## Corrigé

[[04 - Applications metier/23 - WebSocket et temps reel/Corriges/Corrige 06 - Gérer une coupure et une reprise explicite|Consulter après ma tentative]].
