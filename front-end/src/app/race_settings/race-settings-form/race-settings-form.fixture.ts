import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class RaceSettingsFixture extends E2EComponentFixture {

    getSaveButton() {
        return this.page.locator('input[value="Sauvegarder les paramètres"]');
    }

    getPlayButton() {
        return this.page.locator('input[value="Démarrer une partie"]');
    }

    clickSaveButton() {
        return this.getSaveButton().click();
    }

    clickPlayButton() {
        return this.getPlayButton().click();
    }

}