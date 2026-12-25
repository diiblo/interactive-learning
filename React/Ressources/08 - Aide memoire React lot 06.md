# Aide-mémoire — Lot 06

| Besoin | Réflexe |
|---|---|
| Valider les données saisies | Schéma Zod + React Hook Form |
| Champ numérique | `valueAsNumber: true` et `z.number()` |
| Message d'erreur de champ | `aria-invalid` + `aria-describedby` + message identifiable |
| Attendre une API | `isSubmitting` / `useMutation().isPending` |
| Échec réseau | Conserver les saisies, afficher un échec honnête |
| Mise en page mobile | Une colonne puis media queries |
| Bouton accessible | `<button type="button">`, focus visible |
| Recherche catalogue | `useState`, garder local |
| Produits API | `useQuery`, laisser dans Query |
| Panier | Context + `useReducer` |
| Total | Calcul dérivé, pas un deuxième `useState` |
| Persistance locale | Uniquement IDs et quantités, JSON validé |
| Validation finale | Le serveur revalide tout et recalcule le total |

## Questions à se poser avant de coder

1. À qui appartient cette donnée ?
2. Est-ce une saisie, un résultat distant ou un calcul ?
3. Que voit l'utilisateur si le réseau échoue ?
4. Puis-je utiliser tout cela au clavier ?
5. Quelle information l'API ne doit-elle jamais croire sur parole ?

Relire : [[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/00 - Parcours|chapitre 16]] · [[03 - Donnees et API/17 - Interfaces responsives et accessibles/00 - Parcours|chapitre 17]] · [[03 - Donnees et API/18 - Etat local global et serveur/00 - Parcours|chapitre 18]].
