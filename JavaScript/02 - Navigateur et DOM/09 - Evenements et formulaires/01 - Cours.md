# Chapitre 09 — Événements, écouteurs et formulaires

> **Objectif :** répondre aux actions de l’utilisateur, lire les formulaires et synchroniser l’interface avec les données.

## 1. L’interface devient interactive avec les événements

Un clic, une frappe ou un envoi de formulaire provoque un événement. On installe une fonction **écouteur** :

```js
const bouton = document.querySelector('#incrementer');
bouton.addEventListener('click', () => {
  console.log('Clic détecté');
});
```

La fonction est transmise à `addEventListener` ; **ne mets pas** `() `après son nom si tu veux l’appeler seulement au clic.

## 2. L’événement donne des informations utiles

```js
bouton.addEventListener('click', (event) => {
  console.log(event.type);   // click
  console.log(event.target); // élément réellement ciblé
});
```

`event.target` désigne l’élément sur lequel l’événement s’est produit ; `event.currentTarget` est l’élément auquel l’écouteur est attaché. Ils peuvent différer si un bouton contient un enfant.

## 3. Saisir des données : `input` et `.value`

```html
<label for="prenom">Prénom</label>
<input id="prenom" type="text">
<p id="resultat"></p>
```

```js
const champ = document.querySelector('#prenom');
champ.addEventListener('input', () => {
  document.querySelector('#resultat').textContent = champ.value;
});
```

`input` réagit généralement pendant la saisie. `change` est déclenché lorsqu’une modification est validée, selon le contrôle.

## 4. Intercepter un formulaire

```html
<form id="ajout">
  <input id="titre" aria-label="Titre" type="text">
  <button type="submit">Ajouter</button>
</form>
```

```js
const form = document.querySelector('#ajout');
form.addEventListener('submit', (event) => {
  event.preventDefault(); // empêche le rechargement pour ce traitement côté client
  const valeur = document.querySelector('#titre').value.trim();
  if (!valeur) return;
  console.log('Nouvelle tâche :', valeur);
});
```

Les données entrées par l’utilisateur doivent être vérifiées. Ici nous faisons une vérification **élémentaire** ; les règles de validation plus complètes et la persistance seront étudiées au chapitre 10.

## 5. Délégation des événements

Plutôt que d’attacher un écouteur à chaque bouton d’une liste, on peut l’attacher à leur **parent** :

```js
const liste = document.querySelector('#liste');
liste.addEventListener('click', (event) => {
  const bouton = event.target.closest('button[data-action="supprimer"]');
  if (!bouton || !liste.contains(bouton)) return;
  bouton.closest('li')?.remove();
});
```

`click` remonte normalement à travers les parents : c’est la **propagation**. Avec la délégation, les futurs éléments créés dynamiquement sont couverts sans installation de nouveaux écouteurs.

## 6. Séparer état, logique et affichage

Au lieu de modifier le DOM un peu partout, maintiens un tableau `articles`, écris une fonction `render()` puis appelle-la après chaque changement :

```js
let articles = ['Stylo', 'Cahier'];
function render() {
  const liste = document.querySelector('#liste');
  liste.replaceChildren();
  for (const nom of articles) {
    const li = document.createElement('li');
    li.textContent = nom;
    liste.append(li);
  }
}
render();
```

Ensuite, un événement `submit` peut faire `articles.push(nouveauNom); render();`.

## 7. Accessibilité et sécurité

- Utiliser des `button` pour les actions et des `label` associés aux champs.
- Préférer un message `role="status"` ou `aria-live="polite"` pour communiquer un résultat sans déplacer le focus.
- Utiliser `textContent` et `createElement` pour les données de l’utilisateur ; éviter `innerHTML`.
- Mettre les vrais contrôles de sécurité côté serveur si l’application échange des données sensibles. Une validation côté navigateur ne suffit pas.

## 8. Débogage et pièges fréquents

- `addEventListener('click', maFonction())` appelle immédiatement la fonction : il faut `maFonction`.
- `event.preventDefault()` est utile pour intercepter `submit`, pas pour chaque événement.
- Installer un écouteur dans une fonction de rendu appelée plusieurs fois entraîne des déclenchements multiples ; installe l’écouteur **une fois**.
- Un bouton placé dans un formulaire déclenche `submit` par défaut si son `type` n’est pas précisé : mettre `type="button"` pour une action secondaire.

## À pratiquer

Les six TP utilisent chacun un HTML de départ et un JavaScript à compléter. Le dernier atelier construit un **mini-catalogue interactif**, sans `localStorage` ni dépendance externe.
