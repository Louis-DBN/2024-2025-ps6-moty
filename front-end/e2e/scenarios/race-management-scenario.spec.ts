import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { MotyHeaderFixture } from 'src/app/header/moty-header/moty-header.fixture';
import { RaceManagementFixture } from 'src/app/race-management/race-management.fixture';

test.describe('Race management scenario', () => {
  test('Add and edit new race', async ({ page }) => {
    test.setTimeout(60000);

    await page.goto(testUrl);

    const header = new MotyHeaderFixture(page);
    await header.clickRaceManagement();

    await expect(page).toHaveURL(testUrl + '/race-management');

    const race = new RaceManagementFixture(page);

    // Add new dictation
    const title = 'Course Test';
    const content = 'Ceci est une dictée de test.';

    await race.fillTitle(title);
    await race.fillContent(content);
    await expect(race.getCreateButton()).toBeEnabled({ timeout: 10000 });

    // Check request and json data
    const [postRequest] = await Promise.all([
      page.waitForRequest((req) =>
        req.method() === 'POST' && req.url().includes('/api/dictations')
      ),
      race.clickCreate()
    ]);

    const postData = postRequest.postDataJSON();
    expect(postData.title).toBe(title);
    expect(postData.content).toBe(content);

    await expect(page.getByTestId('dictation-feedback')).toBeVisible();
    await expect(page.getByTestId('dictation-feedback')).toContainText('Course créée avec succès.');

    // Modify the dictation
    const newContent = 'Contenu modifié de la dictée.';
    await race.fillContent(newContent);

    const editButton = page.getByTestId('edit-button');
    await expect(editButton).toBeEnabled({ timeout: 5000 });

    // Check request and json data for PUT
    const [putRequest] = await Promise.all([
      page.waitForRequest((req) =>
        req.method() === 'PUT' && req.url().includes('/api/dictations')
      ),
      editButton.click()
    ]);

    const putData = putRequest.postDataJSON();
    expect(putData.content).toBe(newContent);

    await expect(page.getByTestId('dictation-feedback')).toBeVisible();
    await expect(page.getByTestId('dictation-feedback')).toContainText('Modifications enregistrées.');
  });
});
