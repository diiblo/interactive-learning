# Corrigé 02 — Contrôler une quantité

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP02-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le traitement vérifie les entrées avant les effets de bord. Pour les données locales, une lecture ou une écriture peut échouer et doit être gérée.

## Solution complète du fichier principal

```js
const form = document.querySelector('#form');
const champ = document.querySelector('#champ');
const message = document.querySelector('#message');
form.addEventListener('submit', e => { e.preventDefault(); const texte = champ.value.trim(); const n = Number(texte); message.textContent = texte !== '' && Number.isInteger(n) && n >= 1 && n <= 100 ? `Quantité acceptée : ${n}` : 'Entier attendu entre 1 et 100.'; });
```

**Fichier exécutable :** [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP02-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Lire `#champ` sous forme de texte.
- Refuser le vide, les décimaux et les valeurs hors de 1 à 100.
- Afficher `Quantité acceptée : n` pour une valeur correcte.

## Tests à reproduire

1. La chaîne vide est rejetée.
2. `2.5` et `101` sont refusés.
3. `15` est accepté.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
