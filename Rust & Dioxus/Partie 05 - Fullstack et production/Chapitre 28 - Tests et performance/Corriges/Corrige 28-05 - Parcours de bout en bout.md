# Corrigé 28-05 — Parcours de bout en bout

**Énoncé :** [[TP 28-05 - Parcours de bout en bout]] · **Cours :** [[28 - Tests, debogage et performance]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : définir et automatiser un parcours web StudyFlow : créer une tâche, vérifier sa présence, rafraîchir.

## Proposition

// Pseudo-code Playwright TypeScript adapté aux sélecteurs de ton application :
// test('persistance', async ({ page }) => {
//   await page.goto('http://localhost:8080');
//   await page.getByRole('textbox', { name: 'Titre' }).fill('Revoir ownership');
//   await page.getByRole('button', { name: 'Ajouter' }).click();
//   await expect(page.getByText('Revoir ownership')).toBeVisible();
//   await page.reload();
//   await expect(page.getByText('Revoir ownership')).toBeVisible();
// });

## Vérification
- Reprendre le critère : Sélecteurs stables ; aucun test ne dépend de délais fixes ; état nettoyé après test.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[28 - Index des TP]].
