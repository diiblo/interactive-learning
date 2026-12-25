# Fiche pratique — Lot 05

## Ordre à retenir

```js
console.log('synchrone');
Promise.resolve().then(() => console.log('microtâche'));
setTimeout(() => console.log('timer'), 0);
```

**Sortie :** synchrone, microtâche, timer.

## Requête HTTP sûre

```js
const reponse = await fetch(url);
if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
const data = await reponse.json();
```

Le `404` est une réponse HTTP, pas nécessairement un rejet de `fetch`.

## Choisir une méthode

- **setTimeout :** déclenchement différé, annulable par clearTimeout.
- **setInterval :** répétition, à nettoyer par clearInterval.
- **Promise :** composition de résultats asynchrones.
- **async/await :** lecture séquentielle des Promises.
- **Promise.all :** résultats tous nécessaires ; rejet global si l'un échoue.
- **Promise.allSettled :** obtenir aussi le détail des échecs.
- **Fetch :** requêtes HTTP, vérification `ok`, lecture JSON/texte.

[[03 - Asynchronisme et API/13 - Event Loop et timers/00 - Parcours|Chapitre 13]] · [[03 - Asynchronisme et API/14 - Promises et async-await/00 - Parcours|Chapitre 14]] · [[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/00 - Parcours|Chapitre 15]]
