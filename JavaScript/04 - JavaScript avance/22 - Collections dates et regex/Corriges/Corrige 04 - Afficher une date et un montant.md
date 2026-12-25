# Corrigé TP 22-04 — Afficher une date et un montant

## Démarche

Construis la date à 12:00 UTC à partir du format ISO et utilise `timeZone: "UTC"`. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function displayInvoice(amount, isoDate, locale='fr-FR') {
  const date = new Date(`${isoDate}T12:00:00Z`);
  if (!Number.isFinite(amount) || Number.isNaN(date.getTime())) throw new TypeError('Facture invalide');
  return {
    date: new Intl.DateTimeFormat(locale,{dateStyle:'long',timeZone:'UTC'}).format(date),
    amount: new Intl.NumberFormat(locale,{style:'currency',currency:'EUR'}).format(amount)
  };
}
```

**Code exécutable :** `Code/CH22-TP04-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
const d=m.displayInvoice(25.5,'2026-10-31','fr-FR');assert.match(d.date,/octobre/);assert.match(d.amount,/25/); assert.throws(()=>m.displayInvoice(NaN,'2026-01-01'));
```

## Ce qu'il faut retenir

La forme et les contraintes d’une entrée doivent être explicites.

[[04 - JavaScript avance/22 - Collections dates et regex/TP/TP 04 - Afficher une date et un montant|Retour à l’énoncé]]
