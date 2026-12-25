# TP 22.05 — Déclencher un téléchargement sans fuite Blob

**Niveau :** Approfondissement · **Durée indicative :** 45 à 85 minutes.

## Objectif

Produire un fichier téléchargé et libérer les URL temporaires.

## Point de départ

Utilise une branche ou copie du projet **`Projets/03 - TeamSpace/Code`**, ou un module isolé `src/atelier22_05.ts(x)` si l'exercice ne réclame pas le serveur. Ne modifie pas les solutions des TP précédents sans sauvegarde.

## Mission

Crée `downloadCsv(csv)` utilisant `Blob`, un lien `download`, et `URL.revokeObjectURL`. Explique quand révoquer une URL utilisée pour un aperçu persistant.

## Travail demandé

1. Lis le cours puis formule ton approche en deux lignes avant de coder.
2. Implémente la fonctionnalité **sans ouvrir le corrigé**.
3. Teste un fonctionnement normal, puis un cas limite / interdit.
4. Vérifie qu'aucune erreur n'est cachée derrière un message de succès.
5. Note ce qui bloque et comment tu as vérifié le résultat.

## Critères de réussite

- [ ] La fonctionnalité réalise exactement l'objectif décrit.
- [ ] Le comportement est correct sur : Le navigateur propose `projets.csv` et le document s’ouvre dans un tableur.
- [ ] Les entrées invalides ne corrompent pas les données et ne révèlent pas de secrets.
- [ ] Je peux expliquer la frontière entre React et le serveur pour ce cas.

## Aide graduelle

Relis [[04 - Applications metier/22 - Fichiers et import export/01 - Cours|le cours]] ; inspecte la démonstration puis les fonctions nommées dans le code de référence TeamSpace. N'ouvre la solution qu'après une tentative réelle.

## Corrigé

[[04 - Applications metier/22 - Fichiers et import export/Corriges/Corrige 05 - Déclencher un téléchargement sans fuite Blob|Consulter après ma tentative]].
