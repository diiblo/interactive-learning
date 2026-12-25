---
type: recette
parcours: blazor
lot: 9
---
# Recette finale — lot 09

Les résultats ci-dessous sont **à constater dans ton environnement**. Ils ne sont pas cochés automatiquement.

| Test | Procédure | Résultat attendu | Observé |
|---|---|---|---|
| Mode statique | Ouvrir `/render-statique`, cliquer | Le compteur ne change pas sans interactivité | ☐ |
| Server interactif | Ouvrir `/render-probe`, cliquer | La valeur augmente | ☐ |
| Prérendu | Journaliser `OnInitialized` et vérifier `RendererInfo` | Deux phases distinguées si le prérendu est activé | ☐ |
| API anonyme | GET `/api/mes-temps` sans connexion | Refus / redirection | ☐ |
| IDOR | Bob tente d'ouvrir une entrée de Alice | Refus (404 ou 403) | ☐ |
| Secret client | Rechercher secrets dans `.Client` / JS / commits | Aucun secret | ☐ |
| Test bUnit | `dotnet test` | Tests d'affichage et de clic exécutés | ☐ |
| Rôles simulés | Admin/Membre dans `AdminLinkTests` | Admin voit le lien, Membre ne le voit pas | ☐ |

### Compte rendu personnel

- Version exacte du SDK :
- Version de bUnit :
- Branches/projets utilisés :
- Échecs observés et correctifs :
- Risques restant à tester (API, navigateur, déploiement) :

[[01 - Tableau de bord|Tableau de bord]] · [[02 - Programme|Programme]]
