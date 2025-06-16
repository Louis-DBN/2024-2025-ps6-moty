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

        const [request] = await Promise.all([
            page.waitForRequest((req) => 
                req.method() === 'POST' && req.url().includes('/api/players')
            ),
            playerManager.clickSubmitButton(),
        ]);

        // Check that the request was made with the correct data
        expect(request.method()).toBe('POST');

        const postData = JSON.parse(request.postData() || '{}');
        expect(postData.firstName).toBe('Clémence');
        expect(postData.lastName).toBe('Marti');
        expect(postData.dateOfBirth).toBe('2017-05-18');
        expect(postData.disability).toBe('dyslexie');
        expect(postData.note).toBe('');

        await expect(playerManager.getFeedbackToast()).toHaveText("✅ Enfant ajouté avec succès !");
    });

    test('Edit player', async ({ page }) => {
        await page.goto(testUrl);

        const playerManager = new PlayerManagerFixture(page);

        await expect(playerManager.getEditFormTitle()).resolves.toBe('👤 Ajouter un enfant');

        // Fake the edit of a player
        await playerManager.clickEditButtonForPlayer("Clémence", "Marti");
        await expect(playerManager.getEditFormTitle()).resolves.toBe('👤 Modifier Clémence Marti — dyslexie');

        await playerManager.getFirstNameInput().fill("Baptiste");
        await playerManager.clickCancelButton();

        await expect(playerManager.getFirstNameInput()).toHaveValue("");

        // Edit the player
        await playerManager.clickEditButtonForPlayer("Clémence", "Marti");
        await playerManager.getLastNameInput().fill("Martin");
        await playerManager.getDateOfBirthInput().fill("2015-05-18");
        await playerManager.getNoteTextarea().fill("Adore les courses de mots !");

        const [request] = await Promise.all([
            page.waitForRequest((req) => 
                req.method() === 'PUT' && req.url().includes('/api/players')
            ),
            playerManager.clickSubmitButton(),
        ]);

        // Check that the request was made with the correct data
        expect(request.method()).toBe('PUT');

        const postData = JSON.parse(request.postData() || '{}');
        expect(postData.firstName).toBe('Clémence');
        expect(postData.lastName).toBe('Martin');
        expect(postData.dateOfBirth).toBe('2015-05-18');
        expect(postData.disability).toBe('dyslexie');
        expect(postData.note).toBe('Adore les courses de mots !');

        await expect(playerManager.getFeedbackToast()).toHaveText("✅ Profil modifié avec succès !");
        await expect(playerManager.getPlayerListItem("Clémence", "Martin")).toBeVisible();
    });
  
    test('Delete player', async ({ page }) => {
        await page.goto(testUrl);

        const playerManager = new PlayerManagerFixture(page);

        // Delete the player
        const dialogPromise = page.waitForEvent('dialog').then(async (dialog) => {
            expect(dialog.type()).toBe('confirm');
            expect(dialog.message()).toContain('Êtes-vous sûr de vouloir supprimer');
            await dialog.accept();
        });

        const [request] = await Promise.all([
            page.waitForRequest((req) =>
                req.method() === 'DELETE' && req.url().includes('/api/players')
            ),
            playerManager.clickDeleteButtonForPlayer("Clémence", "Martin"),
            dialogPromise, 
        ]);

        expect(request.method()).toBe('DELETE');

        const playerListItem = playerManager.getPlayerListItem("Clémence", "Martin");
        await expect(playerListItem).toHaveCount(0);
    });
});