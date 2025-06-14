import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  SecurityContext,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import { Dictation } from 'src/models/dictation.model';
import {FormsModule} from "@angular/forms";
import { DictationDisplayComponent } from '../dictation-display/dictation-display.component';
import { SettingsService } from 'src/services/settings.service';
import { Settings } from 'src/models/settings.model';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-dictation',
  standalone: true,
  imports: [
    FormsModule,
    DictationDisplayComponent,
    NgIf,
    CommonModule
  ],
  templateUrl: './dictation.component.html',
  styleUrl: './dictation.component.scss'
})
export class DictationComponent implements AfterViewInit{
  @Output() percentageUpdate: EventEmitter<number> = new EventEmitter();
  @Output() newStepEvent: EventEmitter<number> = new EventEmitter();

  @ViewChild('display') display!: DictationDisplayComponent;
  @ViewChild('input') input!: ElementRef;

  dictIndex: number = 0;
  dictationWritten: string = "";
  previousWritten: string = "";
  stopOnError: boolean = false;
  textFollowEnabled: boolean = false;
  hasError: boolean = false;
  swapTextEntryPosition: boolean = false;

  dictationStarted: boolean = false;
  totalErrors: number = 0;
  wrongWords: string[] = [];

  audio = new Audio();

  constructor(private el: ElementRef, private cdr: ChangeDetectorRef) {}



  ngOnInit(): void {
    // this.audio.src = "../../../assets/audio/extremely-loud-incorrect-buzzer.mp3";
    this.audio.src = "../../../assets/audio/brake1.mp3";
    this.audio.load();
  }

  ngAfterViewInit(): void {
    this.display.inputErrorEvent.subscribe((value: boolean) => {
      this.hasError = value;
    });

    this.display.nextStepEvent.subscribe((value: number) => {
      this.newStepEvent.emit(value);
    });
  }

  // Used by the race componenet to swap the position of the entry
  initDisplay(swapTextEntryPosition:boolean) {
    this.swapTextEntryPosition = swapTextEntryPosition;
  }

  setContent(content:string) {
    this.display.setContent(content);
  }

  getContent():string {
    return this.display.getContent();
  }


  setFontStyle(fontSize:number, fontSpace:number, wordSpace:number, lineSpace:number, fontFamily:string) {
    this.input.nativeElement.style.fontSize = `${fontSize}px`;
    this.input.nativeElement.style.letterSpacing = `${fontSpace}px`;
    this.input.nativeElement.style.wordSpacing = `${wordSpace}px`;
    this.input.nativeElement.style.lineHeight = `${lineSpace}`;
    this.input.nativeElement.style.fontFamily = fontFamily;

    this.display.setFontStyle(fontSize, fontSpace, wordSpace, lineSpace, fontFamily);
  }

  focusInput(): void {
    if (this.input && this.input.nativeElement) {
      this.input.nativeElement.focus();
    }
  }

  setStopOnError(value:boolean) {
    this.stopOnError = value;
  }

  enableTextFollow(value:boolean) {
    this.textFollowEnabled = value;
  }

  updateAdvancement(written: string) {
    if (this.stopOnError && this.hasError && written.length > this.previousWritten.length) {
      this.input.nativeElement.value = this.previousWritten;
      this.updateDisplay(this.previousWritten);
    } else {
      this.updateDisplay(written);
      this.previousWritten = written;
    }
  }

  updateDisplay(written:string) {
    let completedWords:number = 0;
    completedWords = this.display.highlightContentComplex(written, this.textFollowEnabled);
    if (this.hasError && this.stopOnError) {
      this.playErrorSound();
      let writtenWords = written.split(" ");
      if (writtenWords[writtenWords.length-1] == "") {
        completedWords = written.split(" ").length-2;
      } else {
        completedWords = written.split(" ").length-1;
      }
    }
    let newPercentage:number = (completedWords / this.display.getContent().split(" ").length) * 100
    if (newPercentage >= 100) {
      this.newStepEvent.emit(3);// for the timer of the final step
    }
    this.percentageUpdate.emit(newPercentage);
  }

  playErrorSound() {
    this.audio.play();
  }

  start() {
    this.dictationStarted = true;
    this.cdr.detectChanges();
    setTimeout(() => {
      this.focusInput();
    });
    console.log("started");
  }

  reset(): void {
    this.dictIndex = 0;
    this.dictationWritten = "";
    this.previousWritten = "";
    this.hasError = false;
    this.dictationStarted = false;

    this.totalErrors = 0;
    this.wrongWords = [];

    if (this.input) {
      this.input.nativeElement.value = "";
    }

    if (this.display) {
      this.display.reset();
    }

    this.percentageUpdate.emit(0);
  }
  // Méthodes nécessaires au back-end
  getErrorCount(): number {
    return this.totalErrors;
  }

  getWrongWords(): string[] {
    return this.wrongWords;
  }

  disablePaste(event: ClipboardEvent) {
    event.preventDefault();
  }

  disableCtrlV(event: KeyboardEvent) {
    if (event.ctrlKey && (event.key === 'v' || event.key === 'V')) {
      event.preventDefault();
    }
  }
}
