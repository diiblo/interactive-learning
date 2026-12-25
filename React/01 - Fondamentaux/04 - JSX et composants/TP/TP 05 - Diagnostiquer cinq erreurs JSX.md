# TP 05 — Diagnostiquer cinq erreurs JSX

**Chapitre 04 · Niveau : Approfondissement · Mode : apprentissage par la pratique**

## Compétence visée

Lire les messages de compilation et réparer une interface cassée.

## Mission

Le code de départ a plusieurs erreurs : `return` seul sur une ligne ; deux éléments racine ; `<img>` non fermé ; `<div class="box">` ; `<profil />` minuscule. Réécris un composant fonctionnel avec un titre, une image décorative et un composant `Profil` valide. Explique chaque correction dans tes notes.

## Point de départ et contraintes

Code volontairement incorrect : `function App(){ return
<h1>Mon site</h1><div class="box"><img src="/logo.svg"><profil /></div> }`. Ne le copie pas dans `App.jsx` sans le corriger.

## Travail à réaliser

1. Lis le contexte et repère les fichiers concernés.
2. Écris ta solution sans regarder le corrigé.
3. Exécute le projet avec `npm run dev` et observe le résultat.
4. Compare le résultat aux critères de réussite et corrige ton code.

## Critères de réussite

- [ ] Le build ne signale pas d’erreur JSX.
- [ ] Un composant `Profil` est rendu avec une majuscule.
- [ ] Cinq causes d’erreurs sont expliquées.

## Indice (à lire seulement si bloqué)

Un fragment `<>…</>` permet de retourner le titre et la boîte dans une seule racine.

## Avant d'ouvrir la correction

- [ ] J'ai écrit ma propre solution.
- [ ] J'ai testé mon code et répondu aux critères.
- [ ] Je peux expliquer ce que j'ai compris.

**Corrigé :** [[01 - Fondamentaux/04 - JSX et composants/Corriges/Corrige 05 - Diagnostiquer cinq erreurs JSX|ouvrir après avoir essayé]] · **Parcours :** [[01 - Fondamentaux/04 - JSX et composants/00 - Parcours|retour]]
