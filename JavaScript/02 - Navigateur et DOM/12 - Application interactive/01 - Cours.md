# Chapitre 12 — Construire une application interactive et réutilisable

> **Objectif :** assembler une application JavaScript sans framework : état, règles métier, composants DOM, événements et sauvegarde.

## 1. Séparer modèle, vue et coordination

```text
modele : ajouter, modifier, basculer, supprimer une tâche
vue    : créer des éléments DOM et afficher un message
main   : écouter les événements et appeler les modules
stockage : lire/écrire les données dans localStorage
```

Ce découpage évite de mélanger des calculs et des `document.querySelector()` dans la même fonction. Il ne nécessite aucune bibliothèque.

## 2. Conserver une source de vérité

```js
let taches = [
  { id: 1, titre: 'Préparer le cours', faite: false }
];
```

Le DOM représente le tableau `taches` ; **on ne récupère pas les données métier en relisant les textes du DOM**. Après une mutation, réafficher la liste et les indicateurs. Un filtre change uniquement les éléments visibles, pas le tableau source.

## 3. Privilégier les opérations explicites

```js
function basculerTache(liste, id) {
  return liste.map(t => t.id === id ? { ...t, faite: !t.faite } : t);
}
```

Une fonction qui renvoie une nouvelle collection est plus facile à tester qu'une fonction qui modifie simultanément les données, la page et le stockage.

## 4. Rendu sûr et accessible

```js
function creerLigne(tache) {
  const li = document.createElement('li');
  const texte = document.createElement('span');
  texte.textContent = tache.titre;
  li.append(texte);
  return li;
}
```

Les actions utilisent des boutons avec des libellés explicites (`aria-label="Supprimer ..."`). Les formulaires ont des labels ; les messages sont placés dans `role="status"` et les erreurs de validation ne sont pas effacées silencieusement.

## 5. Filtrer et trier sans perdre des données

```js
function visibles(taches, filtre, recherche) {
  return taches.filter(t => {
    const etatOk = filtre === 'toutes' || (filtre === 'faites' ? t.faite : !t.faite);
    return etatOk && t.titre.toLowerCase().includes(recherche.toLowerCase());
  });
}
```

Le résultat sert uniquement à l'affichage. Pour retrouver une tâche à modifier, utiliser son **identifiant**, jamais son indice dans la liste filtrée.

## 6. Sauvegarder et gérer les erreurs

- Valider chaque objet chargé depuis `localStorage`.
- En cas de JSON corrompu, récupérer une collection vide et afficher un message lisible.
- En cas d'échec de sauvegarde, ne pas prétendre que l'opération est durable.
- Ne pas stocker de secret et ne pas considérer les données locales comme partagées entre appareils.

## 7. Tester les parcours utilisateur

1. Démarrer sans donnée.
2. Ajouter une tâche valide ; refuser une tâche vide.
3. Cocher, décocher, supprimer.
4. Filtrer, rechercher ; vérifier qu'une action vise le bon identifiant.
5. Recharger et vérifier la persistance.
6. Simuler une valeur locale corrompue ; vérifier l'absence de plantage.

**Mise en pratique :** six TP puis le **Projet 01 — TaskLite**, une application indépendante que tu construiras avant de consulter sa solution.
