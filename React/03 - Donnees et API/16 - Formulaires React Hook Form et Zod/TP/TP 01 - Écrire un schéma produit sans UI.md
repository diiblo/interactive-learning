# TP 16.01 — Écrire un schéma produit sans UI

**Niveau :** Découverte · **Temps indicatif :** 20 à 45 min · **À réaliser avant d'ouvrir le corrigé**.

## Situation

Tu développes **ShopFlow** ou un atelier isolé dans ta copie de ReactLab V5.

## Mission

Écris un schéma Zod `nom`, `categorie`, `prix` et `stock`. Refuse un nom trop court, un prix nul et un stock négatif. Teste trois entrées avec `safeParse`.

## Point de départ

Un catalogue contient { nom: "Stylo", categorie: "Bureau", prix: 1.5, stock: 20 }.

## Travail à effectuer

1. Reformule la règle à respecter et note les entrées attendues.
2. Implémente la fonctionnalité dans un composant ou un module adapté.
3. Lance l'application ou le test, puis provoque volontairement un cas invalide.
4. Explique pourquoi le résultat est correct et note une difficulté rencontrée.

## Validation

- [ ] Les trois validations retournent vrai, faux, faux.
- [ ] J'ai vérifié au moins un cas incorrect, vide ou extrême.
- [ ] Je sais expliquer où est la source de vérité et quelles valeurs ne doivent pas être stockées en double.
- [ ] Aucun bouton n'annonce un succès sans résultat confirmé.

## Coup de pouce

Retour au [[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/01 - Cours|cours]]. Si le sujet concerne l’API, vérifie la réponse réseau dans les outils de développement.

## Corrigé

[[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/Corriges/Corrige 01 - Écrire un schéma produit sans UI|Consulter uniquement après ma tentative]]
