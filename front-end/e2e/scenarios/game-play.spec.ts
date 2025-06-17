import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { PlayerManagerFixture } from 'src/app/main-menu/player-manager/player-manager.fixture';
import { StartscreenFixture } from 'src/app/race/start-screen/start-screen.fixture';
import { DictationFixture } from 'src/app/race/dictation/dictation.fixture';
import { createTestPlayer, deleteTestPlayer } from 'e2e/utils/playerUtils';

test.describe('Jeu de dictée', () => {
 test('Play game', async ({ page }) => {

    const createdPlayer = await createTestPlayer("Neymar", "Coudé");
    const playerId = createdPlayer.id;

    await page.goto(testUrl);
    
    const playerManager = new PlayerManagerFixture(page);

    await playerManager.clickPlayButtonForPlayer("Neymar", "Coudé");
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
    await expect(dictation.getRightTextArea()).toBeVisible();
    await expect(dictation.getLeftTextArea()).not.toBeVisible();
    await page.waitForTimeout(5000);
    await page.evaluate(() => {
      const textarea = document.querySelector('textarea');
      if (textarea) {
        textarea.style.width = '55%';
        textarea.style.width = textarea.scrollWidth + 'px';
      }
    });

    await textArea.pressSequentially('Ceci est une course pour tester votre vitesse de frappe', { delay: 20 });
   

    expect(await textArea.inputValue()).toBe('Ceci est une course pour tester votre vitesse de frappe');
    await deleteTestPlayer(playerId);
  });

});