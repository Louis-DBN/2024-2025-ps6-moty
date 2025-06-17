import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { GameFixture } from 'src/app/race/race.fixture';

test.describe('Fin de course : affichage et boutons', () => {
  test('L’utilisateur termine une dictée et voit tous les éléments de fin', async ({ page }) => {
    await page.goto(testUrl + '/race');

    const game = new GameFixture(page);

    // 🔍 Attendre que la dictée soit visible
    const targetText = game.getTargetText();
    await expect(targetText).toBeVisible();

    const dictation = (await targetText.textContent())?.trim();
    expect(dictation && dictation.length).toBeGreaterThan(0);

    // ✍️ Simuler l'écriture du texte
    await game.typeText(dictation!);

    // 🏁 Attendre l'écran de fin
    await expect(game.getEndScreen()).toBeVisible({ timeout: 10000 });

    // ✅ Vérifier que le texte de position est affiché
    await expect(game.getPlayerPosition()).toContainText(/Premier|Deuxième|Troisième/);

    // ⏱ Vérifier que le temps est affiché
    await expect(page.getByText(/Temps\s*:\s*\d+:\d{2}\.\d{3}/)).toBeVisible();

    // ✅ Vérifier les boutons présents
    await expect(game.getReplayButton()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Choisir une Course' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Retour aux configurations' })).toBeVisible();

    // 🖱 Tester clic sur "Rejouer"
    await game.getReplayButton().click();
    await expect(game.getInputField()).toHaveValue('');

    // 🖱 Tester clic sur "Choisir une Course"
    // ❗ Ce test suppose que tu restes sur la page ou changes d’URL
    // Tu peux aussi vérifier la navigation :
    // await page.goBack() / expect URL / page.getByText(...)
  });
});
