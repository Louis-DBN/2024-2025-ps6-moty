import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class PlayerManagerFixture extends E2EComponentFixture {

    // Selectors for the player manager form
    getFirstNameInput() {
        return this.page.locator('form#player-edit-form input[name="firstName"]');
    }

    getLastNameInput() {
        return this.page.locator('form#player-edit-form input[name="lastName"]');
    }

    getDateOfBirthInput() {
        return this.page.locator('form#player-edit-form input[name="dateOfBirth"]');
    }

    getDisabilityInput() {
        return this.page.locator('form#player-edit-form input[name="disability"]');
    }

    getNoteTextarea() {
        return this.page.locator('form#player-edit-form textarea[name="note"]');
    }

    clickSubmitButton() {
        return this.page.locator('#player-edit-form').getByRole('button', { name: /^(Créer|Modifier)$/ }).click();
    }

    clickCancelButton() {
        return this.page.getByRole('button', { name: 'Annuler' }).click();
    }

    // Selectors for the player manager list
    getPlayerListItem(firstName: string, lastName: string) {
        const fullText = `${firstName} ${lastName} —`;
        return this.page.locator('.player-item').filter({
            has: this.page.locator('.player-info', { hasText: fullText })
        });
    }

    clickPlayButtonForPlayer(firstName: string, lastName: string) {
    return this.getPlayerListItem(firstName, lastName)
        .getByRole('button', { name: '▶️ Jouer' })
        .click();
    }

    clickConfigButtonForPlayer(firstName: string, lastName: string) {
    return this.getPlayerListItem(firstName, lastName)
        .getByRole('button', { name: '⚙️ Configuration' })
        .click();
    }

    clickStatsButtonForPlayer(firstName: string, lastName: string) {
    return this.getPlayerListItem(firstName, lastName)
        .getByRole('button', { name: '📊 Stats' })
        .click();
    }

    clickEditButtonForPlayer(firstName: string, lastName: string) {
    return this.getPlayerListItem(firstName, lastName)
        .getByRole('button', { name: '✏️ Modifier le Profil' })
        .click();
    }

    clickDeleteButtonForPlayer(firstName: string, lastName: string) {
    return this.getPlayerListItem(firstName, lastName)
        .getByRole('button', { name: '🗑️ Supprimer' })
        .click();
    }

    getEditFormTitle() {
        return this.page.locator('.player-manager.edit-form h1').innerText();
    }

    getFeedbackToast() {
        return this.page.locator('.feedback-toast');
    }
}