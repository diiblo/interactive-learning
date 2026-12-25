# Atelier 07-03 — Formaliser un tableau de Trade-offs entre 2 architectures

### Situation
Tu hésites entre une **synchronisation temps réel (API REST)** et une **propagation asynchrone par événements (Broker)** pour mettre à jour un moteur de recherche produit.

### Ta mission
Compare les deux options sur 4 critères : fraîcheur des données, résilience aux pannes, complexité opérationnelle et couplage temporel.

<details>
<summary>Indice 1</summary>
REST = simple et immédiat mais couplé temporellement ; Événements = résilient et découplé mais cohérence éventuelle et infra broker à opérer.
</details>
