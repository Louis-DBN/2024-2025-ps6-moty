import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class MotyHeaderFixture extends E2EComponentFixture {

    getTitle() {
        return this.page.locator('app-moty-header h1');
    }

}