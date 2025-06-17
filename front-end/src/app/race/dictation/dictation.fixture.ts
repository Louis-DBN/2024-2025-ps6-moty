import { E2EComponentFixture } from 'e2e/e2e-component.fixture';

export class DictationFixture extends E2EComponentFixture {

    getRightTextArea() {
        return this.page.getByTestId('dictation-text-entry-right');
    }

    getLeftTextArea() {
        return this.page.getByTestId('dictation-text-entry-left');
    }

    getDictationDisplay() {
        return this.page.locator("p[id='dictation-display']");
    }
}