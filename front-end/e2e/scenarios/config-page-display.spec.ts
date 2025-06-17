import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { PlayerManagerFixture } from 'src/app/main-menu/player-manager/player-manager.fixture';
import { DictationFixture } from 'src/app/race/dictation/dictation.fixture';
import { createTestPlayer, deleteTestPlayer } from 'e2e/utils/playerUtils';
import { StartscreenFixture } from 'src/app/race/start-screen/start-screen.fixture';
import { RaceSettingsFixture } from 'src/app/race_settings/race-settings-form/race-settings-form.fixture';
import { FontFamilies } from 'src/global/font_families_enum';
import { VehiclesColors } from 'src/global/vehicle_colors_enum';
import { Vehicles } from 'src/global/vehicles_enum';


test.describe('Config display', () => {

    test('Access config', async ({ page }) => {
        test.setTimeout(45000);

        const createdPlayer = await createTestPlayer("Test", "Config");
        const playerId = createdPlayer.id;

        try{

        await page.goto(testUrl);

        const playerManager = new PlayerManagerFixture(page);

        await playerManager.clickConfigButtonForPlayer("Test", "Config");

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
                lineSpace: 1,
                fontFamily: FontFamilies.Arial,
                vehicleType: Vehicles.Car,
                vehicleColor:  VehiclesColors.Red,
                swapTextEntryPosition: false,
                enableTextFollow: true,
                enableOpponents: true,
                opponent1Speed: 10,
                opponent2Speed: 10,
                stopOnError: true,
                dictationContent: "Ceci est une course pour tester votre vitesse de frappe.",
                idPlayer: playerId,
                // id: 1749989916632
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
                idPlayer: playerId,
                // id: 1749989916632
            });

            // // Optionally, check a specific value
            // expect(postData.value).not.toBeUndefined();
        });

        await test.step('Play from edited config', async () => {
            await configPage.clickPlayButton();

            expect(page).toHaveURL(testUrl+"/race/"+playerId);
            const startscreen = new StartscreenFixture(page);

            await expect(startscreen.getLegendBlock()).not.toBeVisible();
            await expect(startscreen.getLegendTitle()).not.toBeVisible();
            await expect(startscreen.getStopOnErrorBlock()).not.toBeVisible();

            await startscreen.clickStartButton();

            const dictation = new DictationFixture(page);

            // await page.waitForTimeout(5000);

            const textArea = dictation.getLeftTextArea();
            await expect(textArea).toBeVisible();
            await expect(dictation.getRightTextArea()).not.toBeVisible();
            
            await expect(textArea).toBeEnabled();

            const dictationDisplay = dictation.getDictationDisplay();


            await test.step("Test no block on error", async () => {
                let wrongText = "qdsdzdazf qsdqsd";

                // Check the text area
                await page.evaluate(() => {
                const textarea = document.querySelector('textarea');
                if (textarea) {
                    textarea.style.width = '55%';
                    textarea.style.width = textarea.scrollWidth + 'px';
                }
                });
                
                await textArea.fill(wrongText);

                const value = await textArea.inputValue();
                await expect(value).toBe(wrongText);
            });


            await test.step("Test no text follow", async () => {
                const spanCount = await dictationDisplay.evaluate(el => el.querySelectorAll('span').length);
                expect(spanCount).toBe(0); // No spans should be present since text follow is disabled
            });

            await test.step("Test player alone", async () => {
                // There should be only one car-container (the player's car)
                const carContainers = page.locator('.car-container');
                await expect(carContainers).toHaveCount(1);
            });


            await test.step("correct CSS", async () => {
                await expect(textArea).toHaveCSS('font-size', '25px');
                await expect(textArea).toHaveCSS('font-family', '"Times New Roman"');
                await expect(textArea).toHaveCSS('letter-spacing', '3px');
                await expect(textArea).toHaveCSS('word-spacing', '4px');
                // await expect(textArea).toHaveCSS('line-height', '2');
                const fontSizeTextArea = await textArea.evaluate(el => parseFloat(getComputedStyle(el).fontSize));
                const lineHeightTextArea = await textArea.evaluate(el => getComputedStyle(el).lineHeight);
                expect(lineHeightTextArea).toBe(`${fontSizeTextArea * 2}px`);

                await expect(dictationDisplay).toHaveCSS('font-size', '25px');
                await expect(dictationDisplay).toHaveCSS('font-family', '"Times New Roman"');
                await expect(dictationDisplay).toHaveCSS('letter-spacing', '3px');
                await expect(dictationDisplay).toHaveCSS('word-spacing', '4px');
                // await expect(dictationDisplay).toHaveCSS('line-height', '2');
                const fontSizeDisplay = await dictationDisplay.evaluate(el => parseFloat(getComputedStyle(el).fontSize));
                const lineHeightDisplay = await dictationDisplay.evaluate(el => getComputedStyle(el).lineHeight);
                expect(lineHeightDisplay).toBe(`${fontSizeDisplay * 2}px`);
            });
        });

        } finally {
            // Cleanup: Delete the test player
            await deleteTestPlayer(playerId);
        }


            
    });
    
});