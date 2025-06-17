import { E2EComponentFixture } from 'e2e/e2e-component.fixture';

export class DictationScreenFixture extends E2EComponentFixture {

    getRightTextArea() {
        return this.page.locator('textarea').nth(0);
    }

    getLeftTextArea() {
        return this.page.locator('textarea').nth(1);
    }
}