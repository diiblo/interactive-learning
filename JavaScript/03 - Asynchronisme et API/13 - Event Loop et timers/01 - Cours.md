# Chapitre 13 — Event Loop et timers

> **Objectif :** prédire l'ordre d'exécution d'un script JavaScript, utiliser les timers et éviter de bloquer le fil principal.

## 1. JavaScript exécute le code synchrone dans l'ordre

Dans un script, les instructions ordinaires s'exécutent l'une après l'autre. Un appel de fonction place temporairement un contexte sur la **pile d'appels** ; il revient quand la fonction a terminé.

```js
console.log('A');
function calculer() {
  console.log('B');
}
calculer();
console.log('C');
// A, B, C
```

Une boucle très longue occupe le fil d'exécution et peut empêcher le navigateur de répondre. L'asynchronisme **ne rend pas un calcul lourd automatiquement parallèle**.

## 2. Timers : une planification, pas une pause

`setTimeout` programme une fonction à exécuter **au plus tôt après** un délai. Il n'interrompt pas le code en cours. La précision dépend de l'environnement, de sa charge et des règles du navigateur.

```js
console.log('début');
setTimeout(() => console.log('timer'), 0);
console.log('fin');
// début, fin, timer
```

Même avec `0` ms, le callback attend la fin du travail synchrone. Le second argument de `setTimeout` est un délai minimal indicatif, **pas une garantie de ponctualité**.

## 3. L'Event Loop en trois éléments

1. **Pile d'appels** : exécute le code courant jusqu'à son terme.
2. **File des tâches** : contient notamment des callbacks de timers devenus exécutables.
3. **File des microtâches** : contient les réactions des Promises (`then`, `catch`) et `queueMicrotask`.

Dans le modèle du navigateur, après la fin d'une tâche et une pile vide, la file des microtâches est vidée avant de prendre la tâche suivante. À ce niveau, retiens surtout que **le code synchrone s'exécute d'abord, puis les microtâches, puis les callbacks des timers**. Les détails de planification de Node.js diffèrent parfois de ceux du navigateur.

```js
console.log('1');
setTimeout(() => console.log('4'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('2');
// 1, 2, 3, 4
```

## 4. Annuler une tâche planifiée

```js
const id = setTimeout(() => console.log('Jamais'), 100);
clearTimeout(id);
```

`clearTimeout` annule le déclenchement d'un timer encore en attente. Il ne « remonte pas le temps » : si le callback a déjà tourné, il est trop tard.

## 5. Répétition et nettoyage

```js
let n = 0;
const id = setInterval(() => {
  n += 1;
  console.log(n);
  if (n === 3) clearInterval(id);
}, 100);
```

Un intervalle oublié peut continuer à agir lorsque l'interface n'en a plus besoin. Dans une application réelle, nettoyer les intervalles lors de la fermeture d'une vue ou d'un composant.

## 6. Microtâches : puissantes, mais à utiliser avec mesure

```js
queueMicrotask(() => console.log('microtâche'));
console.log('synchrone');
```

Une microtâche qui se reprogramme indéfiniment peut **affamer** les tâches suivantes et le rendu. Pour laisser le navigateur respirer après un travail long, préférer un découpage en tâches ou d'autres mécanismes adaptés, et non une chaîne infinie de microtâches.

## 7. Déboguer l'asynchronisme

Prédire l'ordre **avant** d'exécuter. Journaliser avec un préfixe et un horodatage si le délai importe. Ne jamais déduire qu'un timer a fini simplement parce qu'il a été créé.

**À éviter :** `setTimeout(() => ..., 0)` n'est pas un raccourci pour « lancer immédiatement ». `await` et Promises seront expliqués au chapitre 14.

**Documentation :** [Modèle d'exécution JavaScript — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Execution_model), [Microtâches — MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide).
