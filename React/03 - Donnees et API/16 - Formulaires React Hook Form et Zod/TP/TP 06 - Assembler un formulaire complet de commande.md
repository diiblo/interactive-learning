# TP 16.06 — Assembler un formulaire complet de commande

**Niveau :** Intégration · **Temps indicatif :** 20 à 45 min · **À réaliser avant d'ouvrir le corrigé**.

## Situation

Tu développes **ShopFlow** ou un atelier isolé dans ta copie de ReactLab V5.

## Mission

Construis un formulaire `nom`, `email`, `adresse`, `confirmation` avec Zod et RHF. Gère l’envoi, le message d’erreur, le bouton en cours et le succès.

## Point de départ

Base-toi sur `Projets/02 - ShopFlow/Code/src/components/CheckoutForm.tsx` et son endpoint `POST /api/orders`.

## Travail à effectuer

1. Reformule la règle à respecter et note les entrées attendues.
2. Implémente la fonctionnalité dans un composant ou un module adapté.
3. Lance l'application ou le test, puis provoque volontairement un cas invalide.
4. Explique pourquoi le résultat est correct et note une difficulté rencontrée.

## Validation

- [ ] Une commande invalide n’appelle pas l’API ; en cas d’échec, les champs et le panier sont conservés.
- [ ] J'ai vérifié au moins un cas incorrect, vide ou extrême.
- [ ] Je sais expliquer où est la source de vérité et quelles valeurs ne doivent pas être stockées en double.
- [ ] Aucun bouton n'annonce un succès sans résultat confirmé.

## Coup de pouce

Retour au [[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/01 - Cours|cours]]. Si le sujet concerne l’API, vérifie la réponse réseau dans les outils de développement.

## Corrigé

[[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/Corriges/Corrige 06 - Assembler un formulaire complet de commande|Consulter uniquement après ma tentative]]
