# Démonstration — Afficher les projets d'une API locale

**Préparation :** utilise `Ressources/Code/ReactLab-Lot05`. Dans deux terminaux, lance `npm install && npm run api`, puis `npm run dev`.

1. Ouvre l'onglet Réseau du navigateur, identifie le GET `/api/projects`.
2. Dans `src/api/projects.ts`, repère la vérification `response.ok` et la validation du JSON.
3. Change le statut du filtre : observe le paramètre `statut` dans l'URL.
4. Coupe l'API : rafraîchis la page et observe l'erreur réseau affichée.
5. Relance l'API : clique sur **Réessayer**.

**Exercice de diagnostic :** que produirait un `return response.json()` sans `response.ok` ? Un code HTTP 500 pourrait être interprété à tort comme une réponse exploitable.

**Contrôle :** aucune erreur HTTP ne doit être interprétée comme une liste vide.
