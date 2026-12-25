# Plan de tests de React Quality Lab

| Cible | Risque couvert | Outil | Fichiers |
|---|---|---|---|
| Calculs métier | Total et filtrage incorrects | Vitest | `src/domain/tasks.test.ts` |
| Saisie et erreur | Formulaire qui accepte le vide | RTL + userEvent | `src/components/TaskForm.test.tsx` |
| Cases à cocher | Mauvaise tâche modifiée | RTL | `src/components/TaskItem.test.tsx` |
| Parcours intégré | Ajout et recherche déconnectés | RTL | `src/components/TaskBoard.test.tsx` |
| Parcours navigateur | Régression clavier, mobile, persistance | Playwright | `e2e/task-flow.spec.ts` |
| Audit automatique | Défauts accessibles détectables | axe-core + Playwright | `e2e/task-flow.spec.ts` |

## Conditions d'acceptation

- Le formulaire refuse un titre vide, explique pourquoi et garde le contrôle utilisable.
- La liste montre les données pertinentes et permet d'en modifier une.
- Le stockage local conserve une nouvelle tâche après actualisation.
- Le clavier permet d'atteindre le contenu, un focus visible et l'ensemble des contrôles.
- Tous les tests sont isolés et reproductibles ; les résultats sont consignés.

## Limites

L'API TeamSpace n'est pas incluse dans ce laboratoire. Pour la livraison de TeamSpace, ajoute une suite dédiée qui appelle les routes serveur et vérifie `401`, `403`, les contrôles d'appartenance et la persistance. Aucun test de navigateur n'est une preuve universelle de sécurité.
