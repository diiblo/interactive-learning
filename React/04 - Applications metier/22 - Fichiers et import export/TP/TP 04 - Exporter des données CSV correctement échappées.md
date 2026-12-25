# TP 22.04 — Exporter des données CSV correctement échappées

**Niveau :** Approfondissement · **Durée indicative :** 40 à 75 minutes.

## Objectif

Générer un CSV avec protection minimale contre les formules de tableur.

## Point de départ

Utilise une branche ou copie du projet **`Projets/03 - TeamSpace/Code`**, ou un module isolé `src/atelier22_04.ts(x)` si l'exercice ne réclame pas le serveur. Ne modifie pas les solutions des TP précédents sans sauvegarde.

## Mission

Crée `csvCell`, qui protège un préfixe suspect et double les guillemets, puis `exportRows(rows)` qui retourne une chaîne UTF-8 avec séparateurs CRLF.

## Travail demandé

1. Lis le cours puis formule ton approche en deux lignes avant de coder.
2. Implémente la fonctionnalité **sans ouvrir le corrigé**.
3. Teste un fonctionnement normal, puis un cas limite / interdit.
4. Vérifie qu'aucune erreur n'est cachée derrière un message de succès.
5. Note ce qui bloque et comment tu as vérifié le résultat.

## Critères de réussite

- [ ] La fonctionnalité réalise exactement l'objectif décrit.
- [ ] Le comportement est correct sur : Avec `=2+2` et `dit "ok"`, les deux lignes restent des cellules texte protégées.
- [ ] Les entrées invalides ne corrompent pas les données et ne révèlent pas de secrets.
- [ ] Je peux expliquer la frontière entre React et le serveur pour ce cas.

## Aide graduelle

Relis [[04 - Applications metier/22 - Fichiers et import export/01 - Cours|le cours]] ; inspecte la démonstration puis les fonctions nommées dans le code de référence TeamSpace. N'ouvre la solution qu'après une tentative réelle.

## Corrigé

[[04 - Applications metier/22 - Fichiers et import export/Corriges/Corrige 04 - Exporter des données CSV correctement échappées|Consulter après ma tentative]].
