# Corrigé TP 04 — Créer avec useMutation et invalidation

**Objectif :** Créer un projet avec `useMutation`, afficher un message de succès ou d’échec et invalider toutes les clés préfixées par `projects` après réussite.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```tsx
const client = useQueryClient();
const creation = useMutation({
  mutationFn: creerProjet,
  onSuccess: async () => {
    await client.invalidateQueries({ queryKey: ['projects'] });
  },
});
function envoyer(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  creation.mutate({ nom, categorie, statut: 'idee' });
}
return <form onSubmit={envoyer}>
  <label>Nom <input value={nom} onChange={e => setNom(e.currentTarget.value)} /></label>
  <label>Catégorie <input value={categorie} onChange={e => setCategorie(e.currentTarget.value)} /></label>
  <button disabled={creation.isPending}>Créer</button>
  {creation.isError && <p role="alert">{creation.error.message}</p>}
  {creation.isSuccess && <p>Projet enregistré.</p>}
</form>;
// États nom et categorie définis avec useState dans le composant.
```

## Pourquoi cela fonctionne

La mutation écrit ; l’invalidation recharge les requêtes actives concernées.

## Vérifications

- Après création, la liste est actualisée sans recharger la page.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas invalider le cache avant de savoir si la mutation a réussi.

[[03 - Donnees et API/15 - TanStack Query/TP/TP 04 - Créer avec useMutation et invalidation|Revenir à l’énoncé]] · [[03 - Donnees et API/15 - TanStack Query/00 - Parcours|Retour au chapitre]]
