# Corrigé du TP 02 — Découper une maquette en composants

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/01 - Comprendre React/TP/TP 02 - Découper une maquette en composants|retour à l’énoncé]].

## Solution de référence

```text
App
├── Header (logo)
├── SearchForm (ville de départ, destination, action)
├── ResultsList (organisation des résultats)
│   ├── ResultCard (trajet, date, prix)
│   ├── ResultCard
│   └── ResultCard
└── Footer (contact)
```

`ResultCard` reçoit des données différentes pour chaque trajet. `ResultsList` se charge de parcourir les résultats ; les cartes ne stockent pas nécessairement leurs propres copies des données.

## Pourquoi cette solution ?

L’arbre évite de créer trois composants différents pour des cartes identiques, ce qui faciliterait leur maintenance.

## Test et variante

Si un quatrième résultat arrive, on crée une quatrième instance de `ResultCard`, pas un nouveau type de composant.

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.
