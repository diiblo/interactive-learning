# TP 22.06 — Envoyer une note à un projet autorisé

**Niveau :** Défi · **Durée indicative :** 50 à 95 minutes.

## Objectif

Assembler sélection, validation locale, requête HTTP et message d’erreur.

## Point de départ

Utilise une branche ou copie du projet **`Projets/03 - TeamSpace/Code`**, ou un module isolé `src/atelier22_06.ts(x)` si l'exercice ne réclame pas le serveur. Ne modifie pas les solutions des TP précédents sans sauvegarde.

## Mission

Depuis TeamSpace, ajoute une note `.txt` au projet 1. Utilise la méthode `api.addFile(projectId,file)` ; refuse localement plus de 64 Ko et ne montre la réussite qu’après réponse 2xx.

## Travail demandé

1. Lis le cours puis formule ton approche en deux lignes avant de coder.
2. Implémente la fonctionnalité **sans ouvrir le corrigé**.
3. Teste un fonctionnement normal, puis un cas limite / interdit.
4. Vérifie qu'aucune erreur n'est cachée derrière un message de succès.
5. Note ce qui bloque et comment tu as vérifié le résultat.

## Critères de réussite

- [ ] La fonctionnalité réalise exactement l'objectif décrit.
- [ ] Le comportement est correct sur : Un membre peut joindre une note à son projet, mais obtient 403 sur le projet privé de l’admin.
- [ ] Les entrées invalides ne corrompent pas les données et ne révèlent pas de secrets.
- [ ] Je peux expliquer la frontière entre React et le serveur pour ce cas.

## Aide graduelle

Relis [[04 - Applications metier/22 - Fichiers et import export/01 - Cours|le cours]] ; inspecte la démonstration puis les fonctions nommées dans le code de référence TeamSpace. N'ouvre la solution qu'après une tentative réelle.

## Corrigé

[[04 - Applications metier/22 - Fichiers et import export/Corriges/Corrige 06 - Envoyer une note à un projet autorisé|Consulter après ma tentative]].
