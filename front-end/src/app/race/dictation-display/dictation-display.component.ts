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

  hasError: boolean = false;

  completedWords:number = 0;

  currentStep:number = 0;

  stepsError: number[] = [0,0,0,0];
  stepsIndex: number[] = [0,0,0,0];
  misspelledWords: string[] = [];
  errorIndexes: number[] = [];

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    
  }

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
    this.stepsIndex[3] += this.contentWords - split*3 - 1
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
  

  // highlightContent(text:string) {
  //   let color:string;
  //   let characters:Array<string> = [];
  //   for (let i = 0; i < text.length; i++) {
  //     if (text.charAt(i) == this.content.charAt(i)) {
  //       color = "correct";
  //     } else {
  //       if (i == text.length-1) {
  //         color = "new-error";
  //       } else {
  //         color = "error";
  //       }
  //     }
  //     characters.push("<span class='"+color+"'>"+this.content.charAt(i)+"</span>");
  //   }

  //   this.updateProcessedHtml(characters.join("") + this.content.substring(text.length, this.content.length));
  // }


  highlightContentComplex(text:string, textFollow:boolean):number {
    this.completedWords = 0;
    this.hasError = false;

    let contentWords:Array<string> = this.content.split(" ");
    let inputWords:Array<string> = text.split(" ");

    let finalString:string = "";

    let i;
    for (i = 0; i < inputWords.length; i++) {
      let newContent = this.highlightWord(contentWords[i], inputWords[i], i==inputWords.length-1) + " ";
      if (textFollow) {
        finalString += newContent;
      } 
    }

    if (textFollow) {
      this.updateProcessedHtml(finalString + contentWords.slice(i,contentWords.length).join(" "));
    }

    this.updateCurrentStep();

    if (this.hasError) {
      if (!this.errorIndexes.includes(this.completedWords) ) {
        console.log("+1 error for step : " + this.currentStep)
        this.errorIndexes.push(this.completedWords);
        this.stepsError[this.currentStep]++;
        this.misspelledWords.push(this.getWordAt(this.completedWords));
      }
      //this.addMisspeledWord( , this.getWordAt(this.completedWords))
    }

    this.scrollToWord(this.completedWords);
      
    this.inputErrorEvent.emit(this.hasError);
    return this.completedWords;
  }

  // getMisspelledWord(word:string): MisspelledWord {
  //   for (let w of this.misspelledWords) {
  //     if (word == w.getWord()) {
  //       return w;
  //     }
  //   }
  //   let newMisspell:MisspelledWord = new MisspelledWord(word);
  //   this.misspelledWords.push(newMisspell);
  //   return newMisspell;
  // }

  // computeError(original:string, error:string): string {
  //   if (error.length >= original.length) {
  //     return error;
  //   }
  //   return error + original.slice(error.length)
  // }

  getWordAt(index:number): string {
    return this.content.split(" ")[index];
  }

  // addMisspeledWord(original:string, error:string) {
  //   let word = this.getMisspelledWord(original);
  //   word.addMisspelling(error);
  // }
  scrollToWord(index:number) {
    let spans = document.getElementById("dictation-display")?.getElementsByClassName("word");
    if (spans != undefined) {
      console.log("len = "+spans.length);
      console.log("index = " + index);
      spans[index]?.scrollIntoView();
    }
  }


  highlightWord(contentWord:string, inputWord:string, current:boolean): string {
    if (contentWord==undefined || inputWord==undefined) {
      return "";
    }

    let color:string;

    let stringArray:Array<string> = [];

    stringArray.push("<span class='word'>"); //Adding span at the start and the end of the word so that the word you type isn't cutoff

    let minIndex = Math.min(contentWord.length, inputWord.length)

    for (let i = 0; i < minIndex; i++) {
      if (contentWord.charAt(i) == inputWord.charAt(i)) {
        color = "correct";
      } else {
        if (i == inputWord.length-1) {
          color = "new-error";
        } else {
          color = "error";
        }
        this.hasError = true;
      }
      stringArray.push("<span class='"+color+"'>"+contentWord.charAt(i)+"</span>");
    }

    if (contentWord.length > inputWord.length) {
      if (current) {
        stringArray.push("<span class='current'>"+contentWord.substring(minIndex, contentWord.length)+"</span>");
      } else {
        stringArray.push("<span class='missing'>"+contentWord.substring(minIndex, contentWord.length)+"</span>");
        this.hasError = true;
        this.completedWords++;
      }
    } else if (contentWord.length < inputWord.length) {
      stringArray.push("<span class='too-long'>"+inputWord.substring(minIndex, inputWord.length)+"</span>");
      this.hasError = true;
      this.completedWords++;
    } else {
      this.completedWords++;
    }
    stringArray.push("</span>"); //Adding span at the start and the end of the word so that the word you type isn't cutoff


    return stringArray.join("");
  }

  

  reset(): void {
    this.processedHtml = this.sanitizer.bypassSecurityTrustHtml(this.content);
    this.hasError = false;
    this.completedWords = 0;
    this.stepsError = [0,0,0,0];
    this.stepsIndex = [0,0,0,0];
    this.misspelledWords = [];
    this.errorIndexes = [];
  }
  
}

