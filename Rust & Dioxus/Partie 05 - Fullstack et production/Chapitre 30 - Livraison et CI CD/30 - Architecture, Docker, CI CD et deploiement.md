# Chapitre 30 — Architecture, Docker, CI/CD et déploiement

> [!abstract] Objectif
> Rendre un projet Rust/Dioxus maintenable, sécurisé et reproductible jusqu’à la livraison.

**Prérequis :** [[29 - Applications web desktop et packaging]]. **Outils :** Rust stable, Cargo, Dioxus 0.7 ; environnement adapté au TP.

## Compétences attendues
- Comprendre les choix techniques et leurs limites.
- Pratiquer les notions sur de petits exemples reproductibles.
- Réussir six TP puis expliquer les corrigés.
- Valider connaissances et raisonnement par les évaluations.

## 1. Architecture de référence

Séparer présentation, contrats, logique métier et stockage : `ui/`, `domain/`, `services/`, `repositories/`, `server/`. La partie domain reste testable sans serveur. Une Server Function doit vérifier l’identité puis l’accès à la ressource avant l’écriture SQL. Faire évoluer un module avec une migration plutôt que modifier la base à la main.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 2. Qualité automatisée

Une CI exécute au minimum `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings` et `cargo test`. Les commandes réelles dépendent de la cible (desktop requiert certaines bibliothèques système). Faire tourner les tests sur des PR et ne pas confondre succès CI et recette visuelle réussie.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 3. Configuration et secrets

Utiliser des variables d’environnement côté serveur (`DATABASE_URL`, secrets de session) sans valeur de production dans Git, logs, image Docker ou HTML livré au navigateur. Vérifier les valeurs au démarrage ; privilégier des identifiants distincts entre développement, test et production.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 4. Déployer une application fullstack

Dioxus distingue le bundle client et le programme serveur dans un déploiement fullstack. Le serveur doit être accessible derrière HTTPS, écouter le port configuré, servir les assets et utiliser une base persistante avec sauvegardes. Les commandes exactes et chemins des artefacts peuvent varier avec les versions et le template. Ne jamais présenter un hébergement de site statique comme un backend fonctionnel.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 5. Docker et données

Concevoir l’image à partir d’un build release reproduisible ; exécuter le serveur sous un utilisateur non privilégié, garder la base SQLite sur un volume et surveiller la santé du service. Construire pour la bonne architecture CPU. Prévoir migrations, rollback applicatif et copie de sauvegarde avant modification du schéma.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 6. Livraison et exploitation

Préparer une checklist : tests, migrations, backup, configuration, HTTPS, logs sans secrets, monitoring minimal, performance, vérification des autorisations, documentation opérateur. Après publication, suivre les incidents et documenter la procédure de retour arrière. Définir un SLA n’est utile qu’avec des moyens de le mesurer.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## Mise en pratique

Commence par [[30 - Index des TP]], puis [[QCM Chapitre 30]] et [[Correspondances Chapitre 30]]. Ne lis les corrigés qu'après ton essai.

## À retenir
- Distinguer code d'exemple, pseudo-code et commande réellement exécutable.
- Décrire le contexte et le résultat d'un test, pas seulement « ça marche ».
- Refaire seul au moins un TP sans consulter le corrigé.

## Références techniques (documentation 0.7)
- https://dioxuslabs.com/learn/0.7/guides/testing/
- https://dioxuslabs.com/learn/0.7/guides/deploy/
- https://dioxuslabs.com/learn/0.7/tutorial/bundle/
- https://doc.rust-lang.org/book/

**Suite :** [[30 - Index des TP]]
