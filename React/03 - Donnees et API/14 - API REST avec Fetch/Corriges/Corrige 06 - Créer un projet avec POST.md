# Corrigé TP 06 — Créer un projet avec POST

**Objectif :** Construire `creerProjet` qui vérifie le nom (3 caractères), envoie JSON avec le bon `Content-Type`, refuse les codes HTTP d’erreur et valide la réponse.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```ts
type Creation = { nom: string; categorie: string; statut: Statut };
export async function creerProjet(input: Creation): Promise<Projet> {
  if (input.nom.trim().length < 3) throw new Error('Nom trop court');
  const response = await fetch('/api/projects', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!response.ok) throw new Error(`Création refusée : HTTP ${response.status}`);
  const data: unknown = await response.json();
  if (!estProjet(data)) throw new Error('Réponse de création invalide');
  return data;
}
```

## Pourquoi cela fonctionne

Le client vérifie pour guider l’utilisateur ; le serveur valide aussi ses entrées.

## Vérifications

- Nom court refusé ; nom valide créé et visible sur GET.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas considérer qu’un `fetch` résolu signifie nécessairement HTTP 200.

[[03 - Donnees et API/14 - API REST avec Fetch/TP/TP 06 - Créer un projet avec POST|Revenir à l’énoncé]] · [[03 - Donnees et API/14 - API REST avec Fetch/00 - Parcours|Retour au chapitre]]
