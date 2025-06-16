import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { MotyHeaderFixture } from 'src/app/header/moty-header/moty-header.fixture';
import { RaceManagementFixture } from 'src/app/race-management/race-management.fixture';

test.describe('Gestion des courses', () => {
  test('Créer une nouvelle course', async ({ page }) => {
    // ⏱ Augmenter le timeout du test
    test.setTimeout(60000);

    // 🏁 Aller à la page d’accueil
    await page.goto(testUrl);

    // 📂 Cliquer sur "Gérer les courses" depuis le header
    const header = new MotyHeaderFixture(page);
    await header.clickRaceManagement();

    // 🧪 Vérifie que l’URL est correcte
    await expect(page).toHaveURL(testUrl + '/race-management');

    // 🧱 Instancier la fixture de la page "Gestion des courses"
    const race = new RaceManagementFixture(page);

    // 📝 Remplir le titre et le contenu
    const title = 'Course Test';
    const content = 'Ceci est une dictée de test.';

    await race.fillTitle(title);
    await race.fillContent(content);

    // ⏳ Attendre que le bouton soit activé (important pour fiabilité)
    await expect(race.getCreateButton()).toBeEnabled({ timeout: 10000 });

    // ✅ Cliquer sur "Créer une course"
    await race.clickCreate();

    // 👀 Vérifier que la course apparaît dans la liste
    await expect(page.getByText('Course créée avec succès.')).toBeVisible();

  });
});
