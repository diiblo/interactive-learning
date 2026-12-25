# TP 22.03 — Importer un petit CSV sans mutation partielle

**Niveau :** Application · **Durée indicative :** 35 à 65 minutes.

## Objectif

Parser un CSV pédagogique et refuser les lignes invalides.

## Point de départ

Utilise une branche ou copie du projet **`Projets/03 - TeamSpace/Code`**, ou un module isolé `src/atelier22_03.ts(x)` si l'exercice ne réclame pas le serveur. Ne modifie pas les solutions des TP précédents sans sauvegarde.

## Mission

Accepte uniquement le format simple `title,status` sans virgule dans les champs. Analyse toutes les lignes dans une variable temporaire ; ne mets à jour l’état que si aucune ligne n’échoue.

## Travail demandé

1. Lis le cours puis formule ton approche en deux lignes avant de coder.
2. Implémente la fonctionnalité **sans ouvrir le corrigé**.
3. Teste un fonctionnement normal, puis un cas limite / interdit.
4. Vérifie qu'aucune erreur n'est cachée derrière un message de succès.
5. Note ce qui bloque et comment tu as vérifié le résultat.

## Critères de réussite

- [ ] La fonctionnalité réalise exactement l'objectif décrit.
- [ ] Le comportement est correct sur : `title,status
A,active
B,done` donne deux objets ; `C,unknown` provoque une erreur.
- [ ] Les entrées invalides ne corrompent pas les données et ne révèlent pas de secrets.
- [ ] Je peux expliquer la frontière entre React et le serveur pour ce cas.

## Aide graduelle

Relis [[04 - Applications metier/22 - Fichiers et import export/01 - Cours|le cours]] ; inspecte la démonstration puis les fonctions nommées dans le code de référence TeamSpace. N'ouvre la solution qu'après une tentative réelle.

## Corrigé

[[04 - Applications metier/22 - Fichiers et import export/Corriges/Corrige 03 - Importer un petit CSV sans mutation partielle|Consulter après ma tentative]].
