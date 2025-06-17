import { E2EComponentFixture } from 'e2e/e2e-component.fixture';

export class DictationSelectorFixture extends E2EComponentFixture {

  getSelector() {
    return this.page.locator('#dictation-screen');
  }

  getCloseButton() {
    return this.page.locator('#dictation-screen input.close');
  }

  getDictationTitles() {
    return this.page.locator('.dictation-slot .title');
  }

  getDictationByTitle(title: string) {
  return this.page.locator('.dictation-slot').filter({
      has: this.page.locator('.title').getByText(new RegExp(`^${title}$`))
  });
}

  getSelectButtonByTitle(title: string) {
    return this.getDictationByTitle(title).locator('input.select');
  }

  getDeleteButtonByTitle(title: string) {
    return this.getDictationByTitle(title).locator('input.delete');
  }

  async chooseDictation(title: string) {
    await this.getSelectButtonByTitle(title).click();
  }

  async deleteDictation(title: string) {
    await this.getDeleteButtonByTitle(title).click();
  }

  async closePopup() {
    await this.getCloseButton().click();
  }
}
