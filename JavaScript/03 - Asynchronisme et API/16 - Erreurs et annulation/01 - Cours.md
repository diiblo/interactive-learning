# Chapitre 16 — Erreurs, chargements et annulation des requêtes

> **But :** développer une interface qui reste compréhensible et utilisable même lorsque le réseau est lent, indisponible ou qu'une nouvelle demande remplace la précédente.

## 1. Les quatre problèmes à distinguer

Une demande `fetch` peut rencontrer :

1. **Une réponse HTTP non réussie** : le serveur répond mais avec `404`, `429` ou `500`. La promesse `fetch` est normalement résolue ; il faut examiner `response.ok`.
2. **Une erreur réseau** : aucun échange complet n'est possible. `fetch` rejette ; une panne réseau est différente d'un `404`.
3. **Un corps incorrect** : la réponse annonce du JSON mais contient une page HTML. `response.json()` rejette.
4. **Une annulation** : l'utilisateur clique Annuler ou lance une autre recherche. Ce n'est pas nécessairement une anomalie.

La gestion des erreurs ne consiste pas à cacher toutes ces situations sous le message « Une erreur est survenue ». Il faut afficher un message utile, conserver la possibilité de réessayer et écrire des erreurs techniques dans la console pendant le développement.

## 2. Contrôler le statut AVANT le corps

```js
async function recupererLivres() {
  const reponse = await fetch('/api/livres');
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  const livres = await reponse.json();
  if (!Array.isArray(livres)) throw new Error('Format de données incorrect');
  return livres;
}
```

Attention à ne pas appeler `response.json()` deux fois : le corps d'une réponse est un flux consommable. Si l'API renvoie `204 No Content`, ne pas appeler `json()` : il n'y a pas de JSON à lire.

## 3. États affichés dans l'interface

Une interface de consultation a au moins quatre états :

- **Au repos / en chargement :** annoncer « Chargement… », éventuellement désactiver les commandes non pertinentes.
- **Réussite avec données :** afficher la liste.
- **Réussite vide :** afficher « Aucun résultat », ce qui n'est pas une erreur.
- **Échec :** afficher le problème et proposer un bouton Réessayer.

Une erreur fréquente : mettre le bouton `disabled = true` et oublier de le réactiver dans le `catch`. `finally` est adapté pour nettoyer l'interface, sans dupliquer le code.

```js
bouton.disabled = true;
try { await charger(); }
catch (erreur) { statut.textContent = erreur.message; }
finally { bouton.disabled = false; }
```

**Règle DOM :** construire les éléments avec `createElement()` et affecter les titres issus de l'API avec `textContent`. Ne pas utiliser `innerHTML` pour injecter des données non fiables.

## 4. AbortController et AbortSignal

Un `AbortController` possède un `signal` transmis à Fetch. `controller.abort()` signale que l'opération doit être interrompue :

```js
const controleur = new AbortController();
const promise = fetch('/api/livres', {signal: controleur.signal});
controleur.abort();
try { await promise; } catch (erreur) {
  if (erreur.name === 'AbortError') console.log('Annulation volontaire');
  else throw erreur;
}
```

En pratique, l'exception d'annulation peut également survenir pendant la lecture du corps. Une requête déjà terminée ne « revient pas en arrière » après un `abort()`.

## 5. Ajouter un délai maximal

```js
async function chargerAvecTimeout(url, delaiMs = 3000) {
  const controleur = new AbortController();
  const minuterie = setTimeout(() => controleur.abort(), delaiMs);
  try {
    const reponse = await fetch(url, {signal: controleur.signal});
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    return await reponse.json();
  } finally {
    clearTimeout(minuterie);
  }
}
```

L'annulation signifie que notre client cesse d'attendre ; elle ne garantit pas que le serveur annule son propre traitement.

## 6. Éviter les recherches qui se contredisent

L'utilisateur tape « ja », puis « java ». Si la première recherche est plus lente, elle peut revenir après la seconde et écraser le bon affichage. Deux protections utiles :

- Annuler la requête précédente avec son `AbortController`.
- Vérifier que le résultat reçu appartient toujours à la dernière requête, avec un identifiant ou une référence de contrôleur.

Les deux protections sont complémentaires : la première économise du travail, la seconde empêche un rendu périmé si une réponse a déjà abouti.

## 7. Réessayer avec discernement

Pour une lecture `GET`, une erreur temporaire (`503`, parfois `429` en tenant compte de `Retry-After`) peut justifier une courte attente et quelques tentatives. **Ne jamais relancer automatiquement une écriture POST non idempotente** sans mécanisme de déduplication serveur : la première écriture a peut-être déjà abouti.

Éviter un `while (true)` de tentatives. Choisir une limite claire et afficher l'échec définitif.

## 8. Démonstration guidée

1. Démarrer `node Ressources/Tests/api-lot06.cjs` à la racine du coffre.
2. Ouvrir le TP 16-02 via l'URL HTTP précisée dans sa fiche ; tester le chargement.
3. Arrêter l'API : observer le message d'erreur et la réactivation du bouton.
4. Redémarrer l'API ; tester le TP 16-03 : l'endpoint lent doit pouvoir être annulé.
5. Lancer le TP 16-04 : taper rapidement plusieurs lettres et vérifier que la liste ne revient pas à un ancien terme.

## 9. Points d'attention

- Un **résultat vide** est une réussite, pas un échec.
- Une **annulation volontaire** est un état attendu.
- Le `finally` gère le nettoyage, mais ne doit pas effacer le résultat d'une requête plus récente.
- `fetch` seul ne fournit pas de garantie de sécurité sur les données reçues.

**Référence :** https://developer.mozilla.org/fr/docs/Web/API/Fetch_API/Using_Fetch
