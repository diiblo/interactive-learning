# TaskFlow — Feuille de réalisation

Avance par petites livraisons, sans ouvrir immédiatement le corrigé.

- [ ] **Étape 1 — Découpage.** Dessiner les composants : layout, pages, liste, item, formulaire, provider, reducer. Définir le modèle `{ id, titre, description, categorie, terminee }`.
- [ ] **Étape 2 — États et événements.** Créer les actions `ajouter`, `modifier`, `basculer`, `supprimer`. Vérifier que le reducer ne modifie pas l'état d'entrée.
- [ ] **Étape 3 — Formulaire.** Ajouter des champs contrôlés, des labels et une erreur de validation ciblée.
- [ ] **Étape 4 — Liste.** Afficher les items, le changement d'état, le bouton de suppression confirmée, les états vides.
- [ ] **Étape 5 — Partage.** Ajouter un provider unique et le Hook `useTaches`. Les filtres restent locaux à la liste.
- [ ] **Étape 6 — Persistance.** Charger l'état initial avec une fonction lazy et enregistrer via `useEffect`. Tester un JSON invalide.
- [ ] **Étape 7 — Routes.** Configurer le layout, les pages et l'URL dynamique. Ajouter la page 404.
- [ ] **Étape 8 — Qualité.** Valider clavier, labels, smartphone, cas limites, rechargement et build.

## Livrables attendus

Dossier de code avec `README`, capture d'écran de l'accueil et de la liste, brève description de tes choix d'état et de navigation, et une recette de tests cochée.
