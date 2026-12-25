# Chapitre 01 — Comprendre React, les SPA et l'écosystème frontend

> Objectif : savoir expliquer ce que fait React, décomposer une interface et choisir où mettre les données avant de commencer à coder.

**Prérequis :** savoir à quoi servent HTML, CSS et JavaScript. **Temps indicatif :** 1 h 30 à 2 h 30 avec les exercices.

## 1. Une application web, trois responsabilités

Le navigateur reçoit des ressources et les affiche. **HTML** donne du sens et une structure au contenu ; **CSS** définit la présentation ; **JavaScript** réagit aux actions de l'utilisateur et modifie ce qui est affiché.

Exemple : une page de profil contient un titre, un bouton « Voir les compétences » et une liste. HTML représente ces éléments, CSS les espace et JavaScript décide si la liste est visible.

Avec du JavaScript impératif, on peut chercher un élément du DOM puis changer son texte :

```js
const compteur = document.querySelector('#compteur');
compteur.textContent = '3 compétences';
```

Cette approche est valable pour une petite interaction. Lorsque plusieurs blocs dépendent de la même donnée, il devient plus compliqué de synchroniser soi-même chaque élément.

## 2. Ce que React apporte

React aide à **décrire l'interface à partir des données**. Au lieu d'écrire une instruction pour chaque élément à modifier, on organise l'application en composants et React participe à la mise à jour de l'affichage.

Un **composant** est généralement une fonction JavaScript dont le nom commence par une majuscule :

```jsx
function Bienvenue() {
  return <h1>Bienvenue sur ReactLab</h1>;
}
```

Le fragment `return <h1>...</h1>` utilise **JSX**. Il ressemble à du HTML, mais il est écrit dans du JavaScript et traité par les outils du projet. Nous étudierons sa syntaxe en détail au chapitre 04 ; ici, retiens qu'un composant représente un morceau réutilisable de l'interface.

Une page peut être imaginée comme un arbre :

```text
App
├── EnTete
├── Profil
│   ├── Avatar
│   └── Description
└── ListeCompetences
    └── Competence (répété)
```

**Un composant n'est pas forcément un fichier par petit élément** : on extrait un bloc si cela rend l'interface plus claire ou facilite sa réutilisation.

## 3. Données, props et état

Supposons que `Profil` affiche la personne `Lina`. Cette valeur peut être transmise par le parent en **props** :

```jsx
function Profil({ nom }) {
  return <p>Profil de {nom}</p>;
}

// Dans une autre interface : <Profil nom="Lina" />
```

Les **props** sont des entrées reçues du parent. Un composant peut aussi avoir un **état (state)**, c'est-à-dire une valeur qui évolue : par exemple un compteur de clics. Nous apprendrons à le gérer avec `useState` au chapitre 07.

Question essentielle : **qui connaît la donnée et qui a besoin de l'afficher ?** Si un même compteur doit apparaître dans l'en-tête et dans une carte, il est souvent préférable de conserver sa source à un endroit commun plutôt que d'en conserver deux copies indépendantes.

## 4. SPA, navigation et rendu

Une **SPA** (Single Page Application) charge un document initial, puis JavaScript peut mettre à jour le contenu et gérer la navigation sans recharger toute la page à chaque clic. Cela peut rendre les transitions fluides. Mais ce n'est **pas** synonyme de « React uniquement » : React peut aussi être utilisé avec le rendu côté serveur, et une application React n'est pas obligatoirement une SPA.

Trois notions à ne pas confondre :

- **React** : bibliothèque de construction d'interfaces.
- **Vite** : outil qui crée, sert et construit une application pendant le développement.
- **React Router** : outil pour la navigation entre vues, abordé au chapitre 12.

Un autre mot fréquent est **Node.js**. Il est utilisé ici pour lancer les outils de développement et exécuter les scripts JavaScript. Dans une application classique React + Vite, le code de l'interface s'exécute dans le navigateur, et non dans Node.js.

## 5. Décider quoi extraire en composants

Pour découper une maquette, procède ainsi :

1. Identifie les **zones visuelles** (en-tête, profil, liste, pied de page).
2. Repère les **éléments répétés** (cartes de compétences, lignes de produit).
3. Note les **données nécessaires** pour chaque zone.
4. Repère les **interactions** (cliquer, saisir, filtrer).
5. Dessine l'arbre parent/enfant, sans multiplier les niveaux inutilement.

### Exemple : application fil rouge ReactLab

```text
App
├── Header (titre du site)
├── Hero (nom, métier, présentation)
├── Skills (une liste de compétences)
└── Footer (lien de contact)
```

Aujourd'hui, le contenu peut être statique. Plus tard, les compétences viendront d'un tableau, puis d'une API ; le squelette de l'interface restera compréhensible.

## 6. À retenir

- React sert à **décrire des interfaces composées de blocs**.
- JSX n'est pas du HTML autonome : il appartient au code JavaScript du projet.
- Les props viennent d'un parent ; l'état représente une donnée susceptible de changer.
- SPA, React et Vite sont trois concepts différents.
- Une bonne décomposition suit la structure et les responsabilités de l'interface.

**Démonstration :** [[01 - Fondamentaux/01 - Comprendre React/02 - Demonstration]]. Ensuite, réalise les six TP du chapitre.
