# Corrigé 03 — Afficher une contrainte personnalisée

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP03-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le traitement vérifie les entrées avant les effets de bord. Pour les données locales, une lecture ou une écriture peut échouer et doit être gérée.

## Solution complète du fichier principal

```js
const form = document.querySelector('#form');
const champ = document.querySelector('#champ');
const message = document.querySelector('#message');
function controler() { champ.setCustomValidity(champ.value.trim().endsWith('@exemple.test') ? '' : 'Utilise une adresse @exemple.test'); }
champ.addEventListener('input', () => { champ.setCustomValidity(''); message.textContent = ''; });
form.addEventListener('submit', e => { e.preventDefault(); controler(); if (!champ.reportValidity())
    return; message.textContent = 'Adresse acceptée : ' + champ.value.trim(); });
```

**Fichier exécutable :** [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP03-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Valider un e-mail requis avec `type="email"`.
- Exiger une adresse terminée par `@exemple.test`.
- Utiliser `setCustomValidity`, puis `reportValidity`.
- Effacer le message personnalisé à la frappe.

## Tests à reproduire

1. `abc` est refusé.
2. Une adresse valide du mauvais domaine est refusée.
3. Une adresse `@exemple.test` passe.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
