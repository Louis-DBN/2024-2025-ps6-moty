import {AfterViewInit, Component, ElementRef, EventEmitter, Input, Output, SecurityContext, ViewChild} from '@angular/core';
import {DictationModel} from "../../../models/dictation.model";
import {FormsModule} from "@angular/forms";
import { DictationDisplayComponent } from '../dictation-display/dictation-display.component';
import { RaceService } from 'src/services/race.service';
import { Race } from 'src/models/race.model';

@Component({
  selector: 'app-dictation',
  standalone: true,
  imports: [
    FormsModule,
    DictationDisplayComponent
  ],
  templateUrl: './dictation.component.html',
  styleUrl: './dictation.component.scss'
})
export class DictationComponent {
  @Input() dict!: DictationModel;

  @Output() percentageUpdate: EventEmitter<number> = new EventEmitter();

  @ViewChild('display') display!: DictationDisplayComponent;
  @ViewChild('input') input!: ElementRef;

  dictIndex: number = 0;
  dictationWritten: string = "";

  constructor(private el: ElementRef) {}
  
  
  ngOnInit(): void {
    
  }


  setFontStyle(fontSize:number, fontSpace:number, wordSpace:number, lineSpace:number, fontFamily:string) {
    this.input.nativeElement.style.fontSize = `${fontSize}px`;
    this.input.nativeElement.style.letterSpacing = `${fontSpace}px`;
    this.input.nativeElement.style.wordSpacing = `${wordSpace}px`;
    this.input.nativeElement.style.lineHeight = `${lineSpace}`;
    this.input.nativeElement.style.fontFamily = fontFamily; 

    this.display.setFontStyle(fontSize, fontSpace, wordSpace, lineSpace, fontFamily);
  }

  updateAdvancement(written: string) {
    this.display.highlightContentComplex(this.dictationWritten);
    this.percentageUpdate.emit(written.split(" ").length-1 / this.dict.text.split(" ").length * 100)
  }

  private replaceAt(text: string, index: number, replacement:string): string {
    return text.substring(index-1, index) + replacement + text.substring(index + replacement.length);
  }
}
