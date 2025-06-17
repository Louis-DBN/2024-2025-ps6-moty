import { E2EComponentFixture } from 'e2e/e2e-component.fixture';
import { Locator, Page } from '@playwright/test';

export class EndScreenFixture extends E2EComponentFixture {
  getScreen(): Locator {
    return this.page.locator('#endscreen');
  }

  getReplayButton(): Locator {
    return this.page.locator('input[type="button"][value="Rejouer"]');
  }

  getChooseButton(): Locator {
    return this.page.locator('input[type="button"][value="Choisir une Course"]');
  }

  getSettingsButton(): Locator {
    return this.page.locator('input[type="button"][value="Retour aux configurations"]');
  }

  getQuitButton(): Locator {
    return this.page.locator('input[type="button"][value="Quitter"]');
  }
}
