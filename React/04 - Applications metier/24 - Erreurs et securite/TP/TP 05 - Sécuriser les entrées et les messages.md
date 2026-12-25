# TP 24.05 — Sécuriser les entrées et les messages

**Niveau :** Approfondissement · **Durée indicative :** 45 à 85 minutes.

## Objectif

Éliminer les données sensibles des logs et prévenir les fausses hypothèses XSS.

## Point de départ

Utilise une branche ou copie du projet **`Projets/03 - TeamSpace/Code`**, ou un module isolé `src/atelier24_05.ts(x)` si l'exercice ne réclame pas le serveur. Ne modifie pas les solutions des TP précédents sans sauvegarde.

## Mission

Dans un exercice de revue, repère les problèmes suivants : journalisation d’un cookie, rendu HTML non filtré, nom de fichier directement utilisé pour écrire sur disque. Propose une correction.

## Travail demandé

1. Lis le cours puis formule ton approche en deux lignes avant de coder.
2. Implémente la fonctionnalité **sans ouvrir le corrigé**.
3. Teste un fonctionnement normal, puis un cas limite / interdit.
4. Vérifie qu'aucune erreur n'est cachée derrière un message de succès.
5. Note ce qui bloque et comment tu as vérifié le résultat.

## Critères de réussite

- [ ] La fonctionnalité réalise exactement l'objectif décrit.
- [ ] Le comportement est correct sur : Un nom `<img src=x onerror=alert(1)>` apparaît comme texte et n’exécute aucun script.
- [ ] Les entrées invalides ne corrompent pas les données et ne révèlent pas de secrets.
- [ ] Je peux expliquer la frontière entre React et le serveur pour ce cas.

## Aide graduelle

Relis [[04 - Applications metier/24 - Erreurs et securite/01 - Cours|le cours]] ; inspecte la démonstration puis les fonctions nommées dans le code de référence TeamSpace. N'ouvre la solution qu'après une tentative réelle.

## Corrigé

[[04 - Applications metier/24 - Erreurs et securite/Corriges/Corrige 05 - Sécuriser les entrées et les messages|Consulter après ma tentative]].
