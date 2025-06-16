import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { MotyHeaderFixture } from 'src/app/header/moty-header/moty-header.fixture';

test.describe('Home page display', () => {

  test('Check header', async ({ page }) => {
    await page.goto(testUrl);

    const header = new MotyHeaderFixture(page);
    const title = await header.getTitle();

    expect(title).toBeVisible();
    expect(title).toHaveText('MOTeur - la course des mots !');
    expect(page).toHaveURL(testUrl);
    
    await header.clickRaceManagement();
    expect(page).toHaveURL(testUrl + '/race-management');

    await header.clickPlayerManagement();
    expect(page).toHaveURL(testUrl);
  });

});
