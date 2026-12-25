# Corrigé du TP 04 — Déstructuration et copie sans mutation

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/02 - JavaScript moderne/TP/TP 04 - Déstructuration et copie sans mutation|retour à l’énoncé]].

## Solution de référence

```js
const profil = { nom: 'Sofia', ville: 'Lille', tags: ['HTML', 'CSS'] };
const { nom } = profil;
const profilMisAJour = {
  ...profil,
  ville: 'Nantes',
  tags: [...profil.tags, 'React'],
};
console.log(nom);
console.log(profil.ville, profil.tags.length); // Lille 2
console.log(profilMisAJour.ville, profilMisAJour.tags.length); // Nantes 3
```

## Pourquoi cette solution ?

Copier seulement `{...profil}` laisse le même tableau `tags` imbriqué ; `[...profil.tags, "React"]` évite cette mutation partagée.

## Test et variante

Vérifie `profil.tags === profilMisAJour.tags` : le résultat doit être `false`.

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.
