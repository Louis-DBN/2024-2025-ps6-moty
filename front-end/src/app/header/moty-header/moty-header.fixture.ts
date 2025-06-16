import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class MotyHeaderFixture extends E2EComponentFixture {

    getTitle() {
        return this.page.locator('app-moty-header h1');
    }

    clickPlayerManagement() {
        return this.page.getByRole('heading', {name: 'Jouer/Gérer les enfants'}).click();
    }

    clickRaceManagement() {
        return this.page.getByRole('heading', {name: 'Gérer les courses'}).click();
    }

}