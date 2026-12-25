# Corrigé 04 — Supprimer une ligne par délégation

> À lire après une tentative réelle du TP.

## Démarche

La délégation est adaptée aux éléments créés après l’installation de l’écouteur.

## Solution JavaScript

```js
const liste = document.querySelector('#liste');
 liste.addEventListener('click', (event) => {
   const bouton = event.target.closest('button[data-action="retirer"]');
   if (!bouton || !liste.contains(bouton)) return;
   bouton.closest('li')?.remove();
 });
```

## Exécuter et vérifier

Ouvre [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP04-corrige.html|la page corrigée]] dans un navigateur ; elle charge [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP04-solution.js|le script solution]].

- [ ] Le bouton retire sa ligne uniquement.
- [ ] Un clic sur le texte ne retire rien.
- [ ] La technique continue de marcher pour de nouveaux éléments.

## Erreurs possibles

- Attacher plusieurs fois le même écouteur après un rendu.
- Oublier `preventDefault()` sur le formulaire ou utiliser un sélecteur incorrect.

**Retour :** [[02 - Navigateur et DOM/09 - Evenements et formulaires/TP/TP 04 - Supprimer une ligne par délégation|revenir à l’énoncé]].
