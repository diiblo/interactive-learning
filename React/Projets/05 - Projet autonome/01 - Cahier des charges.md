# Projet 05 — Cahier des charges autonome

## Mission

Développer une application web métier qui répond à un problème clair. Choisis un sujet parmi :

- **BudgetFlow** : suivi de dépenses fictives, catégories et indicateurs.
- **BookingDesk** : réservation fictive de salles avec détection de conflits.
- **HelpDesk Lite** : tickets et suivi de demandes.
- **StockPilot** : produits, mouvements de stock et alertes.
- **Ton idée** : à condition de tenir le même niveau de difficulté et de pouvoir définir des critères de réussite.

## Fonctionnalités minimales

**M01** Deux ou trois écrans métier minimum, avec navigation utilisable au clavier.

**M02** CRUD sur l'entité principale (en lecture et au moins création + modification + suppression), avec confirmation sur les actions destructrices.

**M03** Formulaire validé côté client **et côté API**.

**M04** API ou couche serveur avec chargement, erreur, état vide et contrôle d'autorisation si les données sont privées.

**M05** Filtrage ou recherche et au moins un indicateur calculé à partir de données métier.

**M06** Tests d'une règle métier, d'un comportement utilisateur et d'un accès/contrat API.

**M07** README, `.env.example`, procédure de build/deploiement, feuille de recette et limites connues.

## Contraintes techniques

- React + TypeScript ; Vite ou Next.js **selon une justification écrite**.
- Préférer un backend simple et contrôlé à une infrastructure compliquée non terminée.
- Pas de clés privées dans le navigateur ; aucune donnée personnelle réelle nécessaire.
- Distinguer MVP et améliorations facultatives. Ne commence pas par WebSocket, Docker ou une bibliothèque UI si les cas métier de base ne fonctionnent pas.

## À exclure du MVP

Paiement réel, notifications commerciales, IA générative, permissions complexes multi-organisations ou déploiement public si tu ne peux pas les sécuriser et les tester.

**Le projet est validé par des comportements observables, pas par le nombre de bibliothèques installées.**
