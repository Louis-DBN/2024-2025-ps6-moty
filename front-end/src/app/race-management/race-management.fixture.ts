import { E2EComponentFixture } from 'e2e/e2e-component.fixture';

export class RaceManagementFixture extends E2EComponentFixture {

  getTitleInput() {
    return this.page.getByTestId('input-title');
  }

  fillTitle(title: string) {
    return this.getTitleInput().fill(title);
  }

  getContentInput() {
    return this.page.getByTestId('input-content'); 
  }

  fillContent(content: string) {
    return this.getContentInput().fill(content);
  }

  getCreateButton() {
    return this.page.getByTestId('create-button');
  }

  getEditButton() {
    return this.page.getByTestId('edit-button');
  }

  getResetButton() {
    return this.page.getByTestId("reset-button");
  }

  clickCreate() {
    return this.getCreateButton().click();
  }

  clickReset() {
    return this.getResetButton().click();
  }

  clickEdit() {
    return this.getEditButton().click();
  }

  seeCourseInList(title: string) {
    return this.page.getByText(title);
  }

  getRaceListButton() {
    return this.page.locator('input[value="Parcourir la liste des courses"]');
  }

  clickRaceListButton() {
    return this.getRaceListButton().click();
  }
}
