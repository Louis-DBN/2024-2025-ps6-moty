export class MisspelledWord {
    private word!: string;
    private misspellings: string[] = [];
    private misspellingAmount!: number;

    constructor(word:string) {
        this.word = word.toLowerCase();
        this.misspellings = [];
        this.misspellingAmount = 0;
    }

    addMisspelling(misspelling:string) {
        let newMisspelling = misspelling.toLowerCase();
        if (!this.misspellings.includes(newMisspelling)) {
            this.misspellings.push(newMisspelling);
        }
        this.misspellingAmount++;
    }

    getWord(): string {
        return this.word
    }

    getMisspellings():string[] {
        return this.misspellings;
    }

    getMisspellingAmount():number {
        return this.misspellingAmount;
    }
}