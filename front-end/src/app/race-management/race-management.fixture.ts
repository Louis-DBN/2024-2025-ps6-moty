import { E2EComponentFixture } from 'e2e/e2e-component.fixture';

export class RaceManagementFixture extends E2EComponentFixture {

  fillTitle(title: string) {
    return this.page.getByTestId('input-title').fill(title);
  }

  fillContent(content: string) {
    return this.page.getByTestId('input-content').fill(content);
  }

  clickCreate() {
    return this.page.getByTestId('create-button').click();
  }

  getCreateButton() {
    return this.page.getByTestId('create-button');
  }

  seeCourseInList(title: string) {
    return this.page.getByText(title);
  }
}
