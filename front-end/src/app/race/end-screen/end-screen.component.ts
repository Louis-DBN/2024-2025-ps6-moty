import { AfterViewInit, Component, ElementRef, ViewChild, EventEmitter, Output} from '@angular/core';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { PodiumComponent } from '../podium/podium.component';
import { Router } from '@angular/router';
import { CommonModule, NgIf } from '@angular/common';
import { DictationSelectorComponent } from 'src/app/dictation-selector/dictation-selector.component';
import { Dictation } from 'src/models/dictation.model';
import { DictationService } from 'src/services/dictation.service';


@Component({
  selector: 'app-end-screen',
  standalone: true,
  imports: [PodiumComponent, DictationSelectorComponent, NgIf, CommonModule],
  templateUrl: './end-screen.component.html',
  styleUrls: ['./end-screen.component.scss'],
  animations: [
    trigger('popupAnimation', [
      state('hidden', style({
        opacity: 0,
        visibility: 'hidden'
      })),
      state('visible', style({
        opacity: 1,
        visibility: 'visible'
      })),
      transition('hidden => visible', [
        animate('400ms ease-out')
      ]),
      transition('visible => hidden', [
        animate('400ms ease-in')
      ]),
    ])
  ]
})
export class EndScreenComponent implements AfterViewInit {
  
  @ViewChild("endscreen") endScreenDiv !: ElementRef<HTMLDivElement>;
  @ViewChild("podium") podium !: PodiumComponent;
  @ViewChild("time") time !: ElementRef<HTMLSpanElement>;
  @ViewChild("position") position !: ElementRef<HTMLSpanElement>;
  @Output() replayRequested = new EventEmitter<void>();
  @ViewChild('dictationsPopup') dictationsPopup!: DictationSelectorComponent;
  @Output() dictationChosen = new EventEmitter<Dictation>();


  constructor(
    private router: Router,
    private dictationService: DictationService
  ) {}

  state: 'hidden' | 'visible' = 'hidden';
  opponentsEnabled:boolean = true;
  dictations: Dictation[] = [];


  displayPage(time: string, position: string, first: string, second: string, third: string) {
    this.state = 'visible';
    this.opponentsEnabled = true;
    this.podium?.setPositionColors(first, second, third);
    if (this.time?.nativeElement) {
      this.time.nativeElement.textContent = time;
    }
    if (this.position?.nativeElement) {
      this.position.nativeElement.textContent = position;
      this.position.nativeElement.style.display = "";
    }
  }

  displayPageSolo(time: string, player: string) {
    this.state = 'visible';
    this.opponentsEnabled = false;
    if (this.time?.nativeElement) {
      this.time.nativeElement.textContent = time;
    }
    if (this.position?.nativeElement) {
      this.position.nativeElement.style.display = "none";
    }
  }

  hidePage() {
    this.state = 'hidden';
  }

  chooseDictation() {
    this.dictationService.retrieveDictations();
    this.dictationService.dictations$.subscribe(dictations => {
      this.dictations = dictations;
    });
    this.dictationsPopup.displayPage();
  }

  onDictationChosen(dictation: Dictation) {
    this.dictationChosen.emit(dictation);
  }

  deleteDictation(d:Dictation) {
    let preview = d.content.length > 99 ? d.content.substring(0, 100) + "..." : d.content;
    if (confirm("Êtes-vous sûre de vouloir supprimer cette recopie? \n\nTitre : " + d.title + "\n\nContenu : " + preview)) {
      this.dictationService.deleteDictation(d.id);
    }
  }

  ngAfterViewInit(): void {
    this.hidePage();
  }

  navigateHome() {
    this.router.navigate(['/']);
  }

  navigateSettings() {
    this.router.navigate(['/race-settings']);
  }

  replay() {
    this.replayRequested.emit();
  }

}

