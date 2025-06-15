import { Component, ElementRef, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild, ViewEncapsulation } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { isEmpty } from 'rxjs';
import { MisspelledWord } from 'src/global/misspelled_word';

@Component({
  selector: 'app-dictation-display',
  standalone: true,
  imports: [],
  templateUrl: './dictation-display.component.html',
  styleUrl: './dictation-display.component.scss',
  // necessary to be able to use css class in the inserted spans
  encapsulation: ViewEncapsulation.None
})
export class DictationDisplayComponent{
  content!:string;
  //number of words in content
  contentWords: number = 0;

  @Output() inputErrorEvent: EventEmitter<boolean> = new EventEmitter();
  @Output() nextStepEvent: EventEmitter<number> = new EventEmitter();

  processedHtml!: SafeHtml;

  completedWords:number = 0;

  currentStep:number = 0;

  stepsError: number[] = [0,0,0,0];
  stepsIndex: number[] = [0,0,0,0];
  misspelledWords: string[] = [];
  errorIndexes: number[] = [];

  constructor(private sanitizer: DomSanitizer) {}

  // Changes step value depending on the player's advancment
  updateCurrentStep() {
    if (this.currentStep == 3) {
      return;
    }
    if (this.completedWords >= this.stepsIndex[this.currentStep+1]) {
      console.log("NEXT STEP");
      this.nextStepEvent.emit(this.currentStep);
      this.currentStep++;
    }
  }

  initStepsIndex() {
    if (!this.content) {
      console.error("PAS DE CONTENT");
      return;
    }

    let split:number = Math.floor(this.contentWords/4);

    for (let i =0; i < 4 ; i++) {
      this.stepsIndex[i] = split*i;
    }

    let shiftFrom = (index:number) => {
      for (let i = 3; i >= index; i--) {
        this.stepsIndex[i] += 1;
      }
    }

    let remainingWords = this.contentWords - split*3 - 1
    switch (remainingWords) {
      case 3: 
        shiftFrom(1); // add a word to the first step
        shiftFrom(3); // add a word to the thrid step                                        
        break;
      case 2: 
        shiftFrom(1); // add a word to the first step
        break;
    }
    // this.stepsIndex[3] += this.contentWords - split*3 - 1
  }

  setContent(content:string) {
    this.content = content
    this.contentWords = content.split(" ").length;
    this.updateProcessedHtml(this.content);

    this.initStepsIndex();
    console.log("Init steps : "+ this.stepsIndex)
  }

  getContent():string {
    return this.content;
  }

  @ViewChild('text') textDisplay!: ElementRef;
  
  setFontStyle(fontSize:number, fontSpace:number, wordSpace:number, lineSpace:number, fontFamily:string) {
    this.textDisplay.nativeElement.style.fontSize = `${fontSize}px`;
    this.textDisplay.nativeElement.style.letterSpacing = `${fontSpace}px`;
    this.textDisplay.nativeElement.style.wordSpacing = `${wordSpace}px`;
    this.textDisplay.nativeElement.style.lineHeight = `${lineSpace}`;
    this.textDisplay.nativeElement.style.fontFamily = fontFamily; 
  }


  updateProcessedHtml(content:string) {
    this.processedHtml = this.sanitizer.bypassSecurityTrustHtml(content);
  }
  
  // Scans the input of the player to detect mistakes and display them if textFollow is enabled
  highlightContentComplex(text:string, textFollow:boolean):number {
    this.completedWords = 0;

    let contentWords:Array<string> = this.content.split(" ");
    let inputWords:Array<string> = text.split(" ");

    let finalString:string = "";

    let i;
    // Go over all inputted words to highlightem and count how many are completed
    for (i = 0; i < inputWords.length; i++) {
      let newContent = this.highlightWord(contentWords[i], inputWords[i], i == inputWords.length-1) + " ";
      if (textFollow) {
        finalString += newContent;
      } 
    }

    // Display the errors
    if (textFollow) {
      this.updateProcessedHtml(finalString + contentWords.slice(i,contentWords.length).join(" "));
    }

    // Pick a step depending on how many words were completed
    this.updateCurrentStep();

    // Computing the latest actual input (ignoring the latest word if it's empty)
    let currentInputWord: string = inputWords[this.completedWords];
    let currentTargetWord: string;

    let currentWordMisspelled:boolean;

    let currentIndex:number = 0;

    if ((currentInputWord == undefined || currentInputWord == "") && this.completedWords != 0){
      currentIndex = Math.max(this.completedWords-1,0);
      currentInputWord = inputWords[currentIndex];
      currentTargetWord = contentWords[currentIndex];
      currentWordMisspelled = currentInputWord != currentTargetWord;
    } else {
      currentIndex = this.completedWords;
      currentTargetWord = contentWords[currentIndex];
      currentWordMisspelled = !this.isWordInProgress(currentTargetWord, currentInputWord);
    }
    

    // If there's a mistake on the current word, add it to the list
    if (currentWordMisspelled) {
      console.log("ERROR : "+currentInputWord + " target = "+currentTargetWord);
      if (!this.errorIndexes.includes(currentIndex) ) {
        console.log("+1 error for step : " + this.currentStep)
        this.errorIndexes.push(currentIndex);
        this.stepsError[this.currentStep]++;
        this.misspelledWords.push(currentTargetWord);
      }

    }

    this.scrollToWord(this.completedWords);
      
    this.inputErrorEvent.emit(currentWordMisspelled);
    return this.completedWords == contentWords.length ? this.completedWords : inputWords.length-1;
  }

  // chechks if word isn't finished and has no errors
  isWordInProgress(target:string, input:string):boolean {
    if (input == undefined || target == undefined) {
      return false;
    }

    for (let i =0; i < input.length; i++) {
      if (target[i] != input[i]) {
        return false;
      }
    }
    return true;
  }


  scrollToWord(index:number) {
    let spans = document.getElementById("dictation-display")?.getElementsByClassName("word");
    if (spans != undefined) {
      spans[index]?.scrollIntoView();
    }
  }


  highlightWord(contentWord:string, inputWord:string, current:boolean): string {
    if (contentWord==undefined || inputWord==undefined) {
      return "";
    }

    let color:string = "";

    let stringArray:Array<string> = [];

    stringArray.push("<span class='word'>"); //Adding span at the start and the end of the word so that the word you type isn't cutoff

    let minIndex = Math.min(contentWord.length, inputWord.length)

    for (let i = 0; i < minIndex; i++) {
      if (contentWord.charAt(i) == inputWord.charAt(i)) {
        color = "correct";
      } else {
        if (i == inputWord.length-1 && current) {
          color = "new ";
        }
        color += "error";
      }
      stringArray.push("<span class='"+color+"'>"+contentWord.charAt(i)+"</span>");
    }

    if (contentWord.length > inputWord.length) {
      if (current) {
        stringArray.push("<span class='current'>"+contentWord.substring(minIndex, contentWord.length)+"</span>");
      } else {
        stringArray.push("<span class='missing'>"+contentWord.substring(minIndex, contentWord.length)+"</span>");
        this.completedWords++;
      }
    } else if (contentWord.length < inputWord.length) {
      stringArray.push("<span class='too-long'>"+inputWord.substring(minIndex, inputWord.length)+"</span>");
      this.completedWords++;
    } else {
      this.completedWords++;
    }
    stringArray.push("</span>"); //Adding span at the start and the end of the word so that the word you type isn't cutoff


    return stringArray.join("");
  }


  reset(): void {
    this.processedHtml = this.sanitizer.bypassSecurityTrustHtml(this.content);
    this.completedWords = 0;
    this.currentStep = 0;
    this.stepsError = [0,0,0,0];
    // this.stepsIndex = [0,0,0,0];
    this.misspelledWords = [];
    this.errorIndexes = [];
  }
  
}

