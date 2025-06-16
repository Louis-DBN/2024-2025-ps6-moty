import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { PlayerManagerFixture } from 'src/app/main-menu/player-manager/player-manager.fixture';

test.describe('Player manager scenario', () => {

    test('Create player', async ({ page }) => {
        await page.goto(testUrl);

        const playerManager = new PlayerManagerFixture(page);
        
        // Create a new player
        await playerManager.getFirstNameInput().fill("Clémence");
        await playerManager.getLastNameInput().fill("Marti");
        await playerManager.getDateOfBirthInput().fill("2017-05-18");
        await playerManager.getDisabilityInput().fill("dyslexie");

        await playerManager.clickSubmitButton();
    });

    test('Edit player', async ({ page }) => {
        await page.goto(testUrl);

        const playerManager = new PlayerManagerFixture(page);

        // Fake the edit of a player
        await playerManager.clickEditButtonForPlayer("Clémence", "Marti");
        await playerManager.getFirstNameInput().fill("Baptiste");
        await playerManager.clickCancelButton();

        await expect(playerManager.getFirstNameInput()).toHaveValue("");

        // Edit the player
        await playerManager.clickEditButtonForPlayer("Clémence", "Marti");
        await playerManager.getLastNameInput().fill("Martin");
        await playerManager.getDateOfBirthInput().fill("2015-05-18");

        await playerManager.clickSubmitButton();

        await expect(playerManager.getPlayerListItem("Clémence", "Martin")).toBeVisible();
    });
  
    test('Delete player', async ({ page }) => {
        await page.goto(testUrl);

        const playerManager = new PlayerManagerFixture(page);

        // Delete the player
        page.once('dialog', async (dialog) => {
            expect(dialog.type()).toBe('confirm');
            await dialog.accept();
        });
        await playerManager.clickDeleteButtonForPlayer("Clémence", "Martin");

        const playerListItem = playerManager.getPlayerListItem("Clémence", "Martin");
        await expect(playerListItem).toHaveCount(0);
    });
});