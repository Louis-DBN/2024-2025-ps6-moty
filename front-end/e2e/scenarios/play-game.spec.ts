import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { GameFixture } from 'src/app/race/game.fixture';

test.describe('Course de dictée : succès et affichage de fin', () => {
  test('L’utilisateur finit la dictée et voit tous les éléments de fin', async ({ page }) => {
    await page.goto(testUrl + '/race'); // adapte l’URL

    const game = new GameFixture(page);

    // Attendre que le texte s'affiche
    const targetTextEl = game.getTargetText();
    await expect(targetTextEl).toBeVisible();

    const dictationText = (await targetTextEl.textContent())?.trim();
    expect(dictationText && dictationText.length).toBeGreaterThan(0);

    // Taper le texte
    await game.typeText(dictationText!);

    // Vérifier que l'écran de fin apparaît
    await expect(game.getEndScreen()).toBeVisible({ timeout: 10000 });

    // Vérifier position du joueur
    await expect(game.getPlayerPosition()).toContainText(/Premier|Deuxième|Troisième/);

    // Vérifier temps
    await expect(game.getTime()).toContainText(/Temps\s*:/);

    // Vérifier tous les boutons
    await expect(game.getReplayButton()).toBeVisible();
    await expect(game.getChooseCourseButton()).toBeVisible();
    await expect(game.getConfigButton()).toBeVisible();
    await expect(game.getQuitButton()).toBeVisible();

    // Exemple : cliquer sur "Rejouer" et vérifier que l’input est vidé
    await game.getReplayButton().click();
    await expect(game.getInputField()).toHaveValue('');
  });
});
