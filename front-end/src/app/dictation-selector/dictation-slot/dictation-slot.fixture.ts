import { E2EComponentFixture } from 'e2e/e2e-component.fixture';
import { Locator } from '@playwright/test';

export class DictationSlotFixture extends E2EComponentFixture {
  getAllSlots(): Locator {
    return this.page.locator('.dictation-slot');
  }

  getSlotByTitle(title: string): Locator {
    return this.getAllSlots().filter({ hasText: title });
  }

  getTitle(slot: Locator): Locator {
    return slot.locator('.title');
  }

  getContent(slot: Locator): Locator {
    return slot.locator('.content');
  }

  getSelectButton(slot: Locator): Locator {
    return slot.locator('input.select');
  }

  getDeleteButton(slot: Locator): Locator {
    return slot.locator('input.delete');
  }

  async selectByTitle(title: string): Promise<void> {
    const slot = this.getSlotByTitle(title);
    await this.getSelectButton(slot).click();
  }

  async deleteByTitle(title: string): Promise<void> {
    const slot = this.getSlotByTitle(title);
    await this.getDeleteButton(slot).click();
  }
}
