# Chapitre 30 — Architecture et livraison professionnelle

> **Objectif :** structurer un projet React qui reste compréhensible après plusieurs fonctionnalités, utilisateurs et mois de maintenance.

## 1. Une architecture sert le changement

Un projet n'est pas « professionnel » parce qu'il possède beaucoup de dossiers. Il l'est si l'on sait **où ajouter une fonctionnalité, comment la tester, qui vérifie les droits et comment livrer sans casser l'existant**.

L'architecture du Projet 04, **WorkBoard Pro**, découpe le produit en fonctionnalités et contrats explicites. Le Projet 05 te demandera de refaire cette démarche sans solution complète.

## 2. Découper par fonctionnalité

```text
src/
  app/                     # routeur et fournisseurs communs
  features/
    auth/                  # session et écrans de connexion
    projects/              # listes, détail et règles métier
    tasks/                 # tableau des tâches
    dashboard/             # synthèse et indicateurs
  shared/
    api/                   # transport HTTP et erreurs
    ui/                    # composants génériques
    utils/                 # fonctions pures
```

Une règle simple : `features/tasks` connaît les **contrats de projet nécessaires**, mais n'importe pas directement le code des pages `features/dashboard`. Un composant visuel ne doit pas devenir responsable de la base de données ou des règles d'autorisation. Le backend demeure propriétaire de l'autorisation réelle.

## 3. Clarifier les modèles et contrats

Un type TypeScript décrit ce que **ton code suppose**, mais ne valide pas ce que le réseau envoie :

```ts
export type Task = {
  id: string;
  projectId: number;
  title: string;
  done: boolean;
};
```

Après un `fetch`, une réponse JSON est **inconnue à l'exécution**. Il faut un schéma runtime (Zod déjà vu au chapitre 16) ou un parseur explicite si les données sont non fiables. Mets les règles métier dans des fonctions testables séparées, sans effet réseau.

```ts
export function completionRate(tasks: readonly {done:boolean}[]) {
  if (tasks.length === 0) return 0;
  return Math.round(tasks.filter(t => t.done).length / tasks.length * 100);
}
```

## 4. Authentification, autorisation et audit

Le client peut masquer une option administrative ; cela améliore l'interface mais ne protège pas l'API. Chaque accès à un projet doit vérifier l'identité et le droit sur **ce projet précis** (contrôle des objets/IDOR). Les changements d'état doivent être validés sur le serveur, les cookies configurés correctement, les uploads limités et les événements temps réel isolés par projet.

L'exemple TeamSpace fonctionne avec des comptes fictifs et une mémoire volatile. **Ne le déploie pas tel quel comme produit multi-utilisateur réel.** Avant une production : base persistante, sessions stockées durablement, rotation et révocation, journalisation sans secrets, protections HTTPS, tests d'accès et supervision.

## 5. Définir une stratégie de tests

| Niveau | Ce qu'il garantit | Exemple |
|---|---|---|
| Fonctions pures | règles métier | calcul de progression |
| Composants | comportement perçu | création d'une tâche |
| API | validation et permissions | refus d'un autre propriétaire |
| E2E | parcours intégré | connexion → projet → tâche → déconnexion |
| Audit manuel | usages non simulés | lecteur d'écran, réseau lent, reprise |

Commence par les **contrats critiques** plutôt que de viser un pourcentage de couverture arbitraire. Une suite verte n'empêche pas un défaut d'autorisation non testé.

## 6. Documenter les décisions, pas chaque ligne

Une fiche de décision d'architecture (ADR) peut tenir sur une page :

```markdown
# ADR-001 — État distant
- Contexte : les mêmes tâches sont consultées par plusieurs écrans.
- Décision : utiliser TanStack Query pour les données venant de l'API.
- Alternatives : Context uniquement, Redux, fetch direct par page.
- Raisons : cache, état réseau, invalidation ciblée.
- Conséquences : clés de cache et invalidation à contrôler.
```

Les autres documents utiles : cahier des charges court, contrat API, `.env.example`, commande de lancement, plan de tests, procédures de déploiement/rollback.

## 7. Livraison : une preuve plutôt qu'une promesse

Le dossier livré doit contenir :

1. Un README permettant de lancer le projet sur une autre machine.
2. Un script de build et une procédure reproductible.
3. Des tests identifiables, avec **résultats effectivement exécutés**.
4. Une configuration de développement sans secrets réels.
5. Un journal de changements, les limites connues, et un plan de rollback.
6. Une démonstration des permissions côté serveur et des principales erreurs réseau.

Une capture d'écran ne prouve ni la sécurité ni la fiabilité ; elle illustre seulement l'interface.

## 8. Projet de synthèse : WorkBoard Pro

WorkBoard Pro reprend les fonctionnalités de TeamSpace puis introduit une vue de tâches **par projet**, des statistiques testables et une procédure de livraison. L'exemple fourni reste un **laboratoire** : sessions et données en mémoire, non adapté tel quel à des utilisateurs réels. L'objectif est d'apprendre à passer d'une démo à un projet doté de contrats et de vérifications.

## 9. Évaluation autonome

Le Projet 05 demande de sélectionner un besoin métier, décrire ses risques, choisir les outils appropriés, implémenter une version minimale, écrire des tests, puis documenter la livraison. Un bon projet autonome doit être **plus petit et terminé**, plutôt que très vaste et inachevé.

## Références

- https://react.dev/learn/thinking-in-react
- https://testing-library.com/docs/react-testing-library/intro/
- https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs
- https://owasp.org/www-project-top-ten/

**À retenir :** une application React professionnelle se juge à son comportement vérifiable, sa maintenabilité et la maîtrise de ses risques.
