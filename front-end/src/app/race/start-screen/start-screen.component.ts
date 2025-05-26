import { Component, ElementRef, ViewChild, EventEmitter, Output} from '@angular/core';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-start-screen',
  standalone: true,
  imports: [CommonModule, NgIf],
  templateUrl: './start-screen.component.html',
  styleUrl: './start-screen.component.scss',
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
export class StartScreenComponent {
  
  @ViewChild("endscreen") endScreenDiv !: ElementRef<HTMLDivElement>;
  @Output() startRequested = new EventEmitter<void>();

  state: 'hidden' | 'visible' = 'hidden';
  stopOnError:boolean = true;
  showAdvancement:boolean = true;


  displayPage(stopOnError:boolean, showAdvancement:boolean) {
    this.state = 'visible';
    this.stopOnError = stopOnError;
    this.showAdvancement = showAdvancement;
  }

  hidePage() {
    this.state = 'hidden';
  }

  ngAfterViewInit(): void {
    this.hidePage();
  }

  startGame() {
    this.hidePage();
    this.startRequested.emit();
  }


}
