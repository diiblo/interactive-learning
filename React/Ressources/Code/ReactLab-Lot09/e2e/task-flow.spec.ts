import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name:'Réinitialiser les données' }).click();
});

test('le titre et le formulaire sont visibles', async ({ page }) => {
  await expect(page.getByRole('heading', { name:'React Quality Lab' })).toBeVisible();
  await expect(page.getByRole('textbox', { name:'Nouvelle tâche' })).toBeVisible();
});

test('une tâche peut être créée, filtrée et terminée', async ({ page }) => {
  await page.getByRole('textbox', { name:'Nouvelle tâche' }).fill('Corriger les contrastes');
  await page.getByRole('button', { name:'Ajouter' }).click();
  await page.getByRole('searchbox', { name:'Rechercher une tâche' }).fill('contrast');
  const checkbox = page.getByRole('checkbox', { name:'Terminer Corriger les contrastes' });
  await expect(checkbox).toBeVisible();
  await checkbox.check();
  await expect(checkbox).toBeChecked();
});

test('une tâche reste après actualisation', async ({ page }) => {
  await page.getByRole('textbox', { name:'Nouvelle tâche' }).fill('Conserver mon brouillon');
  await page.getByRole('button', { name:'Ajouter' }).click();
  await expect(page.getByText('Conserver mon brouillon')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Conserver mon brouillon')).toBeVisible();
});

test('le lien d’évitement fonctionne au clavier', async ({ page }) => {
  await page.keyboard.press('Tab');
  const link = page.getByRole('link', { name:'Aller au contenu' });
  await expect(link).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#contenu$/);
});

test('l’interface est utilisable en largeur mobile', async ({ page }) => {
  await page.setViewportSize({ width:390, height:844 });
  await expect(page.getByRole('heading', { name:'Tableau des tâches' })).toBeVisible();
  await expect(page.getByRole('button', { name:'Ajouter' })).toBeVisible();
});

test('ne présente pas de violations automatisées axe détectées', async ({ page }) => {
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
