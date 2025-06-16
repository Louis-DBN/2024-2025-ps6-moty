import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { MotyHeaderFixture } from 'src/app/header/moty-header/moty-header.fixture';
import { PlayerManagerFixture } from 'src/app/main-menu/player-manager/player-manager.fixture';
import { RaceSettingsFixture } from 'src/app/race_settings/race-settings-form/race-settings-form.fixture';


test.describe('Config display', () => {

    test('Access config', async ({ page }) => {
        await page.goto(testUrl);

        const playerManager = new PlayerManagerFixture(page);

        await playerManager.clickConfigButtonForPlayer("Bastien", "Dupont");

        expect(page).toHaveURL(testUrl+"/race-settings");

        const configPage = new RaceSettingsFixture(page);

        await test.step('Save config', async () => {
            const saveConfirm = page.getByText('Paramètres sauvegardés !');
            await expect(saveConfirm).not.toBeVisible();

            await configPage.clickSaveButton();

            await expect(saveConfirm).toBeVisible();
        });

        await test.step('Play from config', async () => {
            await configPage.clickPlayButton();

            expect(page).toHaveURL(testUrl+"/race/1749989845438");
        });
        
    });

});