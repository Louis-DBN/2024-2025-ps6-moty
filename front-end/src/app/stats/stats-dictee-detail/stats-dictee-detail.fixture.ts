import {E2EComponentFixture} from "../../../../e2e/e2e-component.fixture";

export class StatsDicteeDetailFixture extends E2EComponentFixture {
  getRealTime() {
    return this.page.getByTestId('real-time').textContent();
  }

  getObjectiveTime() {
    return this.page.getByTestId('objective-time').textContent();
  }

  getMinimalTime() {
    return this.page.getByTestId('minimal-time').textContent();
  }

  getErrorsNumber() {
    return this.page.getByTestId('errors-number').textContent();
  }

  getMisspelledWords() {
    return this.page.getByTestId('misspelled-words').textContent();
  }

  getAllErrorsColumnTexts() {
    return this.page.locator('table.table-etapes tbody tr td:nth-child(4)').allTextContents();
  }
}
