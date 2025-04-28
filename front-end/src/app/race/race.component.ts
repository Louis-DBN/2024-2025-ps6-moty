import {AfterViewInit, Component, Input, ViewChild} from '@angular/core';
import { CarComponent} from "./concurrent/car/car.component";
import { RoadComponent } from "./concurrent/road/road.component";
import { ConcurrentComponent } from "./concurrent/concurrent.component";
import {DictationComponent} from "./dictation/dictation.component";
import {DictationModel} from "../../models/dictation.model";
import { MotyHeaderComponent } from '../header/moty-header/moty-header.component';
import { RaceService } from 'src/services/race.service';
import { Race } from 'src/models/race.model';
import { StartCountdownComponent } from './start-countdown/start-countdown.component';
import { EndScreenComponent } from './end-screen/end-screen.component';
import { TimeInterval } from 'rxjs';

@Component({
  selector: 'app-race',
  standalone: true,
  imports: [CarComponent, RoadComponent, ConcurrentComponent, DictationComponent, MotyHeaderComponent, StartCountdownComponent, EndScreenComponent],
  templateUrl: './race.component.html',
  styleUrl: './race.component.scss'
})
export class RaceComponent implements AfterViewInit{
  @Input() dict: DictationModel;

  @ViewChild("countdown") countdown !: StartCountdownComponent;
  @ViewChild("endscreen") endscreen !: EndScreenComponent;

  @ViewChild("player") concurrentPlayer!: ConcurrentComponent;
  @ViewChild("opponent1") opponent1!: ConcurrentComponent;
  @ViewChild("opponent2") opponent2!: ConcurrentComponent;

  playerTime:number = 0;
  interval!:any;

  opponent1time!:number;
  opponent2time!:number;

  @ViewChild("dictation") dictation!: DictationComponent;

  raceSettings!: Race;

  // constructor(private raceService: RaceService) {
  //   this.dict  = new DictationModel("C'était un dragon différent des autres : il détestait le feu. Mais il était incapable\n" +
  //     "s'empêcher d'en cracher, et partout où il allait, il dévastait tout, bien malgré lui. Désespéré, il\n" +
  //     "alla se cacher en haut d'un massif montagneux où la sécheresse avait déjà détruit tout ce\n" +
  //     "qu'il était possible de détruire. Et il pleura. Il pleura tant que ses larmes formèrent un\n" +
  //     "ruisseau, puis un fleuve, et finirent par irriguer les terres. Au bout de quelques années, le\n" +
  //     "massif, autrefois désert, devint la région la plus verte et prospère du pays, grâce aux larmes\n" +
  //     "du dragon")
  // }


  constructor(private raceService: RaceService) {
    this.dict  = new DictationModel("C'était un dragon différent des autres : il détestait le feu. Mais il était incapable");
  }

  ngOnInit(): void {
    this.raceService.raceSettings$.subscribe((settings: Race) => {
      this.raceSettings = settings;
    });
  }



  ngAfterViewInit(): void {
      this.concurrentPlayer.color = this.raceSettings.vehicleColor;

      this.dictation.setStopOnError(this.raceSettings.stopOnError);

      this.dictation.enableTextFollow(this.raceSettings.enableTextFollow)

      this.dictation.setFontStyle(
        this.raceSettings.fontSize,
        this.raceSettings.fontSpace,
        this.raceSettings.wordSpace,
        this.raceSettings.lineSpace,
        this.raceSettings.fontFamily);

      this.startCountdown();
  }

  startCountdown(): void {
    this.countdown.startCountdown();
  }

  startPlayerTimer() {
    this.interval = setInterval(() => {
      this.playerTime+=100;
    },100)
  }
  
  pausePlayerTimer() {
    clearInterval(this.interval);
  }

  start(): void {
    this.dictation.start();

    this.opponent1time = ((this.dict.text.split(" ").length/this.raceSettings.opponent1Speed)*(60*1000))
    this.opponent2time = ((this.dict.text.split(" ").length/this.raceSettings.opponent2Speed)*(60*1000))

    this.opponent1.startAutomaticRacing(this.opponent1time/100);
    this.opponent2.startAutomaticRacing(this.opponent2time/100);

    this.startPlayerTimer();

    // test
    // this.endRace();
    
  }

  secondsToTime(time:number):string {
    return Math.floor(time/(60*1000)) + ":" + ("00" + Math.floor(time/1000)%60).slice(-2) + "." + ("000" + time%(1000)).slice(-3);
  }
  
  getPlayerPosition():string {
    console.log(this.secondsToTime(this.playerTime), this.secondsToTime(this.opponent1time), this.secondsToTime(this.opponent2time));
    if (this.playerTime < this.opponent1time && this.playerTime < this.opponent2time) {
      return "Premier";
    } else if (this.playerTime < this.opponent1time || this.playerTime < this.opponent2time) {
      return "Deuxième";
    } else {
      return "Troisième";
    }
  }

  endRace() {
    this.pausePlayerTimer();
    this.endscreen.displayPage(this.secondsToTime(this.playerTime), this.getPlayerPosition(), this.concurrentPlayer.color, this.opponent1.color, this.opponent2.color);
  }

  advancePlayerCar(advancementPercentage: number): void {
    console.log("advancement : "+advancementPercentage)
    this.concurrentPlayer.advanceCar(advancementPercentage);
    if (advancementPercentage >= 100) {
      this.endRace();
    }
  }
}
