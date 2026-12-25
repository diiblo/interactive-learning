# Corrigé TP 02 — Construire une clé de cache par filtre

**Objectif :** Créer un filtre `tous | idee | en-cours | termine`. Inclure sa valeur dans `queryKey` et passer ce même filtre au service API.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```tsx
const [statut, setStatut] = useState<Filtre>('tous');
const query = useQuery({
  queryKey: ['projects', statut],
  queryFn: ({ signal }) => listerProjets(statut, signal),
});
return <><select aria-label="Statut" value={statut}
  onChange={e => setStatut(e.currentTarget.value as Filtre)}>
  <option value="tous">Tous</option><option value="idee">Idée</option>
  <option value="en-cours">En cours</option><option value="termine">Terminé</option>
</select>
{query.isPending ? <p>Chargement…</p> : query.isError ?
  <p role="alert">{query.error.message}</p> :
  <p>{query.data.length} résultat(s)</p>}</>;
```

## Pourquoi cela fonctionne

La clé doit différencier les données par filtre, sinon deux réponses distinctes partagent la même case de cache.

## Vérifications

- Changer le filtre modifie le résultat et crée une clé indépendante.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas invalider le cache avant de savoir si la mutation a réussi.

[[03 - Donnees et API/15 - TanStack Query/TP/TP 02 - Construire une clé de cache par filtre|Revenir à l’énoncé]] · [[03 - Donnees et API/15 - TanStack Query/00 - Parcours|Retour au chapitre]]
