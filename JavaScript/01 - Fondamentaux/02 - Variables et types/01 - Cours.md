# Chapitre 02 — Variables, types et conversions

> **But :** mémoriser des valeurs, choisir le bon type et convertir les saisies en évitant les erreurs silencieuses.

## 1. Une variable est un nom associé à une valeur

```js
const prenom = "Awa";
let points = 12;
points = 15;
console.log(prenom, points);
```

- `const` empêche **la réaffectation** du nom ; préférer `const` par défaut.
- `let` autorise une nouvelle affectation : `points = 15`.
- `var` existe encore, mais son comportement de portée et de remontée des déclarations rend son usage moins prévisible ; il n'est pas recommandé pour un nouveau code.

Une variable déclarée avec `const` doit recevoir une valeur à la déclaration. Le nom est sensible à la casse : `total` et `Total` sont différents. On privilégie `camelCase` pour les variables JavaScript.

## 2. Les types primitifs les plus courants

```js
const nom = "Leïla";          // string
const prix = 19.9;           // number
const disponible = true;     // boolean
const rien = null;           // null : absence intentionnelle
let futur;                   // undefined : aucune valeur affectée
```

| Valeur | Résultat de `typeof` | À retenir |
|---|---|---|
| `"Bonjour"` | `"string"` | Texte |
| `42` | `"number"` | Entiers et décimaux, même type |
| `false` | `"boolean"` | Vrai/faux |
| `undefined` | `"undefined"` | Valeur non définie |
| `null` | `"object"` | Particularité historique de `typeof` ; **`null` n'est pas un objet utilisable** |

`NaN` signifie « Not a Number » : c'est un résultat numérique non valide, mais `typeof NaN` vaut paradoxalement `"number"`. Il faudra le tester explicitement.

## 3. Chaînes et interpolation

```js
const prenom = "Nora";
const ville = "Lyon";
console.log("Bonjour " + prenom + " de " + ville);
console.log(`Bonjour ${prenom} de ${ville}`);
```

Les *template literals* utilisent les accents graves et `${...}` pour insérer une expression. Ils acceptent aussi les sauts de ligne. Éviter de multiplier les concaténations lorsque la phrase devient longue.

## 4. Transformer une chaîne en nombre

Les données issues d'un champ HTML ou de `prompt()` sont généralement des **chaînes**.

```js
const saisie = "25";
console.log(saisie + 5);         // "255"
console.log(Number(saisie) + 5); // 30
```

Fonctions à connaître :

- `Number("12.5")` → `12.5` ; `Number("abc")` → `NaN` ; `Number("")` → `0`.
- `String(42)` → `"42"`.
- `Boolean("")` → `false` ; `Boolean("false")` → `true` parce que la chaîne est **non vide**.
- `Number.isNaN(valeur)` reconnaît le résultat `NaN` sans effectuer de conversion.
- `Number.isFinite(valeur)` vérifie qu'une valeur est un nombre fini.

**Attention :** dans les projets manipulant de l'argent, `number` ne garantit pas une précision décimale exacte. Pour ce premier niveau, nous utilisons des exemples simples et l'arrondi d'affichage ; le sujet des calculs financiers fiables sera repris plus tard.

## 5. Opérations sur des valeurs

```js
let quantite = 2;
quantite += 1; // quantité passe à 3

const prixUnitaire = 12.5;
const sousTotal = prixUnitaire * quantite;
console.log(sousTotal); // 37.5
```

La multiplication `*` fonctionne sur des nombres. L'opérateur `+` sert aussi à concaténer des chaînes, ce qui impose d'identifier les types au préalable. Les conditions et comparaisons seront travaillées au chapitre 03.

## 6. Valeur et réaffectation

```js
let statut = "à faire";
statut = "terminé";
console.log(statut);
```

Avec `const`, cette réaffectation échouerait. Une constante qui contient un objet **ne rend pas automatiquement son contenu immuable** : nous étudierons les objets en détail au chapitre 06.

## 7. Erreurs fréquentes

- Utiliser `"10" + 2` en attendant `12`.
- Faire une opération sans vérifier si la conversion a produit `NaN`.
- Penser que `Boolean("false")` retourne `false`.
- Utiliser `let` pour toutes les variables, même celles qui ne changent jamais.
- Croire que `const` signifie « objet profondément immuable ».

## 8. Synthèse

**Déclarer, nommer, convertir, vérifier.** Savoir distinguer la valeur affichée de son type est une compétence centrale. Dans le chapitre suivant, nous apprendrons à prendre des décisions à partir de ces valeurs.
