# TaskFlow — Cahier des charges

## 1. Besoin

Une personne veut suivre ses tâches personnelles ou ses exercices de programmation depuis son navigateur. Elle doit pouvoir les ajouter, les classer, les terminer, les modifier, les rechercher et les retrouver après actualisation.

## 2. Fonctionnalités obligatoires

1. **Tâches** : création, liste, modification du titre, suppression avec confirmation, bascule terminée / non terminée.
2. **Validation** : titre de 3 à 80 caractères, espaces au bord retirés, identifiant unique, description facultative (400 caractères max).
3. **Recherche et filtres** : recherche insensible à la casse, filtre Toutes / À faire / Terminées, cumul des filtres.
4. **Tableau de bord** : total, terminées et restantes ; compteurs dérivés de la liste courante, non stockés à part.
5. **Routes** : `/`, `/taches`, `/taches/:id`, `/a-propos`, route introuvable.
6. **Persistance** : stockage local navigateur, lecture défensive si données invalides ; aucune API backend.
7. **Interface** : responsive, labels clairs, parcours clavier, message lorsque la liste filtrée est vide.

## 3. Contraintes techniques

- React, Vite et JavaScript ; React Router version actuelle en mode déclaratif.
- `useReducer` pour les modifications de tâches ; Context pour le partage entre les pages.
- `useEffect` réservé à la synchronisation avec `localStorage` ou un système externe.
- Ne pas muter les tableaux ni stocker un compteur dérivé dans un autre state.
- Distinguer champ de saisie local et état global des tâches.
- **Aucune connexion, aucune donnée sensible** : ce projet prépare des compétences mais n'est pas un produit SaaS.

## 4. Hors périmètre

Comptes utilisateur, backend, synchronisation entre appareils, collaboration temps réel, notifications, pièces jointes. Ces fonctionnalités seront travaillées dans les futurs lots.

## 5. Critères d’acceptation

- Le débutant peut effectuer toutes les actions sans rechargement.
- Après actualisation, les tâches créées et modifiées restent dans le navigateur.
- Une URL inexistante donne une page explicative et un retour à l'accueil.
- Chaque tâche a une route détail cohérente ; si elle a été supprimée, la page détail ne plante pas.
- Le projet passe `npm run build` avec les dépendances installées.
