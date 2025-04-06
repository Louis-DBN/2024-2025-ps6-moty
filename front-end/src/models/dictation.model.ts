export class DictationModel {
  text: string;
  advancementPercentage: number;

  constructor(text: string) {
    this.text = text;
    this.advancementPercentage = 0;
  }
}
