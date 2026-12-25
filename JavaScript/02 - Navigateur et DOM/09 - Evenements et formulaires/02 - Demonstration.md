# Démonstration guidée — Une liste commandée par un formulaire

**Durée :** 25 minutes. Ouvre `Code/demo-CH09-index.html` dans un navigateur.

1. Ajouter un article avec le formulaire.
2. Observer la valeur du champ lue dans l’écouteur `submit`.
3. Vider le champ et vérifier le refus du nom vide.
4. Supprimer l’article ajouté avec le bouton correspondant.
5. Observer l’écouteur unique attaché au conteneur parent.

**Question :** pourquoi une nouvelle ligne peut-elle être supprimée alors qu’elle n’existait pas au chargement ?

**Réponse :** grâce à la propagation du clic et à la délégation des événements.
