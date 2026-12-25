# TP 16.05 — Préserver les saisies après une erreur API

**Niveau :** Cas limite · **Temps indicatif :** 20 à 45 min · **À réaliser avant d'ouvrir le corrigé**.

## Situation

Tu développes **ShopFlow** ou un atelier isolé dans ta copie de ReactLab V5.

## Mission

Écris `envoyer` appelé par `handleSubmit`. L’API peut refuser ou tomber en panne. Affiche succès/erreur et efface les champs uniquement après succès.

## Point de départ

La fonction `creerProduit(data)` renvoie une promesse et lève une erreur sur un statut HTTP non réussi.

## Travail à effectuer

1. Reformule la règle à respecter et note les entrées attendues.
2. Implémente la fonctionnalité dans un composant ou un module adapté.
3. Lance l'application ou le test, puis provoque volontairement un cas invalide.
4. Explique pourquoi le résultat est correct et note une difficulté rencontrée.

## Validation

- [ ] Un échec conserve les champs et le message ne prétend pas que la création a réussi.
- [ ] J'ai vérifié au moins un cas incorrect, vide ou extrême.
- [ ] Je sais expliquer où est la source de vérité et quelles valeurs ne doivent pas être stockées en double.
- [ ] Aucun bouton n'annonce un succès sans résultat confirmé.

## Coup de pouce

Retour au [[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/01 - Cours|cours]]. Si le sujet concerne l’API, vérifie la réponse réseau dans les outils de développement.

## Corrigé

[[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/Corriges/Corrige 05 - Préserver les saisies après une erreur API|Consulter uniquement après ma tentative]]
