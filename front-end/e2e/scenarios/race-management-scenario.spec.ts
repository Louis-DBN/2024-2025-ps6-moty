import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { DictationSelectorFixture } from 'src/app/dictation-selector/dictation-selector.fixture';
import { MotyHeaderFixture } from 'src/app/header/moty-header/moty-header.fixture';
import { RaceManagementFixture } from 'src/app/race-management/race-management.fixture';

test.describe('Race management scenario', () => {
  test('Race management', async ({ page }) => {

    await page.goto(testUrl);

    const header = new MotyHeaderFixture(page);

    // CHeck 
    const [raceManagementRequest] = await Promise.all([
      page.waitForRequest((req) =>
          req.method() === 'GET' && req.url().includes('/api/dictations')
      ),
      await header.clickRaceManagement()
    ]);
    await expect(raceManagementRequest.method()).toBe("GET")

    await expect(page).toHaveURL(testUrl + '/race-management');

    const raceManagement = new RaceManagementFixture(page);

    const dictationSelector = new DictationSelectorFixture(page);

    const raceList = await dictationSelector.getSelector();

    const title = 'Course Test';
    const content = 'Ceci est une dictée de test.';
    const newTitle = 'Course Test 2';
    const newContent = 'Contenu modifié de la dictée.';


    await test.step('Create race text', async () => {
      await expect(raceManagement.getCreateButton()).toBeDisabled({ timeout: 5000 });
      await expect(raceManagement.getEditButton()).toBeDisabled({ timeout: 5000 });
      
      await raceManagement.fillTitle(title);
      await raceManagement.fillContent(content);

      await expect(raceManagement.getCreateButton()).toBeEnabled({ timeout: 10000 });
      await expect(raceManagement.getEditButton()).toBeDisabled({ timeout: 5000 });

      // Check request and json data
      const [postRequest] = await Promise.all([
        page.waitForRequest((req) =>
          req.method() === 'POST' && req.url().includes('/api/dictations')
        ),
        raceManagement.clickCreate()
      ]);

      const postData = postRequest.postDataJSON();
      expect(postData.title).toBe(title);
      expect(postData.content).toBe(content);

      await expect(page.getByTestId('dictation-feedback')).toBeVisible();
      await expect(page.getByTestId('dictation-feedback')).toContainText('Course créée avec succès.');

      await expect(raceManagement.getCreateButton()).toBeDisabled({ timeout: 5000 });
      await expect(raceManagement.getEditButton()).toBeDisabled({ timeout: 5000 });
    });

    
    await test.step('Check race text in list', async () => {
      await expect(raceList).not.toBeVisible();
      await raceManagement.clickRaceListButton();
      await expect(raceList).toBeVisible();

      const raceText = await dictationSelector.getDictationByTitle(title);

      await expect(raceText).toBeVisible();
      await expect(dictationSelector.getDictationByTitle(newTitle)).toHaveCount(0);
      await expect(raceText.getByRole('textbox')).toHaveValue(content);

      await dictationSelector.closePopup();
      await expect(raceList).not.toBeVisible();
    });
    

    await test.step('Edit race text', async () => {
      await expect(raceManagement.getCreateButton()).toBeDisabled({ timeout: 5000 });
      await expect(raceManagement.getEditButton()).toBeDisabled({ timeout: 5000 });

      // Modify the dictation
      await raceManagement.fillTitle(newTitle);
      await raceManagement.fillContent(newContent);

      await expect(raceManagement.getCreateButton()).toBeEnabled({ timeout: 5000 });
      await expect(raceManagement.getEditButton()).toBeEnabled({ timeout: 5000 });

      // Check request and json data for PUT
      const [putRequest] = await Promise.all([
        page.waitForRequest((req) =>
          req.method() === 'PUT' && req.url().includes('/api/dictations')
        ),
        raceManagement.getEditButton().click()
      ]);

      const putData = putRequest.postDataJSON();
      expect(putData.content).toBe(newContent);
      expect(putData.title).toBe(newTitle);

      await expect(page.getByTestId('dictation-feedback')).toBeVisible();
      await expect(page.getByTestId('dictation-feedback')).toContainText('Modifications enregistrées.');
      await expect(raceManagement.getCreateButton()).toBeDisabled({ timeout: 5000 });
      await expect(raceManagement.getEditButton()).toBeDisabled({ timeout: 5000 });
    });


    await test.step('Check modified race text in list', async () => {

      await expect(raceList).not.toBeVisible();
      await raceManagement.clickRaceListButton();
      await expect(raceList).toBeVisible();

      const raceText = await dictationSelector.getDictationByTitle(newTitle);

      await expect(raceText).toBeVisible();
      await expect(raceText.getByRole('textbox')).toHaveValue(newContent);
      await expect(dictationSelector.getDictationByTitle(title)).toHaveCount(0);

      await dictationSelector.closePopup();
      await expect(raceList).not.toBeVisible();
    });


    await test.step('Reset', async () => {
      await expect(raceManagement.getTitleInput()).toHaveValue(newTitle);
      await expect(raceManagement.getContentInput()).toHaveValue(newContent);

      await raceManagement.clickReset();

      await expect(page.getByTestId('dictation-feedback')).toBeVisible();
      await expect(page.getByTestId('dictation-feedback')).toContainText('Course réinitialisée. ');

      await expect(raceManagement.getTitleInput()).toHaveValue("Nouvelle course");
      await expect(raceManagement.getContentInput()).toHaveValue("");

      await expect(raceManagement.getCreateButton()).toBeDisabled({ timeout: 5000 });
      await expect(raceManagement.getEditButton()).toBeDisabled({ timeout: 5000 });
    });


    await test.step('select from list', async () => {
      await expect(raceList).not.toBeVisible();
      await raceManagement.clickRaceListButton();
      await expect(raceList).toBeVisible();

      const raceText = await dictationSelector.getDictationByTitle(newTitle);
      await expect(raceText).toBeVisible();

      await dictationSelector.getSelectButtonByTitle(newTitle).click();

      await expect(raceList).not.toBeVisible();

      await expect(raceManagement.getTitleInput()).toHaveValue(newTitle);
      await expect(raceManagement.getContentInput()).toHaveValue(newContent);
    });


    await test.step('edit selected race', async () => {
      await expect(raceManagement.getCreateButton()).toBeDisabled({ timeout: 5000 });
      await expect(raceManagement.getEditButton()).toBeDisabled({ timeout: 5000 });

      // Modify the dictation
      await raceManagement.fillTitle(title);
      await raceManagement.fillContent(content);

      await expect(raceManagement.getCreateButton()).toBeEnabled({ timeout: 5000 });
      await expect(raceManagement.getEditButton()).toBeEnabled({ timeout: 5000 });

      // Check request and json data for PUT
      const [putRequest] = await Promise.all([
        page.waitForRequest((req) =>
          req.method() === 'PUT' && req.url().includes('/api/dictations')
        ),
        raceManagement.getEditButton().click()
      ]);

      const putData = putRequest.postDataJSON();
      expect(putData.title).toBe(title);
      expect(putData.content).toBe(content);

      await expect(page.getByTestId('dictation-feedback')).toBeVisible();
      await expect(page.getByTestId('dictation-feedback')).toContainText('Modifications enregistrées.');

      await expect(raceManagement.getCreateButton()).toBeDisabled({ timeout: 5000 });
      await expect(raceManagement.getEditButton()).toBeDisabled({ timeout: 5000 });
    });


    await test.step('Delete race text', async () => {
      await expect(raceList).not.toBeVisible();
      await raceManagement.clickRaceListButton();
      await expect(raceList).toBeVisible();

      const raceText = await dictationSelector.getDictationByTitle(title);
      await expect(raceText).toBeVisible();

      // await dictationSelector.getDeleteButtonByTitle(title).click();

      const dialogPromise = page.waitForEvent('dialog').then(async (dialog) => {
            expect(dialog.type()).toBe('confirm');
            expect(dialog.message()).toContain('Êtes-vous sûre de vouloir supprimer cette recopie? \n\n'
                                              +'Titre : '+title+'\n\n'
                                              +'Contenu : '+content);
            await dialog.accept();
        });

      const [request] = await Promise.all([
            page.waitForRequest((req) =>
                req.method() === 'DELETE' && req.url().includes('/api/dictations')
            ),
            dictationSelector.getDeleteButtonByTitle(title).click(),
            dialogPromise,
        ]);


      await expect(raceText).toHaveCount(0);
      await expect(dictationSelector.getDictationByTitle(newTitle)).toHaveCount(0);

      await dictationSelector.closePopup();
      await expect(raceList).not.toBeVisible();

      // Check Player manager request
      const [playerManagerRequest] = await Promise.all([
        page.waitForRequest((req) =>
            req.method() === 'GET' && req.url().includes('/api/players')
        ),
        await header.clickPlayerManagement()
      ]);

      await expect(playerManagerRequest.method()).toBe('GET');

      const titleHeader = await header.getTitle();
      await expect(titleHeader).toBeVisible();
    });
  });
});
