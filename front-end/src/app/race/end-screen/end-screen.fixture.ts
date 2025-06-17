import { E2EComponentFixture } from 'e2e/e2e-component.fixture';

export class EndScreenFixture extends E2EComponentFixture {

  clickReplayButton() {
    return this.page.locator('#endscreen input.action-button', { hasText: 'Rejouer' }).click();
  }

  clickChooseCourseButton() {
    return this.page.locator('#endscreen input.action-button', { hasText: 'Choisir une Course' }).click();
  }

  clickNavigateSettingsButton() {
    return this.page.locator('#endscreen input.action-button', { hasText: 'Retour aux configurations' }).click();
  }

  clickQuitButton() {
    return this.page.locator('#endscreen input.action-button', { hasText: 'Quitter' }).click();
  }

  getPosition() {
    return this.page.locator('#endscreen #results-position span');
  }

  getCourseChangedMessage() {
    return this.page.locator('#endscreen p.course-changed-message');
  }

  getScreen() {
    return this.page.locator('#endscreen');
  }
}
