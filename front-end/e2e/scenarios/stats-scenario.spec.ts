import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { createTestPlayer, deleteTestPlayer } from 'e2e/utils/playerUtils';
import { PlayerManagerFixture } from 'src/app/main-menu/player-manager/player-manager.fixture';
import { StartscreenFixture } from 'src/app/race/start-screen/start-screen.fixture';
import { DictationFixture } from 'src/app/race/dictation/dictation.fixture';
import { EndScreenFixture } from 'src/app/race/end-screen/end-screen.fixture';
import {StatsPersonaFixture} from "../../src/app/stats-persona/stats-persona.fixture";
import {StatsDicteeDetailFixture} from "../../src/app/stats/stats-dictee-detail/stats-dictee-detail.fixture";

test.describe('Statistics scenario', () => {

  let playerId = "";

  test('Play 2 games', async ({ page }) => {
    test.setTimeout(60000);

    // Create a new player
    const createdPlayer = await createTestPlayer("Paul", "Coudé");
    playerId = createdPlayer.id;

    await page.goto(testUrl);

    const playerManager = new PlayerManagerFixture(page);

    await playerManager.clickPlayButtonForPlayer("Paul", "Coudé");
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
    await page.waitForTimeout(6000);

    // Check the text area
    await page.evaluate(() => {
      const textarea = document.querySelector('textarea');
      if (textarea) {
        textarea.style.width = '55%';
        textarea.style.width = textarea.scrollWidth + 'px';
      }
    });

    // Play the game
    await textArea.pressSequentially('Ceci est une courss', { delay: 20 });
    await textArea.press('Backspace');
    await textArea.type('e pour tester votre bbb', { delay: 20 });
    await textArea.press('Backspace');

    // Check post statistics request
    const [request] = await Promise.all([
      page.waitForRequest((req) =>
        req.method() === 'POST' && req.url().includes('/api/stats')
      ),
      await textArea.pressSequentially('vitesse de frappe.', { delay: 20 })
    ]);
    expect(request.method()).toBe('POST');

    const postData = JSON.parse(request.postData()!);

    expect(await textArea.inputValue()).toBe('Ceci est une course pour tester votre vitesse de frappe.');

    // Check end screen
    const endScreen = new EndScreenFixture(page);
    await expect(endScreen.getScreen()).toBeVisible();
    await expect(endScreen.getPosition()).toHaveText('Premier');

    await test.step('Replay the game', async () => {
        // Replay the game
        await endScreen.clickReplayButton();
        await expect(page).toHaveURL(testUrl + '/race/' + playerId);

        await page.waitForTimeout(5000);
        expect(await textArea.inputValue()).toBe('');

        // Check the text area
        await page.evaluate(() => {
          const textarea = document.querySelector('textarea');
          if (textarea) {
            textarea.style.width = '55%';
            textarea.style.width = textarea.scrollWidth + 'px';
          }
        });

        // Play the game
        await textArea.pressSequentially('Ceci est une course pour testerr', { delay: 20 });
        await textArea.press('Backspace');
        await textArea.pressSequentially(' votre vittr', { delay: 20 });
        expect(await textArea.inputValue()).toBe('Ceci est une course pour tester votre vitt');
        await textArea.press('Backspace');

        // Check post statistics request
        const [request] = await Promise.all([
          page.waitForRequest((req) =>
            req.method() === 'POST' && req.url().includes('/api/stats')
          ),
          await textArea.pressSequentially('esse de frappe.', { delay: 20 })
        ]);
        expect(request.method()).toBe('POST');

        expect(await textArea.inputValue()).toBe('Ceci est une course pour tester votre vitesse de frappe.');

        // Leave the game
        await expect(endScreen.getScreen()).toBeVisible();
        await expect(endScreen.getPosition()).toHaveText('Premier');

        await endScreen.clickQuitButton();
        await expect(page).toHaveURL(testUrl);
    })
  });

  test('Check statistics', async ({page}) => {
    await page.goto(testUrl);

    const playerManager = new PlayerManagerFixture(page);
    await playerManager.clickStatsButtonForPlayer("Paul", "Coudé");
    await page.waitForTimeout(500);

    const statsPersona = new StatsPersonaFixture(page);

    await test.step('Check global statistics', async () => {
      expect(await statsPersona.getMeanAccuracy()).toEqual(80);
      expect(await statsPersona.getMispelledWord()).toEqual(['vitesse x2', 'course x1', 'tester x1']);
    })

    await statsPersona.getLastRace().click();
    await page.waitForTimeout(500);

    const statsDicteeDetail = new StatsDicteeDetailFixture(page);

    await test.step('Check last race statistics', async () => {
      expect(await statsDicteeDetail.getErrorsNumber()).toEqual(2);
      expect(await statsDicteeDetail.getMisspelledWords()).toEqual('tester,vitesse')
    })

    // Delete the player
    await deleteTestPlayer(playerId);
  })
});
