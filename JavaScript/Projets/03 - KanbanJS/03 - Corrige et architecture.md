# KanbanJS — Corrigé et architecture

**Ouvre après avoir essayé le projet.** La solution complète se trouve dans `Solution/`.

## Organisation

```text
Solution/
  index.html
  styles.css
  src/
    board.mjs       Règles métier pures
    storage.mjs     Accès localStorage et tolérance aux erreurs
    events.mjs      Bus d'événements léger
    ui.mjs          Rendu DOM sûr et interactions
    main.mjs        Composition des modules
  tests/
    board.test.mjs  Tests domaine avec node:test
```

## Principales décisions

- Les fonctions du domaine retournent des copies. Le DOM ne décide pas des transitions autorisées.
- Le module UI émet des intentions `add`, `move`, `remove` ; `main.mjs` applique les règles métier.
- L'interface propose un `<select>` accessible même lorsque le glisser-déposer n'est pas disponible.
- `localStorage` est un outil de sauvegarde local, pas un système sécurisé ni multi-utilisateur.
- Chaque action métier est testée isolément de l'interface.

## Points d'amélioration

1. Ajouter un historique d'annulation (avec une limite de mémoire).
2. Prévoir un stockage IndexedDB pour des volumes plus importants.
3. Ajouter des priorités ou échéances en réutilisant `Intl`.
4. Écrire des tests navigateur automatisés lorsque tu maîtriseras un outil adapté.

Retour : [[Projets/03 - KanbanJS/00 - Projet KanbanJS|Projet]].
