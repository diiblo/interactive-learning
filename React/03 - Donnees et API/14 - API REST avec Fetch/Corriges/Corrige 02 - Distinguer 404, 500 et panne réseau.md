# Corrigé TP 02 — Distinguer 404, 500 et panne réseau

**Objectif :** Créer `getProjet(id)` et un message d’erreur comportant le statut HTTP. Tester un ID inexistant et le serveur arrêté. Éviter d’absorber l’erreur silencieusement.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```ts
export async function getProjet(id: number): Promise<Projet> {
  const response = await fetch(`/api/projects/${id}`);
  if (response.status === 404) throw new Error('Projet introuvable (404)');
  if (!response.ok) throw new Error(`Erreur API HTTP ${response.status}`);
  const valeur: unknown = await response.json();
  if (!estProjet(valeur)) throw new Error('Format JSON invalide');
  return valeur;
}
// fetch peut rejeter sur panne réseau : laisser l’appelant gérer cette erreur.
```

## Pourquoi cela fonctionne

`fetch` ne rejette pas un statut 404 ; il faut le transformer explicitement en erreur.

## Vérifications

- ID absent : message 404 ; serveur arrêté : erreur réseau distincte.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas considérer qu’un `fetch` résolu signifie nécessairement HTTP 200.

[[03 - Donnees et API/14 - API REST avec Fetch/TP/TP 02 - Distinguer 404, 500 et panne réseau|Revenir à l’énoncé]] · [[03 - Donnees et API/14 - API REST avec Fetch/00 - Parcours|Retour au chapitre]]
