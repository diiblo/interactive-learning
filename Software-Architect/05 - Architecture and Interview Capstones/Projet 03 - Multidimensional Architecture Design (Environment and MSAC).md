# Projet 03 — Multidimensional Architecture Design (Environment and MSAC)

> [!tip] Jalon de synthèse M3
> Mobilise les **Modules M1 à M3** (Ch. 1 à 7 : talents innés, Environment Construction, MSAC, couplage/cohésion, trade-offs).

## Cas pratique
Une entreprise de logistique (équipe de 12 développeurs) veut refondre son système de suivi de colis (base partagée monolithique qui provoque des pannes lors des pics de fin d'année).

## Livrables attendus
1. **Environment Construction** : 4 vues clés + 5 NFR critiques + suppression du couplage via base de données partagée.
2. **Construction structurelle (MSAC)** : choix argumenté de granularité (monolithe modulaire ou 3–4 services ciblés, pas 20 microservices) + découplage asynchrone des notifications clients.
3. **ADR de Trade-offs** comparant 2 options crédibles et leurs conséquences.

- [ ] Frontières de données et contrats d'interface définis
- [ ] Granularité adaptée à une équipe de 12 développeurs
- [ ] ADR avec trade-offs explicites rédigé
