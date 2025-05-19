import { AfterViewInit, Component, ElementRef, ViewChild, EventEmitter, Output} from '@angular/core';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { PodiumComponent } from '../podium/podium.component';
import { Router } from '@angular/router';
import { CommonModule, NgIf } from '@angular/common';


@Component({
  selector: 'app-end-screen',
  standalone: true,
  imports: [PodiumComponent, NgIf, CommonModule],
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

  constructor(private router: Router) {}

  state: 'hidden' | 'visible' = 'hidden';
  opponentsEnabled:boolean = true;


  displayPage(time:string, position:string, first:string, second:string, third:string) {
    this.state = 'visible';
    this.opponentsEnabled = true;
    this.podium.setPositionColors(first,second,third);
    this.time.nativeElement.textContent = time;
    this.position.nativeElement.textContent = position;
  }

  displayPageSolo(time:string, player:string) {
    this.state = 'visible';
    this.opponentsEnabled = false;
    this.time.nativeElement.textContent = time;
    this.position.nativeElement.style.display = "none";
  }

  hidePage() {
    this.state = 'hidden';
  }

  ngAfterViewInit(): void {
    this.hidePage();
  }

  navigateHome() {
    this.router.navigate(['/']);
  }

  replay() {
    this.replayRequested.emit();
  }

}

