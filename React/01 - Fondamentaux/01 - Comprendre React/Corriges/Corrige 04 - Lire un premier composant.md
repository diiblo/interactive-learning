# Corrigé du TP 04 — Lire un premier composant

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/01 - Comprendre React/TP/TP 04 - Lire un premier composant|retour à l’énoncé]].

## Solution de référence

Le composant s’appelle `Accueil`. Il affiche : **Bienvenue à Lyon**. `{ville}` insère la valeur de la variable.

Une modification possible :

```jsx
function Accueil() {
  const ville = 'Paris';
  return <h2>J’apprends React à {ville}</h2>;
}
```

## Pourquoi cette solution ?

Les accolades ne sont pas des caractères affichés ; elles délimitent la valeur à interpoler. Le résultat n’a pas de `<script>` visible.

## Test et variante

Si `ville` vaut `Marseille`, le navigateur affichera « J’apprends React à Marseille ».

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.
