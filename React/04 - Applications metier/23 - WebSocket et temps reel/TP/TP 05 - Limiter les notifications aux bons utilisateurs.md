# TP 23.05 — Limiter les notifications aux bons utilisateurs

**Niveau :** Approfondissement · **Durée indicative :** 45 à 85 minutes.

## Objectif

Vérifier la séparation des salons côté serveur.

## Point de départ

Utilise une branche ou copie du projet **`Projets/03 - TeamSpace/Code`**, ou un module isolé `src/atelier23_05.ts(x)` si l'exercice ne réclame pas le serveur. Ne modifie pas les solutions des TP précédents sans sauvegarde.

## Mission

Simule deux projets dont un réservé à l’admin ; ouvre un socket en membre vers le projet privé puis ajoute un document avec l’admin. Constate que le membre ne peut pas écouter l’événement.

## Travail demandé

1. Lis le cours puis formule ton approche en deux lignes avant de coder.
2. Implémente la fonctionnalité **sans ouvrir le corrigé**.
3. Teste un fonctionnement normal, puis un cas limite / interdit.
4. Vérifie qu'aucune erreur n'est cachée derrière un message de succès.
5. Note ce qui bloque et comment tu as vérifié le résultat.

## Critères de réussite

- [ ] La fonctionnalité réalise exactement l'objectif décrit.
- [ ] Le comportement est correct sur : Membre sur projet 9 -> upgrade refusé ; admin sur projet 9 -> accès valide.
- [ ] Les entrées invalides ne corrompent pas les données et ne révèlent pas de secrets.
- [ ] Je peux expliquer la frontière entre React et le serveur pour ce cas.

## Aide graduelle

Relis [[04 - Applications metier/23 - WebSocket et temps reel/01 - Cours|le cours]] ; inspecte la démonstration puis les fonctions nommées dans le code de référence TeamSpace. N'ouvre la solution qu'après une tentative réelle.

## Corrigé

[[04 - Applications metier/23 - WebSocket et temps reel/Corriges/Corrige 05 - Limiter les notifications aux bons utilisateurs|Consulter après ma tentative]].
