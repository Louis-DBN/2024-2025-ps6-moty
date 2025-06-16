import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { PlayerManagerFixture } from 'src/app/main-menu/player-manager/player-manager.fixture';

test.describe('Player manager scenario', () => {

  test('Create player', async ({ page }) => {
    await page.goto(testUrl);

    const playerManager = new PlayerManagerFixture(page);

    await playerManager.getFirstNameInput().fill("Clémence");
    await playerManager.getLastNameInput().fill("Marti");
    await playerManager.getDateOfBirthInput().fill("2017-05-18");
    await playerManager.getDisabilityInput().fill("dyslexie");

    await playerManager.clickSubmitButton();
  });

  test('Edit player', async ({ page }) => {
    await page.goto(testUrl);

    const playerManager = new PlayerManagerFixture(page);

    await playerManager.getFirstNameInput().fill("Baptiste");
    await playerManager.clickCancelButton();

    // Edit the player
    await playerManager.getLastNameInput().fill("Martin");
    await playerManager.getDateOfBirthInput().fill("2015-05-18");

    await playerManager.clickSubmitButton();
  });

});