# Chapitre 15 — HTTP, JSON et Fetch

> **Objectif :** envoyer une requête HTTP, lire sa réponse, comprendre les statuts et afficher des données distantes sans masquer les erreurs.

## 1. Client, serveur et requête

Le **client** (script du navigateur ou Node.js) envoie une requête HTTP à une URL. Le **serveur** renvoie une réponse contenant un **statut**, des **en-têtes** et éventuellement un **corps**. `GET` sert principalement à lire ; `POST` peut envoyer une donnée. Les mises à jour et suppressions seront approfondies au chapitre 17.

Exemples de statuts : `200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`, `500 Internal Server Error`.

## 2. JSON : un format d'échange, pas un objet JavaScript

```js
const texte = '{"id":1,"titre":"JavaScript"}';
const livre = JSON.parse(texte);
console.log(livre.titre);
const encode = JSON.stringify({ titre: 'Nouveau livre' });
```

Une réponse JSON peut contenir un tableau, un objet, une chaîne, un nombre ou `null`. Valider **la forme attendue** avant de travailler avec ses propriétés.

## 3. fetch renvoie une Promise<Response>

```js
async function chargerLivres() {
  const reponse = await fetch('http://127.0.0.1:5605/api/livres');
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  const livres = await reponse.json();
  if (!Array.isArray(livres)) throw new Error('Format inattendu');
  return livres;
}
```

**Important :** `fetch()` ne rejette pas automatiquement pour un statut HTTP `404` ou `500`. Il rejette notamment en cas d'erreur réseau. Tester `response.ok` est indispensable.

## 4. Distinguer les différents échecs

- **Erreur réseau** : connexion impossible, DNS, etc. → `fetch` peut rejeter.
- **Erreur HTTP** : la connexion a fonctionné, mais le serveur répond `404` ou `500` → `response.ok === false`.
- **Erreur de décodage** : le corps n'est pas le JSON attendu → `response.json()` peut rejeter.
- **Erreur de structure** : JSON valide, mais données inadéquates → vérifier le tableau/les champs.

Les chapitres suivants aborderont l'annulation (`AbortController`), les stratégies de chargement, les retries et les mutations CRUD approfondies.

## 5. Paramètres d'URL

```js
const url = new URL('http://127.0.0.1:5605/api/livres');
url.searchParams.set('q', 'java');
const reponse = await fetch(url);
```

Ne pas concaténer soi-même des valeurs utilisateur dans l'URL ; `URLSearchParams` gère l'encodage.

## 6. Formats de réponse

`response.json()` parse du JSON ; `response.text()` lit du texte. Le type MIME (`Content-Type`) aide à choisir, mais ne garantit pas que le contenu respecte le format annoncé.

```js
const reponse = await fetch('http://127.0.0.1:5605/api/message');
if (!reponse.ok) throw new Error('Réponse invalide');
console.log(await reponse.text());
```

Le **corps est un flux** : on ne peut pas lire deux fois sans cloner correctement la réponse.

## 7. Envoyer une valeur JSON

```js
const reponse = await fetch('http://127.0.0.1:5605/api/echo', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ titre: 'Essai' }),
});
if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
const resultat = await reponse.json();
```

Le serveur doit valider ce qu'il reçoit ; une validation dans l'interface seule n'est pas suffisante. Ne jamais insérer une réponse non fiable via `innerHTML` dans une page. Utiliser `textContent`.

## 8. API locale et sécurité

Cette formation fournit un serveur d'exercice **sans compte et sans dépendance npm** sur `http://127.0.0.1:5605`. Il n'est destiné qu'au poste local, pas à Internet. Une autre origine nécessite les en-têtes CORS adéquats ; le serveur d'exercice les fournit pour le laboratoire uniquement.

```bash
node Ressources/Tests/api-lot05.cjs
```

Garder ce terminal ouvert, puis lancer les fichiers `CH15-TPxx-solution.js` depuis un autre terminal, ou ouvrir l'interface HTML de l'atelier 06 via `http://127.0.0.1:5605/`.

**Documentation :** [Guide de Fetch — MDN](https://developer.mozilla.org/fr/docs/Web/API/Fetch_API/Using_Fetch), [Statuts HTTP — MDN](https://developer.mozilla.org/fr/docs/Web/HTTP/Status).
