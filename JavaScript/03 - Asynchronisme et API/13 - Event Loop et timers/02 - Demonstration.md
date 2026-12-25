# Démonstration — Prévoir l'ordre des callbacks

Écris d'abord sur papier l'ordre prévu pour ce script, **sans l'exécuter** :

```js
console.log('A');
setTimeout(() => console.log('D'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('B');
```

1. `A` s'exécute sur la pile.
2. `setTimeout` planifie un callback de timer ; il ne l'exécute pas maintenant.
3. `then` planifie une réaction dans la file des microtâches.
4. `B` s'affiche avant que la pile soit vide.
5. La microtâche affiche `C`.
6. Le timer affiche ensuite `D`.

**Résultat :** `A`, `B`, `C`, `D`.

**À faire :** ajoute un second `Promise.resolve().then(...)` puis vérifie son ordre. Ajoute ensuite un timer de 10 ms et remarque que le délai exact ne se déduit pas du nombre de lignes de code.
