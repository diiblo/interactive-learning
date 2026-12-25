# TP 03 — Creer un objet produit

> **Chapitre 06 · Atelier 3/6 · Durée indicative : 25 min · Niveau : Consolidation**

## Mission

Décrire une entité avec plusieurs propriétés.

## Préparer le travail

1. Révise [[01 - Fondamentaux/06 - Tableaux et objets/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP03-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Crée `produit = { id: 1, nom: "Clavier", prix: 49.9, stock: 3 }`.
2. Réduis le stock de 1 après une vente.
3. Affiche le nom, le prix et le stock restant.
4. Ajoute la propriété `categorie = "Informatique"`.

## Critères de réussite

- [ ] Le stock passe de 3 à 2.
- [ ] La catégorie est enregistrée dans l’objet.

## Scénarios à vérifier

- `produit.nom` doit donner `Clavier`.
- `produit["stock"]` doit donner 2.

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> Utilise `produit.stock -= 1` pour la vente ; `produit.categorie = ...` ajoute une propriété.

## Pour aller plus loin

Refuser une vente lorsque le stock est nul.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/06 - Tableaux et objets/Corriges/Corrige 03 - Creer un objet produit|Corrigé du TP 03]] · [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP03-solution.js|Code exécutable]].
