# QCM — Chapitre 25

**Cours :** [[25 - Architecture fullstack et Server Functions]]

> [!tip] Mode Obsidian
> Format Markdown natif : coche une réponse avant d’ouvrir la section corrigée. Les réponses sont aussi disponibles sous forme de blocs callout pliables `> [!answer]-` pour rester utilisables sans plugin particulier.

### Question 1
Une Server Function s’exécute où ?

- [ ] A. Sur le serveur
- [ ] B. Dans le CSS
- [ ] C. Toujours dans SQLite

> [!answer]- Correction 1
> **A. Sur le serveur** — Le corps est exécuté côté serveur.

### Question 2
Une interface peut-elle authentifier seule ?

- [ ] A. Oui
- [ ] B. Non
- [ ] C. Si elle cache le bouton

> [!answer]- Correction 2
> **B. Non** — Les requêtes peuvent contourner l’interface.

### Question 3
Quel type exprime une erreur de fonction serveur ?

- [ ] A. ServerFnError
- [ ] B. String uniquement
- [ ] C. Routable

> [!answer]- Correction 3
> **A. ServerFnError** — Le résultat peut encapsuler ServerFnError.

### Question 4
Les secrets doivent-ils être envoyés au navigateur ?

- [ ] A. Oui
- [ ] B. Non
- [ ] C. Uniquement au chargement

> [!answer]- Correction 4
> **B. Non** — Ils restent côté serveur.

### Question 5
Une fonction métier pure se teste avec…

- [ ] A. cargo test
- [ ] B. un screenshot seul
- [ ] C. un commentaire

> [!answer]- Correction 5
> **A. cargo test** — Le test de logique ne dépend pas de l’interface.

### Question 6
Pourquoi distinguer DTO et modèle SQL ?

- [ ] A. Limiter les données exposées
- [ ] B. Éviter cargo
- [ ] C. Supprimer le serveur

> [!answer]- Correction 6
> **A. Limiter les données exposées** — Un DTO ne publie que le contrat autorisé.

**Suite :** [[Correspondances Chapitre 25]] · [[25 - Index des TP]]
