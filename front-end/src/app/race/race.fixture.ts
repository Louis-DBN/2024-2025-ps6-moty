import { E2EComponentFixture } from 'e2e/e2e-component.fixture';

export class GameFixture extends E2EComponentFixture {
  // Champ de saisie de la dictée
  getInputField() {
    return this.page.locator('textarea').first(); // le premier textarea actif
  }

  // Saisir du texte comme l'utilisateur
  async typeText(text: string) {
    const input = this.getInputField();
    await input.click();
    await input.fill(''); // facultatif : vider avant d'écrire
    await input.type(text, { delay: 10 }); // simulate typing
  }

  // Lire le texte affiché à gauche (texte à recopier)
  getTargetText() {
    return this.page.locator('app-dictation-display');
  }

  // Vérifier si l’écran de fin de course s’affiche
  getEndScreen() {
    return this.page.getByText('Résultat de la Course');
  }

  // Vérifier la position du joueur
  getPlayerPosition() {
    return this.page.locator('text=Votre position').locator('..'); // parent contenant "Premier", etc.
  }

  // Vérifier le bouton "Rejouer"
  getReplayButton() {
    return this.page.getByRole('button', { name: 'Rejouer' });
  }
  
  getChooseCourseButton() {
    return this.page.getByRole('button', { name: 'Choisir une Course' });
  }

  getReturnToConfigButton() {
    return this.page.getByRole('button', { name: 'Retour aux configurations' });
  }

}
