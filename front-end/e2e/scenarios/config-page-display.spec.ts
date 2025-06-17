import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { PlayerManagerFixture } from 'src/app/main-menu/player-manager/player-manager.fixture';
import { DictationFixture } from 'src/app/race/dictation/dictation.fixture';
import { StartscreenFixture } from 'src/app/race/start-screen/start-screen.fixture';
import { RaceSettingsFixture } from 'src/app/race_settings/race-settings-form/race-settings-form.fixture';
import { FontFamilies } from 'src/global/font_families_enum';
import { VehiclesColors } from 'src/global/vehicle_colors_enum';
import { Vehicles } from 'src/global/vehicles_enum';


test.describe('Config display', () => {

    test('Access config', async ({ page }) => {
        await page.goto(testUrl);

        const playerManager = new PlayerManagerFixture(page);

        await playerManager.clickConfigButtonForPlayer("Bastien", "Dupont");

        expect(page).toHaveURL(testUrl+"/race-settings");

        const configPage = new RaceSettingsFixture(page);

        await test.step('Save config sends correct data', async () => {
            const saveConfirm = page.getByText('Paramètres sauvegardés !');
            await expect(saveConfirm).not.toBeVisible();

            // Start waiting for the request before clicking
            const [request] = await Promise.all([
                page.waitForRequest(req =>
                    req.url().includes('/settings') && req.method() === 'PUT'
                ),
                configPage.clickSaveButton(),
            ]);

            await expect(saveConfirm).toBeVisible();

            const postData = request.postDataJSON();

            expect(postData).toMatchObject({
                fontSize: 30,
                fontSpace: 1,
                wordSpace: 1,
                lineSpace: 1.2,
                fontFamily: FontFamilies.ComicSansMS,
                vehicleType: Vehicles.Car,
                vehicleColor:  VehiclesColors.Purple,
                swapTextEntryPosition: false,
                enableTextFollow: true,
                enableOpponents: true,
                opponent1Speed: 14,
                opponent2Speed: 10,
                stopOnError: true,
                dictationContent: "Le chat gris dort sur le coussin rouge près de la fenêtre ouverte.",
                idPlayer: 1749989845438,
                id: 1749989916632
            });

            // // Optionally, check a specific value
            // expect(postData.value).not.toBeUndefined();
        });

        await test.step('Edit config values', async () => {
            await configPage.fontSizeInput().fill("25");
            await configPage.fontSpaceInput().fill("3");
            await configPage.wordSpaceInput().fill("4");
            await configPage.lineSpaceInput().fill("2");
            await configPage.fontFamilyInput().selectOption(FontFamilies.TimesNewRoman);
            await configPage.swapTextEntryPositionInput().selectOption("Gauche");
            await configPage.enableTextFollowInput().uncheck();
            await configPage.enableOpponentsInput().uncheck();
            await configPage.opponent1SpeedInput().fill("20");
            await configPage.opponent2SpeedInput().fill("18");
            await configPage.stopOnErrorInput().uncheck();
        });

        await test.step('Change color', async () => {
            await configPage.clickVehicleColorButton(VehiclesColors.LightBrown);  //getByRole('button').fill('#9C27B0');
        });

        let testText = "Ceci est un test";

        await test.step('Change race text', async () => {
            const textInput = configPage.dictationContentInput();
            await textInput.fill(testText);
            await expect(textInput).toHaveValue(testText);
        });

        await test.step('Save edited config sends correct data', async () => {
            const saveConfirm = page.getByText('Paramètres sauvegardés !');
            await expect(saveConfirm).not.toBeVisible();

            // Start waiting for the request before clicking
            const [request] = await Promise.all([
                page.waitForRequest(req =>
                    req.url().includes('/settings') && req.method() === 'PUT'
                ),
                configPage.clickSaveButton(),
            ]);

            await expect(saveConfirm).toBeVisible();

            const postData = request.postDataJSON();

            expect(postData).toMatchObject({
                fontSize: 25,
                fontSpace: 3,
                wordSpace: 4,
                lineSpace: 2,
                fontFamily: FontFamilies.TimesNewRoman,
                vehicleType: Vehicles.Car,
                vehicleColor: VehiclesColors.LightBrown,
                swapTextEntryPosition: true,
                enableTextFollow: false,
                enableOpponents: false,
                opponent1Speed: 20,
                opponent2Speed: 18,
                stopOnError: false,
                dictationContent: testText,
                idPlayer: 1749989845438,
                id: 1749989916632
            });

            // // Optionally, check a specific value
            // expect(postData.value).not.toBeUndefined();
        });

        await test.step('Play from edited config', async () => {
            await configPage.clickPlayButton();

            expect(page).toHaveURL(testUrl+"/race/1749989845438");
            const startscreen = new StartscreenFixture(page);

            await expect(startscreen.getLegendBlock()).not.toBeVisible();
            await expect(startscreen.getLegendTitle()).not.toBeVisible();
            await expect(startscreen.getStopOnErrorBlock()).not.toBeVisible();

            await startscreen.clickStartButton();

            const dictation = new DictationFixture(page);

            await page.waitForTimeout(5000);

            const textArea = dictation.getLeftTextArea();

            await expect(dictation.getRightTextArea()).not.toBeVisible();
            await expect(textArea).toBeVisible();

            const dictationDisplay = dictation.getDictationDisplay();

            await test.step("Test no block on error", async () => {
                let wrongText = "qdsdzdazf qsdqsd";

                await textArea.fill(wrongText);

                await textArea.getAttribute('value').then(value => {
                    expect(value).toBe(wrongText);
                });
            });

            await test.step("Test no text follow", async () => {

            });

            await test.step("correct CSS", async () => {
                await expect(textArea).toHaveCSS('font-size', '25px');
                await expect(textArea).toHaveCSS('font-family', 'Times New Roman, Times, serif');
                await expect(textArea).toHaveCSS('letter-spacing', '3px');
                await expect(textArea).toHaveCSS('word-spacing', '4px');
                await expect(textArea).toHaveCSS('line-height', '2');
                await expect(dictationDisplay).toHaveCSS('font-size', '25px');
                await expect(dictationDisplay).toHaveCSS('font-family', 'Times New Roman, Times, serif');
                await expect(dictationDisplay).toHaveCSS('letter-spacing', '3px');
                await expect(dictationDisplay).toHaveCSS('word-spacing', '4px');
                await expect(dictationDisplay).toHaveCSS('line-height', '2');
            });
            

            
        });
        
    });

});