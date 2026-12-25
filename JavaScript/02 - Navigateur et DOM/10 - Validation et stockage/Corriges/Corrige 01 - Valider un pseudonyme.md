# Corrigé 01 — Valider un pseudonyme

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP01-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le traitement vérifie les entrées avant les effets de bord. Pour les données locales, une lecture ou une écriture peut échouer et doit être gérée.

## Solution complète du fichier principal

```js
const form = document.querySelector('#form');
const champ = document.querySelector('#champ');
const message = document.querySelector('#message');
form.addEventListener('submit', e => { e.preventDefault(); const nom = champ.value.trim(); message.textContent = nom.length >= 3 && nom.length <= 20 ? `Pseudo accepté : ${nom}` : 'Pseudo attendu : 3 à 20 caractères.'; });
```

**Fichier exécutable :** [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP01-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Lire et nettoyer `#champ` à l’envoi du formulaire.
- Autoriser entre 3 et 20 caractères.
- Afficher le pseudo accepté dans `#message` sans `innerHTML`.

## Tests à reproduire

1. Une chaîne de 2 caractères est refusée.
2. Le pseudo avec espaces autour est accepté après `trim()`.
3. Le champ vide ne provoque pas d’enregistrement.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
