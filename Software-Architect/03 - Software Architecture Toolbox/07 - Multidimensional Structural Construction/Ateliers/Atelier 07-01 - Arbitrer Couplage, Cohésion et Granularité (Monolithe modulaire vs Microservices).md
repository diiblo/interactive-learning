# Atelier 07-01 — Arbitrer Couplage, Cohésion et Granularité (Monolithe modulaire vs Microservices)

### Situation
Une startup de **6 développeurs** lance son premier produit et veut découper l'application en **18 microservices** dès le premier mois « pour être scalable comme Netflix ».

### Ta mission
1. Analyse ce choix sous l'angle de la **construction structurelle** (couplage distribué, complexité opérationnelle, cohésion métier).
2. Propose une architecture plus adaptée (ex. **monolithe modulaire** à frontières strictes) et précise le signal qui justifierait plus tard d'extraire un service.

<details>
<summary>Indice 1</summary>
18 microservices pour 6 développeurs = 3 services par personne à déployer, monitorer et débugger en réseau !
</details>
