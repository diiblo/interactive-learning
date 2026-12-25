# Chapitre 23 — Architecture modulaire et patterns de conception

> **Objectif :** structurer un programme pour qu'il puisse évoluer, être testé et réutilisé sans coupler le DOM, les données et la logique métier.

## 1. Le symptôme : tout dans `main.js`

Une petite application peut démarrer avec un seul fichier. Mais lorsqu'il contient des centaines de lignes mélangeant `document.querySelector`, vérification des tâches, stockage et événements, chaque changement devient risqué. On sépare alors les **responsabilités**, pas simplement les lignes.

```text
src/
  domain/board.js       ← règles métier pures
  infrastructure/storage.js ← accès au stockage
  ui/render.js          ← DOM et interactions
  main.js               ← assemblage des dépendances
```

Le chapitre 11 a présenté les modules ES. Ici on s'intéresse à **où placer le code et pourquoi**.

## 2. Fonctions pures, domaine et infrastructure

```js
// domain/selectors.js
export function selectByStatus(tasks, status) {
  return status === 'all' ? tasks : tasks.filter(t => t.status === status);
}
```

La fonction n'utilise ni `document` ni `localStorage`. Elle peut être testée sous Node. L'infrastructure gère le monde extérieur : fichiers, réseau et stockage. L'interface présente les données et transmet des intentions au domaine.

## 3. Repository : cacher le support de stockage

```js
export function createRepository(initial = []) {
  const data = new Map(initial.map(t => [t.id, structuredClone(t)]));
  return {
    all: () => [...data.values()].map(structuredClone),
    save: task => data.set(task.id, structuredClone(task))
  };
}
```

Si demain les tâches viennent d'une API au lieu de la mémoire, l'interface consommatrice peut continuer à appeler `all` / `save`. Attention toutefois : un repository réseau deviendra probablement asynchrone ; les contrats doivent alors être adaptés explicitement.

## 4. Observer / Event Bus : notifier sans tout relier

```js
export function createEventBus() {
  const subs = new Map();
  return {
    on(event, fn) {
      if (!subs.has(event)) subs.set(event, new Set());
      subs.get(event).add(fn);
      return () => subs.get(event).delete(fn);
    },
    emit(event, data) {
      for (const fn of [...(subs.get(event) ?? [])]) fn(data);
    }
  };
}
```

L'UI s'abonne à `changed`. Le domaine émet un changement. Le mécanisme évite le couplage direct, mais il faut **se désabonner** lorsque le composant n'est plus utilisé. N'ajoute pas un Event Bus si un simple appel de fonction suffit.

## 5. Store, reducer et mises à jour immuables

```js
const reducer = (state, action) => {
  if (action.type === 'add') return [...state, action.task];
  if (action.type === 'remove') return state.filter(t => t.id !== action.id);
  throw new Error('Action inconnue');
};
```

Un store est utile si plusieurs zones de l'interface dépendent du même état. `dispatch(action)` appelle le reducer et informe les abonnés. Les mises à jour immuables facilitent le suivi des changements et les tests.

## 6. Adapter et injection de dépendances

```js
export function createStoreAdapter(storage, key) {
  return {
    read(defaultValue) {
      try { return JSON.parse(storage.getItem(key)) ?? defaultValue; }
      catch { return defaultValue; }
    },
    write(data) { storage.setItem(key, JSON.stringify(data)); }
  };
}
```

`storage` est **injecté**. En production, on utilise `localStorage` ; en test, un faux stockage en mémoire. Le code n'a plus besoin d'un navigateur pour être testé.

```js
export function createService({repository, events}) {
  return { add(task) { repository.save(task); events.emit('changed', task); } };
}
```

La validation métier reste dans le service ou le domaine. Un service ne doit pas supposer que le navigateur a empêché toutes les erreurs.

## 7. Éviter la surarchitecture

| Petite application | Application qui grandit |
|---|---|
| Une fonction pure + UI | Domaine + UI + accès aux données |
| Appel direct simple | Event Bus seulement si les événements se multiplient |
| Tableau de tâches local | Repository si la source de données change |

N'introduis pas 12 classes pour un formulaire de trois champs. La bonne architecture rend le **travail plus simple**, elle ne sert pas à multiplier les fichiers.

## Démonstration guidée

Écris une fonction `selectVisible` testable, un repository en mémoire, puis un service recevant ce repository. Montre comment l'UI peut utiliser le service sans connaître le support de stockage.

## Validation

Tu dois être capable d'expliquer la différence entre **domaine, UI et infrastructure**, et de remplacer un stockage réel par un faux dans un test.

Retour au [[04 - JavaScript avance/23 - Architecture et patterns/00 - Parcours|parcours]].
