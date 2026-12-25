# Fiche pratique — Lot 07 (chapitres 19 à 21)

## Trois idées à retenir

1. **Closure :** une fonction conserve accès à son environnement lexical. À utiliser pour créer des fabriques et de petits états privés.
2. **Prototype et classe :** les objets peuvent partager des méthodes ; les classes ajoutent une syntaxe lisible, l'héritage et les champs privés `#`.
3. **Immutabilité :** construire une nouvelle version de l'état au lieu de modifier celle qui est partagée. Une copie superficielle ne protège pas automatiquement les objets imbriqués.

## Expressions essentielles

```js
const f = prefixe => nom => `${prefixe}${nom}`;    // closure
const liee = methode.bind(monObjet);                // this fixé
Object.getPrototypeOf(instance);                   // prototype immédiat
const copie = {...ancien, valeur:42};               // copie superficielle
const nouveau = lignes.filter(l => l.id !== id);    // sans mutation
```

## Exécuter les solutions

Depuis la racine du coffre Obsidian :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Pour exécuter uniquement une solution, se placer dans le dossier `Code` du chapitre et lancer `node "CH19-TP01-solution.js"` (en adaptant le numéro).

## Point de vigilance

- Le `this` des flèches est lexical ; `bind` n'y change rien.
- `Object.freeze` n'est pas récursif.
- `sort`, `push` et `splice` modifient leur tableau source.
- Les champs privés et closures structurent le code ; **ils ne remplacent pas une protection côté serveur**.

## Pour aller plus loin

- [Closures (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Closures)
- [Chaîne de prototypes (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)
- [Champs privés (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Classes/Private_elements)
- [Tableaux JavaScript (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array)

Retour : [[04 - JavaScript avance/00 - Partie|Partie IV]] · [[01 - Tableau de bord|Suivi]].
