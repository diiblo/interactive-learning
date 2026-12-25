# Chapitre 17 — CRUD avec une API REST

> **But :** passer de la simple lecture de données à une application qui crée, consulte, modifie et supprime des ressources via HTTP.

## 1. Comprendre la ressource

Dans le laboratoire, un livre possède un `id`, un `titre`, un `auteur`, une `annee` et un `statut` (`a-lire`, `en-cours`, `termine`). L'API expose des URLs structurées autour de la ressource **livre**.

| Opération | Méthode et URL | Réponse attendue |
|---|---|---|
| Liste | `GET /api/livres` | `200` et un tableau JSON |
| Détail | `GET /api/livres/1` | `200` ou `404` |
| Création | `POST /api/livres` | `201` et la ressource créée |
| Remplacement | `PUT /api/livres/1` | `200` et la ressource remplacée |
| Mise à jour partielle | `PATCH /api/livres/1` | `200` et la ressource modifiée |
| Suppression | `DELETE /api/livres/1` | `204` sans corps, ou `404` |

Ces conventions sont celles de l'API d'exercice ; d'autres APIs peuvent varier. Toujours consulter leur contrat.

## 2. Un helper de requête qui traite 204

```js
async function appelerAPI(url, options = {}) {
  const reponse = await fetch(url, options);
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  if (reponse.status === 204) return null;
  return await reponse.json();
}
```

Ne pas passer un objet JavaScript directement dans le corps : `JSON.stringify()` transforme cet objet en texte JSON. L'en-tête `Content-Type: application/json` informe le serveur du format transmis.

## 3. Créer avec POST

```js
const nouveau = {titre:'JavaScript pratique',auteur:'Nora',annee:2024,statut:'a-lire'};
const livre = await appelerAPI('/api/livres', {
  method:'POST',
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify(nouveau),
});
console.log(livre.id);
```

L'identifiant vient du serveur. Pour éviter les doubles écritures, désactiver temporairement le bouton Envoyer pendant la demande et ne pas renvoyer le POST si la première demande a seulement subi une déconnexion apparente.

## 4. PUT et PATCH : quelle différence ?

Dans le laboratoire :

- `PUT` attend **tous les champs** d'un livre ; omettre un champ provoque une validation refusée.
- `PATCH` attend les champs à modifier seulement ; `PATCH {statut:'termine'}` garde titre, auteur et année.

```js
await appelerAPI('/api/livres/2', {
  method:'PATCH',
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify({statut:'termine'}),
});
```

Le frontend affiche le nouvel état après confirmation du serveur, ou recharge la liste. Un ancien affichage ne doit pas être considéré comme la vérité si le serveur a refusé la modification.

## 5. DELETE et confirmation

Avant une suppression, demander une confirmation. Si le serveur répond `204 No Content`, la réussite est acquise **sans** tenter de décoder un JSON absent. Garder un message d'erreur si l'élément a déjà disparu (`404`). Ne pas supprimer l'élément de l'interface avant une réponse positive dans ces premiers exercices : ce choix facilite le raisonnement.

## 6. Les validations sont doubles

La validation navigateur aide l'utilisateur. Elle ne protège pas l'API. Notre serveur vérifie :

- Titre et auteur non vides, d'une longueur raisonnable.
- Année entière dans la plage de l'exercice.
- Statut parmi les trois valeurs autorisées.
- Types attendus ; champs inconnus refusés pour les écritures.

Le serveur d'exercice conserve les livres **en mémoire** et les réinitialise au redémarrage. Ce n'est pas une base de données ; la persistance sera étudiée plus tard.

## 7. Construire l'interface sans framework

Utiliser `form.addEventListener('submit', ...)` avec `event.preventDefault()` ; lire les `form.elements`, appeler l'API, puis rafraîchir la liste. Pour les boutons de chaque ligne, conserver l'identifiant du livre dans une fermeture ou un attribut `data-*` validé. Les libellés de l'API s'insèrent avec `textContent`.

## 8. Démonstration guidée

1. Lancer l'API avec `node Ressources/Tests/api-lot06.cjs`.
2. Exécuter les solutions de lecture 17-01 et création 17-02 avec Node.js.
3. Constater qu'une création renvoie `201` et un identifiant.
4. Comparer PUT (remplacement complet) et PATCH (un champ).
5. Supprimer la ressource créée et contrôler `204` suivi d'un `404`.
6. Ouvrir l'interface CRUD 17-06 et vérifier les mêmes scénarios avec les boutons.

## 9. Vérification et vigilance

Le laboratoire est destiné **uniquement au développement local**. Il ne possède ni authentification, ni stockage persistant, ni protection complète de production. Ne pas le rendre accessible sur Internet.

**Documentation :** https://developer.mozilla.org/fr/docs/Web/HTTP/Methods ; https://developer.mozilla.org/fr/docs/Web/API/Fetch_API/Using_Fetch
