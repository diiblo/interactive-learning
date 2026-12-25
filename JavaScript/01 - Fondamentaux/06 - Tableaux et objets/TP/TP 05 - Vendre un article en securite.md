# TP 05 — Vendre un article en securite

> **Chapitre 06 · Atelier 5/6 · Durée indicative : 35 min · Niveau : Approfondissement**

## Mission

Mettre à jour un objet sans stock négatif.

## Préparer le travail

1. Révise [[01 - Fondamentaux/06 - Tableaux et objets/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP05-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Crée un tableau de produits avec identifiant, nom, stock.
2. Écris `vendreProduit(produits, id, quantite)`.
3. Retourne `false` si l’article n’existe pas, si la quantité est invalide ou si le stock est insuffisant.
4. Sinon diminue le stock et retourne `true`.
5. Simule une vente valide puis une vente impossible.

## Critères de réussite

- [ ] Une vente de 2 sur 5 réussit et laisse 3 en stock.
- [ ] Une vente de 4 ensuite est refusée et laisse 3 en stock.
- [ ] Un identifiant absent ne modifie rien.

## Scénarios à vérifier

- quantité 0 → refus.
- quantité 1.5 → refus.

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> Vérifie `Number.isInteger(quantite)` puis recherche l’article ; ne décrémente qu’après toutes les vérifications.

## Pour aller plus loin

Faire retourner la quantité restante en cas de réussite.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/06 - Tableaux et objets/Corriges/Corrige 05 - Vendre un article en securite|Corrigé du TP 05]] · [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP05-solution.js|Code exécutable]].
