# Démonstration — Cache et mutations avec ReactLab V5

**Préparation :** lance l'API et le client de `Ressources/Code/ReactLab-Lot05`.

1. Observe la clé `['projects', statut]` dans `src/hooks/useProjects.ts`.
2. Alterne entre **Tous** et **Terminé**. Compare les résultats.
3. Crée un projet avec un nom d'au moins trois caractères. Observe la mutation POST.
4. Change le statut de ce projet. Observe la requête PATCH et la mise à jour de la liste.
5. Supprime ce projet. Observe HTTP 204 et le GET déclenché après invalidation.
6. Mets l'API hors ligne puis tente une création : l'erreur doit être visible, pas transformée en succès.
7. Relance l'API et réessaie.

**Questions :** pourquoi `isFetching` peut-il être vrai avec des données déjà affichées ? Pourquoi le filtre appartient-il à `useState` alors que le résultat provient de `useQuery` ?
