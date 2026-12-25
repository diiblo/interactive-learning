# QCM — Chapitre 26

**Cours :** [[26 - SQLite, SQLx et CRUD fullstack]]

> [!tip] Mode Obsidian
> Format Markdown natif : coche une réponse avant d’ouvrir la section corrigée. Les réponses sont aussi disponibles sous forme de blocs callout pliables `> [!answer]-` pour rester utilisables sans plugin particulier.

### Question 1
Quel outil fournit le pool SQLite async ?

- [ ] A. SQLx
- [ ] B. Router
- [ ] C. RSX

> [!answer]- Correction 1
> **A. SQLx** — SQLx fournit SqlitePool.

### Question 2
La clé primaire sert à…

- [ ] A. Identifier une ligne
- [ ] B. Décorer l’UI
- [ ] C. Chiffrer le mot de passe

> [!answer]- Correction 2
> **A. Identifier une ligne** — L’identifiant est stable et unique.

### Question 3
Pourquoi utiliser `.bind()` ?

- [ ] A. Paramétrer les données
- [ ] B. Activer le CSS
- [ ] C. Créer une session

> [!answer]- Correction 3
> **A. Paramétrer les données** — Il évite la concaténation SQL de l’entrée.

### Question 4
Quel filtre protège une note privée ?

- [ ] A. id et owner_id
- [ ] B. title seul
- [ ] C. aucun WHERE

> [!answer]- Correction 4
> **A. id et owner_id** — Vérifier l’objet et le propriétaire.

### Question 5
`rows_affected() == 0` signifie…

- [ ] A. Aucune ligne touchée
- [ ] B. Succès certain
- [ ] C. Deux doublons

> [!answer]- Correction 5
> **A. Aucune ligne touchée** — L’objet peut manquer ou ne pas appartenir au compte.

### Question 6
Une transaction regroupe…

- [ ] A. Des écritures atomiques
- [ ] B. Des couleurs
- [ ] C. Des routes

> [!answer]- Correction 6
> **A. Des écritures atomiques** — Les écritures doivent réussir ensemble.

**Suite :** [[Correspondances Chapitre 26]] · [[26 - Index des TP]]
