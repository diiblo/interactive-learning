# Démonstration — Préparer la livraison de WorkBoard Pro

1. Lis `Projets/04 - WorkBoard Pro/01 - Cahier des charges.md` et relève les cas d'usage et les permissions.
2. Parcours `Projets/04 - WorkBoard Pro/Code`: distingue pages, transport API, authentification, règles pures et tests serveur.
3. Exécute les tests API à l'aide de `npm run test:api` après installation ; note le résultat.
4. Compare la logique pure `completionRate` et la présentation de la vue de tableau ; elle peut se tester sans navigateur.
5. Fais une recette : connexion fictive → liste des projets accessibles → tableau de tâches → modification → déconnexion.
6. Consulte `04 - Correction guidee.md` **seulement après** avoir préparé ton propre découpage ; rédige une ADR et une fiche de livraison dans ton dossier personnel.

**Validation :** expliquer pourquoi un compte membre ne peut pas lire les données d'un projet interdit, et pourquoi le logiciel de démonstration ne doit pas être exposé directement sur Internet.
