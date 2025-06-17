import {E2EComponentFixture} from "../../../e2e/e2e-component.fixture";

export class StatsPersonaFixture extends E2EComponentFixture {
  regexp = /[0-9]+\.*[0-9]+/gm;

  getLastRace() {
    return this.getRaceHistory().locator(':scope > *').last();
  }

  getRaceHistory() {
    return this.page.getByTestId('race-history');
  }

  async getAverageTotalWpmSpeed() {
    const averageTotalWpmSpeed = await this.page.getByTestId('average-total-wpm-speed').textContent();
    return parseFloat((<string>averageTotalWpmSpeed).match(this.regexp)![0]);
  }

  async getMeanAccuracy() {
    const meanAccuracy = await this.page.getByTestId('mean-accuracy').textContent();
    return parseFloat((<string>meanAccuracy).match(this.regexp)![0]);
  }

  getMispelledWord() {
    return this.page.getByRole('listitem').allTextContents();
  }

  getAccuracyChart() {
    return this.page.getByTestId('accuracy-chart');
  }

  getSpeedChart() {
    return this.page.getByTestId('speed-chart');
  }
}
