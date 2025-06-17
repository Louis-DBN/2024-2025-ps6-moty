import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { PlayerManagerFixture } from 'src/app/main-menu/player-manager/player-manager.fixture';
import { StartscreenFixture } from 'src/app/race/start-screen/start-screen.fixture';
import { DictationFixture } from 'src/app/race/dictation/dictation.fixture';

test.describe('Statistics scenario', () => {

  test('Play first game', async ({ page }) => {
    await page.goto(testUrl);
    
    const playerManager = new PlayerManagerFixture(page);

    await playerManager.clickPlayButtonForPlayer("Paul", "Coudé");
    await expect(page).toHaveURL(testUrl + '/race/1749988493727');

    // Check start screen
    const startScreen = new StartscreenFixture(page);

    await expect(startScreen.getStopOnErrorBlock()).toBeVisible();
    await expect(startScreen.getLegendTitle()).toHaveText('- Légende des couleurs du texte -');
    await expect(startScreen.getLegendBlock()).toBeVisible();
    await startScreen.clickStartButton();

    await expect(page).toHaveURL(testUrl + '/race/1749988493727');

    // Check dictation screen
    const dictation = new DictationFixture(page);

    const textArea = dictation.getRightTextArea();
    await expect(dictation.getRightTextArea()).toBeVisible();
    await expect(dictation.getLeftTextArea()).not.toBeVisible();
    await page.waitForTimeout(5000);

    // Play the game
    await textArea.type('Ceci est une courss', { delay: 20 });
    await textArea.press('Backspace');
    await textArea.type('e pour tester votre bbb', { delay: 20 });
    await textArea.press('Backspace');
    await textArea.type('vitesse de frappe', { delay: 20 });

    expect(await textArea.inputValue()).toBe('Ceci est une course pour tester votre vitesse de frappe');
  });

});