# Corrigé TP 22-05 — Valider un identifiant par regex

## Démarche

Une expression ancrée avec `^` et `$` évite d’accepter une sous-chaîne. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function parseTicketId(value) {
  if (typeof value !== 'string') return null;
  const match=/^TASK-(\d{4})$/.exec(value);
  return match ? Number(match[1]) : null;
}
```

**Code exécutable :** `Code/CH22-TP05-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
assert.equal(m.parseTicketId('TASK-0042'),42);assert.equal(m.parseTicketId('xTASK-0042'),null);assert.equal(m.parseTicketId('TASK-42'),null);
```

## Ce qu'il faut retenir

La forme et les contraintes d’une entrée doivent être explicites.

[[04 - JavaScript avance/22 - Collections dates et regex/TP/TP 05 - Valider un identifiant par regex|Retour à l’énoncé]]
