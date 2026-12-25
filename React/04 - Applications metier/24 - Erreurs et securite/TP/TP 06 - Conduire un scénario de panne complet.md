# TP 24.06 — Conduire un scénario de panne complet

**Niveau :** Défi · **Durée indicative :** 50 à 95 minutes.

## Objectif

Vérifier le comportement d’une application face à cinq échecs.

## Point de départ

Utilise une branche ou copie du projet **`Projets/03 - TeamSpace/Code`**, ou un module isolé `src/atelier24_06.ts(x)` si l'exercice ne réclame pas le serveur. Ne modifie pas les solutions des TP précédents sans sauvegarde.

## Mission

Rédige puis exécute une recette couvrant : API coupée, 401, 403, fichier 65 Ko, connexion WebSocket perdue. Ajoute les résultats attendus, une action de reprise et les données qui doivent rester préservées.

## Travail demandé

1. Lis le cours puis formule ton approche en deux lignes avant de coder.
2. Implémente la fonctionnalité **sans ouvrir le corrigé**.
3. Teste un fonctionnement normal, puis un cas limite / interdit.
4. Vérifie qu'aucune erreur n'est cachée derrière un message de succès.
5. Note ce qui bloque et comment tu as vérifié le résultat.

## Critères de réussite

- [ ] La fonctionnalité réalise exactement l'objectif décrit.
- [ ] Le comportement est correct sur : Chaque cas possède un statut observable, pas de faux succès ni de divulgation.
- [ ] Les entrées invalides ne corrompent pas les données et ne révèlent pas de secrets.
- [ ] Je peux expliquer la frontière entre React et le serveur pour ce cas.

## Aide graduelle

Relis [[04 - Applications metier/24 - Erreurs et securite/01 - Cours|le cours]] ; inspecte la démonstration puis les fonctions nommées dans le code de référence TeamSpace. N'ouvre la solution qu'après une tentative réelle.

## Corrigé

[[04 - Applications metier/24 - Erreurs et securite/Corriges/Corrige 06 - Conduire un scénario de panne complet|Consulter après ma tentative]].
