# Corrigé 01 — Modifier un modèle sans muter

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP01-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le tableau JavaScript reste la source de vérité. La mise à jour du DOM suit chaque changement ; la recherche n’efface aucune donnée.

## Solution complète du fichier principal

```js
import { ajouter, basculer, supprimer } from './CH12-TP01-modele.mjs';
const initial = [{ id: 1, titre: 'Apprendre', faite: false }];
const avecAjout = ajouter(initial, { id: 2, titre: 'Pratiquer', faite: false });
const avecBascule = basculer(avecAjout, 1);
const final = supprimer(avecBascule, 2);
document.querySelector('#message').textContent = `Départ ${initial.length} / Ajout ${avecAjout.length} / Bascule ${avecBascule.find(x => x.id === 1).faite} / Fin ${final.length}`;
```

**Fichier exécutable :** [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP01-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Importer `ajouter`, `basculer` et `supprimer` du modèle fourni.
- Construire trois états successifs et afficher les nombres de tâches.
- Vérifier que l’état de départ reste inchangé.

## Tests à reproduire

1. Trois actions distinctes produisent les bons tableaux.
2. L’état de départ n’est jamais muté.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
