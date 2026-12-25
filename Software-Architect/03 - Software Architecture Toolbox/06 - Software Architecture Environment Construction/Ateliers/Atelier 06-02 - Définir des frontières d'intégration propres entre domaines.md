# Atelier 06-02 — Définir des frontières d'intégration propres entre domaines

### Situation
Trois équipes (Catalogue, Commandes, Facturation) accèdent toutes directement en lecture/écriture aux tables de la même base de données monolithique. Chaque changement de schéma casse les autres équipes.

### Ta mission
Explique le défaut structurel de cet environnement et propose **2 principes d'intégration** (Chapitre 6) pour restaurer l'autonomie des équipes.

<details>
<summary>Indice 1</summary>
Le partage direct de base de données crée un couplage fort invisible ; privilégier la propriété exclusive des données + contrats d'interface versionnés.
</details>
