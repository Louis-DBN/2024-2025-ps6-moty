import { E2EComponentFixture } from 'e2e/e2e-component.fixture';

export class DictationFixture extends E2EComponentFixture {

    getRightTextArea() {
        return this.page.locator('textarea').nth(0);
    }

    getLeftTextArea() {
        return this.page.locator('textarea').nth(1);
    }

    getDictationDisplay() {
        return this.page.locator("p[id='dictation-display']");
    }
}