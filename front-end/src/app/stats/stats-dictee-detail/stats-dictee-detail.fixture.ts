import {E2EComponentFixture} from "../../../../e2e/e2e-component.fixture";

export class StatsDicteeDetailFixture extends E2EComponentFixture {
  regexp = /[0-9]+\.?[0-9]*/gm;

  async getRealTime() {
    const realTime = await this.page.getByTestId('real-time').textContent();
    return parseFloat((<string>realTime).match(this.regexp)![0]);
  }

  async getObjectiveTime() {
    const objectiveTime = await this.page.getByTestId('objective-time').textContent();
    return parseFloat((<string>objectiveTime).match(this.regexp)![0]);
  }

  async getMinimalTime() {
    const minimalTime = await this.page.getByTestId('minimal-time').textContent();
    return parseFloat((<string>minimalTime).match(this.regexp)![0]);
  }

  async getErrorsNumber() {
    const errorsNumber = await this.page.getByTestId('errors-number').textContent();
    return parseFloat((<string>errorsNumber).match(this.regexp)![0]);
  }

  async getMisspelledWords() {
    const misspelledWords = await this.page.getByTestId('misspelled-words').textContent();
    return ((<string>misspelledWords).split(': '))[1];
  }

  getAllErrorsColumnTexts() {
    return this.page.locator('table.table-etapes tbody tr td:nth-child(4)').allTextContents();
  }
}
