# Corrigé du TP 06 — Spécifier le mini-projet ReactLab

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/01 - Comprendre React/TP/TP 06 - Spécifier le mini-projet ReactLab|retour à l’énoncé]].

## Solution de référence

**Arbre** : `App → Header, Hero, Skills, Footer`.

```js
const profil = {
  prenom: 'Alex',
  metier: 'Développeur frontend',
  description: 'Je crée des interfaces accessibles.',
  contact: 'alex@example.com',
};
const competences = ['HTML', 'CSS', 'JavaScript'];
```

**Recette :** (1) le nom apparaît ; (2) le métier est visible ; (3) trois compétences sont listées ; (4) le lien de contact porte l’adresse attendue ; (5) la page reste lisible sur mobile.

**Hors périmètre** : stockage distant, connexion utilisateur, base de données.

## Pourquoi cette solution ?

La spécification décrit le résultat avant le code. Les critères seront réutilisés dans le chapitre 03.

## Test et variante

Demande à quelqu’un d’exécuter les cinq tests à partir de la seule page affichée ; tous doivent être observables.

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.
