# TP 24.03 — Ajouter une Error Boundary

**Niveau :** Application · **Durée indicative :** 35 à 65 minutes.

## Objectif

Contenir un crash de rendu dans une zone.

## Point de départ

Utilise une branche ou copie du projet **`Projets/03 - TeamSpace/Code`**, ou un module isolé `src/atelier24_03.ts(x)` si l'exercice ne réclame pas le serveur. Ne modifie pas les solutions des TP précédents sans sauvegarde.

## Mission

Crée une classe `ErrorBoundary` avec `getDerivedStateFromError`. Emballe une section de test qui lève pendant son rendu ; affiche un fallback et un bouton de réinitialisation.

## Travail demandé

1. Lis le cours puis formule ton approche en deux lignes avant de coder.
2. Implémente la fonctionnalité **sans ouvrir le corrigé**.
3. Teste un fonctionnement normal, puis un cas limite / interdit.
4. Vérifie qu'aucune erreur n'est cachée derrière un message de succès.
5. Note ce qui bloque et comment tu as vérifié le résultat.

## Critères de réussite

- [ ] La fonctionnalité réalise exactement l'objectif décrit.
- [ ] Le comportement est correct sur : Un composant descendant qui lève au rendu affiche la zone de secours sans retirer toute l’application.
- [ ] Les entrées invalides ne corrompent pas les données et ne révèlent pas de secrets.
- [ ] Je peux expliquer la frontière entre React et le serveur pour ce cas.

## Aide graduelle

Relis [[04 - Applications metier/24 - Erreurs et securite/01 - Cours|le cours]] ; inspecte la démonstration puis les fonctions nommées dans le code de référence TeamSpace. N'ouvre la solution qu'après une tentative réelle.

## Corrigé

[[04 - Applications metier/24 - Erreurs et securite/Corriges/Corrige 03 - Ajouter une Error Boundary|Consulter après ma tentative]].
