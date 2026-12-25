# Chapitre 22 — Map, Set, Date, Intl et expressions régulières

> **Objectif :** choisir la bonne structure pour compter, dédupliquer, manipuler des dates, présenter des données et valider des formats.

## 1. Quand choisir `Map` ?

Un objet ordinaire est pratique pour des données structurées aux clés connues (`{name, price}`). Un `Map` convient lorsque les clés sont dynamiques, voire non textuelles, et qu'on veut utiliser directement `get`, `set`, `has`, `delete` et `size`.

```js
const parStatut = new Map();
for (const task of [{status:'todo'}, {status:'todo'}, {status:'done'}]) {
  parStatut.set(task.status, (parStatut.get(task.status) ?? 0) + 1);
}
console.log(parStatut.get('todo')); // 2
console.log([...parStatut]); // [['todo', 2], ['done', 1]]
```

Un `Map` garde l'ordre d'insertion. Contrairement à un objet, il n'est pas directement convertible en JSON : transforme-le par `Object.fromEntries` ou par `Array.from` selon la forme désirée. Pour compter, `?? 0` protège le zéro sans écraser les autres valeurs valides.

## 2. `Set` : une collection sans doublons

```js
const labels = new Set(['urgent', 'client', 'urgent']);
labels.add('backend');
console.log(labels.size); // 3
console.log([...labels]); // ['urgent', 'client', 'backend']
```

Attention : deux objets distincts `{id: 1}` sont des valeurs différentes dans un `Set`, même avec le même contenu. Pour dédupliquer des objets selon une propriété, utilise un `Set` d'identifiants ou un `Map` indexé par ID.

## 3. Dates : éviter les ambiguïtés

Une `Date` représente un instant. Son affichage dépend du fuseau horaire. Ne confonds pas l'instant `2026-10-31T23:00:00Z` et un jour de calendrier comme `2026-10-31`.

```js
const now = new Date('2026-10-31T12:00:00Z');
console.log(now.toISOString());
const epochMs = now.getTime();
```

Pour un rendez-vous réel, conserve une date ISO horodatée avec fuseau approprié. Pour une **échéance au jour près**, le format validé `YYYY-MM-DD` peut être comparé comme une chaîne ISO ; choisis une règle métier explicite. Évite d'additionner `24*60*60*1000` pour avancer d'un jour civil dans tous les fuseaux : les changements d'heure peuvent perturber ce calcul.

## 4. `Intl` : présenter sans modifier les nombres

```js
const prix = 1249.5;
const euros = new Intl.NumberFormat('fr-FR', {
  style:'currency', currency:'EUR'
}).format(prix);
const jour = new Intl.DateTimeFormat('fr-FR', {
  dateStyle:'long', timeZone:'UTC'
}).format(new Date('2026-10-31T12:00:00Z'));
```

Une valeur formatée est du **texte**, pas un nombre à réinjecter dans un calcul. Le rendu peut varier selon la plateforme et les espaces Unicode ; les tests doivent vérifier les propriétés métier plutôt que comparer aveuglément tous les caractères.

## 5. Regex : reconnaître un format précis

```js
const pattern = /^TASK-(\d{4})$/;
const match = pattern.exec('TASK-0042');
const numero = match ? Number(match[1]) : null; // 42
```

`^` et `$` ancrent le motif ; `\d{4}` exige quatre chiffres ; les parenthèses capturent un groupe. `RegExp.test` renvoie un booléen. **Une regex n'est pas un filtre HTML ni une garantie de sécurité** : ne l'utilise pas pour nettoyer du contenu à afficher via `innerHTML`. Pour afficher un texte utilisateur, privilégie `textContent`.

## 6. Choisir le bon outil

| Besoin | Solution | Piège classique |
|---|---|---|
| Compter par catégorie | `Map` | `JSON.stringify(new Map())` produit `{}` |
| Étiquettes distinctes | `Set` | Deux objets similaires restent distincts |
| Ordre chronologique | Dates ISO validées / `Date` | Fuseaux implicites |
| Présenter prix et date | `Intl` | Prendre le texte pour un nombre |
| Vérifier un identifiant | RegExp ancrée | Oublier les ancres |

## Démonstration à faire

Crée un tableau de tickets contenant `status`, `labels`, `cost`. Agrège les statuts dans un `Map`, les étiquettes dans un `Set`, puis affiche le total en euros. Réutilise ensuite ces trois résultats dans un objet simple prêt pour une UI.

## À retenir

1. La structure de données doit correspondre au problème.
2. L'ordre des dates et leur affichage ne sont pas la même chose.
3. Formater ne signifie pas calculer.
4. Une regex valide une forme ; la logique métier valide le fond.

Poursuis avec les six ateliers du [[04 - JavaScript avance/22 - Collections dates et regex/00 - Parcours|parcours du chapitre 22]].
