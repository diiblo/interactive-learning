# TP 06 — Refactoriser ReactLab V1 en composants

**Chapitre 04 · Niveau : Défi · Mode : apprentissage par la pratique**

## Compétence visée

Préparer une application modulaire à faire évoluer dans les deux chapitres suivants.

## Mission

À partir de ReactLab V1, extrais `SiteHeader`, `SiteFooter` et `Introduction` vers trois fichiers. `Introduction` contient un `<h1>` et une phrase fixe de présentation. Garde `ProfileCard` et la liste des compétences de V1, ainsi que les données `profil` et `competences`. Aucun Hook, aucune nouvelle bibliothèque.

## Point de départ et contraintes

Le projet V1 se trouve dans `Ressources/Code/ReactLab-Lot01`. Reprends-le dans ton propre dossier Vite. Les nouveaux composants ne reçoivent pas encore de props.

## Travail à réaliser

1. Lis le contexte et repère les fichiers concernés.
2. Écris ta solution sans regarder le corrigé.
3. Exécute le projet avec `npm run dev` et observe le résultat.
4. Compare le résultat aux critères de réussite et corrige ton code.

## Critères de réussite

- [ ] Les trois fichiers de composants sont présents et correctement importés.
- [ ] Profil et compétences restent visibles.
- [ ] Le résultat conserve le contact `mailto:` et ne produit aucun warning JSX.
- [ ] `npm run build` réussit localement.

## Indice (à lire seulement si bloqué)

Déplace uniquement le JSX de l’en-tête et du pied de page ; touche le moins possible aux données.

## Avant d'ouvrir la correction

- [ ] J'ai écrit ma propre solution.
- [ ] J'ai testé mon code et répondu aux critères.
- [ ] Je peux expliquer ce que j'ai compris.

**Corrigé :** [[01 - Fondamentaux/04 - JSX et composants/Corriges/Corrige 06 - Refactoriser ReactLab V1 en composants|ouvrir après avoir essayé]] · **Parcours :** [[01 - Fondamentaux/04 - JSX et composants/00 - Parcours|retour]]
