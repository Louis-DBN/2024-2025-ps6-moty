import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ViewChild,
  OnInit,
} from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { CarComponent } from "./concurrent/car/car.component";
import { RoadComponent } from "./concurrent/road/road.component";
import { ConcurrentComponent } from "./concurrent/concurrent.component";
import { DictationComponent } from "./dictation/dictation.component";
import { MotyHeaderComponent } from '../header/moty-header/moty-header.component';
import { StartCountdownComponent } from './start-countdown/start-countdown.component';
import { EndScreenComponent } from './end-screen/end-screen.component';
import { TimeInterval } from 'rxjs';
import { RacetrackComponent } from './racetrack/racetrack.component';

@Component({
  selector: 'app-race',
  standalone: true,
  imports: [CarComponent, RoadComponent, ConcurrentComponent, DictationComponent, MotyHeaderComponent, StartCountdownComponent, EndScreenComponent, RacetrackComponent],
  templateUrl: './race.component.html',
  styleUrl: './race.component.scss'
})
export class RaceComponent implements AfterViewInit{
  dict!:string

  @ViewChild("countdown") countdown !: StartCountdownComponent;
  @ViewChild("endscreen") endscreen !: EndScreenComponent;

  @ViewChild("racetrack") racetrack!: RacetrackComponent;

  // @ViewChild("player") concurrentPlayer!: ConcurrentComponent;
  // @ViewChild("opponent1") opponent1!: ConcurrentComponent;
  // @ViewChild("opponent2") opponent2!: ConcurrentComponent;

  opponenentsEnabled !: boolean;

  globalTime:number = 0;
  globalTimeInterval:number = 100
  interval!:any;

  opponent1time!:number;
  opponent2time!:number;

  @ViewChild("dictation") dictation!: DictationComponent;

  dictContent: string = '';
  interval!: any;
  globalTime: number = 0;
  globalTimeInterval: number = 100;

  opponent1time!: number;
  opponent2time!: number;

  raceSettings!: Settings;

  constructor(
    private settingsService: SettingsService,
    private dictationService: DictationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.settingsService.raceSettings$.subscribe(async (settings: Settings) => {
      this.raceSettings = settings;

      // Charger la dictée correspondante via l'ID
      if (this.raceSettings.dictationId) {
        try {
          const dictation: Dictation = await firstValueFrom(this.dictationService.getDictationById(this.raceSettings.dictationId));
          this.dictContent = dictation.content;
          this.dictation.setContent(this.dictContent);
        } catch (error) {
          console.error("Erreur lors du chargement de la dictée :", error);
        }
      }

      this.setupDictation();
      this.cdr.detectChanges();
    });
  }

  ngAfterViewInit(): void {
    console.log(this.raceSettings.dictationContent);
    this.dict = this.raceSettings.dictationContent;
    this.dictation.setContent(this.dict);
    this.cdr.detectChanges();

    this.opponenentsEnabled = this.raceSettings.enableOpponents;
    this.racetrack.enableOpponents(this.opponenentsEnabled);

    this.racetrack.changePlayerColor(this.raceSettings.vehicleColor);

    this.dictation.setStopOnError(this.raceSettings.stopOnError);

    this.dictation.enableTextFollow(this.raceSettings.enableTextFollow);

    this.dictation.setFontStyle(
      this.raceSettings.fontSize,
      this.raceSettings.fontSpace,
      this.raceSettings.wordSpace,
      this.raceSettings.lineSpace,
      this.raceSettings.fontFamily
    );

    this.startCountdown();
  }

  startCountdown(): void {
    this.countdown.startCountdown();
  }

  startGlobalTimer() {
    this.interval = setInterval(() => {
      this.globalTime += this.globalTimeInterval;

      if (this.opponenentsEnabled) {
        let opponent1advancement = (this.globalTime / this.opponent1time) * 100

        if (opponent1advancement < 100) {
          this.racetrack.advanceOpponent1Car(opponent1advancement);
        }

        let opponent2advancement = (this.globalTime / this.opponent2time) * 100

        if (opponent2advancement < 100) {
          this.racetrack.advanceOpponent2Car(opponent2advancement);
        }
      }

      
    },this.globalTimeInterval)
  }

  pauseGlobalTimer() {
    clearInterval(this.interval);
  }

  start(): void {
    this.dictation.start();

    const wordCount = this.dictContent.split(" ").length;
    this.opponent1time = (wordCount / this.raceSettings.opponent1Speed) * 60000;
    this.opponent2time = (wordCount / this.raceSettings.opponent2Speed) * 60000;

    this.startGlobalTimer();
  }

  secondsToTime(time:number):string {
    return Math.floor(time/(60*1000)) + ":" + ("00" + Math.floor(time/1000)%60).slice(-2) + "." + ("000" + time%(1000)).slice(-3);
  }
  
  getPlayerPosition():string {
    console.log(this.secondsToTime(this.globalTime), this.secondsToTime(this.opponent1time), this.secondsToTime(this.opponent2time));
    if (this.globalTime <= this.opponent1time && this.globalTime <= this.opponent2time) {
      return "Premier";
    } else if (this.globalTime <= this.opponent1time || this.globalTime <= this.opponent2time) {
      return "Deuxième";
    } else {
      return "Troisième";
    }
  }

  endRace() {
    this.pauseGlobalTimer();

    if (!this.opponenentsEnabled) {
      this.endscreen.displayPageSolo(this.secondsToTime(this.globalTime), this.racetrack.getPlayerColor());
      return;
    }

    let tempArray = [];

    let position = this.getPlayerPosition();
    if (position == "Premier") {

      if (this.opponent1time <= this.opponent2time) {
        this.endscreen.displayPage(this.secondsToTime(this.globalTime), this.getPlayerPosition(), this.racetrack.getPlayerColor(), this.racetrack.getOpponent1Color(), this.racetrack.getOpponent2Color());
      } else {
        this.endscreen.displayPage(this.secondsToTime(this.globalTime), this.getPlayerPosition(), this.racetrack.getPlayerColor(), this.racetrack.getOpponent2Color(), this.racetrack.getOpponent1Color());
      }
      
    } else if (position == "Deuxième") {

      if (this.opponent1time <= this.opponent2time) {
        this.endscreen.displayPage(this.secondsToTime(this.globalTime), this.getPlayerPosition(), this.racetrack.getOpponent1Color(), this.racetrack.getPlayerColor(), this.racetrack.getOpponent2Color());
      } else {
        this.endscreen.displayPage(this.secondsToTime(this.globalTime), this.getPlayerPosition(), this.racetrack.getOpponent2Color(), this.racetrack.getPlayerColor(), this.racetrack.getOpponent1Color());
      }
      
    } else {
      
      if (this.opponent1time <= this.opponent2time) {
        this.endscreen.displayPage(this.secondsToTime(this.globalTime), this.getPlayerPosition(), this.racetrack.getOpponent1Color(), this.racetrack.getOpponent2Color(), this.racetrack.getPlayerColor());
      } else {
        this.endscreen.displayPage(this.secondsToTime(this.globalTime), this.getPlayerPosition(), this.racetrack.getOpponent2Color(), this.racetrack.getOpponent1Color(), this.racetrack.getPlayerColor());
      }

    }
  }

  advancePlayerCar(advancementPercentage: number): void {
    this.racetrack.advancePlayerCar(advancementPercentage);
    if (advancementPercentage >= 100) {
      this.endRace();
    }
  }

  onReplayRequested(): void {
    this.dictation.setContent(this.dictContent);
    this.dictation.reset();
    this.globalTime = 0;
    this.endscreen.hidePage();
    this.startCountdown();
  }
}
