import { E2EComponentFixture } from 'e2e/e2e-component.fixture';

export class StartscreenFixture extends E2EComponentFixture {

    getStopOnErrorBlock() {
        return this.page.locator('#startscreen p', {
            hasText: 'Un paramètre a été activé',
        });
    }

    getLegendTitle() {
        return this.page.locator('#startscreen h2.legend-title');
    }

    getLegendBlock() {
        return this.page.locator('#startscreen .legend');
    }

    clickStartButton() {
        return this.page.locator('#startscreen input.action-button').click();
    }
}
