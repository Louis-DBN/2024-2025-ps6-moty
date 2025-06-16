import {E2EComponentFixture} from "../../../e2e/e2e-component.fixture";

export class StatsPersonaFixture extends E2EComponentFixture {
  getLastRace() {
    return this.getRaceHistory().locator(':scope > *').last();
  }

  getRaceHistory() {
    return this.page.getByTestId('race-history');
  }

  getAverageTotalWpmSpeed() {
    return this.page.getByTestId('average-total-wpm-speed').textContent();
  }

  get meanAccuracy() {
    return this.page.getByTestId('mean-accuracy').textContent();
  }

  getMispelledWord() {
    return this.page.getByRole('listitem');
  }

  getAccuracyChart() {
    return this.page.getByTestId('accuracy-chart');
  }

  getSpeedChart() {
    return this.page.getByTestId('speed-chart');
  }
}
