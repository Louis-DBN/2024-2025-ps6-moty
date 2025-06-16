import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { MotyHeaderFixture } from 'src/app/header/moty-header/moty-header.fixture';

test.describe('Home page display', () => {

  test('Check header', async ({ page }) => {
    await page.goto(testUrl);

    const header = new MotyHeaderFixture(page);
    const title = await header.getTitle();

    await expect(title).toBeVisible();
    await expect(title).toHaveText('MOTeur - la course des mots !');
  });

});
