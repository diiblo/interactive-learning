# Chapitre 10 — Valider les saisies et conserver les données

> **Objectif :** refuser des données incohérentes, enregistrer une préférence puis retrouver un état après rechargement.

## 1. Validation : ne jamais faire confiance à une saisie

Un champ `input` renvoie une **chaîne de caractères**, même lorsqu'il affiche des chiffres. La validation vérifie les règles avant de modifier l'état ou de sauvegarder.

```js
const nom = champ.value.trim();
if (nom.length < 3 || nom.length > 40) {
  message.textContent = 'Entre 3 et 40 caractères.';
  return;
}
```

La validation sert à améliorer l'expérience utilisateur ; **elle ne remplace pas la validation du serveur** si des données sont envoyées à une API.

## 2. Vérifier les nombres explicitement

```js
const quantite = Number(champQuantite.value);
if (!Number.isInteger(quantite) || quantite < 1 || quantite > 100) {
  message.textContent = 'Quantité attendue : entier de 1 à 100.';
  return;
}
```

La chaîne vide se convertit en `0` avec `Number('')` ; il faut donc contrôler aussi la présence du texte. `Number.isFinite()` empêche d'accepter `NaN` et `Infinity`.

## 3. Contraintes HTML et validation personnalisée

Les attributs `required`, `minlength`, `maxlength`, `min`, `max` et `type` effectuent une première validation. On peut combiner `checkValidity()`, `reportValidity()` et `setCustomValidity()` :

```html
<input id="email" type="email" required>
```

```js
const champ = document.querySelector('#email');
champ.setCustomValidity(champ.value.endsWith('@exemple.test') ? '' : 'Domaine attendu : exemple.test');
if (!champ.reportValidity()) return;
```

**Piège :** un message de validité personnalisé persiste tant qu'on ne l'efface pas avec `setCustomValidity('')`.

## 4. Stockage local : `localStorage`

```js
localStorage.setItem('theme', 'sombre');
const theme = localStorage.getItem('theme') ?? 'clair';
localStorage.removeItem('theme');
```

`localStorage` stocke des **chaînes**, par origine du site. Son contenu persiste généralement après fermeture du navigateur, mais peut être supprimé ou indisponible. Ce n'est ni une base de données ni un stockage sûr pour mots de passe ou jetons sensibles.

## 5. Stocker des tableaux avec JSON

```js
const taches = [{ id: 1, titre: 'Réviser JS', faite: false }];
localStorage.setItem('taches', JSON.stringify(taches));
let chargees = [];
try {
  const valeur = JSON.parse(localStorage.getItem('taches') ?? '[]');
  if (Array.isArray(valeur)) chargees = valeur;
} catch {
  chargees = [];
}
```

Au chargement, **revalider la structure** : du JSON correct peut contenir la mauvaise valeur (`42`, `{}`, `null`). Une erreur de quota ou de sécurité peut aussi survenir à l'écriture : entourer la sauvegarde d'un `try/catch`.

## 6. État, affichage, persistance

Pour un mini-catalogue : (1) lire et valider le stockage au démarrage, (2) garder un tableau en mémoire, (3) appliquer les actions sur ce tableau, (4) sauvegarder après une modification, (5) afficher avec `createElement` et `textContent`.

La recherche ne doit pas écraser les données originales. Un élément masqué par le filtre reste présent dans la collection et la sauvegarde.

## 7. Règles de qualité

- `input` : lire la valeur ; `submit` : déclencher la validation complète.
- Messages d'erreur proches du champ, avec `role="status"` ou `aria-live="polite"`.
- Ne pas utiliser `innerHTML` avec du texte provenant d'un utilisateur.
- Après une lecture de `localStorage`, ne jamais présumer que les objets ont les bons champs.
- Ne pas tester l'application en ouvrant uniquement le fichier depuis `file://` ; le stockage peut varier selon le navigateur. Préférer un serveur local.

**Mise en pratique :** six TP, du pseudo au carnet persistant.
