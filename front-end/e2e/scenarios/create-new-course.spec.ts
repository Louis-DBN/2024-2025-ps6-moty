import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { MotyHeaderFixture } from 'src/app/header/moty-header/moty-header.fixture';
import { RaceManagementFixture } from 'src/app/race-management/race-management.fixture';

test.describe('Race management scenario', () => {
  test('Add new race', async ({ page }) => {
    test.setTimeout(60000);

    await page.goto(testUrl);

    const header = new MotyHeaderFixture(page);
    await header.clickRaceManagement();

    await expect(page).toHaveURL(testUrl + '/race-management');

    const race = new RaceManagementFixture(page);

    const title = 'Course Test';
    const content = 'Ceci est une dictée de test.';

    await race.fillTitle(title);
    await race.fillContent(content);

    await expect(race.getCreateButton()).toBeEnabled({ timeout: 10000 });

    await race.clickCreate();

    await expect(page.getByText('Course créée avec succès.')).toBeVisible();

  });
});
