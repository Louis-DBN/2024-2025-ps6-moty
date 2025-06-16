import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { MotyHeaderFixture } from 'src/app/header/moty-header/moty-header.fixture';
import { RaceManagementFixture } from 'src/app/race-management/race-management.fixture';

test.describe('Gestion des courses', () => {
  test('Créer et enregistrer une course avec vérification des requêtes', async ({ page }) => {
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

    // 🚀 Intercepter la requête POST déclenchée par le clic
    const [postRequest] = await Promise.all([
      page.waitForRequest((req) =>
        req.method() === 'POST' && req.url().includes('/api/dictations')
      ),
      race.clickCreate()
    ]);

    // ✅ Vérifie les données envoyées
    const postData = postRequest.postDataJSON();
    expect(postData.title).toBe(title);
    expect(postData.content).toBe(content);

    // ✅ Vérifie le message de création
    await expect(page.getByTestId('dictation-feedback')).toBeVisible();
    await expect(page.getByTestId('dictation-feedback')).toContainText('Course créée avec succès.');

    // ✏️ Modification du contenu
    const newContent = 'Contenu modifié de la dictée.';
    await race.fillContent(newContent);

    // 💾 Interception de la requête PUT
    const editButton = page.getByTestId('edit-button');
    await expect(editButton).toBeEnabled({ timeout: 5000 });

    const [putRequest] = await Promise.all([
      page.waitForRequest((req) =>
        req.method() === 'PUT' && req.url().includes('/api/dictations')
      ),
      editButton.click()
    ]);

    const putData = putRequest.postDataJSON();
    expect(putData.content).toBe(newContent);

    // ✅ Vérifie le message de modification
    await expect(page.getByTestId('dictation-feedback')).toBeVisible();
    await expect(page.getByTestId('dictation-feedback')).toContainText('Modifications enregistrées.');
  });
});
