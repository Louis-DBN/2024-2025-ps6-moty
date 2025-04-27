import { Component, ElementRef, Input, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-dictation-display',
  standalone: true,
  imports: [],
  templateUrl: './dictation-display.component.html',
  styleUrl: './dictation-display.component.scss',
  // necessary to be able to use css class in the inserted spans
  encapsulation: ViewEncapsulation.None
})
export class DictationDisplayComponent implements OnInit{
  @Input()
  content:string = "No content set"

  processedHtml!: SafeHtml;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    this.updateProcessedHtml(this.content);
  }

  @ViewChild('text') textDisplay!: ElementRef;

  setFontStyle(size:number, characterSpacing:number, wordSpacing:number, lineSpacing:number, fontFamily:string) {
    this.textDisplay.nativeElement.style.fontSize = `${size}px`;
    this.textDisplay.nativeElement.style.letterSpacing = `${characterSpacing}px`;
    this.textDisplay.nativeElement.style.wordSpacing = `${wordSpacing}px`;
    this.textDisplay.nativeElement.style.lineHeight = `${lineSpacing}`;
    this.textDisplay.nativeElement.style.fontFamily = fontFamily; 
    
    console.log("font changed")
  }


  updateProcessedHtml(content:string) {
    this.processedHtml = this.sanitizer.bypassSecurityTrustHtml(content);
  }
  

  highlightContent(text:string) {
    let color:string;
    let characters:Array<string> = [];
    for (let i = 0; i < text.length; i++) {
      if (text.charAt(i) == this.content.charAt(i)) {
        color = "correct";
      } else {
        if (i == text.length-1) {
          color = "new-error";
        } else {
          color = "error";
        }
      }
      characters.push("<span class='"+color+"'>"+this.content.charAt(i)+"</span>");
    }

    this.updateProcessedHtml(characters.join("") + this.content.substring(text.length, this.content.length));
  }


  highlightContentComplex(text:string) {
    let contentWords:Array<string> = this.content.split(" ");
    let inputWords:Array<string> = text.split(" ");

    let finalString:string = "";

    let i;
    for (i = 0; i < inputWords.length; i++) {
      finalString += this.highlightWord(contentWords[i], inputWords[i], i==inputWords.length-1) + " ";
    }

    this.updateProcessedHtml(finalString + contentWords.slice(i,contentWords.length).join(" "));
  }


  highlightWord(contentWord:string, inputWord:string, current:boolean): string {
    let color:string;

    let stringArray:Array<string> = [];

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
      }
      stringArray.push("<span class='"+color+"'>"+contentWord.charAt(i)+"</span>");
    }

    if (contentWord.length > inputWord.length) {
      if (current) {
        stringArray.push("<span class='current'>"+contentWord.substring(minIndex, contentWord.length)+"</span>");
      } else {
        stringArray.push("<span class='missing'>"+contentWord.substring(minIndex, contentWord.length)+"</span>");
      }
    } else if (contentWord.length < inputWord.length) {
      stringArray.push("<span class='too-long'>"+inputWord.substring(minIndex, inputWord.length)+"</span>");
    }
    return stringArray.join("");
  }
}

