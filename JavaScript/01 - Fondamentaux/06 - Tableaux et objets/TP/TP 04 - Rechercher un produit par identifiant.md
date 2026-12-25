# TP 04 — Rechercher un produit par identifiant

> **Chapitre 06 · Atelier 4/6 · Durée indicative : 30 min · Niveau : Autonomie guidée**

## Mission

Associer tableaux, objets et boucle de recherche.

## Préparer le travail

1. Révise [[01 - Fondamentaux/06 - Tableaux et objets/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP04-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Déclare un tableau de trois produits avec `id` et `nom`.
2. Déclare `idRecherche = 2`.
3. Cherche l’objet correspondant avec `for...of` et une comparaison stricte.
4. Affiche le nom du produit trouvé ou `Produit introuvable`.
5. Teste aussi un identifiant absent.

## Critères de réussite

- [ ] id 2 → Souris.
- [ ] id 99 → Produit introuvable.
- [ ] La recherche s’arrête dès que le produit est trouvé.

## Scénarios à vérifier

- Une liste vide doit produire `Produit introuvable`.
- Comparer `"2" === 2` donne false.

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> Initialise `let trouve = null`, affecte l’objet trouvé, puis utilise `break`.

## Pour aller plus loin

Transformer la recherche en fonction `chercherParId(produits, id)`.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/06 - Tableaux et objets/Corriges/Corrige 04 - Rechercher un produit par identifiant|Corrigé du TP 04]] · [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP04-solution.js|Code exécutable]].
