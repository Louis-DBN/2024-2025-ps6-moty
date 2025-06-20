import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { createTestPlayer, deleteTestPlayer } from 'e2e/utils/playerUtils';
import { PlayerManagerFixture } from 'src/app/main-menu/player-manager/player-manager.fixture';
import { StartscreenFixture } from 'src/app/race/start-screen/start-screen.fixture';
import { DictationFixture } from 'src/app/race/dictation/dictation.fixture';
import { EndScreenFixture } from 'src/app/race/end-screen/end-screen.fixture';
import { DictationSelectorFixture } from 'src/app/dictation-selector/dictation-selector.fixture';

test.describe('Replay display', () => {
 test('Play game', async ({ page }) => {
    test.setTimeout(45000);

    const createdPlayer = await createTestPlayer("Neymar", "JNR");
    const playerId = createdPlayer.id;

    try {

    await page.goto(testUrl);
    
    const playerManager = new PlayerManagerFixture(page);

    await playerManager.clickPlayButtonForPlayer("Neymar", "JNR");
    await expect(page).toHaveURL(testUrl + '/race/' + playerId);

    // Check start screen
    const startScreen = new StartscreenFixture(page);

    await expect(startScreen.getStopOnErrorBlock()).toBeVisible();
    await expect(startScreen.getLegendTitle()).toHaveText('- Légende des couleurs du texte -');
    await expect(startScreen.getLegendBlock()).toBeVisible();
    await startScreen.clickStartButton();

    await expect(page).toHaveURL(testUrl + '/race/' + playerId);

    // Check dictation screen
    const dictation = new DictationFixture(page);

    const textArea = dictation.getRightTextArea();
    const textAreaHandle = await textArea.elementHandle();

    await expect(dictation.getRightTextArea()).toBeVisible();
    await expect(dictation.getLeftTextArea()).not.toBeVisible();
    await page.waitForTimeout(5000);

    if (textAreaHandle) {
      await page.evaluate((textarea) => {
        textarea.style.width = '55%';
        textarea.style.width = textarea.scrollWidth + 'px';
      }, textAreaHandle);
    }

    await textArea.pressSequentially('Ceci est une course pour tester votre vitesse de frappe.', { delay: 20 })
   
    expect(await textArea.inputValue()).toBe('Ceci est une course pour tester votre vitesse de frappe.');

    // Check end screen
    const endScreen = new EndScreenFixture(page);
    await expect(endScreen.getScreen()).toBeVisible();
    await expect(endScreen.getPosition()).toHaveText('Premier');

    await test.step('Replay game', async () => {

      // Choose another race
      const [dictationRequest] = await Promise.all([
      page.waitForRequest((req) =>
        req.method() === 'GET' && req.url().includes('/api/dictations')
      ),
        await endScreen.clickChooseRaceButton()
      ]);

      expect(dictationRequest.method()).toBe('GET');

      const dictationSelector = new DictationSelectorFixture(page);

      const dictationTitle = "Le chat";
      const dicationContent = "Le chat gris dort sur le coussin rouge près de la fenêtre ouverte."
      const countDictations = await dictationSelector.getDictationTitles().count();

      // Check if the races are visible
      expect(countDictations).toBeGreaterThan(2);

      await expect(dictationSelector.getCloseButton()).toBeVisible();
      await expect(dictationSelector.getDictationByTitle(dictationTitle)).toBeVisible();
      await expect(dictationSelector.getSelectButtonByTitle(dictationTitle)).toBeVisible();
      await expect(dictationSelector.getDeleteButtonByTitle(dictationTitle)).not.toBeVisible();

      await expect(endScreen.getCourseChangedMessage()).not.toBeVisible();

      // Select the race
      const [settingsRequest] = await Promise.all([
      page.waitForRequest((req) =>
        req.method() === 'PUT' && req.url().includes('/api/settings/')
      ),
        await dictationSelector.chooseDictation(dictationTitle)
      ]);
      expect(settingsRequest.method()).toBe('PUT');

      await expect(endScreen.getCourseChangedMessage()).toBeVisible();
      await expect(endScreen.getCourseChangedMessage()).toHaveText('✅ La course a été modifiée !');

      // Check in-game race
      await endScreen.clickReplayButton();
      await expect(page).toHaveURL(testUrl + '/race/' + playerId)

      await expect(dictation.getRightTextArea()).toBeVisible();
      await expect(dictation.getLeftTextArea()).not.toBeVisible();
      await expect(dictation.getDictationDisplay()).toHaveText(dicationContent);
    });

    } finally {
      await deleteTestPlayer(playerId);
    };
  }) 
});