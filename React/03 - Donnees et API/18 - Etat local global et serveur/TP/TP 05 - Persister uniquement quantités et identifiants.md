# TP 18.05 — Persister uniquement quantités et identifiants

**Niveau :** Cas limite · **Temps indicatif :** 20 à 45 min · **À réaliser avant d'ouvrir le corrigé**.

## Situation

Tu développes **ShopFlow** ou un atelier isolé dans ta copie de ReactLab V5.

## Mission

Sauvegarde le panier dans `localStorage`, recharge-le et ignore les données corrompues. Ne stocke ni email ni adresse.

## Point de départ

Clé locale : `shopflow-panier` ; teste avec JSON invalide.

## Travail à effectuer

1. Reformule la règle à respecter et note les entrées attendues.
2. Implémente la fonctionnalité dans un composant ou un module adapté.
3. Lance l'application ou le test, puis provoque volontairement un cas invalide.
4. Explique pourquoi le résultat est correct et note une difficulté rencontrée.

## Validation

- [ ] Un JSON invalide ne casse pas l’application, et seuls les ids et quantités persistent.
- [ ] J'ai vérifié au moins un cas incorrect, vide ou extrême.
- [ ] Je sais expliquer où est la source de vérité et quelles valeurs ne doivent pas être stockées en double.
- [ ] Aucun bouton n'annonce un succès sans résultat confirmé.

## Coup de pouce

Retour au [[03 - Donnees et API/18 - Etat local global et serveur/01 - Cours|cours]]. Si le sujet concerne l’API, vérifie la réponse réseau dans les outils de développement.

## Corrigé

[[03 - Donnees et API/18 - Etat local global et serveur/Corriges/Corrige 05 - Persister uniquement quantités et identifiants|Consulter uniquement après ma tentative]]
