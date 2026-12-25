# Corrigé TP 05 — Construire une URL filtrée

**Objectif :** Créer `urlProjets(statut)` avec `URLSearchParams`, en acceptant `tous` ou un statut réel. Tester la chaîne renvoyée.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```ts
type Filtre = 'tous' | 'idee' | 'en-cours' | 'termine';
export function urlProjets(statut: Filtre): string {
  const p = new URLSearchParams();
  if (statut !== 'tous') p.set('statut', statut);
  const recherche = p.toString();
  return `/api/projects${recherche ? `?${recherche}` : ''}`;
}
console.assert(urlProjets('tous') === '/api/projects');
console.assert(urlProjets('en-cours') === '/api/projects?statut=en-cours');
```

## Pourquoi cela fonctionne

`URLSearchParams` prend en charge l’encodage et évite les `?` superflus.

## Vérifications

- Les deux assertions passent.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas considérer qu’un `fetch` résolu signifie nécessairement HTTP 200.

[[03 - Donnees et API/14 - API REST avec Fetch/TP/TP 05 - Construire une URL filtrée|Revenir à l’énoncé]] · [[03 - Donnees et API/14 - API REST avec Fetch/00 - Parcours|Retour au chapitre]]
