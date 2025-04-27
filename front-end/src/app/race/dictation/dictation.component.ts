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
export class DictationComponent implements AfterViewInit {
  @Input() dict!: DictationModel;

  @Output() percentageUpdate: EventEmitter<number> = new EventEmitter();

  @ViewChild('display') display!: DictationDisplayComponent;

  dictIndex: number = 0;
  dictationWritten: string = "";

  constructor(private el: ElementRef, private raceService: RaceService) {}
  
  
  ngOnInit(): void {
    
  }

  ngAfterViewInit(): void {
    this.raceService.raceSettings$.subscribe((settings: Race) => {
      this.display.setFontStyle(
        settings.fontSize,
        settings.fontSpace,
        settings.wordSpace,
        settings.lineSpace,
        settings.fontFamily);
    });
  }

  updateAdvancement(written: string) {
    this.display.highlightContentComplex(this.dictationWritten);
    this.percentageUpdate.emit(written.split(" ").length-1 / this.dict.text.split(" ").length * 100)
  }

  private replaceAt(text: string, index: number, replacement:string): string {
    return text.substring(index-1, index) + replacement + text.substring(index + replacement.length);
  }
}
