import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class RaceSettingsFixture extends E2EComponentFixture {

    getSaveButton() {
        return this.page.locator('input[value="Sauvegarder les paramètres"]');
    }

    getPlayButton() {
        return this.page.locator('input[value="Démarrer une partie"]');
    }

    clickSaveButton() {
        return this.getSaveButton().click();
    }

    clickPlayButton() {
        return this.getPlayButton().click();
    }

    fontSizeInput() {
        // return this.page.locator('input[formcontrolname="fontSize"]');
        return this.page.getByTestId("fontSize")
    }
    async getFontSize() {
        return this.fontSizeInput().inputValue();
    }

    fontSpaceInput() {
        return this.page.getByTestId("fontSpace");
    }
    async getFontSpace() {
        return this.fontSpaceInput().inputValue();
    }

    wordSpaceInput() {
        return this.page.getByTestId("wordSpace");
    }
    async getWordSpace() {
        return this.wordSpaceInput().inputValue();
    }

    lineSpaceInput() {
        return this.page.getByTestId("lineSpace");
    }
    async getLineSpace() {
        return this.lineSpaceInput().inputValue();
    }

    fontFamilyInput() {
        return this.page.getByTestId("fontFamily");
    }
    async getFontFamily() {
        return this.fontFamilyInput().inputValue();
    }

    // vehicleTypeInput() {
    //     return this.page.getByTestId("vehicleType");
    // }
    // async getVehicleType() {
    //     return this.vehicleTypeInput().inputValue();
    // }

    clickVehicleColorButton(color:string) {
        return this.page.getByTestId("vehicleColor").getByTestId(color).click();
    }
    // async getVehicleColor() {
    //     return this.vehicleColorInput().inputValue();
    // }

    swapTextEntryPositionInput() {
        return this.page.getByTestId("swapTextEntryPosition");
    }
    async isTextEntryPositionSwapped() {
        return this.swapTextEntryPositionInput().inputValue();
    }

    enableTextFollowInput() {
        return this.page.getByTestId("enableTextFollow");
    }
    async isTextFollowEnabled() {
        return this.enableTextFollowInput().isChecked();
    }

    enableOpponentsInput() {
        return this.page.getByTestId("enableOpponents");
    }
    async isOpponentsEnabled() {
        return this.enableOpponentsInput().isChecked();
    }

    opponent1SpeedInput() {
        return this.page.getByTestId("opponent1Speed");
    }
    async getOpponent1Speed() {
        return this.opponent1SpeedInput().inputValue();
    }

    opponent2SpeedInput() {
        return this.page.getByTestId("opponent2Speed");
    }
    async getOpponent2Speed() {
        return this.opponent2SpeedInput().inputValue();
    }

    stopOnErrorInput() {
        return this.page.getByTestId("stopOnError");
    }
    async isStopOnErrorEnabled() {
        return this.stopOnErrorInput().isChecked();
    }

    dictationContentInput() {
        return this.page.getByTestId("input-content");
    }
    async getDictationContent() {
        return this.dictationContentInput().inputValue();
    }

}