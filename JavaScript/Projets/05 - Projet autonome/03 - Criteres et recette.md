# Projet autonome — Critères d'acceptation

- [ ] Installation depuis un dépôt vierge documentée et réussie.
- [ ] L’utilisateur peut effectuer le scénario métier principal sans erreur JavaScript.
- [ ] Les données restent présentes après redémarrage.
- [ ] Deux ressources liées restent cohérentes après suppression/modification.
- [ ] Une requête HTTP invalide est rejetée avec un code adapté.
- [ ] Les champs HTML sont validés **à nouveau côté serveur**.
- [ ] Une requête SQL ne contient pas une saisie utilisateur concaténée.
- [ ] Les tests couvrent au moins un succès et un échec par route sensible.
- [ ] Les autorisations inter-utilisateurs sont testées si pertinent.
- [ ] Le projet se parcourt au clavier sans piège majeur.
- [ ] Les variables d’environnement sont documentées ; aucun secret n'est versionné.
- [ ] Les commandes de test sont reproductibles par un tiers.
- [ ] L'image Docker fonctionne en test, avec données persistantes si SQLite.
- [ ] Une méthode de sauvegarde et de restauration est décrite et essayée.
- [ ] Une courte démonstration explique les choix et les limites techniques.

**Condition de validation :** aucune faille d’autorisation connue, erreurs critiques corrigées, fonctionnalités indispensables testées.
