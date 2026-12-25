# Fiche pratique — Lot 06

## Erreurs et chargement

```js
const reponse = await fetch('/api/livres');
if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
const data = await reponse.json();
```

- `fetch()` peut résoudre avec une réponse `404` : examiner `.ok`.
- `AbortController` annule une requête en cours ; `AbortError` n’est pas forcément une erreur utilisateur.
- `finally` permet de réactiver un bouton ; attention à ne pas écraser l’état d’une nouvelle requête.
- Ne pas rejouer automatiquement un POST en échec apparent sans déduplication.

## CRUD

| Action | HTTP | Succès fréquent |
|---|---|---|
| Lire | GET | 200 |
| Créer | POST | 201 |
| Remplacer | PUT | 200 |
| Modifier partiellement | PATCH | 200 |
| Supprimer | DELETE | 204 (sans corps) |

## npm et Vite

- `npm install` : installer les dépendances.
- `npm run dev` : développer.
- `npm test` : tester les fonctions.
- `npm run build` : générer les fichiers du client en `dist/`.
- Les variables `VITE_` sont publiques côté navigateur : aucun secret dedans.

## Révision

- [ ] Je sais décrire le chemin erreur HTTP / erreur réseau / annulation.
- [ ] Je sais expliquer la différence entre PUT et PATCH dans cette API.
- [ ] Je sais pourquoi on n’appelle pas `.json()` après `204`.
- [ ] Je sais expliquer les fichiers `api.js`, `state.js`, `ui.js`, `main.js`.
- [ ] J’ai réalisé [[Projets/02 - BookShelf/00 - Projet BookShelf|BookShelf]] sans copier la correction avant l’essai.
