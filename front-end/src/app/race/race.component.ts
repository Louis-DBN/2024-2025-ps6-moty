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

@Component({
  selector: 'app-race',
  standalone: true,
  imports: [CarComponent, RoadComponent, ConcurrentComponent, DictationComponent, MotyHeaderComponent, StartCountdownComponent],
  templateUrl: './race.component.html',
  styleUrl: './race.component.scss'
})
export class RaceComponent implements AfterViewInit{
  @Input() dict: DictationModel;

  @ViewChild("countdown") countdown !: StartCountdownComponent

  @ViewChild("player") concurrentPlayer!: ConcurrentComponent;
  @ViewChild("opponent1") opponent1!: ConcurrentComponent;
  @ViewChild("opponent2") opponent2!: ConcurrentComponent;

  opponent1speed!:number;
  opponent2speed!:number;

  @ViewChild("dictation") dictation!: DictationComponent;

  raceSettings!: Race;

  constructor(private raceService: RaceService) {
    this.dict  = new DictationModel("C'était un dragon différent des autres : il détestait le feu. Mais il était incapable\n" +
      "s'empêcher d'en cracher, et partout où il allait, il dévastait tout, bien malgré lui. Désespéré, il\n" +
      "alla se cacher en haut d'un massif montagneux où la sécheresse avait déjà détruit tout ce\n" +
      "qu'il était possible de détruire. Et il pleura. Il pleura tant que ses larmes formèrent un\n" +
      "ruisseau, puis un fleuve, et finirent par irriguer les terres. Au bout de quelques années, le\n" +
      "massif, autrefois désert, devint la région la plus verte et prospère du pays, grâce aux larmes\n" +
      "du dragon")
  }

  ngOnInit(): void {
    this.raceService.raceSettings$.subscribe((settings: Race) => {
      this.raceSettings = settings;
    });
  }



  ngAfterViewInit(): void {

      this.concurrentPlayer.carComponent.setColor(this.raceSettings.vehicleColor);

      this.dictation.setStopOnError(this.raceSettings.stopOnError);

      this.dictation.enableTextFollow(this.raceSettings.enableTextFollow)

      this.dictation.setFontStyle(
        this.raceSettings.fontSize,
        this.raceSettings.fontSpace,
        this.raceSettings.wordSpace,
        this.raceSettings.lineSpace,
        this.raceSettings.fontFamily);

      console.log(this.raceSettings.opponent1Speed,this.dict.text.split(" ").length)

      // this.opponent1speed = ((this.dict.text.split(" ").length/this.raceSettings.opponent1Speed)*(60*1000))/100;
      // this.opponent2speed = ((this.dict.text.split(" ").length/this.raceSettings.opponent2Speed)*(60*1000))/100;

      this.startCountdown();
  }

  startCountdown(): void {
    this.countdown.startCountdown();
  }

  start(): void {
    this.dictation.start();
    this.opponent1.startAutomaticRacing(((this.dict.text.split(" ").length/this.raceSettings.opponent1Speed)*(60*1000))/100);
    this.opponent2.startAutomaticRacing(((this.dict.text.split(" ").length/this.raceSettings.opponent2Speed)*(60*1000))/100);
  }

  advancePlayerCar(advancementPercentage: number): void {
    this.concurrentPlayer.advanceCar(advancementPercentage);
  }
}
