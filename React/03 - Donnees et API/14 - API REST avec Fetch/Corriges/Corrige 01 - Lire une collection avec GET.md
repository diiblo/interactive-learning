# Corrigé TP 01 — Lire une collection avec GET

**Objectif :** Dans `src/api/projects.ts`, appeler `/api/projects` avec Fetch, vérifier `response.ok`, puis retourner un JSON `unknown` que tu valides avec `estProjet`.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```ts
export async function listerProjets(): Promise<Projet[]> {
  const response = await fetch('/api/projects');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const resultat: unknown = await response.json();
  if (!Array.isArray(resultat) || !resultat.every(estProjet)) {
    throw new Error('Réponse API incorrecte');
  }
  return resultat;
}
// Importer Projet et estProjet du TP 13.05 / src/types.ts.
```

## Pourquoi cela fonctionne

Une réponse JSON n’est pas typée par magie ; vérifie la structure et le code HTTP.

## Vérifications

- API démarrée : liste reçue ; API arrêtée : erreur capturée.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas considérer qu’un `fetch` résolu signifie nécessairement HTTP 200.

[[03 - Donnees et API/14 - API REST avec Fetch/TP/TP 01 - Lire une collection avec GET|Revenir à l’énoncé]] · [[03 - Donnees et API/14 - API REST avec Fetch/00 - Parcours|Retour au chapitre]]
