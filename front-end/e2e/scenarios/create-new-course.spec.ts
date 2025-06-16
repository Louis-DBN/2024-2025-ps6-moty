import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { MotyHeaderFixture } from 'src/app/header/moty-header/moty-header.fixture';
import { RaceManagementFixture } from 'src/app/race-management/race-management.fixture';

test.describe('Gestion des courses', () => {
  test('Créer et enregistrer une course', async ({ page }) => {
    test.setTimeout(60000);

    // 🏁 Aller à la page d’accueil
    await page.goto(testUrl);

    // 📂 Accéder à la page "Gérer les courses"
    const header = new MotyHeaderFixture(page);
    await header.clickRaceManagement();
    await expect(page).toHaveURL(testUrl + '/race-management');

    // 🧱 Instancier la fixture de la page
    const race = new RaceManagementFixture(page);

    // 📝 Création d’une nouvelle course
    const title = 'Course Test';
    const content = 'Ceci est une dictée de test.';

    await race.fillTitle(title);
    await race.fillContent(content);
    await expect(race.getCreateButton()).toBeEnabled({ timeout: 10000 });
    await race.clickCreate();

    // ✅ Vérifier que la course a été créée avec succès
    await expect(page.getByTestId('dictation-feedback')).toBeVisible();
    await expect(page.getByTestId('dictation-feedback')).toContainText('Course créée avec succès.');

    // ✏️ Modifier le contenu de la dictée
    const newContent = 'Contenu modifié de la dictée.';
    await race.fillContent(newContent);

    // 💾 Enregistrer les modifications
    const editButton = page.getByTestId('edit-button');
    await expect(editButton).toBeEnabled({ timeout: 5000 });
    await editButton.click();

    // ✅ Vérifier que la modification est bien prise en compte
    await expect(page.getByTestId('dictation-feedback')).toBeVisible();
    await expect(page.getByTestId('dictation-feedback')).toContainText('Modifications enregistrées.');
  });
});
