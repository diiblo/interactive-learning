# Corrigé TP 04 — Annuler une recherche obsolète

**Objectif :** Écrire un effet qui dépend de `statut`. Faire passer le `signal` à `fetch` et appeler `abort()` au nettoyage. Faire varier rapidement le statut.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```ts
useEffect(() => {
  const controleur = new AbortController();
  const params = new URLSearchParams();
  if (statut !== 'tous') params.set('statut', statut);
  const url = `/api/projects${params.size ? `?${params}` : ''}`;
  fetch(url, { signal: controleur.signal })
    .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
    .then((data: unknown) => { if (!controleur.signal.aborted) setResultat(data); })
    .catch((e: unknown) => {
      if (!controleur.signal.aborted) setErreur(e instanceof Error ? e.message : 'Erreur');
    });
  return () => controleur.abort();
}, [statut]);
// Le state statut, setResultat et setErreur sont à créer dans le composant.
```

## Pourquoi cela fonctionne

Une ancienne réponse ne doit pas remplacer une recherche plus récente. Contrôler le signal évite d’afficher une annulation comme erreur.

## Vérifications

- Modifier rapidement le filtre ; seule la réponse correspondante reste affichée.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas considérer qu’un `fetch` résolu signifie nécessairement HTTP 200.

[[03 - Donnees et API/14 - API REST avec Fetch/TP/TP 04 - Annuler une recherche obsolète|Revenir à l’énoncé]] · [[03 - Donnees et API/14 - API REST avec Fetch/00 - Parcours|Retour au chapitre]]
