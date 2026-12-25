# Démonstration — Une petite application en 4 étapes

**Durée indicative : 35 min.** Construire une liste de tâches en partant d'un tableau `taches`.

1. Afficher l'état initial avec `createElement` et `replaceChildren`.
2. Intercepter le formulaire ; valider la longueur du titre, puis ajouter une tâche avec un identifiant unique.
3. Installer une délégation de clic sur la liste pour basculer l'état et supprimer une tâche.
4. Filtrer les tâches par état sans toucher à la collection d'origine.
5. Enregistrer après chaque modification et charger au démarrage.
6. Recharger la page, puis tester un `localStorage` rempli d'un JSON invalide.

**Question :** comment éviter qu'une recherche change les données enregistrées ?
