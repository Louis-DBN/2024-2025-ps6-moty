import {AfterViewInit, ChangeDetectorRef, Component, Input, ViewChild} from '@angular/core';
import { CarComponent} from "./concurrent/car/car.component";
import { RoadComponent } from "./concurrent/road/road.component";
import { ConcurrentComponent } from "./concurrent/concurrent.component";
import {DictationComponent} from "./dictation/dictation.component";
import {Dictation} from "../../models/dictation.model";
import { MotyHeaderComponent } from '../header/moty-header/moty-header.component';
import { StartCountdownComponent } from './start-countdown/start-countdown.component';
import { EndScreenComponent } from './end-screen/end-screen.component';
import { TimeInterval } from 'rxjs';
import { RacetrackComponent } from './racetrack/racetrack.component';
import { StartScreenComponent } from './start-screen/start-screen.component';
import { SettingsService } from 'src/services/settings.service';
import { Settings } from 'src/models/settings.model';
import { RaceStatisticsService } from 'src/services/race-statistics.service';
import { PlayerService } from 'src/services/player.service';
import { RaceStep } from 'src/models/race-statistics.model';
import { BackButtonComponent } from '../back-button/back-button.component';

@Component({
  selector: 'app-race',
  standalone: true,
  imports: [CarComponent, BackButtonComponent, RoadComponent, ConcurrentComponent, DictationComponent, MotyHeaderComponent, StartCountdownComponent, EndScreenComponent, RacetrackComponent, StartScreenComponent],
  templateUrl: './race.component.html',
  styleUrl: './race.component.scss'
})
export class RaceComponent implements AfterViewInit{
  dict!:string

  @ViewChild("countdown") countdown !: StartCountdownComponent;
  @ViewChild("endscreen") endscreen !: EndScreenComponent;
  @ViewChild("startscreen") startscreen !: StartScreenComponent;

  @ViewChild("racetrack") racetrack!: RacetrackComponent;

  // @ViewChild("player") concurrentPlayer!: ConcurrentComponent;
  // @ViewChild("opponent1") opponent1!: ConcurrentComponent;
  // @ViewChild("opponent2") opponent2!: ConcurrentComponent;

  opponenentsEnabled !: boolean;

  globalTime:number = 0;
  globalTimeInterval:number = 100;
  interval!:any;

  opponent1time!:number;
  opponent2time!:number;

  playerId!:string;

  stepTimerMs: number[] = [0,0,0,0];

  @ViewChild("dictation") dictation!: DictationComponent;

  raceSettings!: Settings;

  // constructor(private raceService: RaceService) {
  //   this.dict  = new DictationModel("C'était un dragon différent des autres : il détestait le feu. Mais il était incapable\n" +
  //     "s'empêcher d'en cracher, et partout où il allait, il dévastait tout, bien malgré lui. Désespéré, il\n" +
  //     "alla se cacher en haut d'un massif montagneux où la sécheresse avait déjà détruit tout ce\n" +
  //     "qu'il était possible de détruire. Et il pleura. Il pleura tant que ses larmes formèrent un\n" +
  //     "ruisseau, puis un fleuve, et finirent par irriguer les terres. Au bout de quelques années, le\n" +
  //     "massif, autrefois désert, devint la région la plus verte et prospère du pays, grâce aux larmes\n" +
  //     "du dragon")
  // }

  music = new Audio();


  constructor(
    private settingsService: SettingsService,
    private cdr: ChangeDetectorRef,
    private playerService: PlayerService,
    private raceStatisticsService : RaceStatisticsService
  ) {}

  ngOnInit(): void {
    this.music.src = "../../../assets/audio/thundersnail.mp3";
    this.music.load();

    this.playerId = this.playerService.currentPlayerId!;

    if (this.playerId) {
      this.settingsService.loadSettingsForPlayer(this.playerId);
    }

    this.settingsService.raceSettings$.subscribe((settings: Settings) => {
      if (settings) {
        this.raceSettings = settings;
      }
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

    this.dictation.initDisplay(this.raceSettings.swapTextEntryPosition);

    setTimeout(() => {
        this.dictation.setFontStyle(
        this.raceSettings.fontSize,
        this.raceSettings.fontSpace,
        this.raceSettings.wordSpace,
        this.raceSettings.lineSpace,
        this.raceSettings.fontFamily);
    })

    setTimeout(() => {
        this.startscreen.displayPage(this.raceSettings.stopOnError, this.raceSettings.enableTextFollow);
      });

    this.dictation.newStepEvent.subscribe((value: number) => {
      this.saveStepTimer(value);
    });

    this.cdr.detectChanges();
  }

  saveStepTimer(n:number) {
    let currentTime:number = this.globalTime;
    for (let i = 0; i < n; i++) {
      currentTime -= this.stepTimerMs[i];
    }
    this.stepTimerMs[n] = currentTime;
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

    this.opponent1time = ((this.dict.split(" ").length/this.raceSettings.opponent1Speed)*(60*1000))
    this.opponent2time = ((this.dict.split(" ").length/this.raceSettings.opponent2Speed)*(60*1000))

    this.startGlobalTimer();

    this.startMusic();

    // test
    // this.endRace();

  }

  startMusic() {
    this.music.addEventListener('ended', function() {
        this.currentTime = 0;
        this.play();
    }, false);
    this.music.play();
  }

  stopMusic() {
    this.music.pause();
    this.music.currentTime = 0;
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

  generateSteps(): {
    stepNumber: number;
    nbOfWords: number;
    playerTimerMs: number;
    nbOfErrors: number;
  }[] {
    const steps: {
      stepNumber: number;
      nbOfWords: number;
      playerTimerMs: number;
      nbOfErrors: number;
    }[] = [];

    for (let i = 0; i < 4; i++) {
      steps.push({
        stepNumber: i,
        nbOfWords: i === 4-1
          ? this.dictation.display.contentWords - this.dictation.display.stepsIndex[i]
          : this.dictation.display.stepsIndex[i + 1] - this.dictation.display.stepsIndex[i],
        playerTimerMs: this.stepTimerMs[i],
        nbOfErrors: this.dictation.display.stepsError[i]
      });
    }

    return steps;
  }

  endRace() {
    this.pauseGlobalTimer();
    this.stopMusic();

    // ENREGISTRER LA STATISTIQUE
    const stat = {
      playerId: String(this.playerId),
      raceContent: this.dict,
      playerContent: this.dictation.dictationWritten,
      objectiveWpm: this.raceSettings.opponent1Speed,
      minimumWpm: this.raceSettings.opponent2Speed,
      date: new Date(),
      misspelledWords: this.dictation.display.misspelledWords,
      steps: this.generateSteps(),
    };

    console.log(stat);

    this.raceStatisticsService.createStatistics(stat).subscribe({
      next: (newStat) => {
        console.log('Stat successfully created:', newStat);
        // You can navigate or update UI here
      },
      error: (err) => {
        console.error('Error creating stat:', err);
      }
    });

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
    this.dictation.setContent(this.dict);
    this.dictation.reset();

    this.racetrack.advanceOpponent1Car(0);
    this.racetrack.advanceOpponent2Car(0);

    this.stepTimerMs = [0,0,0,0];

    this.globalTime = 0;

    this.endscreen.hidePage();

    this.startCountdown();
  }

  applyDictationToSettings(dictation: Dictation) {
    this.raceSettings.dictationContent = dictation.content;
    this.dict = dictation.content;
    this.settingsService.updateSettings(this.raceSettings).subscribe({
      next: (updated) => {
        console.log('Settings updated with new dictation:', updated);
      },
      error: (err) => {
        console.error('Failed to update settings with new dictation:', err);
      }
    });
  }



  ngOnDestroy(): void {
    this.pauseGlobalTimer();
    this.stopMusic();
  }

}
